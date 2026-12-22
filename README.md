# WHMIS Field Guide

**Authentic assessment for construction safety officers.**

A WHMIS ticket shows that a worker passed a course. It doesn't show that they can read a damaged label, find the right safety data sheet, or choose the right protective equipment on a busy site. This guide helps a safety officer check what workers can do with real products, using the routines they already run.

**Live site:** https://whmis--lrnt524-field-guide.netlify.app (English and French)

## What it is

A static website with four training sections and a toolkit of interactive tools. It was built as a team project for LRNT 524 at Royal Roads University (December 2026).

| Part                  | What it does                                                                         |
| :-------------------- | :----------------------------------------------------------------------------------- |
| The guide             | Four short sections and the references, in order                                     |
| Pictograms            | The ten WHMIS pictograms, each opening to its meaning and hazard classes             |
| Labels                | A supplier label you can explore part by part                                        |
| Safety data sheets    | The 16 sections, plus a form that builds a one-page summary                          |
| Observation checklist | Score one worker on five steps as Meets, Coach or Retrain, then print or save a PDF  |
| Pick your proof       | Nine short checks, filtered by crew and time, with a plan you can build and print    |
| Scenario deck         | Eight cards to read aloud at a toolbox talk, and a form to write your own            |
| What changed on site? | Tick what changed and get a list of what to re-check                                 |
| Spot the hazards      | A drawing of a storage sea can with six problems to find, shuffled each game         |

Other features: search in both languages, light and dark display, a print view for every page, handouts with cut lines for pocket cards, a downloadable PDF of the whole guide, and "The research" buttons that keep citations out of the way until a reader wants them.

## Tech

- [Docusaurus](https://docusaurus.io/) 3, React 19, TypeScript, MDX
- English (en-CA) and French, using Docusaurus i18n
- Local search with `@easyops-cn/docusaurus-search-local`
- No server and no database. The site does not keep or send anything a visitor enters.
- Deployed on Netlify

## Run it locally

Needs Node.js 20 or later.

```bash
npm install
npm start
```

`npm start` shows the English site with live reload. To build and check both languages:

```bash
npm run build
npm run serve
```

The build fails on any broken link. `npm run typecheck` runs the TypeScript checks.

## Where things are

| Path              | What is in it                                             |
| :---------------- | :-------------------------------------------------------- |
| `docs/`           | The pages, in English (MDX)                               |
| `i18n/fr/`        | The French pages and interface text                       |
| `src/components/` | The interactive tools, one folder each                    |
| `src/data/`       | The content the tools read: cards, pictograms, references |
| `src/css/`        | Site-wide styles                                          |
| `src/theme/`      | Small overrides of Docusaurus theme components            |
| `static/`         | Images and the downloadable PDFs                          |

## Who did what

- **Craig Watson:** designed and built the site and its tools. Wrote "Know your learners", the Toolkit pages and the About page.
- **Kelly Haylock:** wrote "Plan the learning" and "Teach and practise", and designed the first versions of the interactive tools.
- **Ariel Castromayor and Ron Goerzen:** wrote "Check the learning" and the SMART steps.

The site was built with AI-assisted development (Claude). I directed the work and reviewed and tested every change, and the team checked all the content.

## Accessibility

Every English page was checked with WAVE on December 9, 2026, with no errors or contrast errors. It has not been tested with screen-reader users.

## Limits

- This is a student project. It is not affiliated with or endorsed by any government body or regulator.
- It has not yet been tested with site workers or piloted with trainers and crews.
- The French version was translated with AI and has not been checked by a fluent speaker.
- WHMIS requirements vary by province and territory. Check with your own regulator.

## Credits

WHMIS pictograms are from the WHMIS Pictograms Kit, Canadian Centre for Occupational Health and Safety (CCOHS), shown unaltered. Sources for each page are listed on the site's References page.

## About this repository

The commit history is the real history of the build. Before publishing, course files were removed from it and the author email on each commit was changed to a private GitHub address.

Written content © 2026 the authors. All rights reserved.