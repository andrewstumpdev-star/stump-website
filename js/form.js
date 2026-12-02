/* ─── Contact Form ────────────────────────────────────────────────────────── */

(function () {
  'use strict';

  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('[type="submit"]');
  const statusEl  = document.getElementById('form-status');
  const serviceSelect = document.getElementById('service');

  applyInquiryParam();

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;
    if (statusEl) statusEl.style.display = 'none';

    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        window.location.href = 'thanks.html';
      } else {
        const json = await response.json().catch(() => ({}));
        const msg = (json.errors && json.errors[0] && json.errors[0].message)
          || 'Something went wrong. Please email us directly at officestumpdev@gmail.com.';
        showStatus('error', msg);
      }
    } catch (_) {
      showStatus('error', 'Unable to send. Please email us at officestumpdev@gmail.com.');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  function showStatus(type, message) {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.className = 'form-status form-status--' + type;
    statusEl.style.display = 'block';
    statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function applyInquiryParam() {
    if (!serviceSelect) return;

    const params = new URLSearchParams(window.location.search);
    const interest = params.get('interest');
    const legacyService = params.get('service');
    const selected = mapInquiry(interest) || mapInquiry(legacyService);

    if (selected) serviceSelect.value = selected;
  }

  function mapInquiry(value) {
    const inquiryMap = {
      // current values
      'design-build': 'design-build',
      'remodel-addition': 'remodel-addition',
      remodel: 'remodel-addition',
      addition: 'remodel-addition',
      'property-potential': 'property-potential',
      permitting: 'permitting',
      partnership: 'partnership',
      other: 'other',
      // legacy values from older links
      'design-build-gc': 'design-build',
      'permitting-preconstruction': 'permitting',
      'development-partnership': 'partnership',
      capital: 'partnership',
      'capital-partnership': 'partnership',
      investment: 'partnership',
      intelligence: 'property-potential',
      'site-evaluation': 'property-potential',
      sample: 'property-potential',
      'stump-report': 'property-potential',
      'development-brief': 'property-potential',
      'feasibility-study': 'property-potential',
      'risk-assessment': 'property-potential',
      'hbu-diagnostic': 'property-potential',
      general: 'other'
    };

    return inquiryMap[value] || '';
  }
})();
