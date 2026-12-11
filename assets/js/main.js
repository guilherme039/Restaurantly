/**
* Template Name: Restaurantly
* Updated: Feb 20 2024 with Bootstrap v5.3.2
* Template URL: https://bootstrapmade.com/restaurantly-restaurant-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let header = select('#header')
    let offset = header.offsetHeight

    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos - offset,
      behavior: 'smooth'
    })
  }

  /**
   * Toggle .header-scrolled class to #header when page is scrolled
   */
  let selectHeader = select('#header')
  let selectTopbar = select('#topbar')
  if (selectHeader) {
    const headerScrolled = () => {
      if (window.scrollY > 100) {
        selectHeader.classList.add('header-scrolled')
        if (selectTopbar) {
          selectTopbar.classList.add('topbar-scrolled')
        }
      } else {
        selectHeader.classList.remove('header-scrolled')
        if (selectTopbar) {
          selectTopbar.classList.remove('topbar-scrolled')
        }
      }
    }
    window.addEventListener('load', headerScrolled)
    onscroll(document, headerScrolled)
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  const toggleMobileNav = function(toggleBtn) {
    select('#navbar').classList.toggle('navbar-mobile')
    toggleBtn.classList.toggle('bi-list')
    toggleBtn.classList.toggle('bi-x')
  }

  on('click', '.mobile-nav-toggle', function() {
    toggleMobileNav(this)
  })

  on('keydown', '.mobile-nav-toggle', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleMobileNav(this)
    }
  })

  /**
   * Mobile nav dropdowns activate
   */
  on('click', '.navbar .dropdown > a', function(e) {
    if (select('#navbar').classList.contains('navbar-mobile')) {
      e.preventDefault()
      this.nextElementSibling.classList.toggle('dropdown-active')
    }
  }, true)

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (this.hash && select(this.hash)) {
      e.preventDefault()

      let navbar = select('#navbar')
      if (navbar.classList.contains('navbar-mobile')) {
        navbar.classList.remove('navbar-mobile')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Preloader
   */
  let preloader = select('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove()
    });
  }

  /**
   * Menu isotope, category filter & live search
   */
  window.addEventListener('load', () => {
    let menuContainer = select('.menu-container');
    if (menuContainer) {
      let menuIsotope = new Isotope(menuContainer, {
        itemSelector: '.menu-item',
        layoutMode: 'fitRows'
      });

      let menuFilters = select('#menu-flters li', true);
      let searchInput = select('#menu-search');
      let searchClear = select('#menu-search-clear');
      let emptyState = select('#menu-empty');

      let activeFilter = '*';
      let searchTerm = '';

      const normalizeText = (str) =>
        str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

      const applyMenuFilters = () => {
        const normalizedTerm = normalizeText(searchTerm.trim());

        menuIsotope.arrange({
          filter: function(itemElem) {
            const matchesCategory = activeFilter === '*' || itemElem.matches(activeFilter);
            if (!matchesCategory) return false;
            if (!normalizedTerm) return true;
            const haystack = normalizeText(
              (itemElem.getAttribute('data-dish-name') || '') + ' ' +
              (itemElem.getAttribute('data-dish-desc') || '') + ' ' +
              (itemElem.getAttribute('data-dish-tags') || '') + ' ' +
              (itemElem.textContent || '')
            );
            return haystack.includes(normalizedTerm);
          }
        });
      };

      menuIsotope.on('arrangeComplete', function(filteredItems) {
        if (emptyState) {
          emptyState.classList.toggle('d-none', filteredItems.length > 0);
        }
        AOS.refresh();
      });

      on('click', '#menu-flters li', function(e) {
        e.preventDefault();
        menuFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');
        activeFilter = this.getAttribute('data-filter') || '*';
        applyMenuFilters();
      }, true);

      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          searchTerm = e.target.value;
          if (searchClear) {
            searchClear.classList.toggle('d-none', !searchTerm.trim());
          }
          applyMenuFilters();
        });
      }

      if (searchClear && searchInput) {
        searchClear.addEventListener('click', () => {
          searchInput.value = '';
          searchTerm = '';
          searchClear.classList.add('d-none');
          applyMenuFilters();
          searchInput.focus();
        });
      }
    }

  });

  /**
   * Hero inline local video (plays once on play click, then returns to play button)
   */
  const heroSection = select('#hero');
  const heroVideo = select('#hero-video');
  const heroPlayBtn = select('#hero-play-btn');

  if (heroSection && heroVideo && heroPlayBtn) {
    const resetHeroVideo = () => {
      heroVideo.pause();
      try {
        heroVideo.currentTime = 0;
      } catch (_) {}
      heroSection.classList.remove('is-video-playing');
    };

    const startHeroVideo = () => {
      heroVideo.loop = false;
      try {
        heroVideo.currentTime = 0;
      } catch (_) {}
      heroVideo.muted = false;
      heroSection.classList.add('is-video-playing');

      const playPromise = heroVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          heroVideo.muted = true;
          heroVideo.play().catch(() => {
            resetHeroVideo();
          });
        });
      }
    };

    heroPlayBtn.addEventListener('click', startHeroVideo);
    heroVideo.addEventListener('ended', resetHeroVideo);

    onscroll(document, () => {
      if (heroSection.classList.contains('is-video-playing') && window.scrollY > heroSection.offsetHeight * 0.85) {
        resetHeroVideo();
      }
    });
  }

  /**
   * Top scroll reading progress bar
   */
  const scrollProgress = select('#scroll-progress');
  if (scrollProgress) {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct}%`;
    };
    window.addEventListener('load', updateScrollProgress);
    onscroll(document, updateScrollProgress);
  }

  /**
   * Events slider
   */
  new Swiper('.events-slider', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Testimonials slider
   */
  new Swiper('.testimonials-slider', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 20
      },

      1200: {
        slidesPerView: 3,
        spaceBetween: 20
      }
    }
  });

  /**
   * Initiate gallery lightbox 
   */
  const galleryLightbox = GLightbox({
    selector: '.gallery-lightbox'
  });

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  });

  /**
   * Restaurant opening hours status badge
   */
  const updateOpenStatus = () => {
    const statusBadge = select('#open-status');
    if (!statusBadge) return;

    const statusText = statusBadge.querySelector('.status-text');
    const now = new Date();
    const day = now.getDay(); // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    let isOpen = false;
    let label = 'Fechado no momento';

    if (day >= 2 && day <= 6) {
      const lunchOpen = currentMinutes >= 12 * 60 && currentMinutes < 15 * 60 + 30;
      const dinnerOpen = currentMinutes >= 19 * 60 && currentMinutes < 23 * 60 + 30;
      if (lunchOpen || dinnerOpen) {
        isOpen = true;
        label = lunchOpen ? 'Aberto agora (Almoço)' : 'Aberto agora (Jantar)';
      } else if (currentMinutes < 12 * 60) {
        label = 'Abre hoje às 12h';
      } else if (currentMinutes >= 15 * 60 + 30 && currentMinutes < 19 * 60) {
        label = 'Reabre hoje às 19h';
      } else {
        label = 'Abre amanhã às 12h';
      }
    } else if (day === 0) {
      if (currentMinutes >= 12 * 60 && currentMinutes < 17 * 60) {
        isOpen = true;
        label = 'Aberto agora (Almoço)';
      } else if (currentMinutes < 12 * 60) {
        label = 'Abre hoje às 12h';
      } else {
        label = 'Fechado • Abre terça às 12h';
      }
    } else {
      label = 'Fechado hoje • Abre terça às 12h';
    }

    statusBadge.classList.toggle('is-open', isOpen);
    statusBadge.classList.toggle('is-closed', !isOpen);
    if (statusText) {
      statusText.textContent = label;
    }
  };
  updateOpenStatus();

  /**
   * Dish details modal
   */
  const dishModalEl = select('#dishModal');
  if (dishModalEl && typeof bootstrap !== 'undefined') {
    const dishModal = new bootstrap.Modal(dishModalEl);
    const modalTitle = select('#dishModalTitle');
    const modalCategory = select('#dishModalCategory');
    const modalImg = select('#dishModalImg');
    const modalPrice = select('#dishModalPrice');
    const modalDesc = select('#dishModalDesc');
    const modalPairing = select('#dishModalPairing');
    const modalTags = select('#dishModalTags');
    const reserveBtn = select('#dishModalReserveBtn');

    const openDishModal = (menuItem) => {
      if (!menuItem) return;
      const name = menuItem.getAttribute('data-dish-name') || '';
      const price = menuItem.getAttribute('data-dish-price') || '';
      const category = menuItem.getAttribute('data-dish-category') || '';
      const img = menuItem.getAttribute('data-dish-img') || '';
      const desc = menuItem.getAttribute('data-dish-desc') || '';
      const pairing = menuItem.getAttribute('data-dish-pairing') || '';
      const tagsRaw = menuItem.getAttribute('data-dish-tags') || '';

      modalTitle.textContent = name;
      modalCategory.textContent = category;
      modalPrice.textContent = price;
      modalImg.src = img;
      modalImg.alt = name;
      modalDesc.textContent = desc;
      modalPairing.textContent = pairing;

      modalTags.innerHTML = '';
      if (tagsRaw) {
        tagsRaw.split('|').forEach((tag) => {
          const span = document.createElement('span');
          span.className = 'dish-modal-tag';
          span.textContent = tag.trim();
          modalTags.appendChild(span);
        });
      }

      dishModal.show();
    };

    on('click', '.menu-detail-trigger', function(e) {
      e.preventDefault();
      openDishModal(this.closest('.menu-item'));
    }, true);

    select('.menu .menu-img', true).forEach((img) => {
      img.setAttribute('role', 'button');
      img.setAttribute('tabindex', '0');
    });

    on('click', '.menu .menu-img', function() {
      openDishModal(this.closest('.menu-item'));
    }, true);

    on('keydown', '.menu .menu-img', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDishModal(this.closest('.menu-item'));
      }
    }, true);

    if (reserveBtn) {
      reserveBtn.addEventListener('click', (e) => {
        e.preventDefault();
        dishModal.hide();
        setTimeout(() => {
          if (select('#book-a-table')) {
            scrollto('#book-a-table');
          }
        }, 250);
      });
    }
  }

  /**
   * Reservation date min & Brazilian phone mask
   */
  const getTodayISO = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const dateInput = select('#reserva-data');
  if (dateInput) {
    dateInput.setAttribute('min', getTodayISO());
  }

  const phoneInput = select('#reserva-telefone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let digits = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (digits.length > 10) {
        digits = digits.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
      } else if (digits.length > 6) {
        digits = digits.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
      } else if (digits.length > 2) {
        digits = digits.replace(/^(\d{2})(\d{0,5}).*/, '($1) $2');
      } else if (digits.length > 0) {
        digits = digits.replace(/^(\d{0,2}).*/, '($1');
      }
      e.target.value = digits;
    });
  }

  /**
   * Client-side form handling (Reservation, Contact & Newsletter)
   */
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const clearValidationStates = (form) => {
    form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    const errorBox = form.querySelector('.error-message');
    const sentBox = form.querySelector('.sent-message');
    if (errorBox) errorBox.classList.remove('d-block');
    if (sentBox) sentBox.classList.remove('d-block');
  };

  const showFormError = (form, message, invalidField) => {
    const loadingBox = form.querySelector('.loading');
    const errorBox = form.querySelector('.error-message');
    if (loadingBox) loadingBox.classList.remove('d-block');
    if (invalidField) {
      invalidField.classList.add('is-invalid');
      invalidField.focus();
    }
    if (errorBox) {
      errorBox.textContent = message;
      errorBox.classList.add('d-block');
    }
  };

  const reservationForm = select('#reservation-form');
  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearValidationStates(reservationForm);

      const nomeEl = select('#reserva-nome');
      const emailEl = select('#reserva-email');
      const telEl = select('#reserva-telefone');
      const dataEl = select('#reserva-data');
      const horaEl = select('#reserva-horario');
      const pessoasEl = select('#reserva-pessoas');

      const nome = nomeEl.value.trim();
      const email = emailEl.value.trim();
      const telDigits = telEl.value.replace(/\D/g, '');
      const data = dataEl.value;
      const hora = horaEl.value;
      const pessoas = parseInt(pessoasEl.value, 10);

      if (nome.length < 3) {
        return showFormError(reservationForm, 'Por favor, informe seu nome completo (mínimo de 3 caracteres).', nomeEl);
      }
      if (!isValidEmail(email)) {
        return showFormError(reservationForm, 'Por favor, informe um endereço de e-mail válido.', emailEl);
      }
      if (telDigits.length < 10) {
        return showFormError(reservationForm, 'Por favor, informe um telefone ou WhatsApp válido com DDD.', telEl);
      }
      if (!data || data < getTodayISO()) {
        return showFormError(reservationForm, 'Por favor, selecione uma data válida a partir de hoje.', dataEl);
      }
      const selectedDate = new Date(`${data}T12:00:00`);
      if (selectedDate.getDay() === 1) {
        return showFormError(reservationForm, 'Às segundas-feiras estamos fechados. Escolha uma data de terça a domingo.', dataEl);
      }
      if (!hora) {
        return showFormError(reservationForm, 'Por favor, escolha o horário da reserva.', horaEl);
      }
      if (selectedDate.getDay() === 0 && parseInt(hora.split(':')[0], 10) >= 19) {
        return showFormError(reservationForm, 'Aos domingos funcionamos apenas no almoço (12h00 às 17h00). Selecione um horário até 15:00.', horaEl);
      }
      if (Number.isNaN(pessoas) || pessoas < 1 || pessoas > 20) {
        return showFormError(reservationForm, 'Informe entre 1 e 20 pessoas. Para grupos maiores, use o formulário de contato.', pessoasEl);
      }

      const loadingBox = reservationForm.querySelector('.loading');
      const sentBox = reservationForm.querySelector('.sent-message');
      if (loadingBox) loadingBox.classList.add('d-block');

      const [y, m, d] = data.split('-');
      const dataFormatada = `${d}/${m}/${y}`;

      setTimeout(() => {
        if (loadingBox) loadingBox.classList.remove('d-block');
        if (sentBox) {
          const pessoasLabel = `${pessoas} ${pessoas === 1 ? 'pessoa' : 'pessoas'}`;
          const waText = encodeURIComponent(
            `Olá, Casa Áurea! Gostaria de confirmar minha reserva:\nNome: ${nome}\nData: ${dataFormatada}\nHorário: ${hora}\nPessoas: ${pessoasLabel}`
          );

          sentBox.textContent = '';
          const msgSpan = document.createElement('div');
          msgSpan.textContent = `Reserva pré-registrada para ${nome} (${pessoasLabel}) no dia ${dataFormatada} às ${hora}. Nossa equipe confirmará em breve por WhatsApp ou e-mail.`;
          sentBox.appendChild(msgSpan);

          const waLink = document.createElement('a');
          waLink.href = `https://wa.me/5511984208820?text=${waText}`;
          waLink.target = '_blank';
          waLink.rel = 'noopener noreferrer';
          waLink.className = 'reservation-wa-btn';
          waLink.innerHTML = '<i class="bi bi-whatsapp"></i> Confirmar também pelo WhatsApp';
          sentBox.appendChild(waLink);

          sentBox.classList.add('d-block');
        }
        reservationForm.reset();
        dateInput.setAttribute('min', getTodayISO());
      }, 600);
    });
  }

  const contactForm = select('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearValidationStates(contactForm);

      const nomeEl = select('#contato-nome');
      const emailEl = select('#contato-email');
      const assuntoEl = select('#contato-assunto');
      const msgEl = select('#contato-mensagem');

      if (nomeEl.value.trim().length < 3) {
        return showFormError(contactForm, 'Por favor, informe seu nome completo.', nomeEl);
      }
      if (!isValidEmail(emailEl.value.trim())) {
        return showFormError(contactForm, 'Por favor, informe um e-mail válido.', emailEl);
      }
      if (assuntoEl.value.trim().length < 3) {
        return showFormError(contactForm, 'Por favor, informe o assunto da mensagem.', assuntoEl);
      }
      if (msgEl.value.trim().length < 10) {
        return showFormError(contactForm, 'Escreva uma mensagem com pelo menos 10 caracteres.', msgEl);
      }

      const loadingBox = contactForm.querySelector('.loading');
      const sentBox = contactForm.querySelector('.sent-message');
      const nomeVal = nomeEl.value.trim();
      if (loadingBox) loadingBox.classList.add('d-block');

      setTimeout(() => {
        if (loadingBox) loadingBox.classList.remove('d-block');
        if (sentBox) {
          sentBox.textContent = `Obrigado, ${nomeVal}! Sua mensagem foi recebida e nossa equipe responderá em breve.`;
          sentBox.classList.add('d-block');
        }
        contactForm.reset();
      }, 600);
    });
  }

  const newsletterForm = select('#newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailEl = select('#newsletter-email');
      const feedbackEl = select('#newsletter-feedback');
      const email = emailEl ? emailEl.value.trim() : '';

      if (!feedbackEl) return;
      feedbackEl.classList.remove('is-success', 'is-error');

      if (!isValidEmail(email)) {
        feedbackEl.textContent = 'Informe um e-mail válido para se inscrever.';
        feedbackEl.classList.add('is-error');
        if (emailEl) emailEl.focus();
        return;
      }

      feedbackEl.textContent = 'Inscrição confirmada! Você receberá novidades e convites especiais da Casa Áurea.';
      feedbackEl.classList.add('is-success');
      newsletterForm.reset();
    });
  }

  /**
   * Prevent scroll jump on social placeholder links
   */
  on('click', '.social-placeholder', function(e) {
    e.preventDefault();
  }, true);

})()
