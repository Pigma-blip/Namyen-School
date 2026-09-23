(() => {
  const form = document.getElementById('gradeForm');
  const idcard = document.getElementById('idcard');
  const error = document.getElementById('error');
  const button = document.getElementById('submitBtn');

  // Keep only digits; never save the ID to localStorage/sessionStorage/cookies.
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
    button.disabled = true;
    button.querySelector('span:last-child').textContent = 'กำลังเปิดผลการเรียน…';
    // Native form POST continues to the School MIS/OBEC endpoint.
  });
})();