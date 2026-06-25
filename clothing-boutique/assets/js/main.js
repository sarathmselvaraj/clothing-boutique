document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const darkToggle = document.querySelector('[data-dark-toggle]');
  const rtlToggle = document.querySelector('[data-rtl-toggle]');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => navMenu.classList.toggle('show'));
  }

  if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
  if (localStorage.getItem('layout') === 'rtl') document.body.classList.add('rtl');

  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
  }

  if (rtlToggle) {
    rtlToggle.addEventListener('click', () => {
      document.body.classList.toggle('rtl');
      localStorage.setItem('layout', document.body.classList.contains('rtl') ? 'rtl' : 'ltr');
    });
  }

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      document.querySelectorAll('[data-category]').forEach(item => {
        item.style.display = category === 'all' || item.dataset.category === category ? 'block' : 'none';
      });
    });
  });

  const searchInput = document.querySelector('[data-search]');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.toLowerCase();
      document.querySelectorAll('[data-search-item]').forEach(item => {
        item.style.display = item.textContent.toLowerCase().includes(term) ? 'block' : 'none';
      });
    });
  }

  document.querySelectorAll('form[data-validate]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const requiredFields = form.querySelectorAll('[required]');
      let valid = true;
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = 'red';
          valid = false;
        } else {
          field.style.borderColor = 'var(--border)';
        }
      });
      alert(valid ? 'Form submitted successfully!' : 'Please fill all required fields.');
    });
  });

  const countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 20);
    setInterval(() => {
      const diff = launchDate - new Date();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      countdown.innerHTML = `<div><strong>${days}</strong><br>Days</div><div><strong>${hours}</strong><br>Hours</div><div><strong>${mins}</strong><br>Minutes</div><div><strong>${secs}</strong><br>Seconds</div>`;
    }, 1000);
  }
});
