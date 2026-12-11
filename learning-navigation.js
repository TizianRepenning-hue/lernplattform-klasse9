const LAST_TOPIC_KEY = 'lernwerk_last_topic_v1';
let restoringLearningPath = false;

function learningHref({grade, subject, type, topic, variant} = {}) {
 const parts = [grade, subject, type, topic, variant].filter(value => value != null);
 return parts.length ? '#lernwerk/' + parts.map(encodeURIComponent).join('/') : '#lernwerk';
}

function renderLearningPath(route) {
 const nav = $('learningPath');
 nav.replaceChildren();
 nav.hidden = !route.grade;
 if (!route.grade) return;
 const crumbs = [
  ['Klassen', {}],
  ['Klasse ' + route.grade, {grade: route.grade}]
 ];
 if (route.subject) crumbs.push([route.subject, {grade: route.grade, subject: route.subject}]);
 if (route.type) {
  const title = {learn:'Lerninhalte', quiz:'Quizzes', own:'Eigene Inhalte'}[route.type];
  crumbs.push([title, {grade: route.grade, subject: route.subject, type: route.type}]);
 }
 if (route.topic) crumbs.push([route.topic, route]);

 crumbs.forEach(([label, destination], index) => {
  if (index) {
   const separator = document.createElement('span');
   separator.textContent = '›';
   separator.setAttribute('aria-hidden', 'true');
   nav.append(separator);
  }
  const current = index === crumbs.length - 1;
  const item = document.createElement(current ? 'span' : 'a');
  item.textContent = label;
  if (current) item.setAttribute('aria-current', 'page');
  else item.href = learningHref(destination);
  nav.append(item);
 });
}

function updateLearningPath(route) {
 const href = learningHref(route);
 if (!restoringLearningPath && href !== location.hash) history.pushState(null, '', href);
 if (route.topic && route.type === 'learn') {
  try { localStorage.setItem(LAST_TOPIC_KEY, href); } catch {}
 }
 const resume = $('resumeLearning');
 let lastTopic;
 try { lastTopic = localStorage.getItem(LAST_TOPIC_KEY); } catch {}
 resume.hidden = !lastTopic?.startsWith('#lernwerk/') || lastTopic === href;
 if (!resume.hidden) resume.href = lastTopic;
 renderLearningPath(route);
 $('mixGrade').textContent = 'Klasse ' + grade + ' · Fragen aus verschiedenen Fächern';
}

function showClasses() {
 stopBookWebcam();
 currentSubject = null;
 $('subjectBrowser').classList.add('hidden');
 $('detail').classList.add('hidden');
 $('gradeFolders').classList.remove('hidden');
 $('grade7area').classList.add('hidden');
 updateLearningPath({});
}

function restoreLearningPath() {
 let parts = [];
 try { parts = location.hash.slice(1).split('/').map(decodeURIComponent); } catch {}
 const [prefix, level, subject, type, topic, variant] = parts;
 if (prefix !== 'lernwerk') {
  if (!location.hash) showClasses();
  return;
 }

 restoringLearningPath = true;
 try {
  if (!['7', '8', '9', '10', '11'].includes(level)) {
   showClasses();
   return;
  }
  openClass(Number(level));
  const selected = currentSubjects().find(entry => entry[0] === subject);
  if (!selected) return;

  openSubject(selected);
  if (type === 'own') {
   openMyContent();
   return;
  }
  if (type !== 'learn' && type !== 'quiz') return;

  showSubjectFolder(type);
  if (!topic) return;
  const topics = subjectRawItems();
  const specifiedIndex = variant !== undefined && /^\d+$/.test(variant) ? Number(variant) : -1;
  const index = topics[specifiedIndex] && parse(topics[specifiedIndex]).title === topic
   ? specifiedIndex : topics.findIndex(raw => parse(raw).title === topic);
  if (index >= 0) renderSingleTopic(index, type);
 } finally {
  restoringLearningPath = false;
 }
}
