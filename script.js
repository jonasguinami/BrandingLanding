/* ==========================================================
   LANDING BRANDING
   JAVASCRIPT VANILLA 5.0
========================================================== */

(() => {
  "use strict";

  /* ========================================================
     01. EDIÇÃO RÁPIDA: PREÇOS E CUPONS DO INSTAGRAM

     Para alterar preços, modifique PACKAGE_PRICES
     e mantenha os mesmos textos no HTML.

     Para criar, editar ou desligar cupons:

     active:
       true = cupom ativo
       false = cupom desativado

     type:
       "percent" = desconto em porcentagem
       "fixed" = desconto em reais

     value:
       10 = 10% no tipo percent
       20 = R$ 20 no tipo fixed

     label:
       Descrição breve da promoção.
  ======================================================== */

  const PACKAGE_PRICES = Object.freeze({
    "Pacote Start - R$ 147,00 (1 mês)": 147,

    "Landing Page Avulsa - R$ 350,00 (pagamento único)": 350,

    "Pacote Crescimento - R$ 547,00 (2 meses + 7 dias)": 547,

    "Pacote Autoridade - R$ 797,00 (3 meses)": 797
  });

  const COUPONS = Object.freeze({
    NATAL10: {
      active: true,
      type: "percent",
      value: 10,
      label: "10% OFF especial de Natal",
      expiresAt: "2026-12-25",
      packages: ["start", "crescimento", "autoridade"]
    },

    VIP10: {
      active: false,
      type: "percent",
      value: 10,
      label: "10% OFF para indicações",
      packages: ["start", "crescimento", "autoridade"]
    }
  });

  /* ========================================================
     02. CONFIGURAÇÃO CENTRAL
  ======================================================== */

  const CONFIG = Object.freeze({
    brand: "Landing Branding",

    whatsapp: "5551996618743",

    instagram:
      "https://www.instagram.com/landingbranding/",

    themeStorage: "landing-branding-theme",

    dragThreshold: 7,

    navigationLockDuration: 1500,

    clickSuppressionDuration: 650
  });

  /* ========================================================
     03. DADOS DOS CONCEITOS DE PROJETOS

     Cada chave corresponde ao data-project
     do botão Ver detalhes no HTML.
  ======================================================== */

  const PROJECTS = Object.freeze({
    sos: {
      category: "CASE REAL / SERVIÇO LOCAL",
      title: "SOS Fechaduras POA",
      description:
        "Site institucional e página de conversão para serviço " +
        "de chaveiro em Porto Alegre, focado em visual marcante " +
        "e atendimento rápido pelo WhatsApp.",
      goal:
        "Transformar buscas locais em chamadas diretas, unindo " +
        "identidade em amarelo e preto, busca rápida de serviços " +
        "e orçamento estruturado.",
      package: "Landing Page Avulsa - R$ 350,00 (pagamento único)",
      url: "https://jonasguinami.github.io/sosfechaduraspoa/"
    },

    vertice: {
      category: "CASE REAL / MÍDIA DOOH",
      title: "Vértice Mídia Outdoor",
      description:
        "Landing page comercial para venda de espaço publicitário " +
        "em totens digitais de LED em Porto Alegre e Canoas, " +
        "com foco em autoridade e planos claros.",
      goal:
        "Apresentar pontos estratégicos de veiculação e facilitar " +
        "a contratação de campanhas com navegação limpa e " +
        "conversão direta no WhatsApp.",
      package: "Landing Page Avulsa - R$ 350,00 (pagamento único)",
      url: "https://verticemidiaoutdoor.com"
    },

    direcao: {
      category: "CONCEITO VISUAL",
      title: "Detalhes que comunicam",
      description:
        "Um conceito de direção criativa voltado à coerência " +
        "entre elementos gráficos, conteúdo e personalidade " +
        "da comunicação.",
      goal:
        "Manter consistência visual em diferentes materiais " +
        "e fortalecer a percepção de profissionalismo " +
        "da marca.",
      package: "Projeto Personalizado"
    },

    campanhas: {
      category: "COMUNICAÇÃO VISUAL",
      title: "Novas perspectivas",
      description:
        "Uma proposta de campanha orientada a mensagens " +
        "objetivas, identidade visual marcante " +
        "e presença digital.",
      goal:
        "Organizar conceitos criativos que ajudem " +
        "a destacar diferenciais e manter a comunicação " +
        "da marca relevante.",
      package: "Projeto Personalizado"
    }
  });

  /* ========================================================
     04. UTILITÁRIOS
  ======================================================== */

  const $ = (selector, root = document) => {
    return root.querySelector(selector);
  };

  const $$ = (selector, root = document) => {
    return Array.from(
      root.querySelectorAll(selector)
    );
  };

  function clamp(value, minimum, maximum) {
    return Math.min(
      Math.max(value, minimum),
      maximum
    );
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function scrollBehavior() {
    return reducedMotion.matches
      ? "auto"
      : "smooth";
  }

  function normalizeCoupon(value) {
    return String(value || "")
      .trim()
      .toUpperCase();
  }

  const currencyFormatter = new Intl.NumberFormat(
    "pt-BR",
    {
      style: "currency",
      currency: "BRL"
    }
  );

  function formatCurrency(value) {
    return currencyFormatter.format(value);
  }

  function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(
      object,
      key
    );
  }

  /* ========================================================
     05. CONTEÚDO DINÂMICO
  ======================================================== */

  function setupContent() {
    const currentYear = $("#currentYear");

    if (currentYear) {
      currentYear.textContent = String(
        new Date().getFullYear()
      );
    }

    const instagram = $("#instagramLink");

    if (instagram) {
      try {
        const url = new URL(CONFIG.instagram);

        const validProtocol =
          url.protocol === "https:";

        const validDomain = [
          "instagram.com",
          "www.instagram.com"
        ].includes(
          url.hostname.toLowerCase()
        );

        if (validProtocol && validDomain) {
          instagram.href = url.href;
        }
      } catch (error) {
        console.warn(
          "A URL do Instagram não é válida."
        );
      }
    }

    document.title =
      `${CONFIG.brand} | Posicionamento e Landing Pages`;
  }

  /* ========================================================
     06. TEMA CLARO E ESCURO
  ======================================================== */

  function setupTheme() {
    const root = document.documentElement;

    const toggle = $("#themeToggle");

    const metaTheme = $(
      'meta[name="theme-color"]'
    );

    let savedTheme = null;

    try {
      savedTheme = localStorage.getItem(
        CONFIG.themeStorage
      );
    } catch (error) {
      savedTheme = null;
    }

    function applyTheme(
      theme,
      persist = false
    ) {
      const nextTheme =
        theme === "light"
          ? "light"
          : "dark";

      root.dataset.theme = nextTheme;

      const light =
        nextTheme === "light";

      if (toggle) {
        toggle.setAttribute(
          "aria-pressed",
          String(light)
        );

        toggle.setAttribute(
          "aria-label",
          light
            ? "Ativar tema escuro"
            : "Ativar tema claro"
        );

        toggle.title = light
          ? "Ativar tema escuro"
          : "Ativar tema claro";
      }

      if (metaTheme) {
        metaTheme.content = light
          ? "#FFFFFF"
          : "#09090B";
      }

      if (persist) {
        try {
          localStorage.setItem(
            CONFIG.themeStorage,
            nextTheme
          );
        } catch (error) {
          console.warn(
            "Não foi possível salvar o tema."
          );
        }
      }

      window.dispatchEvent(
        new CustomEvent(
          "landingbranding:themechange"
        )
      );
    }

    applyTheme(savedTheme);

    toggle?.addEventListener(
      "click",
      () => {
        const nextTheme =
          root.dataset.theme === "dark"
            ? "light"
            : "dark";

        applyTheme(nextTheme, true);
      }
    );
  }

  /* ========================================================
     07. IMAGENS COM FALLBACK
  ======================================================== */

  function setupImages() {
    $$(".media-image").forEach((image) => {
      const frame = image.closest(
        ".media-frame"
      );

      if (!frame) {
        return;
      }

      function updateImage() {
        const loaded =
          image.complete &&
          image.naturalWidth > 0;

        frame.classList.toggle(
          "is-loaded",
          loaded
        );
      }

      image.addEventListener(
        "load",
        updateImage
      );

      image.addEventListener(
        "error",
        updateImage
      );

      updateImage();
    });
  }

  /* ========================================================
     08. REVEAL BIDIRECIONAL
  ======================================================== */

  function setupRevealAnimations() {
    if (
      !("IntersectionObserver" in window) ||
      reducedMotion.matches
    ) {
      return;
    }

    const elements = $$(".reveal");

    if (!elements.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "is-visible",
            entry.isIntersecting
          );
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -5% 0px",
        threshold: 0.04
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    document.documentElement.classList.add(
      "js-reveal"
    );
  }

  /* ========================================================
     09. NAVEGAÇÃO E DOCK

     Arquitetura:
     PointerEvents
     Pointer Capture
     Snap por proximidade
     is-preview
     ScrollSpy
     Trava programática
     Refresh de geometria
  ======================================================== */

  function setupNavigation() {
    const progress = $("#scrollProgress");

    const header = $("#siteHeader");

    const dock = $("#dock");

    const track = $("#dock-track");

    const indicator = $("#dock-indicator");

    const headerLinks = $$(".header-link");

    if (!dock || !track || !indicator) {
      console.warn(
        "A estrutura do dock não foi encontrada."
      );

      return;
    }

    /* ----------------------------------------------------
       A. IDENTIFICAR SEÇÕES
    ---------------------------------------------------- */

    const items = $$(".dock__item", track);

    if (!items.length) {
      return;
    }

    const sectionIds = items.map((item) => {
      return item.dataset.target;
    });

    const sections = sectionIds.map((id) => {
      return document.getElementById(id);
    });

    if (
      sections.some((section) => !section)
    ) {
      console.error(
        "Há um data-target sem seção correspondente."
      );

      return;
    }

    /* ----------------------------------------------------
       B. ESTADO
    ---------------------------------------------------- */

    let activeIndex = 0;

    let previewIndex = null;

    let pointerState = null;

    let pointerFrame = 0;

    let scrollFrame = 0;

    let measureFrame = 0;

    let dockRefreshFrame = 0;

    let suppressClickUntil = 0;

    let navigationLock = null;

    let navigationLockTimer = null;

    let navigationSequence = 0;

    let maxScroll = 0;

    let sectionPositions = [];

    let itemGeometry = [];

    let indicatorWidth = 0;

    let proposedIndicatorX = 0;

    /* ----------------------------------------------------
       C. VISIBILIDADE DO DOCK
    ---------------------------------------------------- */

    function isDockVisible() {
      if (
        dock.hidden ||
        track.hidden
      ) {
        return false;
      }

      if (
        dock.getClientRects().length === 0 ||
        track.getClientRects().length === 0
      ) {
        return false;
      }

      return (
        dock.offsetWidth > 0 &&
        track.offsetWidth > 0
      );
    }

    /* ----------------------------------------------------
       D. GEOMETRIA REAL DOS BOTÕES
    ---------------------------------------------------- */

    function readDockGeometry() {
      if (!isDockVisible()) {
        return false;
      }

      const geometry = items.map((item) => {
        const left = item.offsetLeft;

        const width = item.offsetWidth;

        return {
          left,
          width,
          center: left + width / 2
        };
      });

      if (
        geometry.some((item) => {
          return item.width <= 0;
        })
      ) {
        return false;
      }

      itemGeometry = geometry;

      return true;
    }

    /* ----------------------------------------------------
       E. POSICIONAMENTO DO INDICADOR
    ---------------------------------------------------- */

    function placeIndicator(index) {
      const geometry = itemGeometry[index];

      if (!geometry) {
        return;
      }

      indicatorWidth = geometry.width;

      indicator.style.width =
        `${geometry.width}px`;

      indicator.style.transform =
        `translate3d(${geometry.left}px, 0, 0)`;

      dock.classList.add(
        "is-ready"
      );
    }

    function moveIndicatorToX(x) {
      indicator.style.transform =
        `translate3d(${x}px, 0, 0)`;
    }

    /* ----------------------------------------------------
       F. ÍNDICE MAIS PRÓXIMO
    ---------------------------------------------------- */

    function nearestIndexToCenter(centerX) {
      if (!itemGeometry.length) {
        return activeIndex;
      }

      let closestIndex = 0;

      let smallestDistance = Infinity;

      itemGeometry.forEach(
        (geometry, index) => {
          const distance = Math.abs(
            geometry.center - centerX
          );

          if (distance < smallestDistance) {
            smallestDistance = distance;

            closestIndex = index;
          }
        }
      );

      return closestIndex;
    }

    function nearestIndexToX(x) {
      return nearestIndexToCenter(
        x + indicatorWidth / 2
      );
    }

    /* ----------------------------------------------------
       G. LIMITES
    ---------------------------------------------------- */

    function clampIndicatorX(x) {
      if (!itemGeometry.length) {
        return x;
      }

      const first =
        itemGeometry[0];

      const last =
        itemGeometry[itemGeometry.length - 1];

      return clamp(
        x,
        first.left,
        last.left
      );
    }

    /* ----------------------------------------------------
       H. PRÉVIA VISUAL
    ---------------------------------------------------- */

    function setPreview(index) {
      previewIndex = index;

      items.forEach((item, itemIndex) => {
        item.classList.toggle(
          "is-preview",
          index !== null &&
            itemIndex === index
        );
      });
    }

    function clearPreview() {
      setPreview(null);
    }

    /* ----------------------------------------------------
       I. ESTADO ATIVO
    ---------------------------------------------------- */

    function setActive(
      index,
      force = false
    ) {
      const next = clamp(
        index,
        0,
        items.length - 1
      );

      if (
        next === activeIndex &&
        !force
      ) {
        return;
      }

      activeIndex = next;

      items.forEach((item, itemIndex) => {
        const selected =
          itemIndex === next;

        item.classList.toggle(
          "is-active",
          selected
        );

        if (selected) {
          item.setAttribute(
            "aria-current",
            "page"
          );
        } else {
          item.removeAttribute(
            "aria-current"
          );
        }
      });

      const currentId =
        sectionIds[next];

      headerLinks.forEach((link) => {
        const selected =
          link.hash === `#${currentId}`;

        link.classList.toggle(
          "is-active",
          selected
        );

        if (selected) {
          link.setAttribute(
            "aria-current",
            "location"
          );
        } else {
          link.removeAttribute(
            "aria-current"
          );
        }
      });

      if (!pointerState?.dragging) {
        placeIndicator(next);
      }
    }

    /* ----------------------------------------------------
       J. RECALIBRAÇÃO
    ---------------------------------------------------- */

    function refreshDock() {
      if (!isDockVisible()) {
        return false;
      }

      if (!readDockGeometry()) {
        return false;
      }

      if (pointerState?.dragging) {
        return true;
      }

      placeIndicator(activeIndex);

      return true;
    }

    function scheduleRefreshDock() {
      if (dockRefreshFrame) {
        return;
      }

      dockRefreshFrame =
        requestAnimationFrame(() => {
          dockRefreshFrame = 0;

          refreshDock();
        });
    }

    window.addEventListener(
      "landingbranding:themechange",
      scheduleRefreshDock
    );

    /* ----------------------------------------------------
       K. MEDIR SEÇÕES
    ---------------------------------------------------- */

    function measureSections() {
      sectionPositions = sections.map((section) => {
        return (
          section.getBoundingClientRect().top +
          window.scrollY
        );
      });

      maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight
      );
    }

    /* ----------------------------------------------------
       L. SCROLLSPY
    ---------------------------------------------------- */

    function findScrollIndex() {
      const reference =
        window.scrollY +
        Math.min(
          window.innerHeight * 0.4,
          400
        );

      let result = 0;

      for (
        let index = 0;
        index < sectionPositions.length;
        index++
      ) {
        if (
          sectionPositions[index] <= reference
        ) {
          result = index;
        }
      }

      if (
        maxScroll - window.scrollY <= 8
      ) {
        return sections.length - 1;
      }

      return result;
    }

    /* ----------------------------------------------------
       M. PROGRESSO DE SCROLL
    ---------------------------------------------------- */

    function updateProgress() {
      if (!progress) {
        return;
      }

      const ratio =
        maxScroll > 0
          ? clamp(
              window.scrollY / maxScroll,
              0,
              1
            )
          : 0;

      progress.style.transform =
        `scaleX(${ratio})`;
    }

    /* ----------------------------------------------------
       N. ATUALIZAÇÃO POR FRAME
    ---------------------------------------------------- */

    function updateScrollFrame() {
      scrollFrame = 0;

      updateProgress();

      header?.classList.toggle(
        "is-scrolled",
        window.scrollY > 35
      );

      if (navigationLock !== null) {
        return;
      }

      if (pointerState?.dragging) {
        return;
      }

      setActive(
        findScrollIndex()
      );
    }

    function scheduleScrollFrame() {
      if (scrollFrame) {
        return;
      }

      scrollFrame =
        requestAnimationFrame(
          updateScrollFrame
        );
    }

    /* ----------------------------------------------------
       O. LIBERAR TRAVA
    ---------------------------------------------------- */

    function releaseNavigationLock(sequence) {
      if (
        navigationLock === null ||
        navigationLock.sequence !== sequence
      ) {
        return;
      }

      navigationLock = null;

      if (navigationLockTimer !== null) {
        clearTimeout(
          navigationLockTimer
        );

        navigationLockTimer = null;
      }

      scheduleScrollFrame();
    }

    function finishNavigationIfReached() {
      if (navigationLock === null) {
        return;
      }

      const lock =
        navigationLock;

      const section =
        sections[lock.index];

      if (!section) {
        releaseNavigationLock(
          lock.sequence
        );

        return;
      }

      const offset = parseFloat(
        getComputedStyle(
          document.documentElement
        ).getPropertyValue(
          "--header-offset"
        )
      ) || 110;

      const sectionTop =
        section.getBoundingClientRect().top;

      const nearTarget =
        Math.abs(sectionTop - offset) <= 28;

      const atDocumentEnd =
        maxScroll - window.scrollY <= 8;

      if (
        nearTarget ||
        (
          atDocumentEnd &&
          lock.index === sections.length - 1
        )
      ) {
        releaseNavigationLock(
          lock.sequence
        );
      }
    }

    /* ----------------------------------------------------
       P. NAVEGAÇÃO PROGRAMÁTICA
    ---------------------------------------------------- */

    function navigateTo(
      index,
      updateHash = true
    ) {
      const next = clamp(
        index,
        0,
        sections.length - 1
      );

      const section =
        sections[next];

      if (!section) {
        return;
      }

      if (navigationLockTimer !== null) {
        clearTimeout(
          navigationLockTimer
        );

        navigationLockTimer = null;
      }

      const sequence =
        ++navigationSequence;

      navigationLock = {
        index: next,
        sequence
      };

      setActive(
        next,
        true
      );

      section.scrollIntoView({
        behavior: scrollBehavior(),
        block: "start"
      });

      if (updateHash) {
        try {
          history.replaceState(
            null,
            "",
            `#${section.id}`
          );
        } catch (error) {
          /* A navegação continua funcionando */
        }
      }

      navigationLockTimer =
        window.setTimeout(
          () => {
            releaseNavigationLock(
              sequence
            );
          },
          CONFIG.navigationLockDuration
        );

      scheduleScrollFrame();
    }

    /* ----------------------------------------------------
       Q. BOTÃO QUE ORIGINOU A INTERAÇÃO
    ---------------------------------------------------- */

    function getItemIndexFromTarget(target) {
      if (!(target instanceof Element)) {
        return -1;
      }

      const item =
        target.closest(".dock__item");

      if (
        !item ||
        !track.contains(item)
      ) {
        return -1;
      }

      return items.indexOf(item);
    }

    /* ----------------------------------------------------
       R. RENDERIZAR ARRASTE
    ---------------------------------------------------- */

    function paintPointerFrame() {
      pointerFrame = 0;

      if (!pointerState?.dragging) {
        return;
      }

      const x =
        proposedIndicatorX;

      moveIndicatorToX(x);

      const nearest =
        nearestIndexToX(x);

      if (nearest !== previewIndex) {
        setPreview(nearest);
      }
    }

    function schedulePointerFrame() {
      if (pointerFrame) {
        return;
      }

      pointerFrame =
        requestAnimationFrame(
          paintPointerFrame
        );
    }

    /* ----------------------------------------------------
       S. POINTER DOWN
    ---------------------------------------------------- */

    function onPointerDown(event) {
      if (pointerState !== null) {
        return;
      }

      if (
        event.pointerType === "mouse" &&
        event.button !== 0
      ) {
        return;
      }

      if (event.isPrimary === false) {
        return;
      }

      if (
        !itemGeometry.length &&
        !refreshDock()
      ) {
        return;
      }

      if (!isDockVisible()) {
        return;
      }

      const originGeometry =
        itemGeometry[activeIndex];

      if (!originGeometry) {
        return;
      }

      pointerState = {
        pointerId: event.pointerId,

        startX: event.clientX,

        startY: event.clientY,

        originX: originGeometry.left,

        pressedIndex:
          getItemIndexFromTarget(
            event.target
          ),

        dragging: false
      };

      proposedIndicatorX =
        originGeometry.left;

      try {
        track.setPointerCapture(
          event.pointerId
        );
      } catch (error) {
        pointerState = null;
      }
    }

    /* ----------------------------------------------------
       T. POINTER MOVE
    ---------------------------------------------------- */

    function onPointerMove(event) {
      if (
        !pointerState ||
        event.pointerId !==
          pointerState.pointerId
      ) {
        return;
      }

      const dx =
        event.clientX -
        pointerState.startX;

      const dy =
        event.clientY -
        pointerState.startY;

      const horizontal =
        Math.abs(dx);

      const vertical =
        Math.abs(dy);

      if (!pointerState.dragging) {
        if (
          horizontal <
          CONFIG.dragThreshold
        ) {
          return;
        }

        if (
          horizontal <= vertical
        ) {
          return;
        }

        pointerState.dragging = true;

        dock.classList.add(
          "is-dragging"
        );

        setPreview(activeIndex);
      }

      proposedIndicatorX =
        clampIndicatorX(
          pointerState.originX + dx
        );

      schedulePointerFrame();
    }

    /* ----------------------------------------------------
       U. LIMPAR POINTER
    ---------------------------------------------------- */

    function clearPointerState() {
      if (pointerFrame) {
        cancelAnimationFrame(
          pointerFrame
        );

        pointerFrame = 0;
      }

      dock.classList.remove(
        "is-dragging"
      );

      clearPreview();

      pointerState = null;
    }

    /* ----------------------------------------------------
       V. POINTER UP COM SNAP
    ---------------------------------------------------- */

    function onPointerUp(event) {
      if (
        !pointerState ||
        event.pointerId !==
          pointerState.pointerId
      ) {
        return;
      }

      const state =
        pointerState;

      const dx =
        event.clientX -
        state.startX;

      let targetIndex =
        state.pressedIndex;

      if (state.dragging) {
        const finalX =
          clampIndicatorX(
            state.originX + dx
          );

        moveIndicatorToX(
          finalX
        );

        targetIndex =
          nearestIndexToX(
            finalX
          );
      }

      suppressClickUntil =
        performance.now() +
        CONFIG.clickSuppressionDuration;

      clearPointerState();

      if (
        track.hasPointerCapture(
          event.pointerId
        )
      ) {
        track.releasePointerCapture(
          event.pointerId
        );
      }

      if (targetIndex < 0) {
        placeIndicator(activeIndex);
        return;
      }

      if (
        state.dragging &&
        targetIndex === activeIndex &&
        navigationLock === null
      ) {
        placeIndicator(activeIndex);
        return;
      }

      navigateTo(targetIndex);
    }

    /* ----------------------------------------------------
       W. CANCELAMENTO
    ---------------------------------------------------- */

    function onPointerCancel(event) {
      if (
        !pointerState ||
        event.pointerId !==
          pointerState.pointerId
      ) {
        return;
      }

      clearPointerState();

      placeIndicator(activeIndex);
    }

    function onLostPointerCapture(event) {
      if (
        !pointerState ||
        event.pointerId !==
          pointerState.pointerId
      ) {
        return;
      }

      clearPointerState();

      placeIndicator(activeIndex);
    }

    /* ----------------------------------------------------
       X. LISTENERS POINTER EVENTS
    ---------------------------------------------------- */

    track.addEventListener(
      "pointerdown",
      onPointerDown
    );

    track.addEventListener(
      "pointermove",
      onPointerMove
    );

    track.addEventListener(
      "pointerup",
      onPointerUp
    );

    track.addEventListener(
      "pointercancel",
      onPointerCancel
    );

    track.addEventListener(
      "lostpointercapture",
      onLostPointerCapture
    );

    track.addEventListener(
      "dragstart",
      (event) => {
        event.preventDefault();
      }
    );

    /* ----------------------------------------------------
       Y. CLIQUES E ACESSIBILIDADE
    ---------------------------------------------------- */

    track.addEventListener(
      "click",
      (event) => {
        const index =
          getItemIndexFromTarget(
            event.target
          );

        if (index < 0) {
          return;
        }

        const suppressed =
          performance.now() <
            suppressClickUntil &&
          event.detail !== 0;

        if (suppressed) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }

        event.preventDefault();

        navigateTo(index);
      }
    );

    track.addEventListener(
      "keydown",
      (event) => {
        const currentIndex =
          getItemIndexFromTarget(
            event.target
          );

        if (currentIndex < 0) {
          return;
        }

        let nextIndex = null;

        if (event.key === "ArrowRight") {
          nextIndex = clamp(
            currentIndex + 1,
            0,
            items.length - 1
          );
        }

        if (event.key === "ArrowLeft") {
          nextIndex = clamp(
            currentIndex - 1,
            0,
            items.length - 1
          );
        }

        if (event.key === "Home") {
          nextIndex = 0;
        }

        if (event.key === "End") {
          nextIndex =
            items.length - 1;
        }

        if (nextIndex === null) {
          return;
        }

        event.preventDefault();

        items[nextIndex].focus({
          preventScroll: true
        });

        navigateTo(nextIndex);
      }
    );

    /* ----------------------------------------------------
       Z. LINKS DO HEADER E RODAPÉ
    ---------------------------------------------------- */

    const pageLinks = $$(
      'a[href^="#"]'
    );

    pageLinks.forEach((link) => {
      const id =
        link.hash.slice(1);

      const index =
        sectionIds.indexOf(id);

      if (index === -1) {
        return;
      }

      link.addEventListener(
        "click",
        (event) => {
          event.preventDefault();

          navigateTo(index);
        }
      );
    });

    /* ====================================================
       10. EVENTOS DE SCROLL E RECALIBRAÇÃO
    ==================================================== */

    window.addEventListener(
      "scroll",
      scheduleScrollFrame,
      { passive: true }
    );

    window.addEventListener(
      "scrollend",
      finishNavigationIfReached,
      { passive: true }
    );

    function scheduleMeasure() {
      if (measureFrame) {
        return;
      }

      measureFrame =
        requestAnimationFrame(() => {
          measureFrame = 0;

          measureSections();

          scheduleScrollFrame();

          scheduleRefreshDock();
        });
    }

    window.addEventListener(
      "resize",
      scheduleMeasure,
      { passive: true }
    );

    window.addEventListener(
      "load",
      scheduleMeasure,
      { once: true }
    );

    window.addEventListener(
      "pageshow",
      scheduleMeasure
    );

    window.addEventListener(
      "orientationchange",
      scheduleMeasure,
      { passive: true }
    );

    window.addEventListener(
      "hashchange",
      () => {
        const index =
          sectionIds.indexOf(
            location.hash.slice(1)
          );

        if (index >= 0) {
          navigateTo(index, false);
        }
      }
    );

    /* ----------------------------------------------------
       RESIZE OBSERVER
    ---------------------------------------------------- */

    if ("ResizeObserver" in window) {
      const sectionObserver =
        new ResizeObserver(
          scheduleMeasure
        );

      sections.forEach((section) => {
        sectionObserver.observe(
          section
        );
      });

      const dockObserver =
        new ResizeObserver(
          scheduleRefreshDock
        );

      dockObserver.observe(dock);
      dockObserver.observe(track);
    }

    /* ----------------------------------------------------
       MUTATION OBSERVER
    ---------------------------------------------------- */

    if ("MutationObserver" in window) {
      const visibilityObserver =
        new MutationObserver(
          scheduleRefreshDock
        );

      visibilityObserver.observe(
        dock,
        {
          attributes: true,

          attributeFilter: [
            "hidden",
            "style"
          ]
        }
      );

      visibilityObserver.observe(
        track,
        {
          attributes: true,

          attributeFilter: [
            "hidden",
            "style"
          ]
        }
      );
    }

    /* ----------------------------------------------------
       VISUAL VIEWPORT
    ---------------------------------------------------- */

    window.visualViewport?.addEventListener(
      "resize",
      scheduleMeasure,
      { passive: true }
    );

    /* ----------------------------------------------------
       FONTES
    ---------------------------------------------------- */

    if (
      document.fonts &&
      document.fonts.ready
    ) {
      document.fonts.ready.then(() => {
        scheduleMeasure();
      });
    }

    /* ----------------------------------------------------
       ESTADO INICIAL
    ---------------------------------------------------- */

    measureSections();

    refreshDock();

    const hashIndex =
      sectionIds.indexOf(
        location.hash.slice(1)
      );

    const initialIndex =
      hashIndex >= 0
        ? hashIndex
        : findScrollIndex();

    setActive(
      initialIndex,
      true
    );

    scheduleScrollFrame();

    requestAnimationFrame(() => {
      refreshDock();
      scheduleMeasure();
    });
  }

  /* ========================================================
     10. MODAIS NATIVOS
  ======================================================== */

  function setupModals() {
    const dialogs = $$(
      "dialog.modal"
    );

    const previousFocus =
      new WeakMap();

    const quoteModal =
      $("#quoteModal");

    const projectModal =
      $("#projectModal");

    const formStatus =
      $("#formStatus");

    const fallback =
      $("#whatsappFallback");

    const packageSelect =
      $("#fieldPackage");

    /* ----------------------------------------------------
       A. PRÉ-SELEÇÃO DOS PACOTES
    ---------------------------------------------------- */

    function applySelectedPackage(trigger) {
      if (!packageSelect) {
        return;
      }

      const requestedPackage =
        trigger?.dataset.package ||
        "Projeto Personalizado";

      const availablePackages =
        Array.from(
          packageSelect.options
        ).map((option) => {
          return option.value;
        });

      const selectedPackage =
        availablePackages.includes(
          requestedPackage
        )
          ? requestedPackage
          : "Projeto Personalizado";

      packageSelect.value =
        selectedPackage;

      packageSelect.dispatchEvent(
        new Event(
          "change",
          { bubbles: true }
        )
      );
    }

    /* ----------------------------------------------------
       B. DETALHES DOS PROJETOS
    ---------------------------------------------------- */

    function populateProject(trigger) {
      if (!trigger) {
        return;
      }

      const projectId =
        trigger.dataset.project;

      const project =
        PROJECTS[projectId];

      if (!project) {
        return;
      }

      const category =
        $("#projectModalCategory");

      const title =
        $("#projectModalTitle");

      const description =
        $("#projectModalDescription");

      const goal =
        $("#projectModalGoal");

      if (category) {
        category.textContent =
          project.category;
      }

      if (title) {
        title.textContent =
          project.title;
      }

      if (description) {
        description.textContent =
          project.description;
      }

      if (goal) {
        goal.textContent =
          project.goal;
      }

      const link =
        $("#projectModalLink");

      if (link) {
        if (project.url) {
          link.href = project.url;
          link.hidden = false;
        } else {
          link.hidden = true;
          link.removeAttribute("href");
        }
      }

      const cta =
        $("#projectModalCta");

      if (cta) {
        cta.dataset.package =
          project.package ||
          "Projeto Personalizado";
      }

    }

    /* ----------------------------------------------------
       C. ABRIR MODAL
    ---------------------------------------------------- */

    function openModal(
      modal,
      trigger
    ) {
      if (
        !modal ||
        modal.open
      ) {
        return;
      }

      previousFocus.set(
        modal,
        trigger ||
          document.activeElement
      );

      if (modal === projectModal) {
        populateProject(trigger);
      }

      if (modal === quoteModal) {
        applySelectedPackage(trigger);

        if (formStatus) {
          formStatus.textContent = "";

          formStatus.classList.remove(
            "is-error"
          );
        }

        if (fallback) {
          fallback.hidden = true;
        }
      }

      if (modal === quoteModal && projectModal?.open) {
        const origin = previousFocus.get(projectModal);
        if (origin) {
          previousFocus.set(quoteModal, origin);
        }
        projectModal.close();
      }

      modal.showModal();

      document.body.classList.add(
        "modal-open"
      );

      const isCompact = window.matchMedia(
        "(max-width: 768px)"
      ).matches;

      const focusTarget = isCompact
        ? modal.querySelector("[data-close-modal]")
        : modal.querySelector(
            "input:not([disabled]), select:not([disabled]), [data-close-modal]"
          );

      focusTarget?.focus({
        preventScroll: true
      });
    }

    /* ----------------------------------------------------
       D. DELEGAÇÃO DE CLIQUES
    ---------------------------------------------------- */

    document.addEventListener(
      "click",
      (event) => {
        if (!(event.target instanceof Element)) {
          return;
        }

        const opener =
          event.target.closest(
            "[data-open-modal]"
          );

        if (opener) {
          event.preventDefault();

          const modal =
            document.getElementById(
              opener.dataset.openModal
            );

          openModal(
            modal,
            opener
          );

          return;
        }

        const closer =
          event.target.closest(
            "[data-close-modal]"
          );

        if (closer) {
          event.preventDefault();

          closer.closest(
            "dialog"
          )?.close();
        }
      }
    );

    /* ----------------------------------------------------
       E. BACKDROP E FOCO
    ---------------------------------------------------- */

    dialogs.forEach((modal) => {
      modal.addEventListener(
        "click",
        (event) => {
          if (event.target !== modal) {
            return;
          }

          const rect =
            modal.getBoundingClientRect();

          const inside =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;

          if (!inside) {
            modal.close();
          }
        }
      );

      modal.addEventListener(
        "close",
        () => {
          const openDialogs =
            dialogs.filter((item) => {
              return item.open;
            });

          const previous =
            previousFocus.get(
              modal
            );

          if (!openDialogs.length) {
            document.body.classList.remove(
              "modal-open"
            );

            if (previous?.isConnected) {
              previous.focus({
                preventScroll: true
              });
            }

            return;
          }

          const topDialog =
            openDialogs[openDialogs.length - 1];

          if (
            previous?.isConnected &&
            topDialog.contains(previous)
          ) {
            previous.focus({
              preventScroll: true
            });
          }
        }
      );
    });

  }

  /* ========================================================
     11. CUPONS

     Validação no navegador.
     O valor final deve ser confirmado no atendimento.
  ======================================================== */

  function setupCoupons() {
    const input = $("#fieldCoupon");
    const button = $("#couponApply");
    const removeButton = $("#couponRemove");
    const feedback = $("#couponFeedback");
    const box = $("#couponBox");
    const packageSelect = $("#fieldPackage");

    if (
      !input ||
      !button ||
      !removeButton ||
      !feedback ||
      !box ||
      !packageSelect
    ) {
      return {
        verifyBeforeSubmit: () => null
      };
    }

    let appliedCode = null;

    function getPackageSlug(selectedPackage) {
      const normalized = String(selectedPackage || "").toLowerCase();
      if (normalized.includes("start")) return "start";
      if (normalized.includes("landing page")) return "landing";
      if (normalized.includes("crescimento")) return "crescimento";
      if (normalized.includes("autoridade")) return "autoridade";
      return "";
    }

    function calculateCoupon(code, selectedPackage) {
      if (!code || !hasOwn(COUPONS, code)) {
        return null;
      }

      const coupon = COUPONS[code];

      if (!coupon.active) {
        return null;
      }

      if (coupon.expiresAt) {
        const limit = new Date(`${coupon.expiresAt}T23:59:59`);
        if (Number.isFinite(limit.getTime()) && Date.now() > limit.getTime()) {
          return { expired: true };
        }
      }

      const validType = ["percent", "fixed"].includes(coupon.type);
      const value = Number(coupon.value);

      if (!validType || !Number.isFinite(value) || value < 0) {
        return null;
      }

      if (!selectedPackage) {
        return {
          code,
          coupon,
          calculable: false,
          reason: "no-package"
        };
      }

      if (Array.isArray(coupon.packages) && coupon.packages.length) {
        const slug = getPackageSlug(selectedPackage);
        if (!slug || !coupon.packages.includes(slug)) {
          return {
            code,
            coupon,
            calculable: false,
            reason: "ineligible-package"
          };
        }
      }

      if (!hasOwn(PACKAGE_PRICES, selectedPackage)) {
        return {
          code,
          coupon,
          calculable: false,
          reason: "custom-package"
        };
      }

      const price = PACKAGE_PRICES[selectedPackage];
      const rawDiscount =
        coupon.type === "percent"
          ? price * (value / 100)
          : value;

      const discount = Math.min(price, Math.max(0, rawDiscount));
      const finalPrice = Math.max(
        0,
        Math.round((price - discount) * 100) / 100
      );

      return {
        code,
        coupon,
        calculable: true,
        originalPrice: price,
        discount,
        finalPrice
      };
    }

    function discountLabel(result) {
      if (result.coupon.type === "percent") {
        return `${result.coupon.value}% OFF`;
      }
      return `${formatCurrency(result.coupon.value)} OFF`;
    }

    function setFeedback(message, state = "") {
      feedback.textContent = message;
      feedback.classList.toggle("is-success", state === "success");
      feedback.classList.toggle("is-error", state === "error");
    }

    function resetVisualState() {
      appliedCode = null;
      box.classList.remove("is-applied");
      removeButton.hidden = true;
      setFeedback("");
    }

    function applyCoupon() {
      const code = normalizeCoupon(input.value);
      input.value = code;

      if (!code) {
        resetVisualState();
        return null;
      }

      const result = calculateCoupon(code, packageSelect.value);

      if (!result || result.expired) {
        appliedCode = null;
        box.classList.remove("is-applied");
        removeButton.hidden = true;
        setFeedback(
          result?.expired
            ? "Este cupom expirou. Continue sem cupom ou teste outro código."
            : "Cupom inválido ou expirado. Confira o código ou continue sem cupom.",
          "error"
        );
        return null;
      }

      if (!result.calculable) {
        appliedCode = code;
        box.classList.toggle("is-applied", result.reason !== "ineligible-package");
        removeButton.hidden = false;

        if (result.reason === "no-package") {
          setFeedback(
            `Cupom ${code} válido. Selecione um pacote acima para calcular o desconto.`,
            "success"
          );
        } else if (result.reason === "ineligible-package") {
          const packageNames = {
            start: "Start",
            landing: "Landing Page avulsa",
            crescimento: "Crescimento",
            autoridade: "Autoridade"
          };

          const allowed = (result.coupon.packages || [])
            .map((item) => packageNames[item])
            .filter(Boolean)
            .join(", ")
            .replace(/, ([^,]*)$/, " e $1");

          const isLanding =
            getPackageSlug(packageSelect.value) === "landing";

          setFeedback(
            isLanding
              ? `O cupom ${code} não conta para Landing Page avulsa.` +
                (allowed ? ` Válido para: ${allowed}.` : "")
              : `O cupom ${code} não se aplica ao pacote selecionado.` +
                (allowed ? ` Válido para: ${allowed}.` : ""),
            "error"
          );
        } else {
          setFeedback(
            `Cupom ${code} registrado. O desconto será confirmado no orçamento personalizado.`,
            "success"
          );
        }

        return result;
      }

      appliedCode = code;
      box.classList.add("is-applied");
      removeButton.hidden = false;

      const note = result.coupon.label
        ? ` (${result.coupon.label})`
        : "";

      setFeedback(
        `Cupom ${code} aplicado: ${discountLabel(result)}${note}. ` +
        `De ${formatCurrency(result.originalPrice)} ` +
        `por ${formatCurrency(result.finalPrice)}.`,
        "success"
      );

      return result;
    }

    input.addEventListener("input", () => {
      resetVisualState();
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        applyCoupon();
      }
    });

    button.addEventListener("click", applyCoupon);

    removeButton.addEventListener("click", () => {
      input.value = "";
      resetVisualState();
      input.focus();
    });

    packageSelect.addEventListener("change", () => {
      if (appliedCode) {
        applyCoupon();
      }
    });

    function verifyBeforeSubmit() {
      const code = normalizeCoupon(input.value);
      if (!code) {
        resetVisualState();
        return null;
      }
      return applyCoupon();
    }

    return { verifyBeforeSubmit };
  }

  /* ========================================================
     12. FORMULÁRIO DE ORÇAMENTO
  ======================================================== */

  function setupQuoteForm(couponController) {
    const form = $("#quoteForm");

    const status = $("#formStatus");

    const fallback = $("#whatsappFallback");

    if (
      !form ||
      !status ||
      !fallback
    ) {
      return;
    }

    /* ----------------------------------------------------
       A. CAMPOS

       Somente quatro campos são obrigatórios.
       Pagamento e serviço são opcionais.
    ---------------------------------------------------- */

    const fields = [
      $("#fieldName"),
      $("#fieldCompany"),
      $("#fieldPackage"),
      $("#fieldPayment"),
      $("#fieldService"),
      $("#fieldCity")
    ].filter(Boolean);

    const errorElements = {
      name: $("#errorName"),

      company: $("#errorCompany"),

      package: $("#errorPackage"),

      payment: $("#errorPayment"),

      service: $("#errorService"),

      city: $("#errorCity")
    };

    /* ----------------------------------------------------
       B. VALIDAR CAMPOS
    ---------------------------------------------------- */

    function validateField(field) {
      const value =
        field.value.trim();

      let error = "";

      if (
        field.required &&
        !value
      ) {
        error =
          "Este campo é obrigatório.";
      } else if (
        value &&
        field.name === "name" &&
        value.length < 3
      ) {
        error =
          "Informe um nome com pelo menos 3 caracteres.";
      } else if (
        value &&
        field.name === "company" &&
        value.length < 2
      ) {
        error =
          "Informe sua empresa ou perfil.";
      } else if (
        value &&
        field.name === "city" &&
        value.length < 3
      ) {
        error =
          "Informe sua cidade e estado.";
      }

      field.setCustomValidity(
        error
      );

      field.setAttribute(
        "aria-invalid",
        String(Boolean(error))
      );

      const errorElement =
        errorElements[
          field.name
        ];

      if (errorElement) {
        errorElement.textContent =
          error;
      }

      return !error;
    }

    /* ----------------------------------------------------
       C. ATUALIZAR VALIDAÇÃO
    ---------------------------------------------------- */

    fields.forEach((field) => {
      const refresh = () => {
        validateField(field);

        status.textContent = "";

        status.classList.remove(
          "is-error"
        );

        fallback.hidden = true;
      };

      field.addEventListener(
        "input",
        refresh
      );

      field.addEventListener(
        "change",
        refresh
      );
    });

    /* ----------------------------------------------------
       D. FEEDBACK
    ---------------------------------------------------- */

    function showError(message) {
      status.textContent =
        message;

      status.classList.add(
        "is-error"
      );
    }

    function showSuccess(message) {
      status.textContent =
        message;

      status.classList.remove(
        "is-error"
      );
    }

    /* ----------------------------------------------------
       E. ENVIO
    ---------------------------------------------------- */

    form.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();

        const invalidFields =
          fields.filter((field) => {
            return !validateField(field);
          });

        if (invalidFields.length) {
          showError(
            "Revise os campos destacados antes de continuar."
          );

          invalidFields[0].focus();

          return;
        }

        /* ----------------------------------------------
           F. WHATSAPP OFICIAL
        ---------------------------------------------- */

        const phone = String(
          CONFIG.whatsapp
        ).replace(/\D/g, "");

        if (
          !/^55\d{10,11}$/.test(phone)
        ) {
          showError(
            "O número de WhatsApp configurado " +
            "não está no formato esperado."
          );

          fallback.hidden = true;

          return;
        }

        /* ----------------------------------------------
           G. DADOS DO FORMULÁRIO
        ---------------------------------------------- */

        const data =
          new FormData(form);

        const name = String(
          data.get("name") || ""
        ).trim();

        const company = String(
          data.get("company") || ""
        ).trim();

        const selectedPackage = String(
          data.get("package") || ""
        ).trim();

        const payment = String(
          data.get("payment") || ""
        ).trim();

        const service = String(
          data.get("service") || ""
        ).trim();

        const city = String(
          data.get("city") || ""
        ).trim();

        const informedCoupon = normalizeCoupon(
          data.get("coupon")
        );

        /* ----------------------------------------------
           H. VALIDAR CUPOM AUTOMATICAMENTE
        ---------------------------------------------- */

        const couponResult =
          couponController.verifyBeforeSubmit();

        /* ----------------------------------------------
           I. MONTAR MENSAGEM
        ---------------------------------------------- */

        const message = [
          "Olá, Landing Branding!",
          "",
          "Gostaria de solicitar uma proposta para meu projeto.",
          "",
          "*INFORMAÇÕES DO CONTATO*",
          "",
          `*Nome:* ${name}`,
          `*Empresa ou Instagram:* ${company}`,
          `*Pacote escolhido:* ${selectedPackage}`
        ];

        if (payment) {
          message.push(
            `*Forma de pagamento preferida:* ${payment}`
          );
        }

        if (service) {
          message.push(
            `*Serviço de interesse:* ${service}`
          );
        }

        message.push(
          `*Cidade e estado:* ${city}`
        );

        /* ----------------------------------------------
           J. CUPOM VÁLIDO COM PREÇO CALCULÁVEL
        ---------------------------------------------- */

        if (
          couponResult &&
          couponResult.calculable
        ) {
          const coupon =
            couponResult.coupon;

          const discountText =
            coupon.type === "percent"
              ? `${coupon.value}% OFF`
              : `${formatCurrency(coupon.value)} OFF`;

          message.push(
            "",
            "*CONDIÇÃO PROMOCIONAL*",
            "",
            `*Cupom aplicado:* ${couponResult.code} (${discountText})`,
            `*Valor estimado com desconto:* ${formatCurrency(couponResult.finalPrice)}`
          );
        }

        /* ----------------------------------------------
           K. CUPOM NÃO VALIDADO OU PROJETO PERSONALIZADO
        ---------------------------------------------- */

        if (
          couponResult &&
          !couponResult.calculable &&
          (
            couponResult.reason === "no-package" ||
            couponResult.reason === "custom-package"
          )
        ) {
          message.push(
            "",
            `*Cupom informado (a confirmar):* ${couponResult.code}`
          );
        }

        /* ----------------------------------------------
           L. ENCERRAMENTO
        ---------------------------------------------- */

        message.push(
          "",
          "Gostaria de conhecer as possibilidades e os próximos passos.",
          "",
          "Entendo que valores e promoções serão confirmados no atendimento.",
          "",
          "*Mensagem preparada pelo site Landing Branding*"
        );

        /* ----------------------------------------------
           M. LINK DO WHATSAPP
        ---------------------------------------------- */

        const whatsappURL =
          `https://wa.me/${phone}?text=${
            encodeURIComponent(
              message.join("\n")
            )
          }`;

        fallback.href =
          whatsappURL;

        fallback.hidden = false;

        /* ----------------------------------------------
           N. ABRIR NOVA ABA
        ---------------------------------------------- */

        try {
          window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
          );

          showSuccess(
            "Sua mensagem está preparada. " +
            "Confira o WhatsApp e confirme o envio. " +
            "Se a nova aba não abrir, utilize o link abaixo."
          );
        } catch (error) {
          showError(
            "Não foi possível abrir o WhatsApp " +
            "automaticamente. Utilize o link abaixo."
          );

          console.error(
            "Falha ao abrir o WhatsApp:",
            error
          );
        }
      }
    );
  }

  /* ========================================================
     13. INICIALIZAÇÃO
  ======================================================== */

  function init() {
    setupContent();

    setupTheme();

    setupImages();

    setupRevealAnimations();

    setupNavigation();

    setupModals();

    setupDailyCards();

    const couponController =
      setupCoupons();

    setupQuoteForm(
      couponController
    );
  }

  /* ========================================================
     14. DESTAQUE DOS CARDS DIÁRIOS
  ======================================================== */

  function setupDailyCards() {
    const cards = $$("[data-daily-package]");

    if (!cards.length) {
      return;
    }

    const packageButtons = {
      start: '[data-package*="Start"]',
      crescimento: '[data-package*="Crescimento"]',
      autoridade: '[data-package*="Autoridade"]'
    };

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const key = card.dataset.dailyPackage;
        const selector = packageButtons[key];

        if (!selector) {
          return;
        }

        const targetCard = $(selector)?.closest(".package-card");

        if (!targetCard) {
          return;
        }

        window.setTimeout(() => {
          targetCard.classList.add("is-spotlight");

          window.setTimeout(() => {
            targetCard.classList.remove("is-spotlight");
          }, 1800);
        }, 450);
      });
    });
  }

  init();

})();