(() => {
  const form = document.getElementById('gradeForm');
  const idcard = document.getElementById('idcard');
  const error = document.getElementById('error');
  const button = document.getElementById('submitBtn');
  const buttonText = button.querySelector('span:last-child');
  const defaultText = 'ตรวจสอบผลการเรียน';

  const resetButton = () => {
    button.disabled = false;
    buttonText.textContent = defaultText;
  };

  // Never persist the citizen ID in browser storage.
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
      resetButton();
      return;
    }

    error.textContent = '';
    button.disabled = true;
    buttonText.textContent = 'กำลังเปิดผลการเรียน…';

    // Fallback: if Android/WebView fails to leave the page, restore the button.
    window.setTimeout(resetButton, 3500);
  });

  // Android Chrome/WebView and iOS Safari can restore a page from BFCache.
  window.addEventListener('pageshow', resetButton);
  window.addEventListener('focus', () => window.setTimeout(resetButton, 150));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) resetButton();
  });
})();