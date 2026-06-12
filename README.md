# Friend Letter Site MVP

React + Vite version of the secret letter website.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints.

Default password:

```txt
rowlet
```

## Replace the handwritten letter

Put your PNG, JPG, SVG, or PDF inside:

```txt
public/assets/letters/
```

Then edit `src/main.jsx`:

```js
file: '/assets/letters/your-letter.png'
```

For PDFs, download works well. Browser preview/print behavior depends on the browser, so PNG/JPG is the easiest for the envelope letter view.

## Add memories

Put photos inside:

```txt
public/assets/memories/
```

Then edit the `memories` array in `src/main.jsx`.

Example:

```js
{
  title: 'Beach day',
  caption: 'one of my favorite days',
  image: '/assets/memories/beach.jpg',
  date: 'May 2026'
}
```

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repo in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
