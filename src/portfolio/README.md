# Arooba Gul — personal portfolio

## Open the website
Keep `index.html`, `styles.css`, and `script.js` in the same folder. Double-click `index.html` to open it in a browser. No installation, build, external fonts, or internet connection is needed.

## What each file contains
- **index.html:** The complete page, with semantic header, navigation, main, six ordered sections, and footer. Inline SVG icons are local illustrations, not external assets. Home introduces Arooba; About explains her interests; Education shows her program; Skills marks all six subjects as currently learning; Projects contains four academic learning project cards; Contact contains clearly marked unfinished links.
- **styles.css:** The navy, blue, and restrained teal design system; typography, sticky navigation, section layouts, cards, keyboard focus states, mobile/tablet rules, and reduced-motion support. Change the variables at the beginning to adapt the palette consistently.
- **script.js:** Keyboard-operable mobile navigation, open/closed announcements, Escape-to-close, close-on-selection, focus management, and active-section highlighting. It works from a local file without a server.

## Every placeholder and how to replace it
All placeholders occur in `index.html`. No personal information is hidden in CSS or JavaScript.

| Placeholder | Occurrences | Replace with |
| --- | --- | --- |
| `[Add project link]` | 4 | The real link for each academic project when available. |
| `[Tools used]` | 1 | Tools actually used for Network Security Practical. |
| `[Your email]` | 1 | Your professional email, with a `mailto:` link. |
| `[Your LinkedIn URL]` | 1 | Your complete LinkedIn profile URL. |
| `[GitHub URL]` | 1 | Your complete GitHub profile URL. |

Contact and project placeholders are intentionally disabled so they do not send visitors to invented addresses. Once you have the real information, replace the complete placeholder span with a real link. Remove `role="link"`, `aria-disabled="true"`, and `tabindex="0"`; native anchors already provide the correct semantics and keyboard behavior.

For email:
```html
<a class="placeholder" href="mailto:YOUR_REAL_EMAIL">YOUR_REAL_EMAIL</a>
```
For LinkedIn or GitHub:
```html
<a class="placeholder" href="YOUR_REAL_PROFILE_URL">YOUR_REAL_PROFILE_URL</a>
```
For each project:
```html
<a class="project-link" href="YOUR_REAL_PROJECT_URL">
  View project <span aria-hidden="true">↗</span>
</a>
```
Use the same tab by default. If you choose a new tab, add `target="_blank" rel="noopener noreferrer"` and let visitors know the link opens a new tab.

The four projects are academic learning activities, not completed achievements. Add real links and confirmed tools when available; update descriptions only to reflect work actually done. Do not describe unfinished work as a completed achievement. No dates, certifications, achievements, employment, phone number, or home address have been invented or included.
