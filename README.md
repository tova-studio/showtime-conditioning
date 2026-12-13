# Showtime Conditioning website

A one-page website for Showtime Conditioning (coach Jackson Rossiter-Campbell), built by Tova Digital. It's for a personal friend, at no charge.

- Built with plain HTML, CSS and JavaScript: no frameworks, no build step and no paid parts. Ready for GitHub Pages.
- The brief is in `../shared-docs/clients/showtime-conditioning.md`.
- Facts come only from the Instagram profile (as of 13 Dec 2026):
  - the coach's name;
  - the four services: 1-on-1 Personal Training, Small Group HIIT Sessions, Strength & Conditioning, and Fitness, Endurance & Performance.
- Everything else is a marked placeholder. Placeholders show as red dashed boxes on the page.

## Files
- `index.html`: the page. It covers:
  - Home (hero), About the coach, Training, Results and testimonials, Gallery, Enquire;
  - SEO title and description, Open Graph tags, and LocalBusiness structured data.
- `css/style.css`: all styling. Change the colours and fonts in section 1 (tokens).
- `js/main.js`: the mobile menu, the solid nav on scroll, reveal on scroll, the enquiry form and the footer year.
- `images/`: WebP photos in two sizes, 720 and 1280.
- `CREDITS-photos.txt`: credits for the stock placeholder photos (Pixabay).

## To get from the client before launch
1. **Photos:**
   - Jackson coaching;
   - training sessions;
   - a logo, if he has one.

   These replace the Pixabay placeholders.
2. **Bio:**
   - Jackson's bio;
   - his qualifications and experience.
3. **Contact:**
   - training location(s);
   - contact email and phone.
4. **Training details:**
   - session lengths;
   - group sizes and times;
   - prices, if he wants them shown.
5. **Testimonials:** real ones, each with the client's permission.
6. **Brand colour:** confirm the red (#E10600), or give his brand colour.
7. **Domain name:** then update the canonical, og:url and og:image links, `sitemap.xml` and `robots.txt`, and add a `CNAME` file.
8. **Enquiry form:**
   - create a free Formspree form (formspree.io) that sends to Jackson's email;
   - replace `YOUR_FORM_ID` in `index.html`.

   Until then, the form tells people to message on Instagram.

## Preview
Run `python3 -m http.server 8080` in this folder, then open http://localhost:8080.
