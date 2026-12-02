# SAFEhugg website

This repository holds the SAFEhugg marketing site. Netlify publishes the `site/` folder automatically, about a minute after any change here.

## What is where

| Folder or file | What it is |
|---|---|
| `site/index.html` | All the page content: Home, Telehealth, SAFE360, Rewards, Marketplace, Blog, Contact, Partners, Join, Sign up, Log in, Account |
| `site/css/site.css` | All the styling |
| `site/js/` | The scripts, loaded in number order. `14-sh-config.js` holds the settings (HubSpot form, member API address). `20-sh-auth.js` runs sign-up, log-in, payment and the account page |
| `site/assets/` | Images, logos and the video |
| `source/` | The original build files, kept for reference. Not published and not needed for edits |
| `netlify.toml` | Tells Netlify to publish `site/` |

## Making a change

- Wording, prices and links: edit `site/index.html`. Change only the words between the tags.
- Colours, spacing and layout: `site/css/site.css`.
- Anything else, send to Elvis Studios.

Every change is saved in the history, so any version can be restored.

## Connected services

- Member sign-up, log-in and billing: the SAFEhugg member API (`api.thesafehugg.com`), run by the app team.
- Contact form and visitor tracking: HubSpot.
- Hosting: Netlify.

No passwords or private keys are stored in this repository.
