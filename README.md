# Christmas Eve Dinner invitation

Angular 20 single-page invitation.

```bash
npm install
npm start            # http://localhost:4200
npm run build        # output in dist/xmas-invite/browser
```

## Customise
- `src/app/config.ts` – date, time, dress code colours and **map location** (set `lat`/`lng` or a precise `mapQuery`).
- `soundcloudUrl` in config.ts – paste a public SoundCloud track URL to play that instead.
- `contactNumber` in config.ts – adds WhatsApp / SMS buttons for guests who have parked.
- `public/assets/music.mp3` – optional. If present it is played instead of the built-in synthesised "Silent Night".

## Deploy to GitHub Pages
1. Push to a GitHub repo on branch `main`.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds with the right `--base-href` and publishes to
   `https://<your-username>.github.io/<repo-name>/`.
