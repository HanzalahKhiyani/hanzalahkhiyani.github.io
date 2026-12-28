/* ======================================================
   HANZALAH KHIYANI PORTFOLIO
   SIMPLE PREMIUM EDITORIAL APP.JS
====================================================== */


/* ======================================================
   GLOBAL SETTINGS
====================================================== */

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

const finePointer = window.matchMedia(
  '(hover: hover) and (pointer: fine)'
);

const body = document.body;

const nav = document.getElementById('nav');
const hero = document.getElementById('hero');
const progressBar = document.getElementById('progress');

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

let lastScrollY = window.scrollY;

let navTicking = false;
let progressTicking = false;
let resizeTimer;


/* ======================================================
   PAGE READY
   Activates the hero entrance animations
====================================================== */

function initializePage() {
  /*
    Remove any leftover lock from older versions.
  */

  body.classList.remove('intro-active');

  /*
    Activate hero animations on the next frame.
  */

  requestAnimationFrame(() => {
    body.classList.add('page-ready');
  });
}


/* ======================================================
   CUSTOM POINTER-FOLLOW CURSOR
====================================================== */

function createCustomCursor() {
  /*
    Only initialize on devices with a mouse
    when reduced motion is disabled.
  */

  if (
    !finePointer.matches ||
    prefersReducedMotion.matches ||
    document.querySelector('.luxury-cursor')
  ) {
    return;
  }

  const cursor = document.createElement('div');
  const cursorLabel = document.createElement('div');

  cursor.className = 'luxury-cursor';
  cursorLabel.className = 'luxury-cursor-label';

  cursor.setAttribute('aria-hidden', 'true');
  cursorLabel.setAttribute('aria-hidden', 'true');

  body.append(cursor, cursorLabel);

  /*
    Mouse coordinates.
  */

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  /*
    Cursor coordinates.
  */

  let cursorX = mouseX;
  let cursorY = mouseY;

  /*
    Cursor label coordinates.
  */

  let labelX = mouseX;
  let labelY = mouseY;

  let animationFrame;

  /*
    Smooth cursor movement.
  */

  function renderCursor() {
    cursorX += (mouseX - cursorX) * 0.24;
    cursorY += (mouseY - cursorY) * 0.24;

    labelX += (mouseX - labelX) * 0.2;
    labelY += (mouseY - labelY) * 0.2;

    cursor.style.transform = `
      translate3d(
        ${cursorX}px,
        ${cursorY}px,
        0
      )
      translate(-50%, -50%)
    `;

    cursorLabel.style.transform = `
      translate3d(
        ${labelX}px,
        ${labelY}px,
        0
      )
      translate(-50%, -50%)
    `;

    animationFrame = requestAnimationFrame(renderCursor);
  }

  /*
    Track mouse movement.
  */

  document.addEventListener(
    'mousemove',
    event => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      cursor.classList.add('visible');
    },
    {
      passive: true
    }
  );

  /*
    Hide cursor when leaving the window.
  */

  document.addEventListener(
    'mouseleave',
    () => {
      cursor.classList.remove('visible');
      cursorLabel.classList.remove('visible');
    }
  );

  document.addEventListener(
    'mouseenter',
    () => {
      cursor.classList.add('visible');
    }
  );

  /*
    Interactive elements in the current HTML.
  */

  const interactiveElements = document.querySelectorAll(
    [
      'a',
      'button',
      '.editorial-entry',
      '.about-impact-stat',
      '.approach-step',
      '.skill-group',
      '.project-case-item',
      '.certification-entry'
    ].join(', ')
  );

  interactiveElements.forEach(element => {
    element.addEventListener(
      'mouseenter',
      () => {
        cursor.classList.add('interactive');

        const label =
          element.dataset.cursor ||
          getCursorLabel(element);

        if (label) {
          cursorLabel.textContent = label;
          cursorLabel.classList.add('visible');
        } else {
          cursorLabel.textContent = '';
          cursorLabel.classList.remove('visible');
        }
      }
    );

    element.addEventListener(
      'mouseleave',
      () => {
        cursor.classList.remove('interactive');

        cursorLabel.textContent = '';
        cursorLabel.classList.remove('visible');
      }
    );
  });

  animationFrame = requestAnimationFrame(renderCursor);

  window.addEventListener(
    'beforeunload',
    () => {
      cancelAnimationFrame(animationFrame);
    }
  );
}


/* ======================================================
   CURSOR LABELS
====================================================== */

function getCursorLabel(element) {
  /*
    Explicit HTML cursor labels take priority.
  */

  if (element.dataset.cursor) {
    return element.dataset.cursor;
  }

  /*
    External links.
  */

  if (element.matches('a[target="_blank"]')) {
    return 'OPEN';
  }

  /*
    Contact CTA.
  */

  if (element.classList.contains('contact-cta')) {
    return 'SEND';
  }

  /*
    Other editorial elements use the cursor
    without displaying additional text.
  */

  return '';
}


/* ======================================================
   HERO POINTER SPOTLIGHT
====================================================== */

function initializeHeroSpotlight() {
  if (
    !hero ||
    !finePointer.matches ||
    prefersReducedMotion.matches
  ) {
    return;
  }

  let spotlightFrame;

  hero.addEventListener(
    'mousemove',
    event => {
      cancelAnimationFrame(spotlightFrame);

      spotlightFrame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();

        const relativeX = event.clientX - rect.left;
        const relativeY = event.clientY - rect.top;

        const x = (relativeX / rect.width) * 100;
        const y = (relativeY / rect.height) * 100;

        hero.style.setProperty(
          '--spotlight-x',
          `${x.toFixed(2)}%`
        );

        hero.style.setProperty(
          '--spotlight-y',
          `${y.toFixed(2)}%`
        );
      });
    },
    {
      passive: true
    }
  );

  /*
    Reset spotlight when mouse leaves.
  */

  hero.addEventListener(
    'mouseleave',
    () => {
      hero.style.setProperty('--spotlight-x', '70%');
      hero.style.setProperty('--spotlight-y', '35%');
    }
  );
}


/* ======================================================
   NAVIGATION HIDE / SHOW
====================================================== */

function updateNavigation() {
  if (!nav) {
    navTicking = false;
    return;
  }

  const currentScrollY = Math.max(window.scrollY, 0);

  /*
    At the top of the page.
  */

  if (currentScrollY < 80) {
    nav.classList.remove('hidden', 'scrolled');
  }

  /*
    Scrolling down.
  */

  else if (currentScrollY > lastScrollY + 4) {
    nav.classList.add('hidden', 'scrolled');
  }

  /*
    Scrolling up.
  */

  else if (currentScrollY < lastScrollY - 4) {
    nav.classList.remove('hidden');
    nav.classList.add('scrolled');
  }

  lastScrollY = currentScrollY;
  navTicking = false;
}


/* ======================================================
   ACTIVE NAVIGATION SECTION
====================================================== */

function initializeActiveNavigation() {
  if (!sections.length || !navLinks.length) {
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          return;
        }

        const sectionId = entry.target.id;

        navLinks.forEach(link => {
          link.classList.remove('active');
        });

        const activeLink = document.querySelector(
          `.nav-links a[href="#${sectionId}"]`
        );

        if (activeLink) {
          activeLink.classList.add('active');
        }
      });
    },
    {
      rootMargin: '-42% 0px -42% 0px',
      threshold: 0
    }
  );

  sections.forEach(section => {
    observer.observe(section);
  });
}


/* ======================================================
   SMOOTH NAVIGATION
====================================================== */

function initializeSmoothNavigation() {
  const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
  );

  internalLinks.forEach(link => {
    link.addEventListener(
      'click',
      event => {
        const targetId = link.getAttribute('href');

        if (!targetId || targetId === '#') {
          return;
        }

        const target = document.querySelector(targetId);

        if (!target) {
          return;
        }

        event.preventDefault();

        target.scrollIntoView({
          behavior: prefersReducedMotion.matches
            ? 'auto'
            : 'smooth',
          block: 'start'
        });

        /*
          Keep navigation visible after clicking
          an internal link.
        */

        nav?.classList.remove('hidden');

        if (window.scrollY > 80) {
          nav?.classList.add('scrolled');
        }
      }
    );
  });
}


/* ======================================================
   SCROLL PROGRESS
====================================================== */

function updateScrollProgress() {
  if (!progressBar) {
    progressTicking = false;
    return;
  }

  const scrollableHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const percentage =
    scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

  const clampedPercentage = Math.min(
    Math.max(percentage, 0),
    100
  );

  progressBar.style.width = `${clampedPercentage}%`;

  progressTicking = false;
}


/* ======================================================
   MASTER SCROLL LISTENER
====================================================== */

function initializeScrollEvents() {
  window.addEventListener(
    'scroll',
    () => {
      /*
        Navigation update.
      */

      if (!navTicking) {
        requestAnimationFrame(updateNavigation);
        navTicking = true;
      }

      /*
        Progress bar update.
      */

      if (!progressTicking) {
        requestAnimationFrame(updateScrollProgress);
        progressTicking = true;
      }
    },
    {
      passive: true
    }
  );
}


/* ======================================================
   SCROLL REVEALS
====================================================== */

function initializeScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal');

  if (!revealElements.length) {
    return;
  }

  /*
    Reduced motion accessibility.
  */

  if (prefersReducedMotion.matches) {
    revealElements.forEach(element => {
      element.classList.add('visible');
    });

    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add('visible');

        /*
          Animate only once.
        */

        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.05
    }
  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

  /*
    Safety fallback.
  */

  window.setTimeout(
    () => {
      revealElements.forEach(element => {
        element.classList.add('visible');
      });
    },
    1800
  );
}


/* ======================================================
   ABOUT IMPACT COUNTER ANIMATION
====================================================== */

function animateCounter(
  element,
  target,
  prefix = '',
  suffix = '',
  duration = 1400
) {
  /*
    Respect reduced motion.
  */

  if (prefersReducedMotion.matches) {
    element.textContent = `${prefix}${target}${suffix}`;
    return;
  }

  const startTime = performance.now();

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;

    const progress = Math.min(
      elapsed / duration,
      1
    );

    const easedProgress =
      1 - Math.pow(1 - progress, 3);

    const currentValue = Math.round(
      easedProgress * target
    );

    element.textContent =
      `${prefix}${currentValue}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}


/* ======================================================
   INITIALIZE ABOUT IMPACT COUNTERS
====================================================== */

function initializeImpactCounters() {
  /*
    Updated to match the new About section.
  */

  const impactItems = document.querySelectorAll(
    '.about-impact-stat'
  );

  if (!impactItems.length) {
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          return;
        }

        const valueElement = entry.target.querySelector(
          'strong'
        );

        if (
          valueElement &&
          !valueElement.dataset.animated
        ) {
          /*
            Read the original displayed value.
            Examples: 5+, 10+, 25%.
          */

          const originalText = valueElement.textContent.trim();

          const match = originalText.match(
            /^([^0-9]*)(\d+)(.*)$/
          );

          if (match) {
            const prefix = match[1];
            const target = Number.parseInt(match[2], 10);
            const suffix = match[3];

            valueElement.dataset.animated = 'true';

            animateCounter(
              valueElement,
              target,
              prefix,
              suffix
            );
          }
        }

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.3
    }
  );

  impactItems.forEach(item => {
    observer.observe(item);
  });
}


/* ======================================================
   EDITORIAL EXPERIENCE
====================================================== */

function initializeExperience() {
  const experienceEntries = document.querySelectorAll(
    '.experience-entry'
  );

  /*
    Experience entries remain fully expanded.
  */

  experienceEntries.forEach(entry => {
    entry.removeAttribute('aria-expanded');
  });
}


/* ======================================================
   EDITORIAL PROJECTS
====================================================== */

function initializeProjects() {
  const projectEntries = document.querySelectorAll(
    '.project-entry'
  );

  /*
    All project case studies remain visible.
  */

  projectEntries.forEach(entry => {
    const caseStudy = entry.querySelector(
      '.project-case-study'
    );

    if (caseStudy) {
      caseStudy.hidden = false;
    }
  });
}


/* ======================================================
   RESIZE HANDLING
====================================================== */

function initializeResizeHandling() {
  window.addEventListener(
    'resize',
    () => {
      window.clearTimeout(resizeTimer);

      resizeTimer = window.setTimeout(
        () => {
          /*
            Recalculate scroll progress.
          */

          updateScrollProgress();

          /*
            Reset hero spotlight.
          */

          if (hero) {
            hero.style.setProperty(
              '--spotlight-x',
              '70%'
            );

            hero.style.setProperty(
              '--spotlight-y',
              '35%'
            );
          }
        },
        120
      );
    },
    {
      passive: true
    }
  );
}


/* ======================================================
   REDUCED MOTION HANDLING
====================================================== */

function initializeReducedMotionHandling() {
  prefersReducedMotion.addEventListener(
    'change',
    event => {
      if (!event.matches) {
        return;
      }

      /*
        Remove custom cursor.
      */

      document.querySelector(
        '.luxury-cursor'
      )?.remove();

      document.querySelector(
        '.luxury-cursor-label'
      )?.remove();

      /*
        Reveal all content.
      */

      document.querySelectorAll(
        '.reveal'
      ).forEach(element => {
        element.classList.add('visible');
      });

      /*
        Ensure hero is visible.
      */

      body.classList.add('page-ready');

      /*
        Finish impact counters.
      */

      document.querySelectorAll(
        '.about-impact-stat strong'
      ).forEach(element => {
        if (element.dataset.originalValue) {
          element.textContent =
            element.dataset.originalValue;
        }
      });
    }
  );
}


/* ======================================================
   CLEAN OLD EXPERIMENTAL ELEMENTS
====================================================== */

function removeLegacyElements() {
  /*
    Remove any old cinematic intro elements.
  */

  document.querySelectorAll(
    '.intro-overlay'
  ).forEach(element => {
    element.remove();
  });

  /*
    Remove old manifesto elements.
  */

  document.querySelectorAll(
    '.brand-manifesto'
  ).forEach(element => {
    element.remove();
  });

  /*
    Remove leftover body lock.
  */

  body.classList.remove('intro-active');
}


/* ======================================================
   INITIALIZE PORTFOLIO
====================================================== */

function initializePortfolio() {
  /*
    Clean up older elements.
  */

  removeLegacyElements();

  /*
    Hero.
  */

  initializePage();
  initializeHeroSpotlight();

  /*
    Custom cursor.
  */

  createCustomCursor();

  /*
    Navigation.
  */

  initializeActiveNavigation();
  initializeSmoothNavigation();
  initializeScrollEvents();

  /*
    Page content.
  */

  initializeExperience();
  initializeProjects();
  initializeImpactCounters();
  initializeScrollReveals();

  /*
    Browser behavior.
  */

  initializeResizeHandling();
  initializeReducedMotionHandling();

  /*
    Initial measurements.
  */

  updateNavigation();
  updateScrollProgress();
}


/* ======================================================
   START APPLICATION
====================================================== */

if (document.readyState === 'loading') {
  document.addEventListener(
    'DOMContentLoaded',
    initializePortfolio
  );
} else {
  initializePortfolio();
}


/* ======================================================
   FINAL LOAD CHECK
====================================================== */

window.addEventListener(
  'load',
  () => {
    /*
      Recalculate after fonts and resources load.
    */

    updateNavigation();
    updateScrollProgress();

    /*
      Ensure project case studies are visible.
    */

    document.querySelectorAll(
      '.project-case-study'
    ).forEach(caseStudy => {
      caseStudy.hidden = false;
    });

    /*
      Final reveal fallback.
    */

    document.querySelectorAll(
      '.reveal'
    ).forEach(element => {
      const rect = element.getBoundingClientRect();

      if (
        rect.top <
        window.innerHeight * 1.15
      ) {
        element.classList.add('visible');
      }
    });
  }
);
