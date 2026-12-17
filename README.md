# Dilini Perera | Aspiring Systems Analyst

[Live portfolio](https://tharushikanp.github.io/my-portfolio/) · [GitHub profile](https://github.com/tharushikanp) · [LinkedIn](https://www.linkedin.com/in/dilini-tharushika-43618836a/)

I study Information and Communication Technology at the University of Vavuniya. This portfolio explains how I approach requirements, model workflows and contribute to web applications. Each case study connects a problem to my contribution, screenshots and source code.

## Explore the portfolio

- **Home and About** introduce my career goals and explain the hospital booking workflow.
- **Education and Skills** connect academic milestones and nine skills to practical examples.
- **Professional learning** includes two original credentials with separate zoom and download controls.
- **Projects** supports keyword search, framework filters and a reset option. Open a case study to browse its screenshots.
- **CV** includes a zoomable preview and the original PDF.
- **Contact** lets visitors copy my email address or compose a message in their own email application. The site does not send or store messages on a server.

## Selected work

| Project | Problem and contribution | Technologies |
| --- | --- | --- |
| [Campus Connect](https://github.com/tharushikanp/campus-connect) | Students needed one place to find events and study groups. I helped define permissions, registration steps and the database. | Python, Flask, SQLite |
| [Hospital Appointments](https://github.com/tharushikanp/hospital-appointment-system) | Manual scheduling made requests difficult to track. I modelled patient and doctor roles and contributed to the booking workflow. | Python, Flask, SQLite |
| [Eventify](https://github.com/tharushikanp/Eventify) | Organisers needed to connect registrations and tickets. I contributed to the interface, APIs, authentication and database integration. | React, Node.js, Express, MySQL |

## Education and credentials

| Credential | Institution | Award or issue date |
| --- | --- | --- |
| [Diploma in English Language and Literature](assets/aquinas-diploma.webp) | Aquinas College of Higher Studies, Sri Lanka | 6 June 2026 |
| [Python for Beginners participation certificate](assets/python.webp) | University of Moratuwa, Sri Lanka | 20 June 2026 |

The Aquinas education entry shows the study period. The diploma image records the award date. The Python credential has an [issuer verification page](https://open.uom.lk/lms/mod/customcert/verify_certificate.php?code=yBr7tDHnuP&qrcode=1).

## Run locally

Download the repository ZIP, extract it and open index.html. Keep the original directory structure. For a local HTTP preview on Windows with Python installed, open CMD in the folder containing index.html and run

```bat
py -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost](http://127.0.0.1:8000/) and stop the server with Ctrl+C. No database, package installation, API keys or build process are required.

## Implementation

| Path | Purpose |
| --- | --- |
| index.html | Semantic sections, project content, navigation and native dialogs |
| style.css | Responsive layout, navy and light themes, focus and reduced-motion rules |
| app.js | Menu, search, gallery gestures, credential viewers, saved theme and email draft |
| assets/ | Portrait, credentials, CV preview, skill icons and project images |
| resume.pdf | Downloadable CV |
| TESTING.md and evidence/ | Local test results, issue reproduction and screenshots |

## Accessibility and controls

Use Tab to move between controls and Escape to close a dialog. Press / outside text fields to focus project search. Use the arrow keys or swipe to move between project images. The theme choice is stored locally when supported. A copy fallback selects the email address when clipboard access is unavailable.

## Deployment and maintenance

The publishing target is the root of main on GitHub Pages. Keep index.html at the repository root and preserve filename case. After a deployment, check the Actions run, open the public site in a signed-out browser, and test the CV, both credentials, project links and contact controls. Record the browser, date, observed behaviour and any corrections separately from local tests.

When the CV changes, replace both resume.pdf and assets/resume-preview.png. Confirm permission to publish personal information, images and contact details. Keep project descriptions and repository links current.

## Credits

Portfolio materials, portrait, skill illustrations, project images and qualifications were supplied for Dilini Perera. The Eventify sign-in view was captured from the linked project frontend. The credentials belong to their respective issuers. OpenAI ChatGPT assisted with implementation, documentation and automated local testing.
