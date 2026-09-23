(() => {
  const form = document.getElementById('gradeForm');
  const idcard = document.getElementById('idcard');
  const error = document.getElementById('error');

  idcard.addEventListener('input', () => {
    const clean = idcard.value.replace(/\D/g, '').slice(0, 13);
    if (idcard.value !== clean) idcard.value = clean;
    error.textContent = '';
    idcard.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', (event) => {
    const value = idcard.value.trim();

    if (!/^\d{13}$/.test(value)) {
      event.preventDefault();
      error.textContent = 'กรุณากรอกเลขประจำตัวประชาชนให้ครบ 13 หลัก';
      idcard.setAttribute('aria-invalid', 'true');
      idcard.focus();
      return;
    }

    error.textContent = '';
    // Submit normally. target="_blank" on the form opens School MIS separately.
    // No citizen ID is stored by this page.
  });
  const helpToggle = document.getElementById('helpToggle');
  const androidGuide = document.getElementById('androidGuide');
  const closeGuide = document.getElementById('closeGuide');

  if (helpToggle && androidGuide) {
    helpToggle.addEventListener('click', () => {
      const opening = androidGuide.hidden;
      androidGuide.hidden = !opening;
      helpToggle.setAttribute('aria-expanded', String(opening));
      if (opening) {
        setTimeout(() => androidGuide.scrollIntoView({behavior:'smooth', block:'start'}), 50);
      }
    });
  }

  if (closeGuide && androidGuide && helpToggle) {
    closeGuide.addEventListener('click', () => {
      androidGuide.hidden = true;
      helpToggle.setAttribute('aria-expanded', 'false');
      helpToggle.scrollIntoView({behavior:'smooth', block:'center'});
    });
  }
})();