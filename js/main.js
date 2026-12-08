/* ==========================================================================
   Наталья Соболь — Интерактивная логика сайта
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Мобильное меню
  const menuBtn = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // 2. Фильтрация карточек услуг (services.html)
  const filterTabs = document.querySelectorAll('.filter-tab');
  const serviceCards = document.querySelectorAll('.service-card[data-category]');
  if (filterTabs.length && serviceCards.length) {
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        filterTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.dataset.filter;
        serviceCards.forEach((card) => {
          const cats = (card.dataset.category || '').split(' ');
          if (filter === 'all' || cats.includes(filter)) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 3. Модальное окно заказа консультации
  const modal = document.getElementById('orderModal');
  const modalServiceInput = document.getElementById('modalService');
  const modalTitleEl = document.getElementById('modalServiceTitle');
  const openModalBtns = document.querySelectorAll('[data-order-service]');
  const closeModalBtn = document.querySelector('.modal-close');

  const openModal = (serviceName) => {
    if (!modal) return;
    if (modalServiceInput) modalServiceInput.value = serviceName;
    if (modalTitleEl) modalTitleEl.textContent = serviceName;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.dataset.orderService);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Отправка заявки в Telegram (для модалки и страницы контактов)
  const setupTelegramForm = (formId, feedbackId) => {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const service = data.get('service') || 'Консультация';
      const name = data.get('name') || '';
      const birth = data.get('birth') || 'не указаны';
      const format = data.get('format') || 'Онлайн или аудио';
      const comment = data.get('comment') || '';

      const message = [
        `Здравствуйте, Наталья! Хочу записаться на разбор: ${service}.`,
        name ? `Имя: ${name}` : '',
        `Данные рождения (дата, время, город): ${birth}`,
        `Формат: ${format}`,
        comment ? `Запрос: ${comment}` : ''
      ].filter(Boolean).join('\n');

      const tgUrl = `https://t.me/nataly_sobol?text=${encodeURIComponent(message)}`;
      window.open(tgUrl, '_blank', 'noopener,noreferrer');

      const feedback = document.getElementById(feedbackId);
      if (feedback) {
        feedback.style.display = 'block';
        feedback.innerHTML = `Заявка сформирована! Если Telegram не открылся автоматически, напишите напрямую <a href="https://t.me/nataly_sobol" target="_blank" rel="noopener" style="color: var(--fanfare); font-weight: 600; text-decoration: underline;">@nataly_sobol</a>.`;
      }
    });
  };

  setupTelegramForm('modalOrderForm', 'modalFeedback');
  setupTelegramForm('contactOrderForm', 'contactFeedback');

  // 4. Интерактивный подбор консультации (forecasts.html)
  const selectorBtns = document.querySelectorAll('.selector-btn');
  const resTitle = document.getElementById('selectorResultTitle');
  const resDesc = document.getElementById('selectorResultDesc');
  const resPrice = document.getElementById('selectorResultPrice');
  const resLink = document.getElementById('selectorResultLink');

  const recommendations = {
    path: {
      title: 'МОЙ ПУТЬ — базовая консультация',
      desc: 'Поможет увидеть свою уникальность, вернуть энергию, понять жизненные сценарии и обрести внутреннюю опору.',
      price: '11 000 ₽',
      href: 'services.html#service-path'
    },
    finance: {
      title: 'ФИНАНСЫ — разбор денежной сферы',
      desc: 'Покажет ваши правила дохода, денежные ниши, точки роста и удачные периоды для увеличения заработка.',
      price: '9 990 ₽',
      href: 'services.html#service-finance'
    },
    love: {
      title: 'ЛЮБОВЬ — разбор сферы отношений',
      desc: 'Раскроет родовые сценарии, подходящий типаж партнёра, благоприятные периоды и правила счастливой пары.',
      price: '9 990 ₽',
      href: 'services.html#service-love'
    },
    year: {
      title: 'ГОДОВОЙ ПРОГНОЗ — Соляр + 5 методов',
      desc: 'Полный навигатор по личному году: здоровье, деньги, работа, отношения, семья и минимизация рисков.',
      price: '16 000 ₽',
      href: 'services.html#service-year'
    },
    nav: {
      title: 'АСТРОНАВИГАТОР 2027 — календарь года',
      desc: 'Тенденции года и рекомендации на каждый месяц по всем сферам жизни в формате Аудио + PDF.',
      price: 'от 3 990 ₽',
      href: 'services.html#service-nav'
    }
  };

  if (selectorBtns.length && resTitle) {
    selectorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectorBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.dataset.rec;
        const item = recommendations[key];
        if (item) {
          resTitle.textContent = item.title;
          resDesc.textContent = item.desc;
          resPrice.textContent = item.price;
          resLink.setAttribute('href', item.href);
        }
      });
    });
  }

  // 5. FAQ Аккордеон (contact.html)
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
    });
  });
});
