/**
 * Galería Fotográfica Oficial Compartida 2026 — IESTP "Hermanos Cárcamo" (Paita)
 * Provee las 6 fotografías institucionales reales y el visor rotativo limpio
 * utilizado en Inicio (chatbot), Iniciar Sesión (login.html) y Registro (register.html).
 */
(function (global) {
  'use strict';

  const HERCAR_CAMPUS_PHOTOS = [
    {
      src: 'assets/img/fachada-2026.webp',
      short: 'Fachada',
      pos: 'center 48%',
      title: 'Fachada Institucional 2026',
      caption: 'Ingreso principal azul y blanco del IESTP Hermanos Cárcamo',
      alt: 'Fachada principal del IESTP Hermanos Cárcamo con ingreso azul y blanco en Paita',
      actionType: 'action',
      actionTarget: 'ver_admision_completa',
      actionLabel: 'Ver Admisión 2026'
    },
    {
      src: 'assets/img/patio-2026.webp',
      short: 'Patio',
      pos: 'center 52%',
      title: 'Espacios para Aprender',
      caption: 'Patio central y pabellones académicos en Paita Alta',
      alt: 'Vista del patio y pabellones del instituto IESTP Hermanos Cárcamo',
      actionType: 'action',
      actionTarget: 'ver_mapa_campus',
      actionLabel: 'Explorar Ambientes'
    },
    {
      src: 'assets/img/comunidad-2026.webp',
      short: 'Comunidad',
      pos: 'center 24%',
      title: 'Nuestra Comunidad Docente',
      caption: 'Docentes y autoridades en actividad oficial institucional',
      alt: 'Docentes y autoridades durante una actividad institucional',
      actionType: 'action',
      actionTarget: 'ver_plana_docente',
      actionLabel: 'Ver Plana Docente (20)'
    },
    {
      src: 'assets/img/titulacion-2026.webp',
      short: 'Titulación',
      pos: 'center 22%',
      title: 'Ceremonia de Titulación',
      caption: 'Egresados titulados a Nombre de la Nación con certificación oficial',
      alt: 'Graduados con sus diplomas y docentes en ceremonia de titulación',
      actionType: 'action',
      actionTarget: 'ver_titulacion_efsrt',
      actionLabel: 'Requisitos de Titulación'
    },
    {
      src: 'assets/img/embarcacion-2026.webp',
      short: 'Embarcación',
      pos: 'center 52%',
      title: 'Vinculación con el Mar',
      caption: 'Embarcación rotulada Hermanos Cárcamo para prácticas pesqueras',
      alt: 'Embarcación rotulada Hermanos Cárcamo situada en astillero de Paita',
      actionType: 'career',
      actionTarget: 'dpa',
      actionLabel: 'Carrera Pesquería (DPA)'
    },
    {
      src: 'assets/img/movilidad-2026.webp',
      short: 'Movilidad',
      pos: 'center 56%',
      title: 'Nuestra Región Piura',
      caption: 'Movilidad institucional al servicio de los estudiantes de Paita',
      alt: 'Autobús amarillo y azul identificado con el Gobierno Regional de Piura',
      actionType: 'action',
      actionTarget: 'ver_bienestar',
      actionLabel: 'Bienestar y Carné Medio Pasaje'
    }
  ];

  global.HERCAR_CAMPUS_PHOTOS = HERCAR_CAMPUS_PHOTOS;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Inicializa el visor fotográfico rotativo y fondo dinámico en login.html y register.html.
   */
  function initAuthGallery(options = {}) {
    const photos = HERCAR_CAMPUS_PHOTOS;
    if (!photos.length) return null;

    const intervalMs = options.intervalMs || 4500;
    const desktopSlot = document.getElementById(options.desktopSlotId || 'authCampusGallerySlot');
    const mobileSlot = document.getElementById(options.mobileSlotId || 'authMobileBannerSlot');
    const showcaseSubtitle = options.mobileSubtitle || 'IESTP Hermanos Cárcamo • Paita (073) 640152';
    const mobileTitle = options.mobileTitle || 'HercarBot IA · Campus Paita';

    let currentIdx = Math.max(0, Math.min(photos.length - 1, options.initialIdx || 0));
    let timer = null;
    let hoverPaused = false;
    let manualPaused = false;
    let swapSeq = 0;

    // Pre-cargar las 6 fotografías para transiciones instantáneas
    photos.forEach((p) => {
      try {
        const img = new Image();
        img.src = p.src;
      } catch (e) {}
    });

    // Crear capas de fondo ambiental dinámico sincronizado
    let bgStage = document.getElementById('authBgStage');
    if (!bgStage) {
      bgStage = document.createElement('div');
      bgStage.id = 'authBgStage';
      bgStage.className = 'auth-bg-stage';
      bgStage.setAttribute('aria-hidden', 'true');
      bgStage.innerHTML = `
        <div class="auth-bg-layer auth-bg-back" id="authBgBack"></div>
        <div class="auth-bg-layer auth-bg-front" id="authBgFront"></div>
        <div class="auth-bg-scrim"></div>
      `;
      document.body.insertBefore(bgStage, document.body.firstChild);
    }

    const first = photos[currentIdx];

    if (desktopSlot) {
      desktopSlot.innerHTML = `
        <div class="auth-campus-viewer" id="authCampusViewer">
          <div class="auth-campus-stage" id="authCampusStage" title="Haz clic para ampliar o desliza para cambiar">
            <img id="authCampusImgBack" src="${first.src}" alt="" class="auth-campus-img auth-campus-img-back" aria-hidden="true" style="object-position: ${first.pos};" />
            <img id="authCampusImgFront" src="${first.src}" alt="${escapeHtml(first.alt)}" class="auth-campus-img auth-campus-img-front" style="object-position: ${first.pos};" />
            <div class="auth-campus-progress" aria-hidden="true">
              <div class="auth-campus-progress-bar is-running" id="authDesktopProgress"></div>
            </div>
          </div>

          <div class="auth-campus-bar">
            <div class="auth-campus-meta">
              <div class="auth-campus-chip-row">
                <span class="auth-campus-chip">
                  <i class="bi bi-camera-fill"></i>
                  <span id="authCampusTitle">${escapeHtml(first.title)}</span>
                </span>
              </div>
              <div class="auth-campus-caption" id="authCampusCaption">${escapeHtml(first.caption)}</div>
            </div>
            <div class="auth-campus-controls">
              <button type="button" class="auth-gal-btn" data-auth-gal="prev" aria-label="Foto anterior" title="Foto anterior">
                <i class="bi bi-chevron-left"></i>
              </button>
              <span class="auth-gal-counter" id="authDesktopCounter">${currentIdx + 1}/${photos.length}</span>
              <button type="button" class="auth-gal-btn" data-auth-gal="next" aria-label="Siguiente foto" title="Siguiente foto">
                <i class="bi bi-chevron-right"></i>
              </button>
              <button type="button" class="auth-gal-btn" data-auth-gal="expand" aria-label="Ampliar fotografía" title="Ampliar fotografía">
                <i class="bi bi-arrows-fullscreen"></i>
              </button>
            </div>
          </div>

          <div class="auth-campus-pills" role="tablist" aria-label="Fotos oficiales del campus IESTP Hermanos Cárcamo">
            ${photos.map((p, i) => `
              <button type="button" class="auth-campus-pill ${i === currentIdx ? 'active' : ''}" data-auth-gal-idx="${i}" title="${escapeHtml(p.title)}">
                <img src="${p.src}" alt="" class="auth-pill-thumb" aria-hidden="true" />
                <span>${escapeHtml(p.short)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (mobileSlot) {
      mobileSlot.innerHTML = `
        <div class="auth-mobile-campus-wrap" id="authMobileViewer">
          <div class="auth-mobile-photo-stage" id="authMobileStage" title="Toca para ampliar o desliza horizontalmente">
            <img id="authMobImgBack" src="${first.src}" alt="" class="auth-campus-img auth-campus-img-back" aria-hidden="true" style="object-position: ${first.pos};" />
            <img id="authMobImgFront" src="${first.src}" alt="${escapeHtml(first.alt)}" class="auth-campus-img auth-campus-img-front" style="object-position: ${first.pos};" />
            <div class="auth-campus-progress" aria-hidden="true">
              <div class="auth-campus-progress-bar is-running" id="authMobProgress"></div>
            </div>
          </div>
          <div class="auth-mobile-caption-bar">
            <img src="assets/img/logo-hercar.png" onerror="this.src='https://ieshercar.edu.pe/public/assets/img/Logo-Hercar.png'" alt="Escudo IESTP Hermanos Cárcamo" class="auth-mob-logo">
            <div class="auth-mob-text">
              <div class="auth-mob-heading">${escapeHtml(mobileTitle)}</div>
              <div class="auth-mob-sub">
                <span id="authMobPhotoTitle">${escapeHtml(first.title)}</span>
                <span class="opacity-75"> &bull; ${escapeHtml(showcaseSubtitle)}</span>
              </div>
            </div>
            <div class="auth-mob-controls">
              <button type="button" class="auth-mob-btn" data-auth-gal="prev" aria-label="Foto anterior">
                <i class="bi bi-chevron-left"></i>
              </button>
              <span class="auth-mob-counter" id="authMobCounter">${currentIdx + 1}/${photos.length}</span>
              <button type="button" class="auth-mob-btn" data-auth-gal="next" aria-label="Siguiente foto">
                <i class="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    // Lightbox limpio reutilizable dentro de login.html y register.html
    let lightbox = document.getElementById('authCampusLightbox');
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.id = 'authCampusLightbox';
      lightbox.className = 'auth-lightbox-backdrop';
      lightbox.setAttribute('aria-hidden', 'true');
      lightbox.innerHTML = `
        <div class="auth-lightbox-card" role="dialog" aria-modal="true" aria-labelledby="authLightboxTitle">
          <div class="auth-lightbox-head">
            <div>
              <div class="auth-lightbox-title" id="authLightboxTitle">${escapeHtml(first.title)}</div>
              <div class="auth-lightbox-sub" id="authLightboxCaption">${escapeHtml(first.caption)}</div>
            </div>
            <button type="button" class="auth-lightbox-close" id="authLightboxClose" aria-label="Cerrar vista ampliada">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
          <div class="auth-lightbox-img-box">
            <img id="authLightboxImg" src="${first.src}" alt="${escapeHtml(first.alt)}" />
          </div>
          <div class="auth-lightbox-foot">
            <span class="auth-lightbox-count" id="authLightboxCounter">${currentIdx + 1} / ${photos.length}</span>
            <div class="d-flex gap-2">
              <button type="button" class="auth-lightbox-nav" data-auth-lb="prev"><i class="bi bi-chevron-left me-1"></i>Anterior</button>
              <button type="button" class="auth-lightbox-nav" data-auth-lb="next">Siguiente<i class="bi bi-chevron-right ms-1"></i></button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(lightbox);
    }

    function applyBackground(item, isInitial) {
      const back = document.getElementById('authBgBack');
      const front = document.getElementById('authBgFront');
      if (!back || !front || !item) return;

      const urlCss = `url('${item.src}')`;
      if (isInitial) {
        back.style.backgroundImage = urlCss;
        back.style.backgroundPosition = item.pos || 'center center';
        front.style.backgroundImage = urlCss;
        front.style.backgroundPosition = item.pos || 'center center';
        front.style.opacity = '1';
        return;
      }

      if (front.style.backgroundImage) {
        back.style.backgroundImage = front.style.backgroundImage;
        back.style.backgroundPosition = front.style.backgroundPosition || 'center center';
      }
      front.style.opacity = '0';
      const loader = new Image();
      loader.onload = () => {
        front.style.backgroundImage = urlCss;
        front.style.backgroundPosition = item.pos || 'center center';
        void front.offsetWidth;
        front.style.opacity = '1';
      };
      loader.onerror = () => {
        front.style.backgroundImage = urlCss;
        front.style.opacity = '1';
      };
      loader.src = item.src;
    }

    function swapImgPair(backEl, frontEl, item, seq) {
      if (!frontEl || !item) return;
      const oldSrc = frontEl.getAttribute('src');
      const oldPos = frontEl.style.objectPosition || 'center center';

      const commitSwap = () => {
        if (seq !== swapSeq) return;
        if (backEl && oldSrc) {
          backEl.src = oldSrc;
          backEl.style.objectPosition = oldPos;
        }
        frontEl.classList.add('is-pre-swap');
        frontEl.src = item.src;
        frontEl.alt = item.alt;
        frontEl.style.objectPosition = item.pos || 'center center';
        void frontEl.offsetWidth;
        requestAnimationFrame(() => {
          if (seq === swapSeq) {
            frontEl.classList.remove('is-pre-swap');
          }
        });
      };

      const pre = new Image();
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        if (typeof pre.decode === 'function') {
          pre.decode().then(commitSwap).catch(commitSwap);
        } else {
          commitSwap();
        }
      };
      pre.onload = done;
      pre.onerror = done;
      pre.src = item.src;
      if (pre.complete) done();
    }

    function restartProgressBars() {
      ['authDesktopProgress', 'authMobProgress'].forEach((id) => {
        const bar = document.getElementById(id);
        if (!bar) return;
        bar.classList.remove('is-running');
        if (!manualPaused) {
          void bar.offsetWidth;
          bar.classList.add('is-running');
        }
      });
    }

    function updateLightboxContent() {
      const item = photos[currentIdx];
      const lbImg = document.getElementById('authLightboxImg');
      const lbTitle = document.getElementById('authLightboxTitle');
      const lbCap = document.getElementById('authLightboxCaption');
      const lbCnt = document.getElementById('authLightboxCounter');
      if (lbImg) {
        lbImg.src = item.src;
        lbImg.alt = item.alt;
      }
      if (lbTitle) lbTitle.textContent = item.title;
      if (lbCap) lbCap.textContent = item.caption;
      if (lbCnt) lbCnt.textContent = `${currentIdx + 1} / ${photos.length}`;
    }

    function goTo(idx, resetTimer = false) {
      const targetIdx = ((idx % photos.length) + photos.length) % photos.length;
      currentIdx = targetIdx;
      swapSeq += 1;
      const mySeq = swapSeq;
      const item = photos[currentIdx];

      swapImgPair(document.getElementById('authCampusImgBack'), document.getElementById('authCampusImgFront'), item, mySeq);
      swapImgPair(document.getElementById('authMobImgBack'), document.getElementById('authMobImgFront'), item, mySeq);
      applyBackground(item, false);

      const dTitle = document.getElementById('authCampusTitle');
      const dCap = document.getElementById('authCampusCaption');
      const dCnt = document.getElementById('authDesktopCounter');
      const mTitle = document.getElementById('authMobPhotoTitle');
      const mCnt = document.getElementById('authMobCounter');

      if (dTitle) dTitle.textContent = item.title;
      if (dCap) dCap.textContent = item.caption;
      if (dCnt) dCnt.textContent = `${currentIdx + 1}/${photos.length}`;
      if (mTitle) mTitle.textContent = item.title;
      if (mCnt) mCnt.textContent = `${currentIdx + 1}/${photos.length}`;

      document.querySelectorAll('.auth-campus-pill').forEach((btn, i) => {
        btn.classList.toggle('active', i === currentIdx);
      });

      if (lightbox && lightbox.classList.contains('is-open')) {
        updateLightboxContent();
      }

      restartProgressBars();
      if (resetTimer && !manualPaused) {
        startTimer();
      }
    }

    function syncPlayButtons() {
      const iconCls = manualPaused ? 'bi bi-play-fill' : 'bi bi-pause-fill';
      const dIcon = document.getElementById('authDesktopToggleIcon');
      const mIcon = document.getElementById('authMobToggleIcon');
      const dBtn = document.getElementById('authDesktopToggle');
      if (dIcon) dIcon.className = iconCls;
      if (mIcon) mIcon.className = iconCls;
      if (dBtn) {
        dBtn.classList.toggle('is-paused', manualPaused);
        dBtn.title = manualPaused ? 'Reanudar cambio automático' : 'Pausar cambio automático';
      }
      restartProgressBars();
    }

    function togglePlay() {
      manualPaused = !manualPaused;
      syncPlayButtons();
      if (manualPaused) {
        stopTimer();
      } else {
        startTimer();
      }
    }

    function stopTimer() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startTimer() {
      stopTimer();
      if (manualPaused) return;
      timer = setInterval(() => {
        if (hoverPaused || manualPaused || document.hidden) return;
        goTo(currentIdx + 1, false);
      }, intervalMs);
    }

    function openLightbox() {
      if (!lightbox) return;
      updateLightboxContent();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
    }

    // Delegación limpia de clics en controles y selector
    const bindContainer = (root) => {
      if (!root || root.dataset.galBound) return;
      root.dataset.galBound = '1';
      root.addEventListener('click', (e) => {
        const idxBtn = e.target.closest('[data-auth-gal-idx]');
        if (idxBtn) {
          goTo(parseInt(idxBtn.getAttribute('data-auth-gal-idx'), 10) || 0, true);
          return;
        }
        const actBtn = e.target.closest('[data-auth-gal]');
        if (actBtn) {
          const act = actBtn.getAttribute('data-auth-gal');
          if (act === 'prev') goTo(currentIdx - 1, true);
          else if (act === 'next') goTo(currentIdx + 1, true);
          else if (act === 'toggle') togglePlay();
          else if (act === 'expand') openLightbox();
        }
      });
    };

    bindContainer(desktopSlot);
    bindContainer(mobileSlot);

    // Swipe táctil + clic en fotografía para ampliar (rotación continua automática sin pausas)
    ['authCampusStage', 'authMobileStage'].forEach((stageId) => {
      const stage = document.getElementById(stageId);
      if (!stage) return;
      let sx = 0;
      let sy = 0;
      let swiped = false;
      stage.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 1) {
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
          swiped = false;
        }
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) {
          swiped = true;
          goTo(currentIdx + (dx < 0 ? 1 : -1), true);
        }
      }, { passive: true });
      stage.addEventListener('click', () => {
        if (!swiped) openLightbox();
      });
    });

    // Eventos del Lightbox
    if (lightbox && !lightbox.dataset.lbBound) {
      lightbox.dataset.lbBound = '1';
      document.getElementById('authLightboxClose')?.addEventListener('click', closeLightbox);
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
          closeLightbox();
          return;
        }
        const nav = e.target.closest('[data-auth-lb]');
        if (nav) {
          const dir = nav.getAttribute('data-auth-lb') === 'prev' ? -1 : 1;
          goTo(currentIdx + dir, true);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') goTo(currentIdx - 1, true);
        else if (e.key === 'ArrowRight') goTo(currentIdx + 1, true);
      });
    }

    applyBackground(first, true);
    startTimer();
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !manualPaused) {
        restartProgressBars();
        startTimer();
      }
    });

    return {
      goTo,
      togglePlay,
      getCurrentIndex: () => currentIdx
    };
  }

  global.HercarAuthGallery = { init: initAuthGallery };
})(typeof window !== 'undefined' ? window : globalThis);
