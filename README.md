# Phepo Link, installable version

Runs in any browser and installs as an app on Android, iPhone and computers.

## Open it
https://lesothohousehunters.github.io/phepolink/

This is a demo. The listings marked Sample are made-up examples. GitHub Pages serves the files on the `main` branch, and there is no build step.

## Install it
- Android or computer (Chrome, Edge): open the address, then choose Install app in the browser menu.
- iPhone: open it in Safari, tap Share, then Add to Home Screen.

## Change the content
- `data.js` holds the lessons, quizzes, challenges, foods, meals, monthly garden guide, class plans and sample listings.
- `app.js` holds how the app works. `index.html` holds the page and its styles.
- After every change, raise the version in `sw.js` (`phepolink-v4` to `phepolink-v5`) so phones pick it up.

## What still needs a server
This version saves each person's progress on their own device only. Sign-in, a community that everyone shares, sending applications to organisers, and the organiser tools need a database (for example Supabase or Firebase). In `app.js`, the functions to connect are `boot`, `push` and `share`.
