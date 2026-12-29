![Portfolio — Personal portfolio with project case studies and client testimonials. Cloudflare Pages serves the static site from portfolio-final.](docs/project-cover.svg)

[Open the live portfolio](https://chandramohanr.pages.dev/) · [Browse the deployed source](https://github.com/ChandraMohan1012/Portfolio/tree/portfolio-final/havenly) · [LinkedIn](https://www.linkedin.com/in/info-chandramohan/)

I’m Chandra Mohan R, a software engineer based in Gobichettipalayam, India. My portfolio brings together client work, independent projects and research. Explore [Kanakkan](https://chandramohanr.pages.dev/projects/kanakkan/) for offline budgeting or [SoilMate](https://chandramohanr.pages.dev/projects/soilmate/) for crop recommendations.

## Which version should I run?

| Branch | What it contains |
| --- | --- |
| `portfolio-final` | The live Cloudflare Pages site. Static HTML, CSS and JavaScript live in `havenly/`. |
| `main` | The Next.js 14 version with TypeScript and Tailwind CSS. This README lives here. |

## Preview the live version locally

With Git and Python 3 installed, run the following in a new directory.

~~~bash
git clone --branch portfolio-final https://github.com/ChandraMohan1012/Portfolio.git
cd Portfolio
python -m http.server 8000 --bind 127.0.0.1 --directory havenly
~~~

Open http://localhost:8000 and follow a project link to check the detail pages. Cloudflare Pages publishes the contents of `havenly/` without a compilation step.

## Run the Next.js version

Use a separate checkout with Node.js and npm.

~~~bash
git clone --branch main https://github.com/ChandraMohan1012/Portfolio.git portfolio-next
cd portfolio-next
npm ci
npm run dev
~~~

Open http://localhost:3000. Start with [the home page](src/app/page.tsx) and [section components](src/components). Run `npm run build` followed by `npm start` to preview a production build.

## Usage

This is a personal portfolio. Feel free to use it as inspiration for your own site.
