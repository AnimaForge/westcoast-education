import HttpClient from '../../data/httpClient.js';
import { getElement, showAlert } from '../../scripts/dom.js';

const courseHttp = new HttpClient('courses');
const bookingHttp = new HttpClient('bookings');

let currentCourse = null;

async function loadCourseInfo() {
  try {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
      getElement('#course-info').textContent = 'Ingen kurs vald.';
      return;
    }

    currentCourse = await courseHttp.getById(id);
    getElement('#course-info').textContent =
      `Du bokar: ${currentCourse.title} (${currentCourse.courseNumber})`;

    // Visa/dölj bokningstyp baserat på kursens tillgänglighet
    const typeSelect = getElement('#bookingType');
    typeSelect.innerHTML = '';

    if (currentCourse.classRoom) {
      const opt = document.createElement('option');
      opt.value = 'classRoom';
      opt.textContent = 'Klassrum';
      typeSelect.appendChild(opt);
    }

    if (currentCourse.remote) {
      const opt = document.createElement('option');
      opt.value = 'remote';
      opt.textContent = 'Distans';
      typeSelect.appendChild(opt);
    }
  } catch (error) {
    console.error('Kunde inte ladda kursinformation:', error);
  }
}

async function handleBooking() {
  const customerName = getElement('#customerName').value.trim();
  const email = getElement('#email').value.trim();
  const phone = getElement('#phone').value.trim();
  const billingAddress = getElement('#billingAddress').value.trim();
  const bookingType = getElement('#bookingType').value;

  // Enkel validering
  if (!customerName || !email || !phone || !billingAddress) {
    alert('Vänligen fyll i alla fält.');
    return;
  }

  if (!currentCourse) {
    alert('Ingen kurs vald.');
    return;
  }

  const booking = {
    courseId: currentCourse.id,
    courseTitle: currentCourse.title,
    customerName,
    email,
    phone,
    billingAddress,
    bookingType,
    bookingDate: new Date().toISOString().split('T')[0],
  };

  try {
    await bookingHttp.add(booking);
    showAlert('#alert-success', `Bokning bekräftad! Du har bokat ${currentCourse.title}.`);

    // Rensa formuläret
    getElement('#customerName').value = '';
    getElement('#email').value = '';
    getElement('#phone').value = '';
    getElement('#billingAddress').value = '';
  } catch (error) {
    console.error('Kunde inte spara bokning:', error);
    alert('Något gick fel vid bokningen. Försök igen.');
  }
}

getElement('#submit-booking').addEventListener('click', handleBooking);

loadCourseInfo();
