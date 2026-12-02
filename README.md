# Robinson Bradley Ngeukeu Mekenguim — Developer Portfolio

Portfolio built using the `dev-portfolio` fixed-sidebar React template (`mayankagarwal09/dev-portfolio` style), pre-filled with your CV data, links, and downloadable PDF resume (`public/resume.pdf`).

## Quick Local Preview

```bash
npm install
npm start
```

## Deploy to GitHub Pages (`https://ROBIN170.github.io`)

1. Create a public repository on GitHub (`https://github.com/ROBIN170`) named **`ROBIN170.github.io`**.
2. Push this project to that repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/ROBIN170/ROBIN170.github.io.git
   git push -u origin main
   ```
3. Deploy the built site to the `gh-pages` branch:
   ```bash
   npm run deploy
   ```
4. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `gh-pages` / `(root)`**.
5. Your portfolio will be live at **`https://ROBIN170.github.io`**.
