const inquirer = require('inquirer');

const questions = [
  {
    type: 'input',
    name: 'name',
    message: 'What is your name?'
  },
  {
    type: 'number',
    name: 'age',
    message: 'How old are you?'
  },
  {
    type: 'confirm',
    name: 'student',
    message: 'Are you a student?'
  },
  {
    type: 'list',
    name: 'color',
    message: 'Choose your favorite color:',
    choices: ['Red', 'Green', 'Blue']
  },
  {
    type: 'checkbox',
    name: 'hobbies',
    message: 'Select your hobbies:',
    choices: ['Reading', 'Coding', 'Gaming', 'Sports']
  },
  {
    type: 'password',
    name: 'secret',
    message: 'Enter a secret password:'
  }
];

inquirer.prompt(questions).then(answers => {
  console.log('\nYour answers:');
  console.log(answers);
});
