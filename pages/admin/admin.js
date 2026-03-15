import HttpClient from '../../data/httpClient.js';
import { getElement, showAlert, formatDate } from '../../scripts/dom.js';

const courseHttp = new HttpClient('courses');
const bookingHttp = new HttpClient('bookings');

// --- Lägg till kurs ---
async function handleAddCourse() {
  const title = getElement('#courseTitle').value.trim();
  const courseNumber = getElement('#courseNumber').value.trim();
  const days = parseInt(getElement('#courseDays').value);
  const cost = parseInt(getElement('#courseCost').value);
  const description = getElement('#courseDesc').value.trim();
  const startDate = getElement('#courseStartDate').value;
  const teacher = getElement('#courseTeacher').value.trim();
  const imageUrl = getElement('#courseImage').value.trim();
  const classRoom = getElement('#courseClassRoom').checked;
  const remote = getElement('#courseRemote').checked;

  if (!title || !courseNumber || !days || !cost) {
    alert('Vänligen fyll i kurstitel, kursnummer, antal dagar och kostnad.');
    return;
  }

  const course = {
    title,
    courseNumber,
    days,
    cost,
    description: description || 'Ingen beskrivning tillgänglig.',
    startDate: startDate || '2025-06-01',
    teacher: teacher || 'Ej tilldelad',
    imageUrl: imageUrl || 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400',
    classRoom,
    remote,
  };

  try {
    await courseHttp.add(course);
    showAlert('#alert-course', `Kursen "${title}" har lagts till!`);

    // Rensa formuläret
    getElement('#courseTitle').value = '';
    getElement('#courseNumber').value = '';
    getElement('#courseDays').value = '';
    getElement('#courseCost').value = '';
    getElement('#courseDesc').value = '';
    getElement('#courseStartDate').value = '';
    getElement('#courseTeacher').value = '';
    getElement('#courseImage').value = '';

    // Uppdatera kurslistan i dropdown
    loadCourseDropdown();
  } catch (error) {
    console.error('Kunde inte lägga till kurs:', error);
    alert('Något gick fel. Försök igen.');
  }
}

// --- Ladda kurser i dropdown ---
async function loadCourseDropdown() {
  try {
    const courses = await courseHttp.getAll();
    const select = getElement('#courseSelect');
    select.innerHTML = '<option value="">-- Välj en kurs --</option>';

    courses.forEach((course) => {
      const option = document.createElement('option');
      option.value = course.id;
      option.textContent = `${course.title} (${course.courseNumber})`;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('Kunde inte ladda kurser:', error);
  }
}

// --- Visa bokningar för vald kurs ---
async function loadBookingsForCourse(courseId) {
  const table = getElement('#bookings-table');
  const body = getElement('#bookings-body');
  const noBookings = getElement('#no-bookings');

  body.innerHTML = '';
  table.style.display = 'none';
  noBookings.style.display = 'none';

  if (!courseId) return;

  try {
    const allBookings = await bookingHttp.getAll();
    const courseBookings = allBookings.filter(
      (b) => b.courseId === parseInt(courseId)
    );

    if (courseBookings.length === 0) {
      noBookings.style.display = 'block';
      return;
    }

    courseBookings.forEach((booking) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${booking.customerName}</td>
        <td>${booking.email}</td>
        <td>${booking.phone}</td>
        <td>${booking.bookingType === 'classRoom' ? 'Klassrum' : 'Distans'}</td>
        <td>${formatDate(booking.bookingDate)}</td>
      `;
      body.appendChild(row);
    });

    table.style.display = 'table';
  } catch (error) {
    console.error('Kunde inte ladda bokningar:', error);
  }
}

// --- Event listeners ---
getElement('#add-course').addEventListener('click', handleAddCourse);
getElement('#courseSelect').addEventListener('change', (e) => {
  loadBookingsForCourse(e.target.value);
});

// --- Init ---
loadCourseDropdown();
