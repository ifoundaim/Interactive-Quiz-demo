const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function normalize(input) {
  return input.trim().toLowerCase();
}

function isValidAnswer(answer) {
  return answer === 'a' || answer === 'b' || answer === 'c';
}

function askQuestion(rl, question, options, correctAnswer, specialMessage = null) {
  return new Promise((resolve) => {
    const fullQuestion = `${question}\n${options}\n`;
    
    function getAnswer(attempt = 1) {
      rl.question(fullQuestion, (input) => {
        const normalized = normalize(input);
        
        if (normalized === '') {
          console.log('Skipped—no problem, moving on!');
          resolve({ status: 'skipped', answer: null });
          return;
        }
        
        if (!isValidAnswer(normalized)) {
          if (attempt === 1) {
            console.log('Please type A, B, or C (Enter to skip).');
            getAnswer(2);
          } else {
            console.log('Skipped—moving on.');
            resolve({ status: 'skipped', answer: null });
          }
          return;
        }
        
        const isCorrect = normalized === correctAnswer.toLowerCase();
        if (isCorrect) {
          console.log('Correct!');
        } else {
          console.log(`Not quite—the correct answer is ${correctAnswer.toUpperCase()}.`);
        }
        
        if (specialMessage && isCorrect) {
          console.log(specialMessage);
        }
        
        resolve({ status: isCorrect ? 'correct' : 'incorrect', answer: normalized });
      });
    }
    
    getAnswer();
  });
}

function finish(name, results) {
  const correct = results.filter(r => r.status === 'correct').length;
  const incorrect = results.filter(r => r.status === 'incorrect').length;
  const skipped = results.filter(r => r.status === 'skipped').length;
  const total = results.length;
  
  console.log('\n--- Summary ---');
  console.log(`Name: ${name}`);
  console.log(`Score: ${correct}/${total}`);
  console.log(`Correct: ${correct}  Incorrect: ${incorrect}  Skipped: ${skipped}`);
  
  if (correct === 3) {
    console.log('Perfect run—clean inputs and clear answers.');
  } else if (correct === 2) {
    console.log('Solid progress—review one concept and try again.');
  } else {
    console.log('Great practice—slow down, read each prompt, and replay.');
  }
  
  rl.close();
}

async function runQuiz() {
  rl.question('What\'s your name? ', async (nameInput) => {
    const name = nameInput.trim() || 'Friend';
    
    console.log('\nAnswers are A, B, or C. Press Enter to submit.\n');
    
    const results = [];
    
    // Question 1
    const q1 = await askQuestion(
      rl,
      'What do we call the text a program prints for the user?',
      'A) Output   B) Storage   C) Template',
      'A'
    );
    results.push(q1);
    
    // Question 2
    const q2 = await askQuestion(
      rl,
      'Why do we lowercase before comparing answers?',
      'A) Style choice   B) To avoid case mismatches   C) To make it slower',
      'B',
      'Lowercasing makes \'A\' and \'a\' equal—fair comparison.'
    );
    results.push(q2);
    
    // Question 3
    const q3 = await askQuestion(
      rl,
      'If you press Enter without typing anything, what should a friendly quiz do?',
      'A) Count it correct   B) Crash and stop   C) Ask again or mark it skipped',
      'C'
    );
    results.push(q3);
    
    finish(name, results);
  });
}

runQuiz();

