document.addEventListener('DOMContentLoaded', function () {

  const toggle = document.getElementById('navbarToggle');
  const nav = document.getElementById('navbarNav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => nav.classList.remove('open'));
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter;
      document.querySelectorAll('.museum-card').forEach(card => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.style.display = '';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  const searchInput = document.getElementById('museumSearch');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const q = this.value.toLowerCase();
      document.querySelectorAll('.museum-card').forEach(card => {
        const name = card.querySelector('.museum-card-name')?.textContent.toLowerCase() || '';
        const loc = card.querySelector('.museum-card-location')?.textContent.toLowerCase() || '';
        card.style.display = (name.includes(q) || loc.includes(q)) ? '' : 'none';
      });
    });
  }

  document.querySelectorAll('.review-nav-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const target = this.dataset.target;

      document.querySelectorAll('.review-nav-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      document.querySelectorAll('.museum-detail').forEach(panel => panel.classList.remove('active'));
      const panel = document.getElementById(target);
      if (panel) {
        panel.classList.add('active');
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.querySelectorAll('[data-goto-review]').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const target = this.dataset.gotoReview;
      window.location.href = `review.html?museum=${target}`;
    });
  });

  if (window.location.pathname.includes('review.html')) {
    const params = new URLSearchParams(window.location.search);
    const museumId = params.get('museum');
    if (museumId) {
      const targetBtn = document.querySelector(`.review-nav-btn[data-target="${museumId}"]`);
      if (targetBtn) {
        targetBtn.click();
        return;
      }
    }

    const firstBtn = document.querySelector('.review-nav-btn');
    if (firstBtn) firstBtn.click();
  }

  document.querySelectorAll('.museum-card-fav').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isFav = this.dataset.fav === 'true';
      this.dataset.fav = isFav ? 'false' : 'true';
      this.textContent = isFav ? '🤍' : '❤️';
    });
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const btn = this.querySelector('[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Mengirim...';

      const data = {
        nama: document.getElementById('nama').value,
        email: document.getElementById('email').value,
        subjek: document.getElementById('subjek').value,
        pesan: document.getElementById('pesan').value,
      };

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        const result = await res.json();

        if (result.success) {
          showToast('✅', 'Pesan berhasil dikirim! Kami akan menghubungi Anda segera.');
          contactForm.reset();
        } else {
          showToast('❌', 'Terjadi kesalahan. Silakan coba lagi.');
        }
      } catch (err) {
        showToast('❌', 'Tidak dapat terhubung ke server.');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Kirim Pesan';
      }
    });
  }

});

function showToast(icon, message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.innerHTML = `<div class="toast-icon" id="toastIcon"></div><span id="toastMsg"></span>`;
    document.body.appendChild(toast);
  }

  document.getElementById('toastIcon').textContent = icon;
  document.getElementById('toastMsg').textContent = message;
  toast.classList.add('show');

  setTimeout(() => toast.classList.remove('show'), 4000);
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault(); 

        const formData = {
            nama: document.getElementById('nama').value,
            email: document.getElementById('email').value,
            subjek: document.getElementById('subjek').value,
            pesan: document.getElementById('pesan').value
        };

        fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
            contactForm.reset();
        })
        .catch(error => console.error('Error:', error));
    });
}