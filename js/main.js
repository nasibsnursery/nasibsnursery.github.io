(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  const translations = window.NASIBS_TRANSLATIONS || {};
  let currentLang = localStorage.getItem('nasibs-lang') || 'en';
  if (!translations[currentLang]) currentLang = 'en';

  const langButtons = document.querySelectorAll('.lang-btn');
  const whatsappLink = document.getElementById('whatsappLink');
  const emailLink = document.getElementById('emailLink');
  const checkboxes = document.querySelectorAll('input[name="interest"]');

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('nasibs-lang', lang);
    document.documentElement.lang = lang;

    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    updateContactLinks();
  }

  function updateContactLinks() {
    const selected = Array.from(checkboxes)
      .filter((el) => el.checked)
      .map((el) => el.value);
    const msg = selected.length
      ? `Hello Nasib’s Nursery, I would like to enquire about: ${selected.join(', ')}.`
      : 'Hello Nasib’s Nursery, I would like to enquire about plants and produce.';
    whatsappLink.href = `https://wa.me/918901452905?text=${encodeURIComponent(msg)}`;
    emailLink.href = `mailto:nasibsnursery@gmail.com?subject=${encodeURIComponent('Nursery & Farm Enquiry')}&body=${encodeURIComponent(msg)}`;
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  checkboxes.forEach((cb) => cb.addEventListener('change', updateContactLinks));

  const triggers = document.querySelectorAll('.enquire-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const category = trigger.dataset.category;
      const checkbox = document.querySelector(`input[name="interest"][value="${category}"]`);
      if (checkbox) {
        checkbox.checked = true;
        updateContactLinks();
      }
      document.getElementById('visit').scrollIntoView({ behavior: 'smooth' });
    });
  });

  applyLanguage(currentLang);
})();
