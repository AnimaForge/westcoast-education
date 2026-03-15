/**
 * Main Application - WestCoast Education
 * Handles course listing, course details, authentication, and booking
 */

import { getAllCourses, getCourseById } from './services/courseService.js';
import { login, register, logout, getSession, isLoggedIn } from './services/authService.js';
import { createBooking } from './services/bookingService.js';
import { $, show, hide, formatDate, formatCurrency, renderBadges, initHamburger, updateAuthNav } from './utils/dom.js';

// State
let currentCourseId = null;

// === Initialize ===
document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
  setupAuthNav();
  setupAuthModal();
  setupBookingModal();
  loadCourses();
  setupBackButton();
});

// === Course Listing ===
async function loadCourses() {
  try {
    const courses = await getAllCourses();
    renderCourseGrid(courses);
  } catch (error) {
    $('#course-grid').innerHTML = '<p>Kunde inte ladda kurser. Se till att json-server körs.</p>';
  }
}

function renderCourseGrid(courses) {
  const grid = $('#course-grid');
  grid.innerHTML = courses.map(course => `
    <article class="course-card" data-id="${course.id}">
      <img src="${course.image}" alt="${course.title}" 
           onerror="this.src='https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop'">
      <div class="course-card-body">
        <h3>${course.title}</h3>
        <div class="course-meta">
          ${renderBadges(course)}
        </div>
        <p class="course-date">Start: ${formatDate(course.startDate)}</p>
      </div>
    </article>
  `).join('');

  // Add click handlers
  grid.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('click', () => showCourseDetail(card.dataset.id));
  });
}

// === Course Detail ===
async function showCourseDetail(id) {
  try {
    const course = await getCourseById(id);
    currentCourseId = course.id;

    const detail = $('#course-detail');
    detail.innerHTML = `
      <div class="course-detail">
        <img src="${course.image}" alt="${course.title}"
             onerror="this.src='https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop'">
        <div class="course-detail-info">
          <h2>${course.title}</h2>
          <p>${course.description || ''}</p>
          <ul class="detail-list">
            <li><span>Kursnummer</span><strong>${course.courseNumber}</strong></li>
            <li><span>Längd</span><strong>${course.days} dagar</strong></li>
            <li><span>Klassrum</span><strong>${course.classroom ? 'Ja' : 'Nej'}</strong></li>
            <li><span>Distans</span><strong>${course.remote ? 'Ja' : 'Nej'}</strong></li>
            <li><span>Startdatum</span><strong>${formatDate(course.startDate)}</strong></li>
            <li><span>Pris</span><strong>${formatCurrency(course.cost)}</strong></li>
          </ul>
          <button class="btn btn-primary" id="book-course-btn">Boka kurs</button>
        </div>
      </div>
    `;

    // Book button handler
    $('#book-course-btn').addEventListener('click', () => handleBookClick(course));

    hide($('#course-list-section'));
    hide($('#hero'));
    show($('#course-detail-section'));
  } catch (error) {
    console.error('Could not load course:', error);
  }
}

function setupBackButton() {
  $('#back-to-list').addEventListener('click', () => {
    hide($('#course-detail-section'));
    show($('#course-list-section'));
    show($('#hero'));
  });
}

// === Auth ===
function setupAuthNav() {
  const user = getSession();
  updateAuthNav(user);

  // Use event delegation for dynamic elements
  document.addEventListener('click', (e) => {
    if (e.target.id === 'login-link') {
      e.preventDefault();
      show($('#auth-modal'));
    }
    if (e.target.id === 'logout-btn') {
      logout();
      setupAuthNav();
      location.reload();
    }
  });
}

function setupAuthModal() {
  // Close modal
  $('#close-modal').addEventListener('click', () => hide($('#auth-modal')));
  $('#auth-modal').addEventListener('click', (e) => {
    if (e.target === $('#auth-modal')) hide($('#auth-modal'));
  });

  // Tab switching
  document.querySelectorAll('#auth-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#auth-tabs .tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      if (tab.dataset.tab === 'login') {
        show($('#login-form'));
        hide($('#register-form'));
      } else {
        hide($('#login-form'));
        show($('#register-form'));
      }
    });
  });

  // Login form
  $('#login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorEl = $('#login-error');
    hide(errorEl);

    try {
      await login($('#login-email').value, $('#login-password').value);
      hide($('#auth-modal'));
      setupAuthNav();
      $('#login-form').reset();
    } catch (error) {
      errorEl.textContent = error.message;
      show(errorEl);
    }
  });

  // Register form
  $('#register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorEl = $('#reg-error');
    hide(errorEl);

    try {
      const user = await register({
        name: $('#reg-name').value,
        email: $('#reg-email').value,
        password: $('#reg-password').value,
        phone: $('#reg-phone').value,
        address: $('#reg-address').value,
      });

      // Auto-login after register
      await login($('#reg-email').value, $('#reg-password').value);
      hide($('#auth-modal'));
      setupAuthNav();
      $('#register-form').reset();
    } catch (error) {
      errorEl.textContent = error.message;
      show(errorEl);
    }
  });
}

// === Booking ===
function handleBookClick(course) {
  if (!isLoggedIn()) {
    show($('#auth-modal'));
    return;
  }
  openBookingModal(course);
}

function openBookingModal(course) {
  const user = getSession();
  const successEl = $('#booking-success');
  hide(successEl);

  // Set format options based on course availability
  const formatSelect = $('#booking-format');
  formatSelect.innerHTML = '';
  if (course.classroom) formatSelect.innerHTML += '<option value="classroom">Klassrum</option>';
  if (course.remote) formatSelect.innerHTML += '<option value="remote">Distans</option>';

  $('#booking-summary').innerHTML = `
    <p><strong>${course.title}</strong> (${course.courseNumber})</p>
    <p>Start: ${formatDate(course.startDate)} | ${course.days} dagar</p>
    <p>Pris: ${formatCurrency(course.cost)}</p>
    <hr style="margin: 1rem 0; border: none; border-top: 1px solid var(--border);">
  `;

  $('#booking-user-info').innerHTML = `
    <div class="form-group">
      <label>Namn</label>
      <input type="text" value="${user.name}" disabled>
    </div>
    <div class="form-group">
      <label>E-post</label>
      <input type="email" value="${user.email}" disabled>
    </div>
    <div class="form-group">
      <label>Faktureringsadress</label>
      <input type="text" value="${user.address}" disabled>
    </div>
    <div class="form-group">
      <label>Mobilnummer</label>
      <input type="tel" value="${user.phone}" disabled>
    </div>
  `;

  show($('#booking-modal'));
}

function setupBookingModal() {
  $('#close-booking').addEventListener('click', () => hide($('#booking-modal')));
  $('#booking-modal').addEventListener('click', (e) => {
    if (e.target === $('#booking-modal')) hide($('#booking-modal'));
  });

  $('#booking-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const user = getSession();
    const successEl = $('#booking-success');

    try {
      await createBooking({
        courseId: currentCourseId,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        userPhone: user.phone,
        userAddress: user.address,
        format: $('#booking-format').value,
        bookedAt: new Date().toISOString(),
      });

      successEl.textContent = 'Bokningen är bekräftad! En bekräftelse skickas till din e-post.';
      show(successEl);

      // Hide form, show only success
      hide($('#booking-form'));

      setTimeout(() => {
        hide($('#booking-modal'));
        show($('#booking-form'));
        hide(successEl);
      }, 3000);
    } catch (error) {
      console.error('Booking failed:', error);
    }
  });
}
