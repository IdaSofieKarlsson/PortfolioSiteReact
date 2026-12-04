// ---------------------------------------------------------------------------
// ALL YOUR PROJECTS LIVE HERE.
//
// To add a new project:
//   1. Put the screenshot(s) in src/assets/
//   2. Import them below
//   3. Copy one of the objects in the list and edit the values
//
// Put the NEWEST project FIRST. The Portfolio page shows the list in this
// order, so older projects end up further down the page.
//
// Fields:
//   id              unique text, used by React to keep track of each card
//   title           project name
//   description     one or two sentences shown on the card
//   tech            list of technologies, each one is shown as a small tag
//   repoUrl         link to the GitHub repository
//   liveUrl         link to the live demo ('' = no button is shown)
//   images          list of screenshots (the first one is the card image)
//   whatItDoes      shown in the details window
//   skills          shown in the details window
//   challenges      shown in the details window
//   isCollaboration true if you made it together with someone else
// ---------------------------------------------------------------------------

import console1 from '../assets/js-lesson-1-console.png';
import console5 from '../assets/js-lesson-5-console.png';
import console7 from '../assets/js-lesson-7-console.png';
import code1 from '../assets/js-lesson-1-code.png';
import code5 from '../assets/js-lesson-5-code.png';
import code7 from '../assets/js-lesson-7-code.png';
import portfolioSite from '../assets/portfolioSite.png';
import knappensYarnShop from '../assets/knappensYarnShop.png';
import cvIT from '../assets/cvIT.png';
import loketStaticWebsite from '../assets/loketStaticWebsite.png';


const projects = [
  {
    id: 'portfolio-site',
    title: 'Portfolio Site',
    description:
      'The portfolio site showcasing my projects.',
    tech: ['JavaScript', 'HTML', 'CSS', 'React'],
    repoUrl: 'https://github.com/IdaSofieKarlsson/PortfolioSiteReact',
    liveUrl: 'https://polite-ground-0b2704910.5.azurestaticapps.net/',
    images: [portfolioSite],
    whatItDoes: 'A personal portfolio website built with React to showcase my projects.',
    skills: 'React, JavaScript, HTML, CSS',
    challenges:
      'An important part of this project was learning how to structure a React application and manage component state.',
    isCollaboration: false,
  },
  {
    id: 'knappensYarnShop',
    title: 'Knappens Yarn Shop',
    description:
      'An online yarn shop project.',
    tech: ['JavaScript', 'HTML', 'CSS', 'React'],
    repoUrl: 'https://github.com/IdaSofieKarlsson/KnappensYarnStoreFrontend',
    liveUrl: 'https://ambitious-mushroom-0867f1f10.6.azurestaticapps.net/',
    images: [knappensYarnShop],
    whatItDoes: 'An online yarn shop where users can browse and purchase yarn products.',
    skills: 'JavaScript, HTML, CSS, React',
    challenges:
      'I will continue to improve this project by adding more features and enhancing the user experience.',
    isCollaboration: false,
  },
  {
    id: 'it-cv',
    title: 'IT CV',
    description:
      'A simple CV for IT purposes.',
    tech: ['HTML', 'CSS'],
    repoUrl: 'https://github.com/IdaSofieKarlsson/CV-IT',
    liveUrl: 'https://idasofiekarlsson.github.io/CV-IT/',
    images: [cvIT],
    whatItDoes: 'Shows my IT-related skills and experience in a structured CV format.',
    skills: 'HTML, CSS',
    challenges:
      'The challenge was to create a clean and professional layout using only HTML and CSS.',
    isCollaboration: false,
  },
  {
    id: 'loket-static-website',
    title: 'Loket Static Website',
    description:
      'A website for Loket, a static website project.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/IdaSofieKarlsson/loketStaticWebsite',
    liveUrl: 'https://idasofiekarlsson.github.io/loketStaticWebsite/',
    images: [loketStaticWebsite],
    whatItDoes: 'A static website for Loket, showcasing information and content.',
    skills: 'HTML, CSS, JavaScript',
    challenges:
      'The challenge was to create a visually appealing and functional static website.',
    isCollaboration: false,
  },
  {
    id: 'js-assignment07',
    title: 'JS-assignment07',
    description:
      'The first project on the actual website, a game where you practice to type fast.',
    tech: ['JavaScript', 'HTML'],
    repoUrl: 'https://github.com/IdaSofieKarlsson/Typing-game-master-js-assignment07',
    liveUrl: 'https://idasofiekarlsson.github.io/Typing-game-master-js-assignment07/',
    images: [console7, code7],
    whatItDoes: 'By use of the DOM, an interactive website.',
    skills: 'DOM',
    challenges:
      'This was fun to try out and it is deployed.',
    isCollaboration: false,
  },
  {
    id: 'js-assignment05',
    title: 'JS-assignment05',
    description: 'The introduction to objects in JavaScript, a very simple bank app.',
    tech: ['JavaScript'],
    repoUrl: 'https://github.com/IdaSofieKarlsson/js-assignment05',
    liveUrl: '',
    images: [console5, code5],
    whatItDoes:
      'The user can display account balance, withdraw money etc., and there is also a log-out function.',
    skills: 'Objects, variables and functions on objects',
    challenges: 'This was difficult, but very satisfying to solve.',
    isCollaboration: false,
  },
  {
    id: 'js-assignment01',
    title: 'JS-assignment01',
    description:
      'A very small, but significant first step: the very first project in any language must be to print "Hello, World".',
    tech: ['JavaScript'],
    repoUrl: 'https://github.com/IdaSofieKarlsson/JS-assignment01',
    liveUrl: '',
    images: [console1, code1],
    whatItDoes: 'Logs Hello World and performs basic arithmetic operations.',
    skills: 'Intro to JavaScript, variables and operators',
    challenges: 'An easy introduction, the challenge is mostly to not get terrified by JavaScript.',
    isCollaboration: false,
  },
];

export default projects;
