# TaskFlow — Smart Project & Task Manager

**Final Web Development Internship Project (Week 6 — Git, GitHub & Final Responsive Website)**  
**Developer:** Avinaba Banerjee  
**Repository:** `https://github.com/avinababanerjee/taskflow-web-app`  
**Live Demo (GitHub Pages):** `https://avinababanerjee.github.io/taskflow-web-app/`

---

## Project Overview
TaskFlow is a responsive, interactive client-side project and task management web application built using **Semantic HTML5**, **Modern CSS3 (Box Model, Flexbox, CSS Grid, Media Queries)**, and **Vanilla JavaScript (ES6+)**. It enables users to organize project deliverables, monitor real-time completion progress, filter/sort tasks, and persist data locally in the browser.

## Key Features
- **Responsive Multi-Device Layout:** Adapts cleanly across desktop, tablet, and mobile viewports with a collapsible mobile navigation menu.
- **Full CRUD Operations:** Add, edit, toggle completion, and delete tasks dynamically with instant DOM updates.
- **Form Validation:** Prevents invalid submissions with clear inline error feedback.
- **Search, Filter & Sort:** Real-time keyword search, category/status filtering, and sorting by due date, priority, or title.
- **Live Productivity Dashboard:** Dynamic KPI counters and an animated progress bar.
- **Dark / Light Theme & LocalStorage:** Persists both task data and theme preferences across browser reloads.
- **JSON Export:** One-click export of all workspace tasks as a downloadable `.json` file.

## Folder Structure
```text
taskflow-web-app/
├── index.html
├── .gitignore
├── README.md
├── css/
│   └── style.css
├── js/
│   └── app.js
├── assets/
│   └── images/
│       ├── logo.svg
│       └── hero-graphic.svg
└── screenshots/
    ├── 01_desktop_view.png
    ├── 02_mobile_view.png
    └── 03_git_workflow_terminal.png
```

## Git Workflow & Deployment Summary
```bash
git init
git config user.name "Avinaba Banerjee"
git config user.email "ab2704@cse.agemc.ac.in"
git status
git add .
git commit -m "feat: initialize TaskFlow semantic HTML5 structure and SVG assets"
git commit -m "style: implement responsive CSS Grid, Flexbox, dark mode, and media queries"
git commit -m "feat: add JavaScript CRUD, form validation, search/filter, and localStorage"
git commit -m "docs: add README documentation and project screenshots"
git branch -M main
git remote add origin https://github.com/avinababanerjee/taskflow-web-app.git
git push -u origin main
```
Deployed via **GitHub Pages** (`Settings → Pages → Source: Deploy from branch → main / root`).
