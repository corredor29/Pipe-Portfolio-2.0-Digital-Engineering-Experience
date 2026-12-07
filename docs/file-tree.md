# Árbol real de archivos

Generado a partir del checkout de la fase 1. Se omiten dependencias, Git, builds, reportes regenerables y el entorno local ignorado.

```text
├── .env.example
├── .github/
│   └── workflows/
│       └── ci.yml
├── .gitignore
├── .nvmrc
├── .prettierignore
├── .prettierrc
├── README.md
├── archive/
│   ├── local-v1/
│   │   ├── .gitignore
│   │   ├── README.md
│   │   ├── eslint.config.js
│   │   ├── index.html
│   │   ├── package-lock.json
│   │   ├── package.json
│   │   ├── postcss.config.js
│   │   ├── public/
│   │   │   ├── HojaDeVida_FelipeCorreder.pdf
│   │   │   ├── favicon.svg
│   │   │   └── icons.svg
│   │   ├── src/
│   │   │   ├── App.css
│   │   │   ├── App.jsx
│   │   │   ├── assets/
│   │   │   │   ├── JavaScript.png
│   │   │   │   ├── RinconCarmen.png
│   │   │   │   ├── Tailwind.png
│   │   │   │   ├── autotaller.png
│   │   │   │   ├── bet.jpg
│   │   │   │   ├── cogollo.png
│   │   │   │   ├── coleccion.jpg
│   │   │   │   ├── csharp.png
│   │   │   │   ├── dilan.jpg
│   │   │   │   ├── dotnet.png
│   │   │   │   ├── felipe-glasses-cutout-hero.png
│   │   │   │   ├── git.webp
│   │   │   │   ├── github.png
│   │   │   │   ├── heili.jpeg
│   │   │   │   ├── hero.png
│   │   │   │   ├── html-css.png
│   │   │   │   ├── luxtime.png
│   │   │   │   ├── mysql.png
│   │   │   │   ├── mysql_cropped.png
│   │   │   │   ├── n8n.png
│   │   │   │   ├── nexusodonto.png
│   │   │   │   ├── node.png
│   │   │   │   ├── node.svg
│   │   │   │   ├── panelita.png
│   │   │   │   ├── php.png
│   │   │   │   ├── portada.jpeg
│   │   │   │   ├── portada1-cutout.png
│   │   │   │   ├── portada1.jpeg
│   │   │   │   ├── python.png
│   │   │   │   ├── pythonfastapi.webp
│   │   │   │   ├── react.jpg
│   │   │   │   ├── react.png
│   │   │   │   ├── react.svg
│   │   │   │   ├── sebas.png
│   │   │   │   ├── smartinventory.png
│   │   │   │   ├── tomas.png
│   │   │   │   ├── vite.svg
│   │   │   │   └── wen.jpg
│   │   │   ├── components/
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── LanguageToggle.jsx
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── ScrollStage.jsx
│   │   │   │   ├── StarBackground.jsx
│   │   │   │   └── curtain.js
│   │   │   ├── context/
│   │   │   │   ├── LanguageContext.jsx
│   │   │   │   ├── LanguageContextObj.js
│   │   │   │   ├── translations.js
│   │   │   │   └── useLang.js
│   │   │   ├── index.css
│   │   │   ├── main.jsx
│   │   │   └── sections/
│   │   │       ├── AboutMe.jsx
│   │   │       ├── Contact.jsx
│   │   │       ├── Hero.jsx
│   │   │       ├── Projects.jsx
│   │   │       ├── Recommendations.jsx
│   │   │       └── skills.jsx
│   │   ├── tailwind.config.js
│   │   └── vite.config.js
│   └── portfolio-v1/
│       ├── .gitignore
│       ├── README.md
│       ├── eslint.config.js
│       ├── index.html
│       ├── package-lock.json
│       ├── package.json
│       ├── postcss.config.js
│       ├── public/
│       │   ├── HojaDeVida_FelipeCorreder.pdf
│       │   ├── favicon.svg
│       │   └── icons.svg
│       ├── src/
│       │   ├── App.css
│       │   ├── App.jsx
│       │   ├── assets/
│       │   │   ├── JavaScript.png
│       │   │   ├── RinconCarmen.png
│       │   │   ├── Tailwind.png
│       │   │   ├── autotaller.png
│       │   │   ├── bet.jpg
│       │   │   ├── cogollo.png
│       │   │   ├── coleccion.jpg
│       │   │   ├── csharp.png
│       │   │   ├── dilan.jpg
│       │   │   ├── dotnet.png
│       │   │   ├── felipe-glasses-cutout-hero.png
│       │   │   ├── git.webp
│       │   │   ├── github.png
│       │   │   ├── heili.jpeg
│       │   │   ├── hero.png
│       │   │   ├── html-css.png
│       │   │   ├── luxtime.png
│       │   │   ├── mysql.png
│       │   │   ├── mysql_cropped.png
│       │   │   ├── n8n.png
│       │   │   ├── nexusodonto.png
│       │   │   ├── node.png
│       │   │   ├── node.svg
│       │   │   ├── panelita.png
│       │   │   ├── php.png
│       │   │   ├── portada.jpeg
│       │   │   ├── portada1-cutout.png
│       │   │   ├── portada1.jpeg
│       │   │   ├── python.png
│       │   │   ├── pythonfastapi.webp
│       │   │   ├── react.jpg
│       │   │   ├── react.png
│       │   │   ├── react.svg
│       │   │   ├── sebas.png
│       │   │   ├── smartinventory.png
│       │   │   ├── tomas.png
│       │   │   ├── vite.svg
│       │   │   └── wen.jpg
│       │   ├── components/
│       │   │   ├── Footer.jsx
│       │   │   ├── LanguageToggle.jsx
│       │   │   ├── Navbar.jsx
│       │   │   ├── ScrollStage.jsx
│       │   │   ├── StarBackground.jsx
│       │   │   └── curtain.js
│       │   ├── context/
│       │   │   ├── LanguageContext.jsx
│       │   │   ├── LanguageContextObj.js
│       │   │   ├── translations.js
│       │   │   └── useLang.js
│       │   ├── index.css
│       │   ├── main.jsx
│       │   └── sections/
│       │       ├── AboutMe.jsx
│       │       ├── Contact.jsx
│       │       ├── Hero.jsx
│       │       ├── Projects.jsx
│       │       ├── Recommendations.jsx
│       │       └── skills.jsx
│       ├── tailwind.config.js
│       └── vite.config.js
├── docs/
│   ├── architecture.md
│   ├── assets-inventory.json
│   ├── audit.md
│   ├── design-system.md
│   ├── file-tree.md
│   ├── local-differences.json
│   ├── phase-1-report.md
│   ├── roadmap.md
│   └── screenshots/
│       ├── projects-1024.png
│       ├── projects-1280.png
│       ├── projects-1440.png
│       ├── projects-1920.png
│       ├── projects-2560.png
│       ├── projects-320.png
│       ├── projects-375.png
│       ├── projects-390.png
│       ├── projects-430.png
│       └── projects-768.png
├── eslint.config.js
├── index.html
├── netlify.toml
├── package-lock.json
├── package.json
├── playwright.config.ts
├── public/
│   ├── documents/
│   │   └── HojaDeVida_FelipeCorreder.pdf
│   ├── favicon.svg
│   └── robots.txt
├── scripts/
│   └── sitemap.ts
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── config/
│   │   │   ├── env.config.ts
│   │   │   └── site.config.ts
│   │   ├── providers/
│   │   │   └── AppProviders.tsx
│   │   └── router/
│   │       ├── RouteErrorBoundary.tsx
│   │       ├── index.tsx
│   │       └── routes.ts
│   ├── assets/
│   │   ├── images/
│   │   │   ├── JavaScript.png
│   │   │   ├── Tailwind.png
│   │   │   ├── cogollo.png
│   │   │   ├── csharp.png
│   │   │   ├── dilan.jpg
│   │   │   ├── dotnet.png
│   │   │   ├── felipe-glasses-cutout-hero.png
│   │   │   ├── git.webp
│   │   │   ├── github.png
│   │   │   ├── heili.jpeg
│   │   │   ├── hero.png
│   │   │   ├── html-css.png
│   │   │   ├── mysql.png
│   │   │   ├── mysql_cropped.png
│   │   │   ├── node.png
│   │   │   ├── node.svg
│   │   │   ├── panelita.png
│   │   │   ├── php.png
│   │   │   ├── portada.jpeg
│   │   │   ├── portada1-cutout.png
│   │   │   ├── portada1.jpeg
│   │   │   ├── python.png
│   │   │   ├── react.jpg
│   │   │   ├── react.png
│   │   │   ├── react.svg
│   │   │   ├── sebas.png
│   │   │   ├── tomas.png
│   │   │   ├── vite.svg
│   │   │   └── wen.jpg
│   │   └── projects/
│   │       ├── RinconCarmen.png
│   │       ├── autotaller.png
│   │       ├── bet.jpg
│   │       ├── coleccion.jpg
│   │       ├── luxtime.png
│   │       ├── n8n.png
│   │       ├── nexusodonto.png
│   │       ├── pythonfastapi.webp
│   │       └── smartinventory.png
│   ├── features/
│   │   ├── about/
│   │   │   └── index.tsx
│   │   ├── contact/
│   │   │   ├── components/
│   │   │   │   └── ContactForm.tsx
│   │   │   ├── index.ts
│   │   │   ├── lib/
│   │   │   │   └── web3forms.ts
│   │   │   ├── tests/
│   │   │   │   └── contact.test.tsx
│   │   │   └── types/
│   │   │       └── contact.types.ts
│   │   ├── education/
│   │   │   └── index.ts
│   │   ├── experience/
│   │   │   └── index.ts
│   │   ├── home/
│   │   │   └── index.tsx
│   │   ├── projects/
│   │   │   ├── components/
│   │   │   │   ├── ProjectCard.tsx
│   │   │   │   ├── ProjectDetail.tsx
│   │   │   │   └── ProjectGallery.tsx
│   │   │   ├── data/
│   │   │   │   └── projects.data.ts
│   │   │   ├── index.ts
│   │   │   ├── tests/
│   │   │   │   └── projects.test.ts
│   │   │   └── types/
│   │   │       └── project.types.ts
│   │   ├── resume/
│   │   │   └── index.tsx
│   │   ├── skills/
│   │   │   ├── data/
│   │   │   │   └── skills.json
│   │   │   └── index.tsx
│   │   └── testimonials/
│   │       ├── data/
│   │       │   └── testimonials.json
│   │       └── index.tsx
│   ├── i18n/
│   │   ├── index.ts
│   │   └── locales/
│   │       ├── en/
│   │       │   ├── about.json
│   │       │   ├── common.json
│   │       │   ├── contact.json
│   │       │   ├── education.json
│   │       │   ├── experience.json
│   │       │   ├── home.json
│   │       │   ├── navigation.json
│   │       │   ├── projects.json
│   │       │   ├── skills.json
│   │       │   └── testimonials.json
│   │       └── es/
│   │           ├── about.json
│   │           ├── common.json
│   │           ├── contact.json
│   │           ├── education.json
│   │           ├── experience.json
│   │           ├── home.json
│   │           ├── navigation.json
│   │           ├── projects.json
│   │           ├── skills.json
│   │           └── testimonials.json
│   ├── layouts/
│   │   └── MainLayout.tsx
│   ├── main.tsx
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── Page.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   └── ProjectsPage.tsx
│   ├── shared/
│   │   ├── animations/
│   │   │   ├── components/
│   │   │   │   ├── PageTransition.tsx
│   │   │   │   ├── Reveal.tsx
│   │   │   │   └── Stagger.tsx
│   │   │   ├── presets.ts
│   │   │   └── transitions.ts
│   │   ├── components/
│   │   │   ├── feedback/
│   │   │   │   ├── ErrorBoundary.tsx
│   │   │   │   ├── Skeleton.tsx
│   │   │   │   └── Spinner.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Container.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   ├── Section.tsx
│   │   │   │   └── SectionHeading.tsx
│   │   │   ├── navigation/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   └── SkipLink.tsx
│   │   │   ├── seo/
│   │   │   │   └── SEO.tsx
│   │   │   └── ui/
│   │   │       ├── Button.tsx
│   │   │       ├── IconButton.tsx
│   │   │       ├── TextLink.tsx
│   │   │       └── VisuallyHidden.tsx
│   │   ├── lib/
│   │   │   └── images.ts
│   │   └── types/
│   │       └── content.ts
│   ├── styles/
│   │   ├── animations.css
│   │   ├── globals.css
│   │   ├── tokens.css
│   │   └── typography.css
│   └── vite-env.d.ts
├── tests/
│   ├── application.test.tsx
│   ├── components.test.tsx
│   ├── e2e/
│   │   └── portfolio.spec.ts
│   └── setup/
│       └── setup.ts
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```
