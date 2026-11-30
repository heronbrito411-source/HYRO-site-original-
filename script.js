(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      nav.classList.toggle('is-open', open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
    }));
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const installButton = document.querySelector('#install-link');
  const hint = document.querySelector('#install-hint');
  let installPrompt = null;

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    if (installButton) installButton.innerHTML = 'INSTALAR HYRO <span>↓</span>';
    if (hint) hint.textContent = 'Seu navegador informou que há uma opção de instalação disponível. Toque em “Instalar HYRO” para continuar.';
  });

  if (installButton) {
    installButton.addEventListener('click', async event => {
      if (!installPrompt) {
        if (hint) hint.textContent = 'A instalação automática não está disponível neste navegador ou não foi habilitada pelo aplicativo. O HYRO será aberto; use o menu do navegador para adicionar à tela inicial, se a opção aparecer.';
        return; // O link continua abrindo o aplicativo.
      }
      event.preventDefault();
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (hint) hint.textContent = choice.outcome === 'accepted' ? 'Solicitação de instalação confirmada pelo navegador.' : 'Instalação não concluída. Você ainda pode abrir o aplicativo pelo botão ao lado.';
      installPrompt = null;
    });
  }
})();
