// Disclaimer Modal
const disclaimerOverlay = document.getElementById('disclaimerOverlay');
const disclaimerClose = document.getElementById('disclaimerClose');
const disclaimerAccept = document.getElementById('disclaimerAccept');

// Show disclaimer on page load (if not previously dismissed in this session)
function initializeDisclaimer() {
  // Check if user has already dismissed it (optional - can be removed for always showing)
  if (!sessionStorage.getItem('disclaimerDismissed')) {
    disclaimerOverlay.classList.remove('hidden');
  }
}

// Close disclaimer function
function closeDisclaimer() {
  disclaimerOverlay.classList.add('hidden');
  sessionStorage.setItem('disclaimerDismissed', 'true');
}

// Event listeners for disclaimer
disclaimerClose?.addEventListener('click', closeDisclaimer);
disclaimerAccept?.addEventListener('click', closeDisclaimer);

// Initialize disclaimer on page load
document.addEventListener('DOMContentLoaded', initializeDisclaimer);

// Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  mainNav.classList.toggle('active');
});

