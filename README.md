# Osumare Landing Page

Responsive React landing page recreated from the supplied Figma screenshots.

## Tech stack
- React 18
- Vite
- CSS3
- Lucide React icons

## Run locally
1. Install Node.js (LTS).
2. Extract this project folder.
3. Open the folder in VS Code.
4. Open the terminal in VS Code and run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
osumare-landing-page/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

## Notes
- The FAQ accordion and testimonial navigation work on the front end.
- The contact form validates the required fields in the browser. It currently displays a confirmation message; connect it to an approved backend or form service to receive real submissions.
- Illustrations are built with CSS and simple shapes so the project does not depend on large external image downloads.
- Review the text and illustration details against the original Figma file before final submission. Replace any placeholder visual content with original exported Figma assets if available.
