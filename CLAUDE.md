# Notes for AI agents working on this repository

- The published site is the `site/` folder. It is a single-page site: `site/index.html` contains every page as a `<div data-view="...">`, switched by the URL hash (`#telehealth`, `#safe-360`, `#login` and so on).
- `site/` is the source of truth. Edit its files directly; there is no build step.
- This repository is public. Never add anything private to it: no keys, passwords, member data or internal notes.
- Scripts in `site/js/` run in filename order and depend on that order. Do not rename, merge or reorder them without testing every page.
- `site/css/site.css` is large and layered: later rules override earlier ones, often with `!important`. Add new rules at the end of the file.
- Brand: blue `#2F7CF7`, orange `#FF8F1C`, black `#101820`, font Inter. Write the name as SAFEhugg and the product as SAFE360.
- Site rules from the client: mobile first; every button must work; nothing opens a new tab or sends visitors to another site unless it is unavoidable (payment, app stores, social links).
- Never commit secrets. Never submit test entries to the live HubSpot form. Never create real member accounts or payments when testing; mock the member API.
- After any change, load every view at phone (390px) and desktop (1440px) widths and check for console errors and sideways scrolling before pushing.
- Group changes into one commit and one push. Each production publish uses Netlify credits.
