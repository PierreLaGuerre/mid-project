# Circle Agency Website

A responsive multi-page agency website built with semantic HTML, modern CSS and vanilla JavaScript.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](styles/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111)](scripts/main.js)
[![GitHub Pages](https://img.shields.io/badge/Demo-GitHub%20Pages-222?style=flat-square&logo=github)](https://pierrelaguerre.github.io/circle-agency-website/)

## Live Demo

[View the website on GitHub Pages](https://pierrelaguerre.github.io/circle-agency-website/)

## Preview

| Desktop | Mobile |
|---|---|
| ![Circle Agency desktop home page](docs/screenshots/desktop-home.png) | ![Circle Agency mobile home page](docs/screenshots/mobile-home.png) |

## About The Project

This individual project was completed during the Ironhack Frontend Development Bootcamp. The goal was to implement a supplied agency design brief from scratch while practicing responsive layouts, multi-page navigation, DOM interactions and client-side form validation.

The original visual direction and assets were preserved. The implementation was later refactored to improve semantic HTML, accessibility, responsive behavior and code maintainability without introducing a framework or build step.

## Features

- Responsive home, project detail and contact pages.
- Reusable project and service card components in CSS.
- Mobile navigation with keyboard and ARIA support.
- Local project data rendered from URL parameters with vanilla JavaScript.
- Newsletter and contact form validation with accessible status messages.
- Fluid layouts for mobile, tablet and desktop viewports.
- Visible focus states and semantic page landmarks.

## Tech Stack

- HTML5
- CSS3 with custom properties, Grid and Flexbox
- Vanilla JavaScript (ES6+)
- GitHub Pages

No frameworks, external libraries or build tools are required.

## Project Structure

```text
circle-agency-website/
|-- images/
|-- scripts/
|   `-- main.js
|-- styles/
|   |-- tokens.css
|   |-- base.css
|   |-- components.css
|   `-- pages.css
|-- docs/
|   `-- screenshots/
|-- index.html
|-- project.html
`-- contact-us.html
```

## Run Locally

Clone the repository and open `index.html` directly in a browser:

```bash
git clone https://github.com/PierreLaGuerre/circle-agency-website.git
cd circle-agency-website
```

For a local HTTP server, you can also run:

```bash
npx serve .
```

## What I Practiced

- Translating a design brief into responsive HTML and CSS.
- Building reusable visual patterns without a CSS framework.
- Progressive enhancement with guarded JavaScript initializers.
- Accessible navigation and form feedback.
- Refactoring repeated styles into a maintainable architecture.

## Notes

The contact and newsletter forms are frontend demonstrations. They validate input locally and do not send data to a backend service.
