// This site's own additions to al-folio: keyboard access to the Abs and Bib
// buttons, the year filter on the publications page, and the contact form.
(function () {
  'use strict';

  /* ---------- Abs and Bib act as buttons, so the keyboard must reach them ---------- */
  document.querySelectorAll('.links a.abstract, .links a.bibtex').forEach(link => {
    link.tabIndex = 0;
    link.addEventListener('keydown', function (event) {
      if (event.key !== ' ' && event.key !== 'Enter') return;
      event.preventDefault();
      link.click();
    });
  });

  /* ---------- Publication year filter, next to al-folio's own text filter ---------- */
  const search = document.getElementById('bibsearch');
  const year = document.getElementById('publication-year');
  if (search && year) {
    const status = document.getElementById('publication-filter-status');
    const headings = Array.from(document.querySelectorAll('.publications h2.bibliography'));
    headings.forEach(h => year.add(new Option(h.textContent.trim(), h.textContent.trim())));
    search.setAttribute('aria-label', 'Filter publications');
    year.parentElement.hidden = false;

    const update = function () {
      let shown = 0, total = 0;
      headings.forEach(heading => {
        const list = heading.nextElementSibling;
        const hide = year.value !== '' && year.value !== heading.textContent.trim();
        heading.hidden = hide;
        list.hidden = hide;
        const items = Array.from(list.children);
        total += items.length;
        if (!hide) shown += items.filter(li => !li.classList.contains('unloaded')).length;
      });
      status.textContent = shown
        ? 'Showing ' + shown + ' of ' + total + ' publications.'
        : 'No publications match these filters.';
    };
    // Wait a tick, so al-folio's filter has marked the entries first.
    const later = () => setTimeout(update, 0);
    search.addEventListener('input', later);
    year.addEventListener('change', update);
    window.addEventListener('hashchange', later);
    window.addEventListener('load', later);
    update();
  }

  /* ---------- Contact form ---------- */
  const form = document.querySelector('.contact-form');
  if (form) {
    const status = form.querySelector('.form-status');
    const submit = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const value = key => (data.get(key) || '').toString().trim();
      const name = value('name'), email = value('email'), subject = value('subject'), message = value('message');

      if (data.get('botcheck')) return;

      if (!name || !email || !subject || !message) {
        status.textContent = 'Please fill in your name, email, subject, and message.';
        form.elements[!name ? 'name' : !email ? 'email' : !subject ? 'subject' : 'message'].focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = 'That email address looks incomplete.';
        form.elements.email.focus();
        return;
      }

      submit.disabled = true;
      status.textContent = 'Sending your message...';
      try {
        const payload = { name: name, email: email, subject: subject, message: message, _replyto: email };
        if (form.dataset.accessKey) {
          payload.access_key = form.dataset.accessKey;
          payload.from_name = name;
          payload.replyto = email;
        }
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error('Request failed: ' + response.status);
        form.reset();
        status.textContent = 'Message sent! I will reply to the email address you provided.';
      } catch (error) {
        console.error(error);
        status.textContent = 'Could not send right now. Please try again later or reach out via LinkedIn.';
      } finally {
        submit.disabled = false;
      }
    });
  }
})();
