# Launch checklist: J.T. Burke & Sons

This folder is a **preview**. It's built to be shown on enhancedsite.com and handed to the owner to launch. Before it goes live on the owner's domain, do all of these. Nothing here launches on its own.

## 1. Turn indexing back on
- Every page has `<meta name="robots" content="noindex, nofollow">`. Remove it in `standard-site-build/build.py` (or in the built files) for the live copy.
- The repo's `robots.txt` says `Disallow: /`. The live site needs its own robots.txt that allows crawling and points to the sitemap.
- Canonicals, og:url and `sitemap.xml` use the preview address. Rebuild with the live domain as the base URL.

## 2. Remove the preview line
- The footer says "Preview of a proposed new website. Forms on this preview don't send anything." Delete it.

## 3. Make the forms send
- The free-estimate form (home, /estimate/ and the service-page cards) doesn't send anything on the preview.
- Connect it to a real endpoint the owner controls (their email or CRM, through a form service they choose and pay for). Uploaded photos must arrive with the request.
- Until it's connected, the fallback is the phone number: every form step already shows **(860) 289-9381** (`tel:+18602899381`). If the endpoint is down, show the phone number and a `mailto:` link to the owner's address in the error message, never a dead end.
- Test one real submission end to end before launch.

## 4. Owner sign-off
- Every open item in `design-notes/standard-site-build-notes/OWNER-QUESTIONS.md` that touches this site must be answered, or its copy removed.
- Check hours, licence numbers, offers and review counts against the owner's current numbers on launch day.

## 5. After launch
- Submit the sitemap in Google Search Console.
- Make sure the Google Business Profile website link points to the new home page.
- Keep the old URLs working: the home page already redirects old `#/page` links to the new paths.
