# Md. Saiful portfolio

Next.js (App Router), React and TypeScript. Plain CSS, no UI library.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

For production:

```bash
npm run build
npm start
```

## What to edit

| To change                          | File                             |
| ---------------------------------- | -------------------------------- |
| Name, email, resume, page title    | `data/site.ts`                   |
| Projects page and large home cards | `data/projects.ts`               |
| Jobs and dates                     | `data/jobs.ts`                   |
| Tools and what they are used for   | `data/tools.ts`                  |
| Questions and answers              | `data/faq.ts`, `data/answers.ts` |
| Project steps                      | `data/process.ts`                |
| Code beside the video              | `data/scenes.ts`                 |
| Colours                            | `styles/base.css` (`:root`)      |
| Resume, video, images, logos       | `public/`                        |

The site follows the visitor's light or dark setting.

## Folders

- `app/` pages: `/` and `/projects`
- `components/` one file per section, with demos in `services/` and `process/`
- `styles/` one CSS file per section, loaded in order in `app/layout.tsx`
- `lib/` shared hooks

The product screens in `public/images` and `public/demo.mp4` are illustrations with
sample data. Replace them with real screenshots under the same file names.

Tool logos come from Devicon and Simple Icons and belong to their owners. The fonts
Geist, Inter and JetBrains Mono are under the SIL Open Font License.
