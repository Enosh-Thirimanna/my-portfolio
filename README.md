Dilini Perera | Aspiring Systems Analyst

Live portfolio · Selected work · CV · LinkedIn

I’m an ICT undergraduate at the University of Vavuniya. I’m interested in the decisions behind an interface. For example, when a patient requests an appointment, who can confirm it, and what should each person see while it is pending? My portfolio shows how I turn questions like these into requirements, workflows and web applications.

This project was developed for TICT2252 — System Analysis and Design, Department of ICT, Faculty of Technological Studies, University of Vavuniya.

1. Explore the portfolio

Section

What you can do

About

Follow my approach to a hospital booking workflow, from understanding roles to connecting a form to a database.

Education

Select an academic milestone to see the institution, study period and course details.

Skills

Choose one of nine skills to see a practical example and the project where I applied it.

Professional learning

Preview, enlarge or download the English diploma and Python certificate.

Projects

Filter by framework, search by keyword and open a case study with screenshots and a source link.

CV

Preview the résumé, zoom in or download the original PDF.

Contact

Copy my email address, visit my profiles or prepare a draft in your email application.

2. Selected projects

Project

Problem and my contribution

Technologies

Campus Connect

Students needed one place to discover events and study groups. I mapped permissions and registration steps, helped design the database and contributed to implementation and testing.

Python, Flask, SQLite

Hospital Appointments

Manual scheduling made requests hard to track. I analysed patient and doctor roles, documented the process in UML and helped build the booking workflow.

Python, Flask, SQLite

Eventify

Organisers needed to connect registrations, bookings and tickets. I contributed to the user interface, REST APIs, authentication and database integration.

React, Node.js, Express, MySQL

Try the project search. Enter hospital to find the appointment system. Select React to see the empty state, then clear the filters to restore all three cards.

3. Education and credentials

I am pursuing a Bachelor of Information and Communication Technology (Honours) at the University of Vavuniya.

Credential

Institution

Date

Diploma in English Language and Literature

Aquinas College of Higher Studies, Sri Lanka

Awarded 6 June 2026

Python for Beginners

University of Moratuwa, Sri Lanka

Participation certificate issued 20 June 2026

The education timeline records the study period. The diploma records the award date. The Python certificate includes an issuer verification link.

4. System analysis and design

The main users are internship recruiters, technical interviewers and academic evaluators. The portfolio owner maintains the content in the repository.

SAD phase

Application to this project

Planning

Define a single place where a reviewer can assess qualifications, project work and contact options.

Analysis

Identify the visitor’s tasks, including finding relevant work, reviewing evidence and obtaining a CV.

Modelling

Represent visitor and owner actions in use cases. Trace the project search, including recovery from an empty result, in an activity diagram.

Design

Map the sections to navigation links and adapt desktop wireframes to a stacked mobile layout.

Implementation

Separate content, presentation and behaviour into HTML, CSS and JavaScript.

Testing

Record expected and actual results, reproduce a keyboard navigation issue and verify the correction.

Deployment

Publish the static files with GitHub Pages and check the public URL while signed out.

The use cases, activity diagram, site map and wireframes are documented in the accompanying SAD report.

5. Technology and interaction design

Layer

Implementation

Structure

Semantic HTML5, section anchors and native dialogs

Presentation

CSS custom properties, Grid, Flexbox, media queries and a navy, purple and cyan palette

Behaviour

Vanilla JavaScript, Canvas, IntersectionObserver, local storage and the Clipboard API

Media

WebP images, inline SVG graphics and a downloadable PDF

Hosting

GitHub Pages from the root of the main branch

The portfolio runs as a static site without a build step, database or application server. The frameworks listed under Selected projects belong to those individual applications.

The header highlights the active section. A compact menu serves smaller screens.

A canvas background and portrait ring respond to movement. Reduced-motion preferences limit decorative animation.

The light or dark theme persists when local storage is available.

The contact panel provides editable examples and an undo option. The visitor reviews and sends the draft through their own email client. If no client is configured, the address can be copied into webmail.

Keyboard and touch controls

Action

Control

Move between links and buttons

Tab or Shift + Tab

Focus project search

Slash (/) outside form fields and dialogs

Browse project screenshots

Left or right arrow, swipe, or Previous and Next

Close a dialog

Escape or the close button

6. Repository structure

Path

Responsibility

index.html

Page content, metadata, project cards, image references and dialogs

style.css

Layout, breakpoints, focus indicators, animation and colour themes

app.js

Navigation, filtering, galleries, credential viewers, CV controls and email drafts

assets/

Portrait, project screenshots, both credentials and the CV preview

assets/icons/

Nine skill illustrations

resume.pdf

Downloadable résumé

TESTING.md

Local test cases, results and improvements

evidence/

Screenshots supporting the recorded tests

7. Local preview

Download the repository ZIP and extract it, or clone the repository.

git clone https://github.com/tharushikanp/my-portfolio.git
cd my-portfolio

Open index.html directly for a quick preview. For local HTTP testing, run one of the following commands in the directory containing that file.

Windows with the Python launcher

py -m http.server 8000 --bind 127.0.0.1

macOS or Linux with Python 3

python3 -m http.server 8000 --bind 127.0.0.1

Visit the local site and press Ctrl+C in the terminal to stop the server. Python is optional and is used only for local preview.

8. Image performance

The hero portrait is preloaded. Images below the opening section and inside dialogs use native lazy loading and asynchronous decoding. Project images use WebP, with lossless encoding for the CV preview and several interface screenshots. The PDF and credential originals remain unchanged.

Measurement

Baseline

Optimised

Reduction

Referenced image set in the packaged assets folder

7,782,620 B

1,245,750 B

84.0%

Initial asset requests at 390 × 850

4,246,756 B

334,040 B

92.1%

Initial asset requests at 1366 × 850

4,246,756 B

383,592 B

91.0%

These are local Chromium 131 measurements. Each run used a fresh browser context and a local HTTP server. Before scrolling, the test summed Resource Timing encoded body sizes for requests under assets/. The figures measure bytes, not elapsed load time. Browser prefetch behaviour, cache state and network conditions affect live results.

9. Testing and improvements

The test record includes local checks and screenshots. A keyboard test revealed that the mobile menu stayed open when focus moved to the theme button. The focus handler now closes the menu when focus leaves the navigation and toggle.

Before the fix · After the fix · Diploma card · Mobile diploma viewer

The optimised package was checked in Chromium at 320, 390, 768, 1024 and 1366 CSS pixels. The checks covered page width, internal anchors, diploma download integrity, independent certificate zoom, search reset and project galleries. Additional checks at 390 and 1366 pixels covered image decoding, CV zoom and theme persistence. Physical-device and public-site checks should be recorded separately.

10. Deployment and maintenance

Keep index.html, style.css, app.js, resume.pdf and the asset directories at the repository root on main.

In Settings → Pages, select Deploy from a branch, then main and / (root). Save the configuration.

Check the deployment run in Actions and open the published portfolio in a signed-out browser.

Check the portrait, all project galleries, certificate downloads, external links and the CV after each release.

Use relative paths and preserve filename case. When replacing the CV, update both resume.pdf and assets/resume-preview.webp. Keep the Python skill icon in assets/icons/ separate from the certificate in assets/. Check permission to publish personal details and third-party materials before adding files.

11. Author and credits

Dilini Perera
ICT Undergraduate · Faculty of Technological Studies · University of Vavuniya
Email · LinkedIn · GitHub

The portrait, CV, credentials, skill images and project materials were supplied for this portfolio. The Eventify sign-in view was captured from the linked project frontend. Credential images identify their issuing institutions. OpenAI ChatGPT assisted with implementation, documentation and automated local testing.

© 2026 Dilini Perera
