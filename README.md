# Sweatha A — Personal Portfolio

This is a modern, responsive personal portfolio for Sweatha A, a CSE student specializing in Artificial Intelligence & Machine Learning.

Files:
- [index.html](index.html) — Main site
- [styles.css](styles.css) — Styling
- [script.js](script.js) — Small interactivity

How to use:
1. Open `index.html` in a browser.
2. Replace placeholders (email, LinkedIn, GitHub links) with real values.
3. To deploy to GitHub Pages, initialize a git repo, push to GitHub, and the included GitHub Action will publish the site to `gh-pages`.

Quick deploy steps (run locally):

```bash
git init
git add .
git commit -m "Initial portfolio"
# create a GitHub repo and set it as origin, then:
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

After pushing to `main`, the workflow `.github/workflows/deploy.yml` will run and publish the site to the `gh-pages` branch. Visit `https://<your-username>.github.io/<your-repo>/` once the workflow completes.

If you'd like, I can help create the GitHub repo and push from here — grant access or provide the repo URL and I'll prepare the push commands.
