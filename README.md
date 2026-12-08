# Jude Eigbiremonlen portfolio

Needs Node.js 20 or newer.

    npm install
    npm run dev     # http://localhost:3000
    npm run build   # static site in ./out

Edit all text in `lib/data.ts`.

Before publishing:
- Set `site.url` to your real address.
- Add a photo to `public/` and set `site.photo`.
- Check the Brinicon dates.
- Add new blog posts to `posts` (the list is not fetched automatically).

For GitHub Pages, publish the contents of `out/` and add an empty `.nojekyll` file.
A project page (username.github.io/repo) also needs `basePath` in `next.config.mjs`,
and the CV and photo paths prefixed with it.
