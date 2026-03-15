/**
 * DOM Utilities - Helper functions to keep code DRY
 */

export function $(selector) {
  return document.querySelector(selector);
}

export function $$(selector) {
  return document.querySelectorAll(selector);
}

export function show(element) {
  element.classList.remove('hidden');
}

export function hide(element) {
  element.classList.add('hidden');
}

export function toggle(element) {
  element.classList.toggle('hidden');
}

export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('sv-SE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: 'SEK',
    minimumFractionDigits: 0,
  }).format(amount);
}

/**
 * Renders availability badges for a course
 */
export function renderBadges(course) {
  let html = '';
  if (course.classroom) html += '<span class="badge badge-classroom">Klassrum</span>';
  if (course.remote) html += '<span class="badge badge-remote">Distans</span>';
  html += `<span class="badge badge-days">${course.days} dagar</span>`;
  return html;
}

/**
 * Initializes the hamburger menu toggle
 */
export function initHamburger() {
  const hamburger = $('#hamburger');
  const navLinks = $('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
}

/**
 * Updates the auth navigation section
 */
export function updateAuthNav(user) {
  const authNav = $('#auth-nav');
  if (!authNav) return;

  if (user) {
    authNav.innerHTML = `
      <span class="user-badge">
        ${user.name}
        <button class="logout-btn" id="logout-btn">Logga ut</button>
      </span>
    `;
  } else {
    authNav.innerHTML = `<a href="#" id="login-link">Logga in</a>`;
  }
}
