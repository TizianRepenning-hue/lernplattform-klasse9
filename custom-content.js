const CUSTOM_KEY = 'lernwerk_custom_topics_v1';
const CUSTOM_FIELDS = ['customTitle', 'customText', 'customQuestion', 'customA', 'customB', 'customC'];
let customEdit = null;
let editorBucket = '';

function readCustom() {
 const data = safeReadJSON(CUSTOM_KEY, {});
 return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
}

function customBucket() {
 const all = readCustom();
 const key = grade + '|' + currentSubject[0];
 const list = Array.isArray(all[key]) ? all[key] : [];
 return {all, key, list};
}

function writeCustom(all) {
 localStorage.setItem(CUSTOM_KEY, JSON.stringify(all));
}

function resetCustomDraft() {
 CUSTOM_FIELDS.forEach(id => { $(id).value = ''; });
 $('customCorrect').value = '0';
 customEdit = null;
 $('cancelCustomEdit').hidden = true;
}

function openMyContent() {
 updateLearningPath({grade, subject:currentSubject[0], type:'own'});
 const {key} = customBucket();
 if (key !== editorBucket) {
  resetCustomDraft();
  for (const id of ['bookFile', 'cameraFile', 'scannedText', 'bookSummary', 'topicPrompt']) $(id).value = '';
  $('topicSources').replaceChildren();
  $('scanStatus').textContent = 'Wähle ein Foto oder PDF aus, um den Text einzulesen.';
  editorBucket = key;
 }
 $('folderTitle').textContent = '';
 $('lessons').replaceChildren();
 $('subjectFolders').classList.add('hidden');
 $('subjectFolderContent').classList.remove('hidden');
 $('myContentPanel').classList.remove('hidden');
 $('myContentSubject').textContent = currentSubject[0];
 renderCustomList();
 $('myContentPanel').scrollIntoView({behavior:'smooth'});
}

function validCustomTopic(item) {
 return item && typeof item.title === 'string' && item.title.trim() &&
  typeof item.text === 'string' && item.text.trim() && typeof item.q === 'string' &&
  Array.isArray(item.answers) && (item.answers.length === 0 || item.answers.length === 3) &&
  item.answers.every(answer => typeof answer === 'string' && answer.trim()) &&
  Number.isInteger(item.correct) && item.correct >= 0 && item.correct <= 2;
}

function renderCustomList() {
 const root = $('customList');
 root.replaceChildren();
 const {list} = customBucket();
 list.forEach((item, index) => {
  if (!validCustomTopic(item)) return;
  const card = quizElement('article', '', 'topic-tile');
  const actions = quizElement('div', '', 'tools');
  const edit = quizButton('Bearbeiten', () => {
   const {key} = customBucket();
   customEdit = {index, key, original:JSON.stringify(item)};
   const values = [item.title, item.text, item.q, ...item.answers];
   CUSTOM_FIELDS.forEach((id, i) => { $(id).value = values[i] ?? ''; });
   $('customCorrect').value = String(item.correct);
   $('cancelCustomEdit').hidden = false;
   $('scanStatus').textContent = 'Bearbeite den Lerninhalt und speichere anschließend deine Änderungen.';
   $('customTitle').focus();
  }, 'btn alt');
  const remove = quizButton('Löschen', () => {
   if (!confirm('Diesen eigenen Lerninhalt löschen?')) return;
   const {all, key, list} = customBucket();
   if (!checkCustomVersion(list, index, JSON.stringify(item))) return;
   list.splice(index, 1);
   writeCustom(all);
   if (customEdit?.key === key) resetCustomDraft();
   renderCustomList();
  }, 'btn alt');
  actions.append(edit, remove);
  const explanation = quizElement('p', item.text, 'muted custom-explanation');
  if (item.q && item.answers.length) {
   explanation.hidden = true;
   const question = quizElement('p', item.q);
   const answers = quizElement('div', '', 'answers');
   const feedback = quizElement('p', '', 'feedback');
   feedback.setAttribute('role', 'status');
   item.answers.forEach((answer, choice) => answers.append(quizButton(answer, () => {
    feedback.textContent = choice === item.correct ? 'Richtig!' : 'Noch nicht ganz. Versuche es erneut.';
    if (choice !== item.correct) return;
    answers.querySelectorAll('button').forEach(button => { button.disabled = true; });
    explanation.hidden = false;
   })));
   actions.prepend(quizButton('Erklärung anzeigen', event => {
    explanation.hidden = !explanation.hidden;
    event.currentTarget.textContent = explanation.hidden ? 'Erklärung anzeigen' : 'Erklärung ausblenden';
   }, 'btn alt'));
   card.append(quizElement('strong', item.title), question, answers, feedback, explanation, actions);
  } else {
   card.append(quizElement('strong', item.title), explanation, actions);
  }
  root.append(card);
 });
 if (!root.childElementCount) root.append(quizElement('p', 'Noch keine eigenen Lerninhalte gespeichert.', 'muted'));
}

function checkCustomVersion(list, index, original) {
 if (JSON.stringify(list[index]) === original) return true;
 $('scanStatus').textContent = 'Dieser Lerninhalt wurde bereits geändert. Öffne die aktuelle Version erneut.';
 renderCustomList();
 return false;
}

function saveCustomTopic() {
 const [title, text, q, ...answers] = CUSTOM_FIELDS.map(id => $(id).value.trim());
 const status = $('scanStatus');
 if (!title || !text) {
  status.textContent = 'Bitte mindestens Titel und Lerntext ausfüllen.';
  return;
 }
 const includesQuiz = !!q || answers.some(Boolean);
 if (includesQuiz && (!q || !answers.every(Boolean))) {
  status.textContent = 'Für ein Quiz brauchst du eine Frage und alle drei Antworten.';
  return;
 }
 const {all, key, list} = customBucket();
 const item = {title, text, q, answers:includesQuiz ? answers : [], correct:includesQuiz ? Number($('customCorrect').value) : 0};
 if (customEdit?.key === key) {
  if (!checkCustomVersion(list, customEdit.index, customEdit.original)) return;
  list[customEdit.index] = item;
 } else {
  list.push(item);
 }
 all[key] = list;
 try {
  writeCustom(all);
 } catch {
  status.textContent = 'Der Browser konnte den Lerninhalt nicht speichern. Dein Entwurf ist weiterhin geöffnet.';
  return;
 }
 resetCustomDraft();
 renderCustomList();
 status.textContent = 'Gespeichert! Der Inhalt liegt in diesem Browser.';
}

function exportCustomTopics() {
 const data = JSON.stringify(readCustom(), null, 2);
 const url = URL.createObjectURL(new Blob([data], {type:'application/json'}));
 const link = document.createElement('a');
 link.href = url;
 link.download = 'lernwerk-eigene-inhalte.json';
 link.click();
 setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function importCustomTopics(event) {
 const file = event.target.files?.[0];
 if (!file) return;
 try {
  const incoming = JSON.parse(await file.text());
  if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) throw new Error();
  const entries = Object.entries(incoming);
  if (!entries.every(([key, topics]) => /^(7|8|9|10|11)\|.+$/.test(key) && Array.isArray(topics) && topics.every(validCustomTopic))) throw new Error();
  const all = readCustom();
  for (const [key, topics] of entries) {
   const list = Array.isArray(all[key]) ? all[key] : [];
   const seen = new Set(list.map(item => JSON.stringify(item)));
   for (const item of topics) {
    const identity = JSON.stringify(item);
    if (!seen.has(identity)) {
     seen.add(identity);
     list.push(item);
    }
   }
   all[key] = list;
  }
  writeCustom(all);
  if (currentSubject) renderCustomList();
  $('scanStatus').textContent = 'Import erfolgreich.';
 } catch {
  $('scanStatus').textContent = 'Import fehlgeschlagen: Prüfe das Dateiformat und den verfügbaren Browserspeicher.';
 } finally {
  event.target.value = '';
 }
}

function initCustomContent() {
 $('openMyContent').onclick = openMyContent;
 $('saveCustom').onclick = saveCustomTopic;
 $('cancelCustomEdit').onclick = resetCustomDraft;
 $('exportCustom').onclick = exportCustomTopics;
 $('chooseCustomImport').onclick = () => $('importCustom').click();
 $('importCustom').onchange = importCustomTopics;
}
