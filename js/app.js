/* ============================================================
   app.js — José André Pereira Portfolio
   GitHub repos fetch, pagination, nav scroll highlight
   ============================================================ */

const GITHUB_USER    = 'josepereira1';
const REPOS_PER_PAGE = 9;

let allRepos    = [];
let currentPage = 1;
let currentSort = 'created';

/* ----------------------------------------------------------
   Date formatting
---------------------------------------------------------- */
function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', { year: 'numeric', month: 'short' });
}

/* ----------------------------------------------------------
   Render current page of repos
---------------------------------------------------------- */
function renderRepos() {
  const container  = document.getElementById('repos-container');
  const pagination = document.getElementById('repos-pagination');

  const start      = (currentPage - 1) * REPOS_PER_PAGE;
  const slice      = allRepos.slice(start, start + REPOS_PER_PAGE);
  const totalPages = Math.ceil(allRepos.length / REPOS_PER_PAGE);

  if (slice.length === 0) {
    container.innerHTML = '<p style="color:var(--muted);text-align:center;padding:2rem;font-family:var(--mono);font-size:0.85rem">No repositories found.</p>';
    pagination.innerHTML = '';
    return;
  }

  container.innerHTML = `<div class="repos-grid">${slice.map(r => `
    <a href="${r.html_url}" target="_blank" rel="noopener" class="repo-card">
      <div class="repo-name">
        <i class="fas fa-book" style="margin-right:0.4rem;font-size:0.72rem;color:var(--muted)"></i>${r.name}
      </div>
      <div class="repo-desc">${r.description
        ? r.description
        : '<span style="color:var(--border);font-style:italic">No description</span>'
      }</div>
      <div class="repo-meta">
        ${r.language ? `<span class="repo-lang">${r.language}</span>` : ''}
        <span class="repo-date">${fmtDate(r.pushed_at)}</span>
      </div>
    </a>
  `).join('')}</div>`;

  // Pagination
  pagination.innerHTML = '';
  if (totalPages > 1) {
    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement('button');
      btn.className = 'page-btn' + (i === currentPage ? ' active' : '');
      btn.textContent = i;
      btn.setAttribute('aria-label', `Page ${i}`);
      btn.addEventListener('click', () => {
        currentPage = i;
        renderRepos();
        document.getElementById('repos-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      pagination.appendChild(btn);
    }
  }
}

/* ----------------------------------------------------------
   Fetch repos from GitHub API
---------------------------------------------------------- */
async function fetchRepos(sort) {
  const container = document.getElementById('repos-container');
  container.innerHTML = '<div class="loader">Loading repositories</div>';
  document.getElementById('repos-pagination').innerHTML = '';

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=${sort}&per_page=100&direction=desc`
    );

    if (res.status === 403) {
      container.innerHTML = '<p style="color:var(--muted);text-align:center;padding:2rem;font-family:var(--mono);font-size:0.85rem">GitHub API rate limit reached. Please try again later.</p>';
      return;
    }

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    allRepos    = await res.json();
    currentPage = 1;
    renderRepos();

  } catch (err) {
    container.innerHTML = '<p style="color:var(--muted);text-align:center;padding:2rem;font-family:var(--mono);font-size:0.85rem">Could not load repositories. Please try again later.</p>';
    console.error('GitHub API error:', err);
  }
}

/* ----------------------------------------------------------
   Sort button handler (called from HTML onclick)
---------------------------------------------------------- */
function sortRepos(btn) {
  if (!btn) return;
  document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentSort = btn.dataset.sort;
  fetchRepos(currentSort);
}

/* ----------------------------------------------------------
   Nav: highlight active section on scroll
---------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ----------------------------------------------------------
   Nav: hamburger toggle
---------------------------------------------------------- */
function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ----------------------------------------------------------
   Footer year
---------------------------------------------------------- */
function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ----------------------------------------------------------
   Project cards — clickable (respects inner links)
---------------------------------------------------------- */
function initProjectCards() {
  document.querySelectorAll('.proj-card[data-href]').forEach(card => {
    card.addEventListener('click', e => {
      if (!e.target.closest('a')) {
        window.open(card.dataset.href, '_blank', 'noopener,noreferrer');
      }
    });
  });
}

/* ----------------------------------------------------------
   Init
---------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  setYear();
  initHamburger();
  initScrollSpy();
  initProjectCards();
  fetchRepos(currentSort);
});
