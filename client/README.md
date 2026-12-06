# Ida-Sofie Karlsson – Portfolio

A responsive personal portfolio website, built with React. It presents my skills, education, work experience and projects as a junior web developer with a background in administration.

**Live site:** https://polite-ground-0b2704910.5.azurestaticapps.net/
**Domain** https://www.idasofiekarlsson.se/
**IT CV:** https://idasofiekarlsson.github.io/CV-IT

## Pages

| Page | Path | Content |
| --- | --- | --- |
| Home | `/` | Introduction with name, title and links |
| About me | `/about` | Background and strengths from my administrative career |
| Portfolio | `/portfolio` | Project cards with a details window for each project |
| Skills and education | `/skills-education` | Skills grouped by area, and a timeline of education |
| Work experience | `/work-experience` | Timeline of previous roles |

The navigation bar, the contact section and the footer are shown on every page.

## Features

- Fully responsive layout for mobile, tablet and desktop (mobile first, with a hamburger menu on small screens)
- Project grid that works for any number of projects: 1 column on mobile, 2 on tablet and 3 on desktop
- Projects are stored as data, so a new project is added by editing one file
- Details window for each project, with keyboard support (Esc closes it)
- Reusable components for the page headings, timelines, project cards and the contact section
- Colours and fonts defined once as CSS variables
- Accessible markup: semantic HTML, keyboard focus styles and labelled buttons

## Technologies

- [React](https://react.dev/) 19
- [React Router](https://reactrouter.com/) 7 for navigation between pages
- [Vite](https://vite.dev/) for development and building
- Plain CSS with CSS variables, grid and flexbox (no CSS framework)
- ESLint
- [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/) with GitHub Actions for deployment

Fonts from Google Fonts: Fira Sans (headings), Montserrat (body text) and Agrave Pro (small labels).

## Project structure

```
client/
├── public/
│   ├── favicon.svg                 Site icon
│   └── staticwebapp.config.json    Makes page refreshes work on Azure
├── src/
│   ├── assets/                     Images and screenshots
│   ├── Components/                 Reusable components (Navbar, Footer, Contact, Header,
│   │                               Profile, Timeline, ProjectProfile, PopupProject)
│   ├── Pages/                      One file for each page
│   ├── Styles/                     One CSS file for each component or page group
│   ├── data/
│   │   ├── links.js                Contact details and external links
│   │   └── projects.js             The list of projects shown on the Portfolio page
│   ├── App.jsx                     Routes and page layout
│   ├── main.jsx                    Entry point
│   └── index.css                   Global styles, colours and fonts
└── index.html
```

## Getting started

You need [Node.js](https://nodejs.org/) installed.

```bash
# Clone the repository
git clone https://github.com/IdaSofieKarlsson/PortfolioSiteReact
cd PortfolioSiteReact/client

# Install dependencies
npm install

# Start the development server (usually http://localhost:5173)
npm run dev
```

Other commands:

```bash
npm run build     # Create a production build in the dist folder
npm run preview   # Preview the production build locally
npm run lint      # Check the code with ESLint
```

## Adding a project

All projects are listed in `client/src/data/projects.js`, newest first.

1. Put the screenshot in `client/src/assets/` and import it at the top of the file.
2. Copy one of the project objects in the list and change the values (title, description, technologies, GitHub link, optional live demo link, images and details).
3. Save. The new card appears on the Portfolio page automatically.

## Deployment

The site is deployed to Azure Static Web Apps. Every push to the `main` branch builds and publishes the site through a GitHub Actions workflow.

Build settings:

| Setting | Value |
| --- | --- |
| App location | `/client` |
| Api location | (empty) |
| Output location | `dist` |

Because the site uses client-side routing, `client/public/staticwebapp.config.json` redirects unknown paths to `index.html`. Without it, reloading a page such as `/portfolio` would give a 404 error.

## Author

**Ida-Sofie Karlsson** – junior web developer (frontend, backend and fullstack)

- GitHub: [IdaSofieKarlsson](https://github.com/IdaSofieKarlsson)
- LinkedIn: [idasofiekarlsson](https://www.linkedin.com/in/idasofiekarlsson)


## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
