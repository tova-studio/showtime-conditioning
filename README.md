# Showtime Conditioning website

A one-page website for Showtime Conditioning (coach Jackson Rossiter-Campbell), built by Tova Digital. It's for a personal friend, at no charge.

- Built with plain HTML, CSS and JavaScript: no frameworks, no build step and no paid parts. Ready for GitHub Pages.
- The brief is in `../shared-docs/clients/showtime-conditioning.md`.
- **The look follows Showtime's own flyer and logo:**
  - near-black backgrounds and cream lettering;
  - condensed italic headings;
  - the ruled "Has you covered" line;
  - the services strip with icons;
  - the prices box and the brush-stroke "Message Showtime" button.

## Where the content comes from (as of 13 Dec 2026)
- **Instagram profile:**
  - the coach's name (bio details came from Jackson directly);
  - the four services (in the bio).
- **Showtime's flyer, as supplied:**
  - the "Whether your goal is to lose weight, build muscle..." line;
  - the 1-1 prices ($35 for 30 minutes, $60 for 60 minutes);
  - "Pre-screening consultation included to find your perfect goals";
  - "Message Showtime to start your journey".
- **Supplied photos:**
  - in `images/`, shown in black and white until you point at them;
  - the fight photos carry their photographers' watermarks (Andrew Wilson Photography and @SMGulleryComatSport), and are credited under the gallery.
- **Supplied training video:**
  - cut to the training clips (`video/training.mp4`, muted, 25 s);
  - it sits in the training section ("Train like a fighter"), with its caption as the quote.
- **Supplied fight video:**
  - the full bout, 80 s, muted (`video/fight.mp4`);
  - it sits in the training section ("Fight like a fighter") and plays silently while on screen.
- **Logo:** taken from the opening frame of the video (`images/logo.webp`, `images/emblem.webp`, `images/favicon.png`). Replace it with the original logo file when Jackson has one.
- Everything else is a marked placeholder. Placeholders show as gold dashed boxes on the page.

## Check with Jackson
- **Instagram handle:**
  - the flyer shows **showtimes.conditioning** (with an s);
  - the link we were given, and the profile that exists, is **showtime.conditioning**.

  The site uses showtime.conditioning.
- **Using the fight photos:** check he's happy to use them, and that the photographers are fine with them being used on the site.

## From Jackson (13 Dec 2026)
- Jackson "Showtime" Rossiter-Campbell; qualified personal trainer and fitness instructor.
- Fights out of, and trains clients at, Barry's Elite Boxing, Christchurch.
- Proudest moments: South Island Golden Gloves, the Jack Grant belt (old gym), Novice Champs in his first amateur fight. Goal: the pros.
- Email: jackoq6000@gmail.com (shown on the site and used by the enquiry form).
- No original logo file: `images/logo.webp`, `emblem.webp`, `favicon.png` and `apple-touch-icon.png` were rebuilt in high resolution from the clearest frames of the video.

## Still needed
1. **Phone number** (left off the site for now).
2. **Small group HIIT:** price and times (the site says to message for them).
3. **Testimonials:** the section is hidden (`hidden` on `#results`) until there are real ones.
4. **Enquiry form:** goes through FormSubmit (formsubmit.co, free, no account). The first enquiry sends Jackson a one-time "Activate form" email; nothing arrives until he clicks it.
5. **Domain name:** then update canonical, og:url, og:image, the schema links, `sitemap.xml` and `robots.txt`.

## Files
- `index.html`: the page.
- `css/style.css`: all styling. Change the colours and fonts in section 1.
- `js/main.js`: the menu, reveal on scroll, the enquiry form, and both videos (they play silently while on screen, have a pause button, and never move for people who turn off motion).

## Live
Published at https://showtimeconditioning.com/ (domain at Crazy Domains: A records to GitHub Pages 185.199.108-111.153, www CNAME to tova-studio.github.io; `CNAME` file in this repo) from its own repo, `tova-studio/showtime-conditioning` (GitHub Pages, `main`). To update it, bump the `?v=` number on the style.css and main.js links in index.html (so browsers fetch the new files), commit here and push to that repo by URL (no saved remote).

## Preview
Run `python3 -m http.server 8080` in this folder, then open http://localhost:8080.

## Articles (from 16 Dec 2026)
- `articles/index.html` lists the articles; each article is `articles/<name>.html`, built from the home page's header and footer with `css/article.css` (short answer box, FAQ, BlogPosting + FAQPage + BreadcrumbList data for Google and AI search). Linked from the menu ("Articles") and listed in `sitemap.xml`.
- Live (16 Dec 2026): Why train with a boxer?; Boxing fitness in Christchurch; Losing weight with boxing-style training; Personal training for complete beginners; Fitness, endurance and performance. Each has "Read next" links to the others. Details Jackson has not confirmed were left out, not guessed. The other 5 written articles wait in Tova Growth → Showtime Conditioning (plan list) for Jackson's answers.
- `sitemap.xml` and `robots.txt` use the GitHub Pages address until there's a domain.
- Google Search Console: Tova's Google robot is the verified owner of this address (file `google5f1761264d51f19a.html`, keep it) and the sitemap is submitted; Growth reads the search figures.
- IndexNow (Bing, which ChatGPT and Copilot search through): the key file is the 32-character `.txt` in the top folder (keep it). After publishing new pages, send their addresses to https://api.indexnow.org/indexnow with that key (done for the first 5 articles on 16 Dec 2026, answer 202).
