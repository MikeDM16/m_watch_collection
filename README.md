# M Watch Collection

The site behind [mwatchcollection.com](https://www.mwatchcollection.com): an archive of a vintage
watch collection, by brand, calibre and year, with a Journal of events and collection sets.
Next.js (App Router), deployed on Vercel.

## Setup

```bash
npm install
pip install -r requirements.txt   # only for the photo and sales scripts
npm run dev                       # http://localhost:3000
```

The photos are not in this repo. They live in
[MWatchCollectionResources](https://github.com/MikeDM16/MWatchCollectionResources), served
from GitHub raw. The local tools expect it checked out beside this repo (or at
`WATCH_RESOURCES_DIR`).

## Where things are

- [OPERATIONS.md](OPERATIONS.md): every command and admin page, what each reads and writes, and
  what to back up.
- [ADDING_WATCHES_GUIDE.md](ADDING_WATCHES_GUIDE.md): adding a watch by hand.
- [JOURNAL_GUIDE.md](JOURNAL_GUIDE.md): Journal entries.
- [scripts/README.md](scripts/README.md): codegen, the photo pipeline and the private pipelines.

Before a commit: `npm run typecheck`, `npm run lint`, `npm run check:data`, and at milestones
`npm run test:e2e`.
