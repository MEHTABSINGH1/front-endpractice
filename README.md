# TrailForge: Front-end Performance and SEO Lab

A small Next.js (App Router) store that **works, but is slow and badly set up for search**. Your job is to fix it and prove the fix with screenshots.

## Run it

You need Node.js 20 or newer and Google Chrome.

```bash
npm install
npm run build
npm start
```

Open http://localhost:3000. Use `npm run build` + `npm start` (not `npm run dev`) for every measurement. After you change code, stop the server, build again and start again.

## Pages

| Route | File |
|---|---|
| `/` | `app/page.jsx` |
| `/products/[slug]` | `app/products/[slug]/page.jsx` |
| `/dashboard` | `app/dashboard/page.jsx`, `components/ReportSection.jsx` |
| `/about` | `app/about/page.jsx` |

The tasks and marks are in the **File Upload** section of your test. Read all five before you change anything: some "before" screenshots cannot be taken afterwards.

Submit screenshots or a PDF in the test platform. Do not open a pull request.

## No AI tools

Using GitHub Copilot, ChatGPT or any other AI tool during the test is malpractice. Open **this folder** in VS Code: its settings turn Copilot off. Do not turn it back on.
