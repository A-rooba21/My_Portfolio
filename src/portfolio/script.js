/* Works directly from index.html, including when opened with file://. */
(() => {
  const site = document.querySelector('.portfolio-site');
  if (!site) return;
  const toggle = site.querySelector('.menu-toggle');
  const navigation = site.querySelector('#main-navigation');
  if (!toggle || !navigation) return;
  const links = [...navigation.querySelectorAll('a[href^="#"]')];
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
  };
  const onToggle = () => setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  const onKey = (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  };
  const onLink = (event) => {
    const link = event.currentTarget;
    setMenu(false);
    // Move keyboard focus into the selected section after closing the mobile menu.
    const section = site.querySelector(link.getAttribute('href'));
    if (section) {
      section.setAttribute('tabindex', '-1');
      section.focus({ preventScroll: true });
    }
  };
  const onFocusOut = (event) => {
    if (!navigation.contains(event.relatedTarget) && event.relatedTarget !== toggle) setMenu(false);
  };
  toggle.addEventListener('click', onToggle);
  site.addEventListener('keydown', onKey);
  navigation.addEventListener('focusout', onFocusOut);
  links.forEach((link) => link.addEventListener('click', onLink));

  // Highlight the section nearest the top, without requiring IntersectionObserver.
  const sections = [...site.querySelectorAll('main > section[id]')];
  let pending = false;
  let frame = 0;
  const updateActive = () => {
    pending = false;
    const header = site.querySelector('.site-header');
    const threshold = (header ? header.getBoundingClientRect().height : 84) + 140;
    let active = sections[0];
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= threshold) active = section;
    });
    // A tall viewport may reach the page bottom before the chosen anchor reaches
    // the header. Keep that visible, keyboard-focused destination highlighted.
    const focused = document.activeElement;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atBottom && sections.includes(focused) && focused.getBoundingClientRect().top < window.innerHeight) {
      active = focused;
    }
    links.forEach((link) => {
      if (active && link.getAttribute('href') === '#' + active.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const onScroll = () => {
    if (!pending) { pending = true; frame = requestAnimationFrame(updateActive); }
  };
  const onResize = () => {
    if (window.innerWidth > 680) setMenu(false);
    onScroll();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  updateActive();

  // The preview can unmount; standalone pages never need to dispatch this event.
  document.addEventListener('portfolio:cleanup', () => {
    toggle.removeEventListener('click', onToggle);
    site.removeEventListener('keydown', onKey);
    navigation.removeEventListener('focusout', onFocusOut);
    links.forEach((link) => link.removeEventListener('click', onLink));
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    cancelAnimationFrame(frame);
  }, { once: true });
})();
