function shuffledQuizItems(items) {
 const result = [...items];
 for (let i = result.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [result[i], result[j]] = [result[j], result[i]];
 }
 return result;
}

function quizElement(tag, text, className) {
 const element = document.createElement(tag);
 if (text) element.textContent = text;
 if (className) element.className = className;
 return element;
}

function quizButton(text, onClick, className) {
 const button = quizElement('button', text, className);
 button.type = 'button';
 button.onclick = onClick;
 return button;
}

function startMixedQuiz(mode) {
 if (mode === 'statement') {
  const specific = shuffledQuizItems(GRADE_STATEMENTS[grade]);
  const shared = shuffledQuizItems(SHARED_STATEMENTS).slice(0, 10 - specific.length);
  const items = shuffledQuizItems([...specific, ...shared]).map(([subject, question, truth, explanation]) => ({
   subject, question, explanation, choices: ['Wahr', 'Falsch'], correct: truth ? 0 : 1
  }));
  runMixedQuiz(mode, items);
  return;
 }
 const items = currentSubjects().flatMap(subject => subject.slice(4).map((raw, index) => {
  const lesson = parse(raw);
  return {
   subject: subject[0], question: lesson.q, explanation: lesson.text,
   choices: lesson.a, correct: lesson.correct, key: 'quiz-g' + grade + '-' + subject[0] + index
  };
 })).filter(item => item.question && item.choices[item.correct]);
 runMixedQuiz(mode, shuffledQuizItems(items).slice(0, 10));
}

function runMixedQuiz(mode, items) {
 const root = $('mixArea');
 const missed = [];
 let index = 0;
 let correctCount = 0;

 function draw() {
  root.replaceChildren();
  if (!items.length) {
   root.append(quizElement('p', 'Für diese Klasse sind keine Fragen verfügbar.'));
   return;
  }
  if (index === items.length) {
   const result = quizElement('h3', correctCount + ' von ' + items.length + ' richtig.');
   result.tabIndex = -1;
   root.append(result);
   const actions = quizElement('div', '', 'tools');
   if (missed.length) {
    actions.append(quizButton('Fehler wiederholen (' + missed.length + ')', () => runMixedQuiz(mode, missed), 'btn'));
   }
   actions.append(quizButton('Neue Runde', () => startMixedQuiz(mode), 'btn alt'));
   root.append(actions);
   result.focus();
   return;
  }

  const item = items[index];
  const card = quizElement('div', '', 'quiz');
  const heading = quizElement('h3', item.question);
  heading.tabIndex = -1;
  const answers = quizElement('div', '', 'answers');
  const feedback = quizElement('div', '', 'feedback');
  feedback.setAttribute('role', 'status');
  card.append(quizElement('p', (index + 1) + '/' + items.length + ' · ' + item.subject, 'muted'), heading, answers, feedback);
  root.append(card);

  function finish(correct) {
   if (correct) correctCount++;
   else missed.push(item);
   const next = quizButton(index === items.length - 1 ? 'Ergebnis anzeigen' : 'Weiter', () => {
    index++;
    draw();
   }, 'btn');
   card.append(next);
   next.focus();
  }

  function showSolution(correct) {
   const answer = item.choices[item.correct];
   feedback.append(
    quizElement('p', correct ? 'Richtig eingeordnet.' : 'Richtige Antwort: ' + answer),
    quizElement('p', item.explanation)
   );
  }

  function correctStatement() {
   const form = document.createElement('form');
   const label = quizElement('label', 'Schreibe die Aussage so um, dass sie stimmt.');
   const input = document.createElement('textarea');
   input.className = 'freeanswer';
   input.required = true;
   label.append(input);
   const submit = quizElement('button', 'Musterlösung ansehen', 'btn');
   submit.type = 'submit';
   form.append(label, submit);
   card.insertBefore(form, feedback);
   input.focus();

   form.onsubmit = event => {
    event.preventDefault();
    if (!input.value.trim()) {
     input.focus();
     return;
    }
    input.readOnly = true;
    submit.remove();
    showSolution(item.correct === 1);
    if (item.correct !== 1) {
     finish(false);
     return;
    }
    feedback.append(quizElement('p', 'Vergleiche deine Korrektur mit der Musterlösung. Stimmt der Inhalt überein?'));
    const assessment = quizElement('div', '', 'tools');
    assessment.append(
     quizButton('Meine Korrektur stimmt', () => { assessment.remove(); finish(true); }, 'btn'),
     quizButton('Noch einmal üben', () => { assessment.remove(); finish(false); }, 'btn alt')
    );
    card.append(assessment);
    assessment.firstChild.focus();
   };
  }

  item.choices.forEach((choice, selected) => answers.append(quizButton(choice, () => {
   answers.querySelectorAll('button').forEach(button => { button.disabled = true; });
   if (mode === 'statement' && selected === 1) {
    correctStatement();
    return;
   }
   const correct = selected === item.correct;
   if (correct && item.key) awardPoint(item.key);
   showSolution(correct);
   finish(correct);
  })));
  heading.focus();
 }
 draw();
}
