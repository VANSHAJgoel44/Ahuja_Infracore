/* ==========================================================================
   AHUJA INFRACORE — main.js
   ========================================================================== */

window.AhujaApp = window.AhujaApp || {};

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Initialize modular applications
  if (typeof window.AhujaApp.initNavigation === 'function') {
    window.AhujaApp.initNavigation();
  }
  
  if (typeof window.AhujaApp.initAnimations === 'function') {
    window.AhujaApp.initAnimations();
  }
  
  if (typeof window.AhujaApp.initForms === 'function') {
    window.AhujaApp.initForms();
  }
  
  if (typeof window.AhujaApp.initProducts === 'function') {
    window.AhujaApp.initProducts();
  }

  // Initialize Global Modal Handlers (Project Detail modal triggers)
  initProjectModals();
});

/**
 * Project Detail Modals Handler
 */
function initProjectModals() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.modal-close');
  const overlay = modal.querySelector('.modal-overlay');

  const openModal = (projectData) => {
    modal.querySelector('.modal-details .cat').textContent = projectData.category || 'Infrastructure';
    modal.querySelector('.modal-details h3').textContent = projectData.name || '';
    modal.querySelector('.modal-details p').textContent = projectData.description || '';
    modal.querySelector('.modal-media img').src = projectData.image || '';
    modal.querySelector('.modal-media img').alt = projectData.name || '';
    
    // Fill Meta
    modal.querySelector('#metaLocation').textContent = projectData.location || 'Gurugram, India';
    modal.querySelector('#metaScale').textContent = projectData.scale || 'N/A';
    modal.querySelector('#metaYear').textContent = projectData.year || '2025';
    modal.querySelector('#metaClient').textContent = projectData.client || 'Ahuja Partner';

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', closeModal);

  // Expose function globally so project cards can call it
  window.AhujaApp.openProjectModal = openModal;
}
