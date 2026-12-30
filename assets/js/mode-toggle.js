// Mode Toggle Script
// Handles high contrast and low data modes, navigation, and wide tables
// Progressive enhancement - works without this script

(function() {
  'use strict';
  
  // Prefixed, because other projects can share this web address and its storage.
  const PREFIX = 'resilience-comms-';
  
  const getPreference = (name) => {
    try {
      return localStorage.getItem(PREFIX + name);
    } catch (e) {
      return null;
    }
  };
  
  const setPreference = (name, value) => {
    try {
      localStorage.setItem(PREFIX + name, value);
    } catch (e) {
      // localStorage not available, preferences won't persist
    }
  };
  
  // Initialize on page load
  document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;
    
    // Saved choices are applied in _includes/display-settings.html, before the
    // page is drawn. Here the switches are matched to them and made to work.
    ['high-contrast', 'low-data'].forEach(updateSwitches);
    document.querySelectorAll('[data-display-switch]').forEach(function(button) {
      button.hidden = false;
      button.addEventListener('click', function() {
        // Screen readers announce the new pressed state, so no message is needed.
        toggleMode(button.dataset.displaySwitch);
      });
    });
    
    // Follow the browser's reduced-data setting until the person makes a choice.
    const prefersReducedData = window.matchMedia && window.matchMedia('(prefers-reduced-data: reduce)');
    if (prefersReducedData && prefersReducedData.addEventListener) {
      prefersReducedData.addEventListener('change', function(e) {
        if (getPreference('low-data') !== null) return;
        body.classList.toggle('low-data', e.matches);
        updateSwitches('low-data');
      });
    }
    
    // The site used to replace browser zoom with its own text size. Clear any saved size.
    try {
      localStorage.removeItem('text-size');
    } catch (e) {
      // Storage is not available, so there is nothing to clear.
    }
    
    // -------------------------------------------------------------------------
    // Navigation: Hamburger toggle (mobile)
    // -------------------------------------------------------------------------
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', function() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!isExpanded));
        navToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
        navMenu.classList.toggle('is-open', !isExpanded);
      });
    }
    
    // -------------------------------------------------------------------------
    // Navigation: Dropdown toggles
    // -------------------------------------------------------------------------
    const dropdownToggles = document.querySelectorAll('.nav-dropdown-toggle');
    
    dropdownToggles.forEach(function(toggle) {
      toggle.addEventListener('click', function(e) {
        e.stopPropagation();
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        // Close any other open dropdowns first
        dropdownToggles.forEach(function(other) {
          if (other !== toggle) {
            other.setAttribute('aria-expanded', 'false');
          }
        });
        toggle.setAttribute('aria-expanded', String(!isExpanded));
      });
      
      // Keyboard: Escape on the toggle itself closes the dropdown
      toggle.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        }
      });
      
      // Keyboard: Escape on any link inside the dropdown closes it and returns focus to the toggle
      var dropdownMenu = toggle.nextElementSibling;
      if (dropdownMenu) {
        dropdownMenu.addEventListener('keydown', function(e) {
          if (e.key === 'Escape') {
            toggle.setAttribute('aria-expanded', 'false');
            toggle.focus();
          }
        });
      }
    });
    
    // Close dropdowns when clicking outside the nav
    // Note: per ARIA disclosure pattern, focus management is not required on outside-click;
    // the user's focus naturally follows their pointer/click to the new target.
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.nav-item-dropdown')) {
        dropdownToggles.forEach(function(toggle) {
          toggle.setAttribute('aria-expanded', 'false');
        });
      }
    });
    
    // Close nav menu and all dropdowns when Escape is pressed globally
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        if (navToggle && navMenu) {
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', 'Open navigation menu');
          navMenu.classList.remove('is-open');
        }
        dropdownToggles.forEach(function(toggle) {
          toggle.setAttribute('aria-expanded', 'false');
        });
      }
    });
  });
  
  // Show the current state on every switch for this mode
  function updateSwitches(mode) {
    const isActive = document.body.classList.contains(mode);
    document.querySelectorAll('[data-display-switch="' + mode + '"]').forEach(function(button) {
      button.setAttribute('aria-pressed', String(isActive));
      button.querySelector('[data-switch-state]').textContent = isActive ? 'on' : 'off';
    });
  }
  
  function toggleMode(mode) {
    const isActive = document.body.classList.toggle(mode);
    // "full-data" overrides the browser's reduced-data setting in the stylesheet.
    if (mode === 'low-data') document.body.classList.toggle('full-data', !isActive);
    setPreference(mode, isActive);
    updateSwitches(mode);
    return isActive;
  }
  
  // Keyboard shortcuts: Ctrl/Cmd + Alt + C for high contrast, L for low data.
  // Focus may be anywhere, so the change is announced to screen readers.
  document.addEventListener('keydown', function(e) {
    if (!(e.ctrlKey || e.metaKey) || !e.altKey) return;
    const mode = { c: 'high-contrast', l: 'low-data' }[e.key];
    if (!mode) return;
    e.preventDefault();
    const isActive = toggleMode(mode);
    const status = document.getElementById('display-status');
    if (status) status.textContent = (mode === 'low-data' ? 'Low data mode ' : 'High contrast mode ') + (isActive ? 'on' : 'off');
  });

  // Let keyboard users scroll tables and code samples that are too wide for the
  // screen. Those that fit get no extra tab stop.
  const headings = Array.from(document.querySelectorAll('main h1, main h2, main h3, main h4, main h5, main h6'));
  const updateScroller = (box) => {
    if (box.scrollWidth > box.clientWidth + 1) {
      const heading = headings.filter((h) =>
        h.compareDocumentPosition(box) & Node.DOCUMENT_POSITION_FOLLOWING).pop();
      box.tabIndex = 0;
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', (box.tagName === 'PRE' ? 'Scrollable code' : 'Scrollable table') + (heading ? ': ' + heading.textContent.trim() : ''));
    } else if (box !== document.activeElement) {
      ['tabindex', 'role', 'aria-label'].forEach((name) => box.removeAttribute(name));
    }
  };
  document.querySelectorAll('main .table-scroll, main pre').forEach((box) => {
    updateScroller(box);
    if (!('ResizeObserver' in window)) return;
    // Watch the content too: larger text can widen it while the box stays the same.
    const observer = new ResizeObserver(() => updateScroller(box));
    observer.observe(box);
    if (box.firstElementChild) observer.observe(box.firstElementChild);
  });

})();
