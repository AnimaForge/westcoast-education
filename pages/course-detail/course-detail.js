import HttpClient from '../../data/httpClient.js';
import { createElement, formatDate } from '../../scripts/dom.js';

const http = new HttpClient('courses');

function displayCourse(course) {
  const container = document.querySelector('#course-detail');

  const img = createElement('img', {
    src: course.imageUrl,
    alt: course.title,
  });

  const info = createElement('div', { className: 'course-detail-info' });

  const title = createElement('h1', {}, course.title);
  const courseNum = createElement('p', {}, `Kursnummer: `);
  courseNum.appendChild(createElement('strong', {}, course.courseNumber));

  const days = createElement('p', {}, `Längd: `);
  days.appendChild(createElement('strong', {}, `${course.days} dagar`));

  const startDate = createElement('p', {}, `Startdatum: `);
  startDate.appendChild(createElement('strong', {}, formatDate(course.startDate)));

  const teacher = createElement('p', {}, `Lärare: `);
  teacher.appendChild(createElement('strong', {}, course.teacher));

  const desc = createElement('p', { className: 'mt-1' }, course.description);

  const availability = createElement('div', { className: 'course-meta mt-1' });
  if (course.classRoom) {
    availability.appendChild(createElement('span', { className: 'badge badge-classroom' }, 'Klassrum'));
  }
  if (course.remote) {
    availability.appendChild(createElement('span', { className: 'badge badge-remote' }, 'Distans'));
  }

  const bookBtn = createElement('a', {
    href: `../booking/booking.html?id=${course.id}`,
    className: 'btn btn-secondary mt-2',
  }, 'Boka kurs');

  const backBtn = createElement('a', {
    href: '../../index.html',
    className: 'btn btn-light mt-1',
  }, '← Tillbaka');

  info.appendChild(title);
  info.appendChild(courseNum);
  info.appendChild(days);
  info.appendChild(startDate);
  info.appendChild(teacher);
  info.appendChild(availability);
  info.appendChild(desc);
  info.appendChild(bookBtn);
  info.appendChild(createElement('br'));
  info.appendChild(backBtn);

  container.appendChild(img);
  container.appendChild(info);
}

async function loadCourseDetail() {
  try {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
      document.querySelector('#course-detail').textContent = 'Ingen kurs vald.';
      return;
    }

    const course = await http.getById(id);
    displayCourse(course);
    document.title = `WestCoast Education | ${course.title}`;
  } catch (error) {
    console.error('Kunde inte ladda kursdetaljer:', error);
  }
}

loadCourseDetail();
