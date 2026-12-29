# Chandru Portfolio

Open a terminal in the repository root and run
`py server.py` on Windows or `python3 server.py` on macOS or Linux.
Use Python 3.9 or later. No packages are required.
Visit http://localhost:3000/ and press Ctrl+C in the terminal to stop.

## Editing
- havenly/index.html contains the homepage, project content and inline CSS and JS.
- havenly/portfolio.js controls services, reviews, transitions and contact submission.
- havenly/portfolio.css contains layout, colours and responsive styles.
- havenly/about.html, about.css and landing-base.css contain the personal story and styling.
- Images and fonts are in havenly. Keep the folder name unchanged.

## Contact
The form submits directly to Web3Forms, including when running locally.
The public form key in havenly/index.html identifies the recipient. Replace it
with your own before reusing this site. The legacy Python /api/contact route
is separate and unused by the form. Keep contact.sqlite private.

Before public deployment, replace illustrative project images and sample testimonials, review contact
details, and use production hosting with persistent storage, HTTPS and spam protection.
