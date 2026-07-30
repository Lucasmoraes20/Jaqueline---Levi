document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     1. SISTEMA DE TRADUÇÃO (I18N)
     ========================================= */
  const ptBtn = document.getElementById("ptBtn");
  const enBtn = document.getElementById("enBtn");

  function setLanguage(lang) {
    // Atualiza os botões ativos
    if (lang === "pt") {
      ptBtn.classList.add("active");
      enBtn.classList.remove("active");
    } else {
      enBtn.classList.add("active");
      ptBtn.classList.remove("active");
    }

    // Procura todos os elementos com o atributo data-i18n
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
      const key = el.getAttribute("data-i18n");
      // Certifique-se de que o objeto 'translations' existe (vindo de translations.js)
      if (window.translations && window.translations[lang] && window.translations[lang][key]) {
        el.textContent = window.translations[lang][key];
      }
    });

    // Salva a preferência do usuário
    localStorage.setItem("preferredLang", lang);
  }

  // Eventos de clique nos botões de idioma
  if (ptBtn && enBtn) {
    ptBtn.addEventListener("click", () => setLanguage("pt"));
    enBtn.addEventListener("click", () => setLanguage("en"));

    // Carrega idioma salvo ou padrão (PT)
    const savedLang = localStorage.getItem("preferredLang") || "pt";
    setLanguage(savedLang);
  }


  /* =========================================
     2. EXPLORADOR DE CAMADAS DA PAREDE (TECHNOLOGY)
     ========================================= */
  const layers = document.querySelectorAll(".wall-layer");
  const layerInfos = document.querySelectorAll(".layer-info");

  layers.forEach(layer => {
    layer.addEventListener("click", () => {
      const targetLayer = layer.getAttribute("data-layer");

      // Remove classe active de todas as camadas e infos
      layers.forEach(l => l.classList.remove("active"));
      layerInfos.forEach(info => info.classList.remove("active"));

      // Adiciona classe active na camada clicada e no info correspondente
      layer.classList.add("active");
      const targetInfo = document.getElementById(`layer-info-${targetLayer}`);
      if (targetInfo) {
        targetInfo.classList.add("active");
      }
    });
  });


  /* =========================================
     3. CALCULADORA DE IMPACTO DINÂMICA
     ========================================= */
  const housingUnitsInput = document.getElementById("housing-units");
  const housingUnitsVal = document.getElementById("housing-units-val");
  
  const resMonths = document.getElementById("res-months");
  const resWaste = document.getElementById("res-waste");
  const resHvac = document.getElementById("res-hvac");
  const resCo2 = document.getElementById("res-co2");

  function updateCalculator(units) {
    // Atualiza o texto do valor de unidades selecionadas
    housingUnitsVal.textContent = `${units} unidades`;

    // Lógica de cálculo proporcional baseada nas unidades
    // Exemplo: 500 unidades = 12 meses, 3.750 ton resíduos, etc.
    const months = Math.max(3, Math.round(units * 0.024));
    const waste = Math.round(units * 7.5).toLocaleString("pt-BR");
    const co2 = Math.round(units * 37).toLocaleString("pt-BR");

    // Aplica nos elementos de resultado
    if (resMonths) resMonths.textContent = `${months} meses`;
    if (resWaste) resWaste.textContent = `${waste} toneladas`;
    if (resHvac) resHvac.textContent = `45%`; // Fixo ou proporcional se desejar
    if (resCo2) resCo2.textContent = `${co2} toneladas`;
  }

  if (housingUnitsInput) {
    // Inicializa com o valor padrão do input
    updateCalculator(housingUnitsInput.value);

    // Ouve mudanças no slider
    housingUnitsInput.addEventListener("input", (e) => {
      updateCalculator(e.target.value);
    });
  }


  /* =========================================
     4. MENU MOBILE TOGGLE
     ========================================= */
  const mobileBtn = document.getElementById("mobileBtn");
  const menu = document.getElementById("menu");

  if (mobileBtn && menu) {
    mobileBtn.addEventListener("click", () => {
      // Alterna visibilidade do menu em telas menores
      if (menu.style.display === "flex") {
        menu.style.display = "none";
      } else {
        menu.style.display = "flex";
        menu.style.flexDirection = "column";
        menu.style.position = "absolute";
        menu.style.top = "100%";
        menu.style.left = "0";
        menu.style.width = "100%";
        menu.style.background = "var(--bg-primary)";
        menu.style.padding = "1.5rem";
        menu.style.borderBottom = "1px solid var(--border-glass)";
      }
    });

    // Fecha o menu ao clicar em qualquer link interno (mobile)
    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 968) {
          menu.style.display = "none";
        }
      });
    });
  }

});