# OSS Maintainer Board

OSS Maintainer Board is a small React app for organizing open-source
maintenance work. It helps maintainers track public project readiness, issue
triage, pull request review, release planning, and AI-assisted maintenance
workflows.

The project is intentionally compact so beginners can inspect the structure,
run it locally, and understand how a public repository can be prepared for real
maintenance.

## Features

- Project profile form for a public repository
- Maintainer checklist for README, license, contribution flow, issues, reviews,
  and releases
- OpenAI Codex for Open Source application draft
- Local browser storage so progress is saved on the same device
- Copy-to-clipboard draft export

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
.
├── index.html
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── package.json
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
├── GITHUB_DESCRIPTION.md
└── OPENAI_APPLICATION_DRAFT.md
```

## Maintenance Goals

This repository is designed to be actively maintained as a practical example of
an open-source project workflow. Planned improvements include:

- Issue templates for bugs and feature requests
- Release note templates
- Accessibility improvements
- Optional AI-assisted issue triage examples
- More export formats for maintainer reports
- GitHub Pages or Vercel deployment

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before
opening an issue or pull request.

## License

MIT License. See [LICENSE](LICENSE).
