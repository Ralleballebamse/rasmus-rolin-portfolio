# Rasmus Rolin — Portfolio

A personal portfolio with project summaries, code links and background information.
Built with plain HTML, CSS and JavaScript. No build step or dependencies required.

## Run locally

Open this folder in VS Code. Either open `index.html` directly in your browser,
or install the recommended Live Server extension and choose **Open with Live Server**.

Alternatively, from a terminal in this folder:

```sh
python -m http.server 8000
```

Then visit http://localhost:8000.

## Files

- `index.html`: introduction, project cards and profile links.
- `styles.css`: slate and navy palette and responsive layout.
- `script.js`: personal/team filters and accessible result announcements.

## Update the portfolio

Edit the project articles in `index.html`. Use `data-type="personal"` or
`data-type="team"` for filtering. Change the colour variables in `styles.css`
to adjust the palette. Preview changes before committing and pushing to `main`.

## Hosting

In the repository's **Settings → Pages**, choose **Deploy from a branch**,
then select **main** and **/ (root)**. Save to publish the static website.
The expected address after deployment is:
https://ralleballebamse.github.io/rasmus-rolin-portfolio/

## Profiles

- [GitHub](https://github.com/Ralleballebamse)
- [LinkedIn](https://www.linkedin.com/in/rasmus-rolin-aa04ab342/)
