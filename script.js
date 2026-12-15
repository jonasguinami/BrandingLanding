/* ==========================================================
   LANDING BRANDING
   PERFORMANCE EDITION 3.2
   JAVASCRIPT VANILLA
========================================================== */

(() => {
  "use strict";

  /* ========================================================
     01. CONFIGURAÇÃO CENTRAL

     WhatsApp oficial da Landing Branding:
     5551996618743

     Instagram oficial:
     https://www.instagram.com/landingbranding/?hl=en
  ======================================================== */

  const CONFIG = Object.freeze({
    brand: "Landing Branding",

    whatsapp: "5551996618743",

    instagram:
      "https://www.instagram.com/landingbranding/?hl=en",

    themeStorage: "landing-branding-theme",

    services: [
      "Identidade visual e branding",
      "Landing page",
      "Branding e landing page",
      "Direção criativa",
      "Outro projeto"
    ],

    swipeThreshold: 30,

    dragClickThreshold: 8
  });

  /* ========================================================
     02. UTILITÁRIOS
  ======================================================== */

  const $ = (selector, root = document) => {
    return root.querySelector(selector);
  };

  const $$ = (selector, root = document) => {
    return Array.from(
      root.querySelectorAll(selector)
    );
  };

  const clamp = (value, minimum, maximum) => {
    return Math.min(
      Math.max(value, minimum),
      maximum
    );
  };

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function scrollBehavior() {
    return reducedMotion.matches
      ? "auto"
      : "smooth";
  }

  /* ========================================================
     03. CONTEÚDO DINÂMICO
  ======================================================== */

  function setupContent() {
    const currentYear = $("#currentYear");

    if (currentYear) {
      currentYear.textContent = String(
        new Date().getFullYear()
      );
    }

    /* Configurar serviços disponíveis */

    const select = $("#fieldService");

    if (select && CONFIG.services.length) {
      select.replaceChildren(
        new Option(
          "Selecione uma opção",
          ""
        )
      );

      CONFIG.services.forEach((service) => {
        select.add(
          new Option(service, service)
        );
      });
    }

    /* Configurar Instagram oficial */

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
          "Configure uma URL válida do Instagram."
        );
      }
    }

    document.title =
      `${CONFIG.brand} | Design com propósito`;
  }

  /* ========================================================
     04. TEMA CLARO E ESCURO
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
    }

    /* Aplicar tema inicial */

    applyTheme(savedTheme);

    /* Alternância pelo botão */

    toggle?.addEventListener(
      "click",
      () => {
        const next =
          root.dataset.theme === "dark"
            ? "light"
            : "dark";

        applyTheme(next, true);
      }
    );
  }

  /* ========================================================
     05. IMAGENS COM FALLBACK

     As imagens são opcionais e carregadas
     diretamente da pasta principal.
  ======================================================== */

  function setupImages() {
    $$(".media-image").forEach((image) => {
      const frame = image.closest(
        ".media-frame"
      );

      if (!frame) return;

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
     06. ANIMAÇÕES BIDIRECIONAIS

     O observer adiciona a classe quando o
     elemento entra na tela e remove ao sair.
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
     07. NAVEGAÇÃO E PROGRESSO

     Um único requestAnimationFrame sincroniza:
     - Barra de progresso
     - Header
     - ScrollSpy
     - Indicador do dock

     O indicador utiliza somente transform.
  ======================================================== */

  function setupNavigation() {
    const progress = $("#scrollProgress");

    const header = $("#siteHeader");

    const dock = $("#dockShell");

    const track = $("#dockTrack");

    const indicator = $("#dockIndicator");

    const dockItems = track
      ? $$(".dock-item", track)
      : [];

    const headerLinks = $$(".header-link");

    /* Seis seções da página */

    const sectionIds = [
      "inicio",
      "diferenciais",
      "metodo",
      "projetos",
      "pacotes",
      "contato"
    ];

    const sections = sectionIds
      .map((id) => {
        return document.getElementById(id);
      })
      .filter(Boolean);

    const sectionPositions = [];

    let activeIndex = 0;

    let pendingIndex = null;

    let navigationTimer = null;

    let frameScheduled = false;

    let maxScroll = 0;

    let mouseState = null;

    let touchState = null;

    let suppressClickUntil = 0;

    /* ----------------------------------------------------
       A. MEDIR POSIÇÕES DAS SEÇÕES
    ---------------------------------------------------- */

    function measureSections() {
      sectionPositions.length = 0;

      sections.forEach((section) => {
        const top =
          section.getBoundingClientRect().top +
          window.scrollY;

        sectionPositions.push(top);
      });

      maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight
      );
    }

    /* ----------------------------------------------------
       B. PROGRESSO DE SCROLL

       Atualização exclusiva por transform.
    ---------------------------------------------------- */

    function updateProgress() {
      if (!progress) return;

      const ratio = maxScroll > 0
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
       C. INDICADOR DO DOCK

       Cada posição equivale à largura fixa
       de um dos seis itens.
    ---------------------------------------------------- */

    function moveIndicator(index) {
      if (!indicator || !track) {
        return;
      }

      const offset = index * 100;

      indicator.style.transform =
        `translate3d(${offset}%, 0, 0)`;

      track.classList.add("is-ready");
    }

    /* ----------------------------------------------------
       D. ATUALIZAR ÍCONES E LINKS
    ---------------------------------------------------- */

    function setActive(
      index,
      force = false
    ) {
      const next = clamp(
        index,
        0,
        sections.length - 1
      );

      if (
        next === activeIndex &&
        !force
      ) {
        return;
      }

      activeIndex = next;

      const currentId =
        sections[next]?.id;

      if (!currentId) {
        return;
      }

      dockItems.forEach(
        (item, itemIndex) => {
          const selected =
            itemIndex === next;

          item.classList.toggle(
            "is-active",
            selected
          );

          if (selected) {
            item.setAttribute(
              "aria-current",
              "location"
            );
          } else {
            item.removeAttribute(
              "aria-current"
            );
          }
        }
      );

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

      moveIndicator(next);
    }

    /* ----------------------------------------------------
       E. IDENTIFICAR SEÇÃO PELO SCROLL
    ---------------------------------------------------- */

    function findActiveIndex() {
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
       F. ATUALIZAÇÃO POR FRAME
    ---------------------------------------------------- */

    function updateFrame() {
      frameScheduled = false;

      updateProgress();

      header?.classList.toggle(
        "is-scrolled",
        window.scrollY > 35
      );

      if (pendingIndex !== null) {
        return;
      }

      setActive(findActiveIndex());
    }

    function scheduleFrame() {
      if (frameScheduled) {
        return;
      }

      frameScheduled = true;

      requestAnimationFrame(
        updateFrame
      );
    }

    /* ----------------------------------------------------
       G. FINALIZAR NAVEGAÇÃO PROGRAMÁTICA
    ---------------------------------------------------- */

    function finishNavigation() {
      if (navigationTimer !== null) {
        clearTimeout(
          navigationTimer
        );

        navigationTimer = null;
      }

      pendingIndex = null;

      scheduleFrame();
    }

    /* ----------------------------------------------------
       H. NAVEGAR PARA UMA SEÇÃO
    ---------------------------------------------------- */

    function navigateTo(index) {
      const targetIndex = clamp(
        index,
        0,
        sections.length - 1
      );

      const section =
        sections[targetIndex];

      if (!section) {
        return;
      }

      pendingIndex = targetIndex;

      setActive(
        targetIndex,
        true
      );

      if (navigationTimer !== null) {
        clearTimeout(
          navigationTimer
        );
      }

      section.scrollIntoView({
        behavior: scrollBehavior(),
        block: "start"
      });

      try {
        history.replaceState(
          null,
          "",
          `#${section.id}`
        );
      } catch (error) {
        /* A navegação continua funcionando */
      }

      navigationTimer = window.setTimeout(
        finishNavigation,
        1100
      );

      scheduleFrame();
    }

    /* ----------------------------------------------------
       I. AVANÇAR OU RETROCEDER PELO DOCK
    ---------------------------------------------------- */

    function navigateRelative(direction) {
      const baseIndex =
        pendingIndex !== null
          ? pendingIndex
          : activeIndex;

      const nextIndex = clamp(
        baseIndex + direction,
        0,
        sections.length - 1
      );

      if (nextIndex === baseIndex) {
        return;
      }

      navigateTo(nextIndex);
    }

    /* ----------------------------------------------------
       J. BLOQUEAR CLIQUE APÓS ARRASTE
    ---------------------------------------------------- */

    function blockAccidentalClick() {
      suppressClickUntil =
        performance.now() + 500;
    }

    dock?.addEventListener(
      "click",
      (event) => {
        if (
          performance.now() >=
          suppressClickUntil
        ) {
          return;
        }

        event.preventDefault();

        event.stopImmediatePropagation();

        suppressClickUntil = 0;
      },
      true
    );

    /* ----------------------------------------------------
       K. CLIQUE DIRETO NOS ÍCONES
    ---------------------------------------------------- */

    dockItems.forEach(
      (item, index) => {
        item.addEventListener(
          "click",
          (event) => {
            event.preventDefault();

            navigateTo(index);
          }
        );
      }
    );

    /* ----------------------------------------------------
       L. LINKS DO HEADER E RODAPÉ
    ---------------------------------------------------- */

    const pageLinks = $$(
      'a[href^="#"]'
    );

    pageLinks.forEach((link) => {
      if (
        link.closest(".dock-track")
      ) {
        return;
      }

      const id =
        link.hash.slice(1);

      const index = sections.findIndex(
        (section) => {
          return section.id === id;
        }
      );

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
       M. GESTO TOUCH

       Swipe para esquerda:
       próxima seção.

       Swipe para direita:
       seção anterior.
    ==================================================== */

    if (dock) {
      dock.addEventListener(
        "touchstart",
        (event) => {
          if (
            event.touches.length !== 1
          ) {
            touchState = null;
            return;
          }

          const touch =
            event.touches[0];

          touchState = {
            identifier: touch.identifier,
            x: touch.clientX,
            y: touch.clientY
          };
        },
        { passive: true }
      );

      dock.addEventListener(
        "touchend",
        (event) => {
          if (!touchState) {
            return;
          }

          const touch = Array.from(
            event.changedTouches
          ).find((item) => {
            return (
              item.identifier ===
              touchState.identifier
            );
          });

          if (!touch) {
            touchState = null;
            return;
          }

          const dx =
            touch.clientX -
            touchState.x;

          const dy =
            touch.clientY -
            touchState.y;

          touchState = null;

          const horizontal =
            Math.abs(dx);

          const vertical =
            Math.abs(dy);

          const horizontalDominant =
            horizontal >
            vertical * 1.15;

          if (
            !horizontalDominant ||
            horizontal <
              CONFIG.dragClickThreshold
          ) {
            return;
          }

          blockAccidentalClick();

          if (
            horizontal >=
            CONFIG.swipeThreshold
          ) {
            const direction =
              dx < 0 ? 1 : -1;

            navigateRelative(direction);
          }
        },
        { passive: true }
      );

      dock.addEventListener(
        "touchcancel",
        () => {
          touchState = null;
        },
        { passive: true }
      );

      /* ==================================================
         N. ARRASTE COM MOUSE
      ================================================== */

      dock.addEventListener(
        "mousedown",
        (event) => {
          if (event.button !== 0) {
            return;
          }

          mouseState = {
            x: event.clientX,
            y: event.clientY
          };

          dock.classList.add(
            "is-dragging"
          );
        }
      );

      window.addEventListener(
        "mouseup",
        (event) => {
          if (!mouseState) {
            return;
          }

          dock.classList.remove(
            "is-dragging"
          );

          const dx =
            event.clientX -
            mouseState.x;

          const dy =
            event.clientY -
            mouseState.y;

          mouseState = null;

          const horizontal =
            Math.abs(dx);

          const vertical =
            Math.abs(dy);

          const horizontalDominant =
            horizontal >
            vertical * 1.15;

          if (
            !horizontalDominant ||
            horizontal <
              CONFIG.dragClickThreshold
          ) {
            return;
          }

          blockAccidentalClick();

          if (
            horizontal >=
            CONFIG.swipeThreshold
          ) {
            navigateRelative(
              dx < 0 ? 1 : -1
            );
          }
        }
      );

      window.addEventListener(
        "blur",
        () => {
          mouseState = null;

          dock.classList.remove(
            "is-dragging"
          );
        }
      );

      dock.addEventListener(
        "dragstart",
        (event) => {
          event.preventDefault();
        }
      );

      /* ==================================================
         O. NAVEGAÇÃO POR TECLADO
      ================================================== */

      dock.addEventListener(
        "keydown",
        (event) => {
          if (
            !event.target.closest(
              ".dock-item"
            )
          ) {
            return;
          }

          if (
            event.key === "ArrowRight"
          ) {
            event.preventDefault();

            navigateRelative(1);

            dockItems[
              activeIndex
            ]?.focus();
          }

          if (
            event.key === "ArrowLeft"
          ) {
            event.preventDefault();

            navigateRelative(-1);

            dockItems[
              activeIndex
            ]?.focus();
          }
        }
      );
    }

    /* ====================================================
       P. SCROLL E RESIZE OTIMIZADOS
    ==================================================== */

    window.addEventListener(
      "scroll",
      scheduleFrame,
      { passive: true }
    );

    let resizeFrame = false;

    function scheduleMeasure() {
      if (resizeFrame) {
        return;
      }

      resizeFrame = true;

      requestAnimationFrame(() => {
        resizeFrame = false;

        measureSections();

        scheduleFrame();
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

    if (
      "ResizeObserver" in window
    ) {
      const resizeObserver =
        new ResizeObserver(
          scheduleMeasure
        );

      sections.forEach((section) => {
        resizeObserver.observe(
          section
        );
      });
    }

    if (
      "onscrollend" in window
    ) {
      window.addEventListener(
        "scrollend",
        () => {
          if (
            pendingIndex !== null
          ) {
            finishNavigation();
          }
        },
        { passive: true }
      );
    }

    /* ====================================================
       Q. ESTADO INICIAL
    ==================================================== */

    measureSections();

    const initialIndex = Math.max(
      0,
      sections.findIndex(
        (section) => {
          return (
            section.id ===
            location.hash.slice(1)
          );
        }
      )
    );

    setActive(
      initialIndex,
      true
    );

    scheduleFrame();
  }

  /* ========================================================
     08. MODAIS NATIVOS

     Inclui pré-seleção automática de pacotes.
  ======================================================== */

  function setupModals() {
    const dialogs = $$(
      "dialog.modal"
    );

    const previousFocus =
      new WeakMap();

    const quoteModal =
      $("#quoteModal");

    const formStatus =
      $("#formStatus");

    const fallback =
      $("#whatsappFallback");

    const packageSelect =
      $("#fieldPackage");

    /* ----------------------------------------------------
       A. DEFINIR PACOTE ESCOLHIDO

       O valor vem de data-package no botão.

       Para CTAs genéricos, utiliza
       Projeto Personalizado.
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
       B. ABRIR MODAL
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

      if (
        modal === quoteModal
      ) {
        applySelectedPackage(
          trigger
        );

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

      modal.showModal();

      document.body.classList.add(
        "modal-open"
      );

      const focusTarget =
        modal.querySelector(
          "input:not([disabled]), select:not([disabled]), [data-close-modal]"
        );

      focusTarget?.focus({
        preventScroll: true
      });
    }

    /* ----------------------------------------------------
       C. BOTÕES DE ABERTURA E FECHAMENTO
    ---------------------------------------------------- */

    document.addEventListener(
      "click",
      (event) => {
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
       D. BACKDROP E RESTAURAÇÃO DE FOCO
    ---------------------------------------------------- */

    dialogs.forEach((modal) => {
      modal.addEventListener(
        "click",
        (event) => {
          if (
            event.target !== modal
          ) {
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
          const anotherOpen =
            dialogs.some((item) => {
              return item.open;
            });

          if (!anotherOpen) {
            document.body.classList.remove(
              "modal-open"
            );
          }

          const previous =
            previousFocus.get(
              modal
            );

          if (
            previous?.isConnected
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
     09. FORMULÁRIO DE ORÇAMENTO

     Inclui pacote escolhido na validação
     e na mensagem do WhatsApp.
  ======================================================== */

  function setupQuoteForm() {
    const form =
      $("#quoteForm");

    const status =
      $("#formStatus");

    const fallback =
      $("#whatsappFallback");

    if (
      !form ||
      !status ||
      !fallback
    ) {
      return;
    }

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
       A. VALIDAÇÃO INDIVIDUAL
    ---------------------------------------------------- */

    function validateField(field) {
      const value =
        field.value.trim();

      let error = "";

      if (!value) {
        error =
          "Este campo é obrigatório.";
      } else if (
        field.name === "name" &&
        value.length < 3
      ) {
        error =
          "Informe um nome com pelo menos 3 caracteres.";
      } else if (
        field.name === "company" &&
        value.length < 2
      ) {
        error =
          "Informe sua empresa ou perfil.";
      } else if (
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
       B. VALIDAÇÃO DURANTE O PREENCHIMENTO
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
       C. MENSAGENS DE FEEDBACK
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
       D. ENVIO DO FORMULÁRIO
    ---------------------------------------------------- */

    form.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();

        const invalidFields =
          fields.filter((field) => {
            return !validateField(field);
          });

        if (
          invalidFields.length
        ) {
          showError(
            "Revise os campos destacados antes de continuar."
          );

          invalidFields[0].focus();

          return;
        }

        /* ----------------------------------------------
           E. VALIDAR WHATSAPP OFICIAL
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
           F. RECUPERAR DADOS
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

        /* ----------------------------------------------
           G. MENSAGEM DO WHATSAPP

           O pacote inclui nome, valor e período.
           Destino oficial: 5551996618743.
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
          `*Pacote escolhido:* ${selectedPackage}`,
          `*Forma de pagamento:* ${payment}`,
          `*Serviço de interesse:* ${service}`,
          `*Cidade e estado:* ${city}`,
          "",
          "Gostaria de conhecer as possibilidades e os próximos passos.",
          "",
          "*Mensagem preparada pelo site Landing Branding*"
        ].join("\n");

        /* ----------------------------------------------
           H. GERAR URL OFICIAL
        ---------------------------------------------- */

        const whatsappURL =
          `https://wa.me/${phone}?text=${
            encodeURIComponent(message)
          }`;

        /* ----------------------------------------------
           I. LINK ALTERNATIVO
        ---------------------------------------------- */

        fallback.href =
          whatsappURL;

        fallback.hidden = false;

        /* ----------------------------------------------
           J. ABRIR WHATSAPP EM NOVA ABA
        ---------------------------------------------- */

        try {
          window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
          );

          showSuccess(
            "Sua mensagem está preparada. " +
            "Confira a nova aba do WhatsApp antes " +
            "de confirmar o envio. Se não abrir, " +
            "utilize o link abaixo."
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
     10. INICIALIZAÇÃO
  ======================================================== */

  function init() {
    setupContent();

    setupTheme();

    setupImages();

    setupRevealAnimations();

    setupNavigation();

    setupModals();

    setupQuoteForm();
  }

  init();

})();