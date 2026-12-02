document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. SISTEMA GLOBAL DE ACESSIBILIDADE (TEMA, FONTE, CONTRASTE)
     ========================================================= */
  const htmlRoot = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const fontDecrease = document.getElementById('font-decrease');
  const fontReset = document.getElementById('font-reset');
  const fontIncrease = document.getElementById('font-increase');

  // Botões extras da página acessibilidade.html
  const setLightBtn = document.getElementById('set-light-mode');
  const setDarkBtn = document.getElementById('set-dark-mode');
  const panelFontDecrease = document.getElementById('panel-font-decrease');
  const panelFontReset = document.getElementById('panel-font-reset');
  const panelFontIncrease = document.getElementById('panel-font-increase');
  const toggleContrastBtn = document.getElementById('toggle-contrast');
  const toggleSpacingBtn = document.getElementById('toggle-spacing');

  const themeStatus = document.getElementById('theme-status');
  const fontStatus = document.getElementById('font-status');
  const readingStatus = document.getElementById('reading-status');

  // Função central para aplicar Modo Claro ou Escuro
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    localStorage.setItem('lacrossebr-theme', isDark ? 'dark' : 'light');

    if (themeToggle) {
      themeToggle.textContent = isDark ? '☀️ Modo Claro' : '🌙 Modo Escuro';
    }
    if (setLightBtn && setDarkBtn) {
      setLightBtn.classList.toggle('active-option', !isDark);
      setDarkBtn.classList.toggle('active-option', isDark);
    }
    if (themeStatus) {
      themeStatus.textContent = isDark
        ? 'Tema atual: Modo Escuro ativado.'
        : 'Tema atual: Modo Claro ativado.';
    }
  }

  // Inicializa tema salvo
  const savedTheme = localStorage.getItem('lacrossebr-theme') || 'light';
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
      applyTheme(nextTheme);
    });
  }
  if (setLightBtn) setLightBtn.addEventListener('click', () => applyTheme('light'));
  if (setDarkBtn) setDarkBtn.addEventListener('click', () => applyTheme('dark'));

  // Função central para tamanho da fonte (rem)
  let currentFontSize = parseInt(localStorage.getItem('lacrossebr-font-size'), 10) || 16;

  function updateFontSize(newSize) {
    currentFontSize = Math.min(22, Math.max(12, newSize));
    htmlRoot.style.fontSize = `${currentFontSize}px`;
    localStorage.setItem('lacrossebr-font-size', currentFontSize);

    if (fontStatus) {
      const percent = Math.round((currentFontSize / 16) * 100);
      fontStatus.textContent = `Tamanho atual da fonte: ${currentFontSize}px (${percent}%).`;
    }
  }

  updateFontSize(currentFontSize);

  [fontIncrease, panelFontIncrease].forEach(btn => {
    if (btn) btn.addEventListener('click', () => updateFontSize(currentFontSize + 2));
  });
  [fontDecrease, panelFontDecrease].forEach(btn => {
    if (btn) btn.addEventListener('click', () => updateFontSize(currentFontSize - 2));
  });
  [fontReset, panelFontReset].forEach(btn => {
    if (btn) btn.addEventListener('click', () => updateFontSize(16));
  });

  // Alto Contraste e Espaçamento Ampliado
  function updateReadingPreferences() {
    const isHighContrast = localStorage.getItem('lacrossebr-contrast') === 'true';
    const isWideSpacing = localStorage.getItem('lacrossebr-spacing') === 'true';

    document.body.classList.toggle('high-contrast', isHighContrast);
    document.body.classList.toggle('wide-spacing', isWideSpacing);

    if (toggleContrastBtn) toggleContrastBtn.classList.toggle('active-option', isHighContrast);
    if (toggleSpacingBtn) toggleSpacingBtn.classList.toggle('active-option', isWideSpacing);

    if (readingStatus) {
      const activeFeatures = [];
      if (isHighContrast) activeFeatures.push('Alto Contraste');
      if (isWideSpacing) activeFeatures.push('Espaçamento Ampliado');
      readingStatus.textContent = activeFeatures.length
        ? `Ativo: ${activeFeatures.join(' + ')}`
        : 'Configuração padrão de leitura.';
    }
  }

  updateReadingPreferences();

  if (toggleContrastBtn) {
    toggleContrastBtn.addEventListener('click', () => {
      const current = localStorage.getItem('lacrossebr-contrast') === 'true';
      localStorage.setItem('lacrossebr-contrast', String(!current));
      updateReadingPreferences();
    });
  }

  if (toggleSpacingBtn) {
    toggleSpacingBtn.addEventListener('click', () => {
      const current = localStorage.getItem('lacrossebr-spacing') === 'true';
      localStorage.setItem('lacrossebr-spacing', String(!current));
      updateReadingPreferences();
    });
  }

  /* =========================================================
     2. MENU DE NAVEGAÇÃO RESPONSIVO (HAMBÚRGUER)
     ========================================================= */
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* =========================================================
     3. CARROSSEL INTERATIVO COM INDICADORES E AUTOPLAY
     ========================================================= */
  const carouselContainer = document.querySelector('.carousel-container');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');

  if (carouselContainer && slides.length > 0) {
    let currentSlide = 0;

    const indicators = document.createElement('div');
    indicators.className = 'carousel-indicators';
    indicators.setAttribute('aria-label', 'Indicadores de slide');

    const dots = Array.from(slides).map((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = index === 0 ? 'indicator-dot active' : 'indicator-dot';
      dot.setAttribute('aria-label', `Ir para o slide ${index + 1}`);
      dot.addEventListener('click', () => showSlide(index));
      indicators.appendChild(dot);
      return dot;
    });

    carouselContainer.appendChild(indicators);

    function showSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }

    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));

    carouselContainer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') showSlide(currentSlide + 1);
      if (e.key === 'ArrowLeft') showSlide(currentSlide - 1);
    });

    let autoPlay = setInterval(() => showSlide(currentSlide + 1), 6000);
    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoPlay));
    carouselContainer.addEventListener('mouseleave', () => {
      autoPlay = setInterval(() => showSlide(currentSlide + 1), 6000);
    });
  }

  /* =========================================================
     4. ABAS DE PESQUISA DINÂMICAS ("EXPLORE O LACROSSE")
     ========================================================= */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      tabPanes.forEach(pane => {
        pane.classList.toggle('active', pane.id === targetTab);
      });
    });
  });

  /* =========================================================
     5. VALIDAÇÃO DO FORMULÁRIO DE CONTATO (index.html)
     ========================================================= */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nomeInput = document.getElementById('nome');
      const emailInput = document.getElementById('email');
      const mensagemInput = document.getElementById('mensagem');

      const nome = nomeInput.value.trim();
      const email = emailInput.value.trim();
      const mensagem = mensagemInput.value.trim();

      [nomeInput, emailInput, mensagemInput].forEach(el => {
        el.style.borderColor = 'var(--border-color)';
      });

      if (!nome || !email || !mensagem) {
        formFeedback.textContent = '⚠️ Preencha todos os campos obrigatórios (*) antes de enviar.';
        formFeedback.style.color = '#DC2626';
        if (!nome) nomeInput.style.borderColor = '#DC2626';
        if (!email) emailInput.style.borderColor = '#DC2626';
        if (!mensagem) mensagemInput.style.borderColor = '#DC2626';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = '⚠️ Insira um endereço de e-mail válido.';
        formFeedback.style.color = '#DC2626';
        emailInput.style.borderColor = '#DC2626';
        emailInput.focus();
        return;
      }

      formFeedback.textContent = `✅ Inscrição enviada com sucesso, ${nome}! Em breve enviaremos os detalhes do treino.`;
      formFeedback.style.color = 'var(--primary)';
      contactForm.reset();
    });
  }

  /* =========================================================
     6. VALIDAÇÃO DO FORMULÁRIO DE LOGIN (login.html)
     ========================================================= */
  const loginForm = document.getElementById('login-form');
  const loginFeedback = document.getElementById('login-feedback');

  if (loginForm && loginFeedback) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const senha = document.getElementById('login-senha').value.trim();

      if (!email || !senha) {
        loginFeedback.textContent = '⚠️ Preencha seu e-mail e senha para entrar.';
        loginFeedback.style.color = '#DC2626';
        return;
      }

      loginFeedback.textContent = '✅ Autenticação validada! Bem-vindo à Área do Atleta.';
      loginFeedback.style.color = 'var(--primary)';
    });
  }

  /* =========================================================
     7. FALLBACK PARA IMAGENS QUEBRADAS
     ========================================================= */
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => {
      img.src = 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80';
    });
  });
});