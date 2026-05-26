# Recovered Todos App

This is a reconstructed version of the Todos webpage deployed at `https://saharsha.ccbp.tech/`.

The original source code was not available, so this project rebuilds the app from the visible webpage behavior and common CCBP Todo app structure.

## Features

- Add a new task
- Mark a task as completed
- Delete a task
- Save tasks to browser `localStorage`
- Restore saved tasks after page refresh
- Responsive layout using Bootstrap

## Project Structure

```text
saharsha-todos-recovered/
├── index.html
├── styles.css
├── script.js
├── README.md
└── .gitignore
```

## Run Locally

Open `index.html` directly in your browser, or use a local server:

```bash
python3 -m http.server 3000
```

Then open:

```text
http://localhost:3000
```

## Push to GitHub

Create a new GitHub repository first, then run:

```bash
git init
git add .
git commit -m "Recover todos app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY_NAME` with your actual GitHub username and repository name.

## Notes

- The recovered app is not guaranteed to be the exact original code.
- It is functionally rebuilt to match the deployed webpage.
- The app uses `localStorage`, so saved tasks are stored only in the user's browser.
