# CS208 Full Stack Final Project - Downtown Donuts Application

- Name: Austin Mahon
- GitHub: [https:://github.com/austinmahon/14.01---Final-Project](https://github.com/austinmahon/14.01---Final-Project)
- Term: Fall 2026

## Project Description

This is my full-stack project. The application is built using Node.js, Express, Pug templates, and MariaDB. It includes a custom layout following the specified brand guidelines, online ordering links, and a server-validated customer comments system.

## Install the Database

To set up the database, run the `install_db.sh` script in the setup_scripts directory. This script will install MariaDB and start the server running. You only need to run this script once per Codespace.

```bash
./setup_scripts/install_db.sh
```

Use the following for questions that the script asks (IMPORTANT FOR PROJECT TO WORK):

- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Set the password to 12345 
- Remove anonymous users? [Y/n] Y
- Disallow root login remotely? [Y/n] Y
- Remove test database and access to it? [Y/n] Y
- Reload privilege tables now? [Y/n] Y

## Create the Database Tables

Create the initial tables by running the following command:

```bash
sudo mysql -u root -p < ./setup_scripts/create_comments_table.sql
```

## Install Dependencies

Install the required dependencies using npm:

```bash
npm install
```

## Run the Application

Start the application using the following command:

```bash
npm start
```

## Access the Application

On Codespaces, you can access the application by forwarding port 3000. Open the forwarded port in your browser to view the application.

## Design Decisions

1. **Cozy Brand Palette:** Applied the requested Dark Green (`#10291D`) for structural headers/footers and Saffron (`#F7C64A`) for interactive elements/dividers to have the cozy, modern family-owned aesthetic specified.
2. **Typography Separation:** Reserved `Italianno` strictly for branding headers and titles, while using `Montserrat` for body text and form elements for consistency.
3. **Minimalist UI:** Designed a clean layout with as little clutter as possible to make everything easily accessible and user-friendly.

## Edge Cases Handled

1. **Unreachable Server/API:** Implemented `try/catch` around client-side `fetch` calls, displaying an error banner rather than breaking the UI when the server is down.
2. **Whitespace-Only Submissions:** Has server-side `.trim()` validation on incoming comment fields to reject blank or whitespace-only entries with a 400 Bad Request response.
3. **Extremely Long Inputs:** Restricted character limits on both client inputs (`maxlength`) and server validation (50 chars for names, 500 for comments) to prevent overflow.
4. **Rapid Double-Clicks:** Automatically disabled the submit button and toggled its text to "Posting..." upon form submission to prevent duplicate comment creation.

## Challenges & Learnings

- **Relative Server-Side Timestamping**
  - *Challenge:* Generating human-friendly timestamps (e.g., "15 minutes ago") directly on the server.
  - *Solution:* Created a JavaScript helper function that calculates time differences in seconds against current UTC times and formats them dynamically.
- **Accessibility Compliance with Custom Components**
  - *Challenge:* Ensuring full keyboard-only navigability (`Tab`, `Enter`) across custom CSS cards and form controls.
  - *Solution:* Replaced wrappers with semantic HTML tags (`<nav>`, `<main>`, `<article>`, `<footer>`) and explicitly bound `<label>` tags to form inputs alongside custom `:focus` outlines.

## Citations

- MDN Web Docs - Accessibility & HTML Semantics: https://developer.mozilla.org/en-US/docs/Web/Accessibility
- MDN Web Docs - Using CSS Grid and Flexbox: https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout
- Gemini (Used for some code in comments.js): https://gemini.google.com