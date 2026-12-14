(function () {
  'use strict';

  var WHATSAPP_NUMBER = '5511916636535';
  var ATTRIBUTION_STORAGE_KEY = 'chamalara_attribution';
  var ATTRIBUTION_COOKIE_NAME = 'chamalara_attr';
  var DIAGNOSTIC_STORAGE_KEY = 'chamalara_diagnostico_result';
  var MODAL_LEAD_STORAGE_KEY = 'chamalara_last_modal_lead';
  var DIAGNOSTIC_WEBHOOK_URL = window.CHAMA_LARA_DIAGNOSTIC_WEBHOOK || 'https://api.rodolfoxborin.com.br/webhook/chamalara-diagnostico-lead';
  var MODAL_WEBHOOK_URL = window.CHAMA_LARA_MODAL_WEBHOOK || 'https://api.rodolfoxborin.com.br/webhook/chamalara-modal-lead';
  var TRACKING_PARAMS = [
    'gclid',
    'gbraid',
    'wbraid',
    'fbclid',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
  ];

  var CHAT_SCENARIOS = {
    principal: [
      {
        type: 'client',
        text: 'Boa noite! Quero agendar consulta para amanhã de manhã. Vocês atendem SulAmérica?',
        time: 'Sáb, 23:14',
      },
      {
        type: 'lara',
        text: 'Boa noite! Sou a Lara, da recepção da clínica. Atendemos SulAmérica sim.<br><br>Tenho horários amanhã com o Dr. Marcos às 09h30 ou 11h00 na Unidade Jardins. Qual prefere?',
        time: '23:14',
      },
      {
        type: 'client',
        text: 'Perfeito! Pode confirmar às 09h30.',
        time: '23:15',
      },
      {
        type: 'badge',
        text: 'Voucher VIP & Agendamento confirmado · Sáb 23:15',
      },
    ],
    'agente-ia': [
      {
        type: 'client',
        text: 'Enviei um áudio perguntando se precisa de jejum para o exame de amanhã.',
        time: '21:42',
      },
      {
        type: 'lara',
        text: 'Ouvi seu áudio! Para esse exame o preparo pede 8h de jejum apenas de sólidos — água está liberada.<br><br>Posso reservar amanhã às 08h15 ou 10h00 para você?',
        time: '21:42',
      },
      {
        type: 'client',
        text: 'Excelente! Reserva às 08h15 por favor.',
        time: '21:43',
      },
      {
        type: 'badge',
        text: 'Voucher VIP & Agendamento confirmado · Sáb 23:15',
      },
    ],
    'chatbot-clinicas': [
      {
        type: 'client',
        text: 'Olá, quero passar em avaliação dermatológica ainda esta semana na unidade centro.',
        time: 'Sáb, 23:14',
      },
      {
        type: 'lara',
        text: 'Olá! Aqui é a Lara, recepção da clínica. Na Unidade Centro temos horário com a Dra. Camila amanhã às 14h00 ou sexta às 16h30.<br><br>Qual horário fica melhor na sua rotina?',
        time: '23:14',
      },
      {
        type: 'client',
        text: 'Amanhã às 14h00 fica ótimo, muito obrigada!',
        time: '23:15',
      },
      {
        type: 'badge',
        text: 'Voucher VIP & Agendamento confirmado · Sáb 23:15',
      },
    ],
    'chatbot-saude': [
      {
        type: 'client',
        text: 'Boa noite! Preciso marcar ultrassom e retorno cardiológico. Aceitam Bradesco Saúde?',
        time: 'Sáb, 23:14',
      },
      {
        type: 'lara',
        text: 'Boa noite! Aceitamos Bradesco Saúde nas duas especialidades.<br><br>Consigo encaixar seu ultrassom às 10h00 e o retorno em seguida às 11h00. Deseja confirmar?',
        time: '23:14',
      },
      {
        type: 'client',
        text: 'Sim! Excelente atendimento rápido assim.',
        time: '23:15',
      },
      {
        type: 'badge',
        text: 'Voucher VIP & Agendamento confirmado · Sáb 23:15',
      },
    ],
    'b2b-assistente': [
      {
        type: 'client',
        text: 'Oi! Vi no Google. Vocês fazem atendimento/orçamento pelo WhatsApp para empresa de serviços? Recebo uns 40 contatos/dia.',
        time: 'Seg, 21:08',
      },
      {
        type: 'lara',
        text: 'Olá! Fazemos sim. Atendemos empresas de serviços, clínicas e operações comerciais.<br><br>Sua secretária IA responde texto e áudio na hora, qualifica quem tem perfil e envia agendamento ou orçamento pronto direto no CRM Kanban.',
        time: '21:08',
      },
      {
        type: 'client',
        text: '[Áudio 0:18] Perfeito, hoje perdemos vendas à noite e temos medo de bloqueio no número.',
        time: '21:09',
      },
      {
        type: 'lara',
        text: 'Entendi seu áudio! Aqui rodamos direto na API Oficial da Meta com Disjuntor Anti-Ban — sem risco de cair como bots de QR Code.<br><br>Qual o segmento e a cidade da sua empresa para eu montar seu fluxo?',
        time: '21:09',
      },
      {
        type: 'badge',
        text: 'Lead qualificado & registrado no CRM Kanban · Seg 21:09',
      },
    ],
  };

  document.documentElement.classList.add('js-ready');

  function getPageVariant() {
    return (document.body && document.body.dataset && document.body.dataset.pageVariant) || 'principal';
  }

  function readCookie(name) {
    try {
      var match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
      return match ? decodeURIComponent(match[1]) : '';
    } catch (_) {
      return '';
    }
  }

  function writeCookie(name, value, days) {
    try {
      var expires = new Date(Date.now() + days * 864e5).toUTCString();
      document.cookie =
        name +
        '=' +
        encodeURIComponent(value) +
        '; expires=' +
        expires +
        '; path=/; SameSite=Lax';
    } catch (_) {
      // Ignora caso cookies estejam bloqueados
    }
  }

  function readAttribution() {
    var stored = {};
    try {
      var rawLocal = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
      if (rawLocal) {
        stored = JSON.parse(rawLocal) || {};
      } else {
        var rawSession = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
        if (rawSession) {
          stored = JSON.parse(rawSession) || {};
        } else {
          var rawCookie = readCookie(ATTRIBUTION_COOKIE_NAME);
          if (rawCookie) stored = JSON.parse(rawCookie) || {};
        }
      }
    } catch (_) {
      stored = {};
    }

    var params = new URLSearchParams(window.location.search || '');
    var updated = false;
    TRACKING_PARAMS.forEach(function (key) {
      var val = params.get(key);
      if (val) {
        stored[key] = val.trim();
        updated = true;
      }
    });

    var fbp = readCookie('_fbp');
    if (fbp && stored._fbp !== fbp) {
      stored._fbp = fbp;
      updated = true;
    }
    var fbc = readCookie('_fbc');
    if (fbc && stored._fbc !== fbc) {
      stored._fbc = fbc;
      updated = true;
    }

    if (updated) {
      var serialized = JSON.stringify(stored);
      try {
        window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, serialized);
        window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, serialized);
      } catch (_) {
        // Ignora caso storage esteja bloqueado
      }
      writeCookie(ATTRIBUTION_COOKIE_NAME, serialized, 90);
    }
    return stored;
  }

  var attribution = readAttribution();

  function pushEvent(eventName, payload) {
    window.dataLayer = window.dataLayer || [];
    var data = {
      event: eventName,
      page_variant: getPageVariant(),
    };
    Object.keys(attribution).forEach(function (k) {
      data[k] = attribution[k];
    });
    if (payload) {
      Object.keys(payload).forEach(function (k) {
        data[k] = payload[k];
      });
    }
    window.dataLayer.push(data);
  }

  function normalizePhoneE164(rawPhone) {
    var digits = String(rawPhone || '').replace(/\D+/g, '');
    if (!digits) return '';
    if (digits.length === 10 || digits.length === 11) {
      return '+55' + digits;
    }
    if ((digits.length === 12 || digits.length === 13) && digits.indexOf('55') === 0) {
      return '+' + digits;
    }
    return '';
  }

  function buildUserData(phone, email) {
    var userData = {};
    var cleanEmail = String(email || '').trim().toLowerCase();
    var normalizedPhone = normalizePhoneE164(phone);
    if (cleanEmail && cleanEmail.indexOf('@') > 0 && cleanEmail.indexOf('.', cleanEmail.indexOf('@')) > 0) {
      userData.email = cleanEmail;
    }
    if (normalizedPhone) {
      userData.phone_number = normalizedPhone;
    }
    return Object.keys(userData).length > 0 ? userData : null;
  }

  function persistModalLead(leadPayload) {
    var serialized = JSON.stringify(leadPayload);
    try {
      window.localStorage.setItem(MODAL_LEAD_STORAGE_KEY, serialized);
    } catch (_) {
      // Ignora caso storage esteja bloqueado
    }
    if (MODAL_WEBHOOK_URL) {
      try {
        if (window.fetch) {
          fetch(MODAL_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: serialized,
            keepalive: true,
          }).catch(function () {});
        } else if (navigator.sendBeacon) {
          var blob = new Blob([serialized], { type: 'application/json' });
          navigator.sendBeacon(MODAL_WEBHOOK_URL, blob);
        }
      } catch (_) {
        // Ignora erro de rede não-bloqueante antes do redirecionamento
      }
    }
  }

  function formatBrazilPhoneInput(raw) {
    var digits = String(raw || '').replace(/\D+/g, '').slice(0, 11);
    if (!digits) return '';
    if (digits.length <= 2) return '(' + digits;
    if (digits.length <= 6) return '(' + digits.slice(0, 2) + ') ' + digits.slice(2);
    if (digits.length <= 10) {
      return '(' + digits.slice(0, 2) + ') ' + digits.slice(2, 6) + '-' + digits.slice(6);
    }
    return '(' + digits.slice(0, 2) + ') ' + digits.slice(2, 7) + '-' + digits.slice(7);
  }

  function buildWhatsAppUrl(name, clinic, leadVolume) {
    var variant = getPageVariant();
    var isB2BMulti = variant === 'assistente-virtual-whatsapp';
    var targetLabel = isB2BMulti ? 'a nossa empresa' : 'a nossa clínica';
    var lines = [];
    if (name && clinic) {
      var volumeSentence = leadVolume
        ? ' Recebemos ' + leadVolume + ' no WhatsApp e quero testar a Lara ao vivo para ' + targetLabel + '.'
        : ' Quero testar a Lara ao vivo para ' + targetLabel + '.';
      lines.push('Oi Lara! Sou ' + name + ', da ' + clinic + '.' + volumeSentence);
    } else {
      lines.push('Oi Lara! Quero testar a Lara ao vivo para ' + targetLabel + '.');
    }

    if (attribution.gclid) {
      var suffix = attribution.gclid.slice(-10);
      lines.push('[Ref: ' + suffix + ']');
    }

    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join(' '));
  }

  function initScrollReveal() {
    var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!reveals.length) return;

    if (!('IntersectionObserver' in window)) {
      reveals.forEach(function (el) {
        el.classList.add('active');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });

    // Garantia de segurança: nenhum elemento fica preso invisível
    window.setTimeout(function () {
      reveals.forEach(function (el) {
        el.classList.add('active');
      });
    }, 1800);
  }

  function initChatMockup() {
    var container = document.getElementById('mockup-container');
    var chatBox = document.getElementById('chat-box');
    var typingIndicator = document.getElementById('typing-indicator');
    if (!container || !chatBox || !typingIndicator) return;

    var scenarioKey =
      (document.body && document.body.dataset && document.body.dataset.chatScenario) || 'principal';
    var messages = CHAT_SCENARIOS[scenarioKey] || CHAT_SCENARIOS.principal;
    var index = 0;
    var started = false;

    function renderMessage(msg) {
      var row = document.createElement('div');
      row.className = 'chat-msg-row';

      if (msg.type === 'client') {
        row.classList.add('is-client');
        row.innerHTML =
          '<div class="chat-bubble chat-bubble-client"><p>' +
          msg.text +
          '</p><span class="chat-time"><span>' +
          msg.time +
          '</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#34B7F1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg></span></div>';
      } else if (msg.type === 'lara') {
        row.classList.add('is-lara');
        row.innerHTML =
          '<div class="chat-bubble chat-bubble-lara"><p>' +
          msg.text +
          '</p><span class="chat-time">' +
          msg.time +
          '</span></div>';
      } else if (msg.type === 'badge') {
        row.classList.add('is-badge');
        row.innerHTML =
          '<div class="chat-event-pill"><span class="status-dot"></span><span>' +
          msg.text +
          '</span></div>';
      }

      chatBox.insertBefore(row, typingIndicator);
      chatBox.scrollTop = chatBox.scrollHeight;
    }

    function nextStep() {
      if (index >= messages.length) return;
      var current = messages[index];

      if (current.type === 'lara') {
        typingIndicator.classList.add('is-visible');
        chatBox.scrollTop = chatBox.scrollHeight;

        window.setTimeout(function () {
          typingIndicator.classList.remove('is-visible');
          renderMessage(current);
          index += 1;
          window.setTimeout(nextStep, 950);
        }, 1250);
      } else if (current.type === 'badge') {
        renderMessage(current);
        index += 1;
      } else {
        renderMessage(current);
        index += 1;
        window.setTimeout(nextStep, 650);
      }
    }

    function startAnimation() {
      if (started) return;
      started = true;
      window.setTimeout(nextStep, 250);
    }

    if (!('IntersectionObserver' in window)) {
      startAnimation();
      return;
    }

    var chatObserver = new IntersectionObserver(
      function (entries) {
        if (entries[0] && entries[0].isIntersecting) {
          startAnimation();
          chatObserver.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    chatObserver.observe(container);
  }

  function initLeadModalAndTracking() {
    var modal = document.getElementById('lara-lead-modal');
    var form = document.getElementById('lara-lead-form');
    var nameInput = document.getElementById('lead-name');
    var clinicInput = document.getElementById('lead-clinic');
    var phoneInput = document.getElementById('lead-phone');
    var emailInput = document.getElementById('lead-email');
    var adsSelect = document.getElementById('lead-ads');
    var volumeSelect = document.getElementById('lead-volume');
    var goalSelect = document.getElementById('lead-goal');
    var errorBox = document.getElementById('lead-form-error');
    var successBox = document.getElementById('lead-success-box');
    var fallbackLink = document.getElementById('lead-whatsapp-fallback');
    var directLinks = Array.prototype.slice.call(document.querySelectorAll('[data-direct-whatsapp]'));

    function openModal(sourceLabel) {
      if (!modal) return;
      if (errorBox) errorBox.classList.remove('is-visible');
      if (successBox) successBox.classList.remove('is-visible');
      if (form) form.style.display = 'block';
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      pushEvent('whatsapp_modal_open', { cta_source: sourceLabel || 'page_cta' });
      if (nameInput) {
        window.setTimeout(function () {
          nameInput.focus();
        }, 40);
      }
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target && e.target.closest ? e.target.closest('[data-open-lead-modal]') : null;
      if (trigger) {
        var sourceLabel = trigger.dataset.ctaLabel || trigger.textContent.trim();
        var directUrl = buildWhatsAppUrl('', '', '');
        pushEvent('whatsapp_direct_click', { cta_source: sourceLabel || 'page_cta' });
        if (trigger.tagName && trigger.tagName.toLowerCase() === 'a') {
          trigger.setAttribute('href', directUrl);
          return;
        }
        e.preventDefault();
        window.open(directUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      var closeTrigger =
        e.target && e.target.closest ? e.target.closest('[data-close-lead-modal]') : null;
      if (closeTrigger) {
        e.preventDefault();
        closeModal();
        return;
      }

      if (modal && e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    directLinks.forEach(function (link) {
      link.setAttribute('href', buildWhatsAppUrl('', '', ''));
      link.addEventListener('click', function () {
        pushEvent('whatsapp_direct_click', {
          cta_source: link.dataset.ctaLabel || 'modal_direct_link',
        });
      });
    });

    if (phoneInput) {
      phoneInput.addEventListener('input', function () {
        phoneInput.value = formatBrazilPhoneInput(phoneInput.value);
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var variant = getPageVariant();
        var isB2BMulti = variant === 'assistente-virtual-whatsapp';
        var name = nameInput ? nameInput.value.trim() : '';
        var clinic = clinicInput ? clinicInput.value.trim() : '';
        var phone = phoneInput ? phoneInput.value.trim() : '';
        var normalizedPhone = normalizePhoneE164(phone);
        var email = emailInput ? emailInput.value.trim() : '';
        var adsStatus = adsSelect ? adsSelect.value : '';
        var leadVolume = volumeSelect ? volumeSelect.value : '';
        var goal = goalSelect ? goalSelect.value : 'testar_lara_ao_vivo';

        if (!name || name.length < 2) {
          if (errorBox) {
            errorBox.textContent = 'Preencha seu nome para iniciar o teste no WhatsApp.';
            errorBox.classList.add('is-visible');
          }
          if (nameInput) nameInput.focus();
          return;
        }

        if (phone && !normalizedPhone) {
          if (errorBox) {
            errorBox.textContent = 'Se informar o WhatsApp, use DDD válido (ex.: (11) 99999-9999) ou deixe em branco.';
            errorBox.classList.add('is-visible');
          }
          if (phoneInput) phoneInput.focus();
          return;
        }

        if (!clinic || clinic.length < 2) {
          if (errorBox) {
            errorBox.textContent = isB2BMulti
              ? 'Informe o nome e o segmento da sua empresa para continuar.'
              : 'Informe o nome e a especialidade da sua clínica para continuar.';
            errorBox.classList.add('is-visible');
          }
          if (clinicInput) clinicInput.focus();
          return;
        }

        if (errorBox) errorBox.classList.remove('is-visible');

        var waUrl = buildWhatsAppUrl(name, clinic, leadVolume);
        var userData = buildUserData(phone, email);

        persistModalLead({
          timestamp: new Date().toISOString(),
          page_variant: variant,
          name: name,
          clinic: clinic,
          phone: normalizedPhone || null,
          phone_raw: phone || null,
          email: email || null,
          ads: adsStatus || 'nao_informado',
          volume: leadVolume || 'nao_informado',
          goal: goal,
          attribution: attribution,
        });

        var eventPayload = {
          lead_clinic: clinic,
          lead_volume: leadVolume || 'nao_informado',
          lead_goal: goal,
          lead_source: 'modal_submit',
        };
        if (userData) {
          eventPayload.user_data = userData;
        }

        pushEvent('whatsapp_lead_submit', eventPayload);
        pushEvent('whatsapp_lead_click', eventPayload);

        if (fallbackLink) {
          fallbackLink.setAttribute('href', waUrl);
        }
        if (form) form.style.display = 'none';
        if (successBox) successBox.classList.add('is-visible');

        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    var asaasLinks = Array.prototype.slice.call(document.querySelectorAll('[data-asaas-checkout]'));
    asaasLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        pushEvent('asaas_checkout_click', {
          value: 1000,
          currency: 'BRL',
          cta_source: link.dataset.ctaLabel || 'investimento_asaas',
        });
      });
    });

    var loginLinks = Array.prototype.slice.call(document.querySelectorAll('[data-app-login]'));
    loginLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        pushEvent('app_login_click', {
          cta_source: link.dataset.ctaLabel || 'header_login',
        });
      });
    });
  }

  function formatBRL(value) {
    var num = Math.round(Number(value) || 0);
    return 'R$ ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function initDiagnosticWizard() {
    var form = document.getElementById('lara-diagnostic-form');
    if (!form) return;

    var steps = Array.prototype.slice.call(form.querySelectorAll('.wizard-step'));
    var stepLabel = document.getElementById('wizard-step-label');
    var stepPercent = document.getElementById('wizard-step-percent');
    var progressBar = document.getElementById('wizard-progressbar');
    var progressFill = document.getElementById('wizard-progress-fill');
    var errorBox = document.getElementById('diag-form-error');
    var currentStep = 1;
    var startedEventSent = false;

    var state = {
      specialty: 'Clínica / Consultório',
      dailyLeads: 18,
      dailyLeadsLabel: '10 a 25 leads/dia',
      responseLossRate: 0.22,
      responseLabel: '15 a 30 minutos',
      avgTicket: 450,
      ticketLabel: 'R$ 250 a R$ 600',
    };

    function goToStep(stepNum) {
      currentStep = Math.max(1, Math.min(steps.length, stepNum));
      steps.forEach(function (el) {
        var isTarget = Number(el.dataset.step) === currentStep;
        el.classList.toggle('is-active', isTarget);
      });
      var pct = Math.round((currentStep / steps.length) * 100);
      if (stepLabel) stepLabel.textContent = 'Passo ' + currentStep + ' de ' + steps.length;
      if (stepPercent) stepPercent.textContent = pct + '%';
      if (progressFill) progressFill.style.width = pct + '%';
      if (progressBar) progressBar.setAttribute('aria-valuenow', String(pct));

      if (currentStep === 5) {
        var nameField = document.getElementById('diag-name');
        if (nameField) {
          window.setTimeout(function () {
            nameField.focus();
          }, 50);
        }
      }
    }

    form.addEventListener('click', function (e) {
      var opt = e.target && e.target.closest ? e.target.closest('.wizard-option') : null;
      if (opt) {
        if (!startedEventSent) {
          startedEventSent = true;
          pushEvent('diagnostic_start', { funnel_step: 'calculadora_raio_x' });
        }

        var field = opt.dataset.field;
        var val = opt.dataset.value;
        var label = opt.dataset.label || val;

        if (field === 'specialty') {
          state.specialty = val;
        } else if (field === 'dailyLeads') {
          state.dailyLeads = Number(val) || 18;
          state.dailyLeadsLabel = label;
        } else if (field === 'responseLossRate') {
          state.responseLossRate = Number(val) || 0.22;
          state.responseLabel = label;
        } else if (field === 'avgTicket') {
          state.avgTicket = Number(val) || 450;
          state.ticketLabel = label;
        }

        var parentStep = opt.closest('.wizard-step');
        if (parentStep) {
          Array.prototype.slice
            .call(parentStep.querySelectorAll('.wizard-option'))
            .forEach(function (btn) {
              btn.classList.remove('is-selected');
            });
          opt.classList.add('is-selected');
        }

        window.setTimeout(function () {
          goToStep(currentStep + 1);
        }, 120);
        return;
      }

      var backBtn = e.target && e.target.closest ? e.target.closest('[data-wizard-back]') : null;
      if (backBtn) {
        e.preventDefault();
        goToStep(currentStep - 1);
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('diag-name');
      var clinicInput = document.getElementById('diag-clinic');
      var whatsappInput = document.getElementById('diag-whatsapp');
      var emailInput = document.getElementById('diag-email');

      var name = nameInput ? nameInput.value.trim() : '';
      var clinic = clinicInput ? clinicInput.value.trim() : '';
      var whatsapp = whatsappInput ? whatsappInput.value.trim() : '';
      var email = emailInput ? emailInput.value.trim() : '';

      if (!name || name.length < 2 || !clinic || clinic.length < 2 || whatsapp.replace(/\D/g, '').length < 10 || email.indexOf('@') < 1) {
        if (errorBox) {
          errorBox.textContent = 'Preencha nome, clínica, WhatsApp com DDD e um e-mail válido para liberar seu Raio-X.';
          errorBox.classList.add('is-visible');
        }
        return;
      }

      if (errorBox) errorBox.classList.remove('is-visible');

      // Fórmula conservadora (22 dias úteis + leads de fds, 28% conversão potencial em consulta, perda por demora + no-show)
      var monthlyLeads = state.dailyLeads * 26;
      var lostPatients = Math.max(4, Math.round(monthlyLeads * 0.25 * state.responseLossRate));
      var monthlyLoss = lostPatients * state.avgTicket;
      var yearlyLoss = monthlyLoss * 12;

      var resultPayload = {
        name: name,
        clinic: clinic,
        whatsapp: whatsapp,
        email: email,
        specialty: state.specialty,
        dailyLeads: state.dailyLeads,
        dailyLeadsLabel: state.dailyLeadsLabel,
        responseLossRate: state.responseLossRate,
        responseLabel: state.responseLabel,
        avgTicket: state.avgTicket,
        ticketLabel: state.ticketLabel,
        lostPatients: lostPatients,
        monthlyLoss: monthlyLoss,
        yearlyLoss: yearlyLoss,
        attribution: attribution,
        createdAt: new Date().toISOString(),
      };

      try {
        window.localStorage.setItem(DIAGNOSTIC_STORAGE_KEY, JSON.stringify(resultPayload));
      } catch (_) {
        // Ignora caso storage esteja bloqueado
      }

      pushEvent('lead_magnet_submit', {
        lead_magnet_name: 'raio_x_vazamento_whatsapp',
        lead_specialty: state.specialty,
        estimated_monthly_loss: monthlyLoss,
        estimated_lost_patients: lostPatients,
      });

      if (DIAGNOSTIC_WEBHOOK_URL) {
        try {
          fetch(DIAGNOSTIC_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(resultPayload),
            keepalive: true,
          }).catch(function () {});
        } catch (_) {
          // Falha silenciosa para nunca travar o redirecionamento do usuário
        }
      }

      window.location.href = '/obrigado/';
    });
  }

  function initBridgePage() {
    if (getPageVariant() !== 'obrigado') return;

    var data = null;
    try {
      var raw = window.localStorage.getItem(DIAGNOSTIC_STORAGE_KEY);
      if (raw) data = JSON.parse(raw);
    } catch (_) {
      data = null;
    }

    var greetingEl = document.getElementById('bridge-greeting');
    var monthlyLossEl = document.getElementById('bridge-monthly-loss');
    var lostPatientsEl = document.getElementById('bridge-lost-patients');
    var kpiMonthEl = document.getElementById('bridge-kpi-month');
    var kpiYearEl = document.getElementById('bridge-kpi-year');
    var kpiParamsEl = document.getElementById('bridge-kpi-params');

    var displayLoss = data && data.monthlyLoss ? data.monthlyLoss : 11880;
    var displayYear = data && data.yearlyLoss ? data.yearlyLoss : displayLoss * 12;
    var displayPatients = data && data.lostPatients ? data.lostPatients : 26;

    if (data && data.name && greetingEl) {
      greetingEl.textContent = 'Raio-X de ' + data.name + ' · ' + data.clinic;
    }
    if (monthlyLossEl) monthlyLossEl.textContent = formatBRL(displayLoss) + '/mês';
    if (lostPatientsEl) lostPatientsEl.textContent = displayPatients + ' agendamentos perdidos/mês';
    if (kpiMonthEl) kpiMonthEl.textContent = formatBRL(displayLoss);
    if (kpiYearEl) kpiYearEl.textContent = formatBRL(displayYear);
    if (kpiParamsEl && data) {
      kpiParamsEl.textContent = data.dailyLeadsLabel + ' · ' + data.responseLabel;
    }

    // Renderiza player do YouTube automaticamente se o ID do vídeo Não Listado de 90s for configurado
    var videoContainer = document.getElementById('bridge-video-container');
    if (videoContainer && videoContainer.dataset.bridgeVideoId) {
      var vid = videoContainer.dataset.bridgeVideoId.trim();
      if (vid) {
        videoContainer.innerHTML =
          '<div class="bridge-video-embed"><iframe src="https://www.youtube-nocookie.com/embed/' +
          encodeURIComponent(vid) +
          '?rel=0&modestbranding=1" title="Como estancar o vazamento no WhatsApp da sua clínica" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
      }
    }

    // Monta CTA personalizado do WhatsApp com resumo do Raio-X + Ref GCLID
    var bridgeMsg = data
      ? 'Olá! Sou ' +
        data.name +
        ', da ' +
        data.clinic +
        ' (' +
        data.specialty +
        '). Acabei de fazer o Raio-X do WhatsApp (estimativa de ' +
        formatBRL(displayLoss) +
        '/mês de vazamento) e quero testar a Lara ao vivo.'
      : 'Olá! Acabei de ver o Raio-X do WhatsApp e os 5 Scripts Anti-No-Show e quero testar a Lara ao vivo na minha clínica.';

    if (attribution.gclid) {
      bridgeMsg += ' [Ref: ' + attribution.gclid.slice(-10) + ']';
    }

    var bridgeWaUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(bridgeMsg);
    var bridgeCtas = Array.prototype.slice.call(document.querySelectorAll('[data-bridge-wa-cta]'));
    bridgeCtas.forEach(function (cta) {
      cta.setAttribute('href', bridgeWaUrl);
      cta.addEventListener('click', function () {
        pushEvent('thankyou_bridge_cta_click', {
          estimated_monthly_loss: displayLoss,
          cta_source: cta.id || 'scripts_bottom_cta',
        });
      });
    });

    // Botões copiar script
    var copyButtons = Array.prototype.slice.call(document.querySelectorAll('[data-copy-target]'));
    copyButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.dataset.copyTarget;
        var pre = targetId ? document.getElementById(targetId) : null;
        if (!pre) return;
        var text = pre.textContent.trim();
        var originalLabel = btn.textContent;

        function markCopied() {
          btn.textContent = 'Script copiado!';
          btn.classList.add('is-copied');
          window.setTimeout(function () {
            btn.textContent = originalLabel;
            btn.classList.remove('is-copied');
          }, 2000);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(markCopied).catch(markCopied);
        } else {
          markCopied();
        }
      });
    });
  }

  function initYouTubeFacades() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-yt-facade]'));
    if (!buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var vid = (btn.dataset.ytFacade || '').trim();
        if (!vid) return;

        var title = btn.dataset.ytTitle || 'Demonstração real Chama Lara';
        var source = btn.dataset.ytSource || 'lp_section4';

        pushEvent('demo_video_play', {
          video_id: vid,
          video_source: source,
        });

        var wrapper = document.createElement('div');
        wrapper.className = 'bridge-video-embed';

        var iframe = document.createElement('iframe');
        iframe.src =
          'https://www.youtube-nocookie.com/embed/' +
          encodeURIComponent(vid) +
          '?rel=0&modestbranding=1&autoplay=1';
        iframe.title = title;
        iframe.setAttribute(
          'allow',
          'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
        );
        iframe.allowFullscreen = true;

        wrapper.appendChild(iframe);
        if (btn.parentNode) {
          btn.parentNode.replaceChild(wrapper, btn);
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initChatMockup();
    initLeadModalAndTracking();
    initDiagnosticWizard();
    initBridgePage();
    initYouTubeFacades();
  });
})();
