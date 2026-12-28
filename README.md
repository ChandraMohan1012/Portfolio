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
The Python development server listens on all network interfaces on port 3000.
Use a trusted network. Form submissions go to the messages table in contact.sqlite
next to server.py. Open the database with a SQLite viewer. Never publish this file.
There is no email forwarding. Opening the HTML alone will not run the contact API.

Before public deployment, replace illustrative project images and sample testimonials, review contact
details, and use production hosting with persistent storage, HTTPS and spam protection.
