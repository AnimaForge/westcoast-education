/**
 * BookingService - Handles course booking operations
 */

import { get, post } from './httpClient.js';

export async function createBooking(booking) {
  return post('/bookings', booking);
}

export async function getBookingsByCourse(courseId) {
  return get(`/bookings?courseId=${courseId}`);
}

export async function getBookingsByUser(userId) {
  return get(`/bookings?userId=${userId}`);
}

export async function getAllBookings() {
  return get('/bookings');
}
