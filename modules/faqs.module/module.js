document.addEventListener('DOMContentLoaded', function () {
  const faqModules = document.querySelectorAll('.faq-module');

  faqModules.forEach(faqModule => {
    const faqItems = faqModule.querySelectorAll('.faq-item');
    const faqQuestions = faqModule.querySelectorAll('.faq-question');

    // Cierra todos los FAQ
    function closeAllFaqs() {
      faqItems.forEach(item => {
        item.classList.remove('active');
        const button = item.querySelector('.faq-question');
        if (button) {
          button.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Alterna un FAQ específico
    function toggleFaq(faqItem) {
      const isActive = faqItem.classList.contains('active');

      // Cierra todos primero
      closeAllFaqs();

      // Si NO estaba activo, lo abre
      if (!isActive) {
        faqItem.classList.add('active');
        const button = faqItem.querySelector('.faq-question');
        if (button) {
          button.setAttribute('aria-expanded', 'true');
        }
      }
    }

    // Maneja clic en cada pregunta
    faqQuestions.forEach(button => {
      button.addEventListener('click', function (e) {
        e.preventDefault();
        const faqItem = this.closest('.faq-item');
        if (!faqItem) return;

        toggleFaq(faqItem);

        // Actualiza el hash en la URL
        const faqId = faqItem.getAttribute('id');
        if (faqId) {
          history.pushState(null, null, '#' + faqId);
        }
      });
    });

    // Abre automáticamente un FAQ si hay hash en la URL
    function handleHashNavigation() {
      const hash = window.location.hash;
      if (hash) {
        const targetFaq = faqModule.querySelector(hash);
        if (targetFaq && targetFaq.classList.contains('faq-item')) {
          closeAllFaqs();
          targetFaq.classList.add('active');

          const button = targetFaq.querySelector('.faq-question');
          if (button) {
            button.setAttribute('aria-expanded', 'true');
          }

          // Scroll suave al FAQ
          targetFaq.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    // Escucha cambios en el hash
    window.addEventListener('hashchange', handleHashNavigation);

    // Ejecuta cuando se carga la página
    handleHashNavigation();
  });
});
