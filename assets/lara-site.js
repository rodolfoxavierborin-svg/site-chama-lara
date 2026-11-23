(function () {
  'use strict';

  var WHATSAPP_NUMBER = '5511916636535';
  var ATTRIBUTION_STORAGE_KEY = 'chamalara_attribution';
  var TRACKING_PARAMS = [
    'gclid',
    'gbraid',
    'wbraid',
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
  };

  document.documentElement.classList.add('js-ready');

  function getPageVariant() {
    return (document.body && document.body.dataset && document.body.dataset.pageVariant) || 'principal';
  }

  function readAttribution() {
    var stored = {};
    try {
      var raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
      if (raw) stored = JSON.parse(raw) || {};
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

    if (updated) {
      try {
        window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(stored));
      } catch (_) {
        // Ignora caso storage esteja bloqueado
      }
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

  function buildWhatsAppUrl(name, clinic, goal, adsStatus, leadVolume) {
    var variant = getPageVariant();
    var lines = [];
    if (name && clinic) {
      lines.push(
        'Olá! Sou ' +
          name +
          ', da ' +
          clinic +
          '. ' +
          (goal || 'Quero testar a Lara na minha clínica') +
          (adsStatus ? ' | Anúncios: ' + adsStatus : '') +
          (leadVolume ? ' | Leads/dia: ' + leadVolume : '') +
          '. Vim pela página ' +
          variant +
          '.'
      );
    } else {
      lines.push(
        'Olá! Quero testar a Lara e agendar uma demonstração para minha clínica (página ' +
          variant +
          ').'
      );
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

    var rect = container.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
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
      { threshold: 0.2 }
    );
    chatObserver.observe(container);
  }

  function initLeadModalAndTracking() {
    var modal = document.getElementById('lara-lead-modal');
    var form = document.getElementById('lara-lead-form');
    var nameInput = document.getElementById('lead-name');
    var clinicInput = document.getElementById('lead-clinic');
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
        e.preventDefault();
        openModal(trigger.dataset.ctaLabel || trigger.textContent.trim());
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

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = nameInput ? nameInput.value.trim() : '';
        var clinic = clinicInput ? clinicInput.value.trim() : '';
        var adsStatus = adsSelect ? adsSelect.value : '';
        var leadVolume = volumeSelect ? volumeSelect.value : '';
        var goal = goalSelect ? goalSelect.value : 'Quero implantar na minha clínica (Setup 48h)';

        if (!name || name.length < 2 || !clinic || clinic.length < 2) {
          if (errorBox) {
            errorBox.textContent = 'Preencha seu nome e o nome/especialidade da clínica para iniciar no WhatsApp.';
            errorBox.classList.add('is-visible');
          }
          return;
        }

        if (errorBox) errorBox.classList.remove('is-visible');

        var waUrl = buildWhatsAppUrl(name, clinic, goal, adsStatus, leadVolume);

        pushEvent('whatsapp_lead_submit', {
          lead_clinic: clinic,
          lead_ads: adsStatus || 'nao_informado',
          lead_volume: leadVolume || 'nao_informado',
          lead_goal: goal,
        });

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

  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initChatMockup();
    initLeadModalAndTracking();
  });
})();
