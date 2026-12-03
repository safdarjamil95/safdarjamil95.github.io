# Safdar Jamil, Ph.D. Portfolio

Academic and industry portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Project structure

```text
.
├── .github/workflows/deploy.yml
├── assets/                     Photo and downloadable PDFs
├── cv/index.html               CV page entry point
├── publications/index.html     Publications page entry point
├── research/index.html         Research page entry point
├── index.html                  Homepage entry point
├── src/components/             Shared layout and presentation
├── src/data/                   Profile, research, and publication content
├── src/App.tsx                 Homepage
├── src/CvPage.tsx              CV and résumé page
└── vite.config.ts              Multi-page build
```

## Local development

Use Node.js 24 and npm.

```bash
npm ci
npm run dev
```

To build and preview the production site locally:

```bash
npm run build
npm run preview
```

If Vite's default configuration loader encounters an access error in a restricted Windows environment, use `npm run build -- --configLoader runner` and `npm run preview -- --configLoader runner`.

## GitHub Pages

The intended production address is [safdarjamil95.github.io](https://safdarjamil95.github.io/). In the repository's **Settings → Pages**, select **GitHub Actions** as the publishing source. Pushes to `main` install the locked dependencies, build the site, and publish `dist` after a successful build. The same workflow can be started from the repository's **Actions** tab.

Check the workflow's **build** and **deploy** jobs if an update does not appear. Keep local dependencies and build output out of commits.

## Updating content

- Edit `src/data/profile.ts` for the biography, professional links, education, and skills.
- Edit `src/data/activities.ts` for news and academic service.
- Edit `src/data/experience.ts`, `src/data/projects.ts`, or `src/data/publications.ts` for the corresponding records.
- The homepage portrait is imported by `src/components/Hero.tsx`.

## Updating the CV and résumé

Replace the public PDF at its existing path to keep bookmarked download URLs working.

- Academic CV: `assets/pdf/Safdar_Jamil_Academic_CV.pdf`
- Industry Résumé: `assets/pdf/Safdar_Jamil_Industry_Resume.pdf`

Update the corresponding ISO date in `src/data/cvDocuments.ts`, then rebuild. Use the supplied PDFs as-is and keep private working copies outside the public asset paths. The build omits the download link for any missing PDF. The dedicated page is available at `/cv/`.
