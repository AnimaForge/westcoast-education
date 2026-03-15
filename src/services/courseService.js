/**
 * CourseService - Handles all course-related API operations
 */

import { get, post, del } from './httpClient.js';

export async function getAllCourses() {
  return get('/courses');
}

export async function getCourseById(id) {
  return get(`/courses/${id}`);
}

export async function addCourse(course) {
  return post('/courses', course);
}

export async function deleteCourse(id) {
  return del(`/courses/${id}`);
}
