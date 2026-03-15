/**
 * Skapar ett HTML-element med valfria attribut och textinnehåll.
 */
export function createElement(tag, attributes = {}, textContent = '') {
  const element = document.createElement(tag);

  for (const [key, value] of Object.entries(attributes)) {
    if (key === 'className') {
      element.className = value;
    } else {
      element.setAttribute(key, value);
    }
  }

  if (textContent) {
    element.textContent = textContent;
  }

  return element;
}

/**
 * Hämtar ett element från DOM.
 */
export function getElement(selector) {
  return document.querySelector(selector);
}

/**
 * Visar ett meddelande i en alert-ruta.
 */
export function showAlert(selector, message) {
  const alert = document.querySelector(selector);
  if (alert) {
    alert.textContent = message;
    alert.style.display = 'block';

    setTimeout(() => {
      alert.style.display = 'none';
    }, 4000);
  }
}

/**
 * Formaterar ett datum till svenskt format.
 */
export function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('sv-SE', options);
}
