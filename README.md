# Sinai Seeds (سينا سيدز): display-only site

A static, Arabic (RTL) showcase site for Sinai Seeds, a company that imports and distributes hybrid vegetable and fruit seeds in Egypt, in partnership with a Russian hybridization company.

**Display only.** There is no cart, no ordering and no order-by-WhatsApp. Contact details (phone, email, address, Facebook page) show as plain information.

Live: https://sinai-seeds-store.mo2868417.workers.dev/

## What is on the site
- Home: hero, 14-variety catalog tiles, stats (35 years, 10,000 farmers and distributors, 14 varieties), about summary, slogan.
- About: company text, mission, vision, strategic goals, why choose us, partnership since 2020, FAQ.
- CEO message (م. علي فايد, chairman).
- Varieties: 14 hybrids in 3 categories (vegetables, fruits: melon and watermelon, rootstock), each with a detail page (description, selling points, technical specs where the source has them, photo gallery).
- Photo gallery with category filter and lightbox, videos list (links to the company Facebook page), variety guide, contact info.

## Files
- `index.html`, `style.css`, `app.js`: the site (plain HTML/CSS/JS, hash routing, no build step).
- `data.js`: the 14 varieties (names, categories, descriptions, selling points, technical specs, image file names).
- `img/`: product photos (compressed JPEG, max 800px) and logo. Hosted with the deployed site; see the note below.

## Content source
Text and images come from the company's own website (https://www.sinai-seeds.com: product data and photos) and from a text-only content draft that covers about, CEO message, FAQ, contact and the 14th variety (Hotera pepper). The visual design is new and does not reuse any earlier look.
- The tomato "Roua" variety is listed as "fruits" in the original data. It is shown under vegetables here because it is a tomato.

## Rights
Images and text belong to Sinai Seeds. They are used here for a design demo only.

## Deploy
Static files on Cloudflare Workers (static assets). No server code, no secrets in this repo.

## Note on images
The GitHub web editor cannot upload binary files, so `img/` is not in this repo yet. To run locally, copy `img/` from the live site (paths are in `data.js`) next to `index.html`.
