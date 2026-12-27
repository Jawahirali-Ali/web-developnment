# TaskFlow - Responsive Todo Application

A responsive Todo application built with semantic HTML5, CSS3 (Flexbox, Grid and media queries), and vanilla JavaScript.

## Features

- Add tasks using the form.
- Mark tasks as completed or active.
- Delete individual tasks.
- Filter the list by All, Active, and Completed.
- Clear all completed tasks.
- Persist tasks in the browser with `localStorage`.
- Responsive layout for mobile, tablet, and desktop screens.
- Accessible labels, button names, and live task-list updates.

## Project structure

```text
todo-application/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── evidence/
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open the `todo-application` folder in VS Code.
3. Open `index.html` in a browser, or run it with the VS Code Live Server extension.
4. Add and manage tasks. The browser stores the list locally.

No build tools or package installation are required.

## Git commands

```bash
git init
git add .
git commit -m "Initial semantic HTML structure"
git add css/styles.css
git commit -m "Add responsive styling"
git add js/app.js README.md
git commit -m "Add todo interactions and documentation"
```

## Publish to GitHub

Create a **public** repository named `todo-application` on GitHub (do not initialize it with a README, license, or .gitignore because this project already contains those files). Then run:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/todo-application.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. After pushing, copy the repository URL into your exercise document and capture a screenshot of the public repository page.
