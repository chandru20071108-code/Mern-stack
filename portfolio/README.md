# Chandru S – Portfolio

React + Vite portfolio (Captain America theme).

    npm install
    npm run dev      # local dev server
    npm run build    # production build in dist/

- **Resume:** drop your PDF at `public/resume.pdf`. Until then the navbar shows a disabled "Resume coming soon" button; once the file exists, it automatically becomes "Download Resume".
- **GitHub buttons:** set `repoUrl` for a project in `src/data/projects.js` and its GitHub button appears.
- **Contact form:** frontend-only. It validates input and opens the visitor's email app (mailto). Connect a service such as Formspree or EmailJS to send directly.

## Pages and photo
- Pages: Home, About, Skills, Projects, Contact (React Router, hash URLs so it works on any static host). Each page change plays its own Marvel-style effect: shield throw, arc-reactor pulse, lightning, sparking portal, smash shockwave.
- **Photo:** save your picture as `public/images/photo.jpg`. Until then a "CS" monogram is shown.
