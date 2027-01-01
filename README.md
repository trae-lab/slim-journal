# SLIM JOURNAL

A clean, monochrome trading journal built as an independent application.

## Current prototype features
- Trading overview: net P&L, win rate, profit factor, equity progression and calendar
- Manual trade entry, editing and open/closed trade tracking
- Multiple account labels
- Daily journal and reflections
- Instrument and direction analytics
- CSV import and JSON backup/restore
- Responsive desktop and mobile interface

## Explicitly excluded
- AI assistant
- Prop firm tracking

## Run locally
Open `index.html` in a browser, or serve this folder with any static web server.

## Prototype data limitation
This first frontend prototype stores data in the browser's localStorage. Records are local to the browser/device and are not yet synced across devices or protected by user authentication. Before production use, the next phase is a secure backend with user accounts, a hosted database and object storage for screenshots/attachments.

## Vercel
This is a static site. Set the project root to the repository root, leave the build command empty, and use the repository root as the output directory.
