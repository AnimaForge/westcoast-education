import HttpClient from '../data/httpClient.js';
import { createElement, formatDate } from './dom.js';

const http = new HttpClient('courses');

function createCourseCard(course) {
  const card = createElement('article', { className: 'course-card' });

  const img = createElement('img', {
    src: course.imageUrl,
    alt: course.title,
  });

  const body = createElement('div', { className: 'course-card-body' });
  const title = createElement('h3', {}, course.title);
  const desc = createElement('p', {}, course.description);

  const meta = createElement('div', { className: 'course-meta' });
  meta.appendChild(createElement('span', {}, `${course.days} dagar`));
  meta.appendChild(createElement('span', {}, `Start: ${formatDate(course.startDate)}`));

  if (course.classRoom) {
    meta.appendChild(createElement('span', { className: 'badge badge-classroom' }, 'Klassrum'));
  }
  if (course.remote) {
    meta.appendChild(createElement('span', { className: 'badge badge-remote' }, 'Distans'));
  }

  const link = createElement('a', {
    href: `./pages/course-detail/course-detail.html?id=${course.id}`,
    className: 'btn btn-primary',
  }, 'Läs mer & Boka');

  body.appendChild(title);
  body.appendChild(desc);
  body.appendChild(meta);
  body.appendChild(link);

  card.appendChild(img);
  card.appendChild(body);

  return card;
}

async function loadCourses() {
  try {
    const courses = await http.getAll();
    const courseList = document.querySelector('#course-list');

    courses.forEach((course) => {
      courseList.appendChild(createCourseCard(course));
    });
  } catch (error) {
    console.error('Kunde inte ladda kurser:', error);
  }
}

loadCourses();
