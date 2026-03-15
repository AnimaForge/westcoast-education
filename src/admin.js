/**
 * Admin Application - WestCoast Education
 * Handles course management and booking overview
 */

import { getAllCourses, addCourse, deleteCourse } from './services/courseService.js';
import { getBookingsByCourse } from './services/bookingService.js';
import { getSession } from './services/authService.js';
import { $, show, hide, formatDate, formatCurrency, initHamburger, updateAuthNav } from './utils/dom.js';

// === Initialize ===
document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
  updateAuthNav(getSession());
  loadCoursesTable();
  loadCourseSelect();
  setupAddCourseForm();
  setupCourseSelect();
});

// === Load Courses Table ===
async function loadCoursesTable() {
  try {
    const courses = await getAllCourses();
    const tbody = $('#courses-tbody');

    tbody.innerHTML = courses.map(course => `
      <tr>
        <td>${course.courseNumber}</td>
        <td>${course.title}</td>
        <td>${course.days}</td>
        <td>${formatCurrency(course.cost)}</td>
        <td>${formatDate(course.startDate)}</td>
        <td>
          <button class="btn btn-danger btn-sm delete-btn" data-id="${course.id}">
            Ta bort
          </button>
        </td>
      </tr>
    `).join('');

    // Delete buttons
    tbody.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        if (confirm('Vill du ta bort denna kurs?')) {
          await deleteCourse(btn.dataset.id);
          loadCoursesTable();
          loadCourseSelect();
        }
      });
    });
  } catch (error) {
    console.error('Could not load courses:', error);
  }
}

// === Course Select for Bookings ===
async function loadCourseSelect() {
  try {
    const courses = await getAllCourses();
    const select = $('#select-course');
    select.innerHTML = '<option value="">-- Välj kurs --</option>';
    select.innerHTML += courses.map(c =>
      `<option value="${c.id}">${c.courseNumber} - ${c.title}</option>`
    ).join('');
  } catch (error) {
    console.error('Could not load course select:', error);
  }
}

function setupCourseSelect() {
  $('#select-course').addEventListener('change', async (e) => {
    const courseId = e.target.value;
    const table = $('#bookings-table');
    const noBookings = $('#no-bookings');

    if (!courseId) {
      hide(table);
      hide(noBookings);
      return;
    }

    try {
      const bookings = await getBookingsByCourse(Number(courseId));
      const tbody = $('#bookings-tbody');

      if (bookings.length === 0) {
        hide(table);
        show(noBookings);
        return;
      }

      hide(noBookings);
      tbody.innerHTML = bookings.map(b => `
        <tr>
          <td>${b.userName}</td>
          <td>${b.userEmail}</td>
          <td>${b.userPhone}</td>
          <td>${b.format === 'classroom' ? 'Klassrum' : 'Distans'}</td>
          <td>${formatDate(b.bookedAt)}</td>
        </tr>
      `).join('');
      show(table);
    } catch (error) {
      console.error('Could not load bookings:', error);
    }
  });
}

// === Add Course Form ===
function setupAddCourseForm() {
  $('#add-course-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const successEl = $('#course-success');
    hide(successEl);

    const course = {
      title: $('#course-title').value,
      courseNumber: $('#course-number').value,
      days: Number($('#course-days').value),
      cost: Number($('#course-cost').value),
      startDate: $('#course-start').value,
      image: $('#course-image').value || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop',
      classroom: $('#course-classroom').checked,
      remote: $('#course-remote').checked,
      description: $('#course-description').value,
    };

    try {
      await addCourse(course);
      successEl.textContent = `Kurs "${course.title}" har lagts till!`;
      show(successEl);
      $('#add-course-form').reset();

      // Refresh tables
      loadCoursesTable();
      loadCourseSelect();

      setTimeout(() => hide(successEl), 3000);
    } catch (error) {
      console.error('Could not add course:', error);
    }
  });
}
