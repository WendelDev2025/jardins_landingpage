/**
 * Jardins Íntegra - Form Handler (WhatsApp)
 * Valida, formata e envia dados do formulário para WhatsApp.
 */
(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('formStatus');
    if (!form) return;

    form.addEventListener('submit', async function(e) {
      e.preventDefault();

      const data = collectData(form);
      const validation = validateData(data);
      clearErrors(form);
      if (!validation.valid) {
        applyErrors(form, validation.errors);
        showStatus(statusEl, 'error', 'Por favor, corrija os campos destacados.');
        return;
      }

      showStatus(statusEl, '', 'Enviando...');
      setSubmitLoading(form, true);
      try {
        // Tenta enviar via API (WhatsApp Cloud API)
        const resp = await fetch('/api/whatsapp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const json = await resp.json().catch(() => ({}));

        if (resp.ok && json.success) {
          const successMsg = json.message_id ? `Mensagem enviada com sucesso. ID: ${json.message_id}` : 'Mensagem enviada ao WhatsApp com sucesso.';
          showStatus(statusEl, 'success', successMsg);
          form.reset();
          return;
        }

        // Fallback: abrir wa.me com a mensagem pré-formatada
        if (json && json.use_wa_me_fallback) {
          const waUrl = buildWaMeUrl(data);
          window.open(waUrl, '_blank', 'noopener');
          showStatus(statusEl, '', 'Abra o WhatsApp para finalizar o envio.');
          return;
        }

        const errMsg = (json && json.error) ? json.error : `Falha ao enviar (HTTP ${resp.status}).`;
        showStatus(statusEl, 'error', errMsg);
      } catch (err) {
        const waUrl = buildWaMeUrl(data);
        window.open(waUrl, '_blank', 'noopener');
        showStatus(statusEl, '', 'Sem conexão com API. Use o WhatsApp aberto para enviar.');
      } finally {
        setSubmitLoading(form, false);
      }
    });
  });

  function collectData(form) {
    return {
      name: (form.querySelector('#name')?.value || '').trim(),
      email: (form.querySelector('#email')?.value || '').trim(),
      phone: (form.querySelector('#phone')?.value || '').trim(),
      condominium: (form.querySelector('#condominium')?.value || '').trim(),
      message: (form.querySelector('#message')?.value || '').trim()
    };
  }

  function validateData(d) {
    const errors = {};
    // Nome
    if (!d.name || d.name.length < 3) errors.name = 'Informe seu nome completo (min. 3 caracteres).';
    // Email
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!d.email || !emailRe.test(d.email)) errors.email = 'Informe um email válido.';
    // Telefone (BR)
    const digits = String(d.phone).replace(/\D/g, '');
    if (!(digits.length === 10 || digits.length === 11)) errors.phone = 'Informe um telefone válido (ex: (11) 99999-9999).';
    // Condomínio
    if (!d.condominium || d.condominium.length < 5) errors.condominium = 'Informe o nome do condomínio (min. 5 caracteres).';
    // Mensagem (opcional)
    if (d.message && d.message.length < 5) errors.message = 'Se desejar mensagem, use ao menos 5 caracteres.';
    return { valid: Object.keys(errors).length === 0, errors };
  }

  function clearErrors(form) {
    ['name','email','phone','condominium','message'].forEach(id => {
      const el = form.querySelector(`#${id}`);
      const errEl = form.querySelector(`#${id}Error`);
      if (el) el.classList.remove('error');
      if (errEl) errEl.textContent = '';
    });
  }

  function applyErrors(form, errors) {
    Object.entries(errors).forEach(([key, msg]) => {
      const el = form.querySelector(`#${key}`);
      const errEl = form.querySelector(`#${key}Error`);
      if (el) el.classList.add('error');
      if (errEl) errEl.textContent = msg;
    });
  }

  function buildWaMeUrl(d) {
    const phone = '5511940258724';
    const lines = [
      'Nova solicitação de contato:',
      `- Nome: ${d.name}`,
      `- Email: ${d.email}`,
      `- Telefone: ${d.phone}`,
      `- Condomínio: ${d.condominium}`,
      `- Mensagem: ${d.message || '-'}`,
      `- Origem: landingpage JardinsIntegra`,
      `- Data/Hora: ${new Date().toLocaleString('pt-BR')}`
    ];
    const text = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${phone}?text=${text}`;
  }

  function showStatus(el, type, message) {
    if (!el) return;
    el.style.display = 'block';
    el.textContent = message;
    el.className = 'form-status' + (type ? ` ${type}` : '');
    // Auto-hide info messages
    if (!type) {
      setTimeout(() => { el.style.display = 'none'; }, 5000);
    }
  }

  function setSubmitLoading(form, isLoading) {
    const btn = form.querySelector('button[type="submit"]');
    if (!btn) return;
    btn.disabled = isLoading;
    btn.innerHTML = isLoading ? '<span class="btn-loading">Enviando...</span>' : 'Enviar Mensagem';
    btn.classList.toggle('loading', isLoading);
  }
})();