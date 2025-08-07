import React from 'react';
import ReactDOM from 'react-dom/client';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';


// Reveal sections on scroll
window.addEventListener('scroll', () => {
  document.querySelectorAll('.reveal').forEach(section => {
    const top = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (top < windowHeight - 50) {
      section.classList.add('active');
    }
  });
});


window.addEventListener('load', () => {
  const body = document.body;
  if (document.body.scrollHeight <= window.innerHeight) {
    body.classList.add('no-scroll');
  } else {
    body.classList.remove('no-scroll');
  }
});


// // Animate counters
// const animateCounters = () => {
//   document.querySelectorAll('.counter').forEach(counter => {
//     const update = () => {
//       const target = +counter.getAttribute('data-target');
//       const current = +counter.innerText.replace('%','').replace('+','');
//       const increment = Math.ceil(target / 50);
//       if (current < target) {
//         counter.innerText = `${current + increment}${counter.getAttribute('data-target').includes('%') ? '%' : '+'}`;
//         setTimeout(update, 40);
//       } else {
//         counter.innerText = `${target}${counter.getAttribute('data-target').includes('%') ? '%' : '+'}`;
//       }
//     };
//     update();
//   });
// };
// window.addEventListener('load', animateCounters);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />)
// root.render(
//   <Router>
//     <App />
//   </Router>
// );
