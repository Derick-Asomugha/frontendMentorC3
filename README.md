 Frontend Mentor - Mortgage repayment calculator solution

This is a solution to the [Mortgage repayment calculator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/mortgage-repayment-calculator-Galx1LXK73). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

---

## Overview

### The challenge

Users should be able to:

- Input mortgage information and see monthly repayment and total repayment amounts after submitting the form
- See form validation messages if any field is incomplete
- Complete the form only using their keyboard
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot.png)

_Add a screenshot of your solution here._

### Links

- Solution URL: [Add solution URL here]
- Live Site URL: [Add live site URL here]

---

## My process

### Built with

- Semantic HTML5
- Tailwind CSS
- Flexbox
- Mobile-first workflow
- React (useState, components)
- Next.js (App Router)
- TypeScript
- Frontend Mentor design system

---

### What I learned

While building this project, I strengthened my understanding of:

- Controlled form inputs in React
- Managing multiple form validation states
- Formatting user input dynamically (e.g. currency formatting)
- Lifting state up between components
- Conditional rendering based on application state
- Building reusable UI components in Next.js
- Styling complex layouts using Tailwind CSS

Example of dynamic formatting used in the project:

```js
const formattedAmount = mortgageAmount
  ? Number(mortgageAmount).toLocaleString()
  : "";
I also improved my ability to structure React components cleanly and separate concerns between logic and presentation.

Continued development
In future projects, I want to:

Improve my handling of complex form validation

Add animations using Framer Motion

Improve accessibility (ARIA labels, better keyboard navigation)

Optimize performance in Next.js applications

Explore better global state management patterns

Useful resources
React Documentation – Helped me understand controlled components and hooks clearly

Next.js Documentation – For routing, image optimization, and project structure

Tailwind CSS Docs – For rapid UI styling and responsive design

Frontend Mentor – For real-world project practice

Author
Name – Derick Asomugha

Frontend Mentor – @Derick-Asomugha

Twitter – @Nnamdiderek

GitHub – https://github.com/Derick-Asomugha

