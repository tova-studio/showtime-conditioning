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
  - the coach's name;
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
  - the full bout, 80 s, with sound (`video/fight.mp4`);
  - it sits in the training section ("Fight like a fighter") and only loads when someone presses play.
- **Logo:** taken from the opening frame of the video (`images/logo.webp`, `images/emblem.webp`, `images/favicon.png`). Replace it with the original logo file when Jackson has one.
- Everything else is a marked placeholder. Placeholders show as gold dashed boxes on the page.

## Check with Jackson
- **Instagram handle:**
  - the flyer shows **showtimes.conditioning** (with an s);
  - the link we were given, and the profile that exists, is **showtime.conditioning**.

  The site uses showtime.conditioning.
- **Using the fight photos:** check he's happy to use them, and that the photographers are fine with them being used on the site.

## Still needed before launch
1. **Bio:**
   - Jackson's bio and boxing record (titles, belts, medals: only what he confirms);
   - his qualifications.
2. **Contact:**
   - training location;
   - email and phone.
3. **Small group HIIT:** price and times.
4. **Testimonials:** real ones, each with the client's permission.
5. **Domain name:** then update the canonical, og:url, og:image and logo links, `sitemap.xml` and `robots.txt`, and add a `CNAME` file.
6. **Enquiry form:**
   - create a free Formspree form (formspree.io) that sends to Jackson's email;
   - replace `YOUR_FORM_ID` in `index.html`.

   Until then, the form tells people to message on Instagram.

## Files
- `index.html`: the page.
- `css/style.css`: all styling. Change the colours and fonts in section 1.
- `js/main.js`: the menu, reveal on scroll, the enquiry form, and the video (plays only while on screen, with a pause button, and never moves for people who turn off motion).

## Preview
Run `python3 -m http.server 8080` in this folder, then open http://localhost:8080.
