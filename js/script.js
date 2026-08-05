/**
 * TechNova JavaScript
 * Handles navigation, animations, form validation, and interactive components
 */

document.addEventListener('DOMContentLoaded', () => {

  // ===== Mobile Navigation Toggle =====
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== Scroll Animations =====
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.feature-card, .service-card, .process-step, .info-item, .testimonial-card');
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  };

  document.querySelectorAll('.feature-card, .service-card, .process-step, .info-item, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll();

  // ===== Counter Animation =====
  const counters = document.querySelectorAll('.stat-number');
  let countersAnimated = false;

  const animateCounters = () => {
    if (countersAnimated) return;
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;

    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      countersAnimated = true;
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + '+';
          }
        };
        updateCounter();
      });
    }
  };

  window.addEventListener('scroll', animateCounters);
  animateCounters();

  // ===== Contact Form Validation =====
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const privacyInput = document.getElementById('privacy');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    const showError = (input, msgId, message) => {
      if (input) input.classList.add('error');
      const errorEl = document.getElementById(msgId);
      if (errorEl) errorEl.textContent = message;
    };

    const clearError = (input, msgId) => {
      if (input) input.classList.remove('error');
      const errorEl = document.getElementById(msgId);
      if (errorEl) errorEl.textContent = '';
    };

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const validatedFields = [nameInput, emailInput, subjectInput, messageInput];

    validatedFields.forEach(input => {
      if (!input) return;
      input.addEventListener('blur', () => {
        const errorMap = {
          [nameInput]: ['nameError', v => v.length >= 2, 'Please enter your full name.'],
          [emailInput]: ['emailError', validateEmail, 'Please enter a valid email address.'],
          [subjectInput]: ['subjectError', v => v.length >= 3, 'Please enter a subject.'],
          [messageInput]: ['messageError', v => v.length >= 10, 'Message must be at least 10 characters.']
        };
        const [errId, check, errMsg] = errorMap[input] || [];
        if (errId) {
          if (!check(input.value.trim())) {
            showError(input, errId, errMsg);
          } else {
            clearError(input, errId);
          }
        }
      });

      input.addEventListener('input', () => {
        const errorMap = {
          [nameInput]: 'nameError',
          [emailInput]: 'emailError',
          [subjectInput]: 'subjectError',
          [messageInput]: 'messageError'
        };
        const errId = errorMap[input];
        if (errId) clearError(input, errId);
      });
    });

    // Privacy checkbox toggle
    if (privacyInput) {
      privacyInput.addEventListener('change', () => {
        if (privacyInput.checked) clearError(null, 'privacyError');
      });
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;

      const validations = [
        [nameInput, 'nameError', v => v.length >= 2, 'Please enter your full name.'],
        [emailInput, 'emailError', validateEmail, 'Please enter a valid email address.'],
        [subjectInput, 'subjectError', v => v.length >= 3, 'Please enter a subject.'],
        [messageInput, 'messageError', v => v.length >= 10, 'Message must be at least 10 characters.']
      ];

      validations.forEach(([input, errId, check, errMsg]) => {
        if (!input) return;
        if (!check(input.value.trim())) {
          showError(input, errId, errMsg);
          allValid = false;
        } else {
          clearError(input, errId);
        }
      });

      // Privacy checkbox validation
      if (privacyInput && !privacyInput.checked) {
        showError(null, 'privacyError', 'Please agree to the Privacy Policy to continue.');
        allValid = false;
      } else if (privacyInput) {
        clearError(null, 'privacyError');
      }

      if (!allValid) return;

      // Loading state
      if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
      }

      // Simulate sending
      setTimeout(() => {
        formStatus.textContent = '✓ Message sent successfully! We\'ll be in touch within 24 hours.';
        formStatus.className = 'form-status success';
        contactForm.reset();

        if (submitBtn) {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;
        }

        setTimeout(() => {
          formStatus.textContent = '';
          formStatus.className = 'form-status';
        }, 5000);
      }, 1500);
    });
  }

  // ===== FAQ Accordion =====
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = question.getAttribute('aria-expanded') === 'true';

      faqItems.forEach(other => {
        const otherQ = other.querySelector('.faq-question');
        const otherA = other.querySelector('.faq-answer');
        if (otherQ && otherA) {
          otherQ.setAttribute('aria-expanded', 'false');
          otherA.classList.remove('open');
        }
      });

      if (!isOpen) {
        question.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });

  // ===== Navbar Shadow on Scroll =====
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 20px rgba(37,99,235,0.15)';
      } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)';
      }
    });
  }

});