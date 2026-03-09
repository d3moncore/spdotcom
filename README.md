# Sabarish Portfolio (vinext)

Fresh vinext portfolio using Next-style App Router.

## Local setup

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

## Edit content

Update `/Users/sabarish/projects/port2/src/content.ts`:
- `profile` for your links and identity
- `projects` for project cards
- `notes` for writing entries and snippets

## Contact behavior

The current contact form uses a prefilled `mailto:` draft to:
- `sabarishpadmakumar19@gmail.com`

## Deploy

vinext is built for Cloudflare Workers-style deployment:

```bash
npm run deploy
```

If you want a Cloudflare Pages static-export setup instead, I can wire that as a follow-up.
