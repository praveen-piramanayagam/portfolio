function scrollToSlide(slideIndex) {
  const wrapper = document.querySelector('.scrolling-wrapper');
  const cardWidth = wrapper.querySelector('.card').offsetWidth + 20; // Card width + margin

  // Check screen width
  if (window.innerWidth <= 768) {
      // Mobile: Scroll one card per dot
      wrapper.scrollLeft = slideIndex * cardWidth;
  } else {
      // Desktop: Scroll two cards per dot
      wrapper.scrollLeft = slideIndex * cardWidth * 2;
  }

  // Update active dot
  const dots = document.querySelectorAll('.dot');
  dots.forEach(dot => dot.classList.remove('active'));
  dots[slideIndex].classList.add('active');
}





$(document).ready(function () {
    // Scroll down sticky navbar script start
    $(window).scroll(function () {
      if (this.scrollY > 20) {
        $(".navbar").addClass("sticky");
      } else {
        $(".navbar").removeClass("sticky");
      }
      // Scroll down sticky navbar script end
  
      // Scroll up Button script start
      if (this.scrollY > 500) {
        $(".scroll-up-btn").addClass("show");
      } else {
        $(".scroll-up-btn").removeClass("show");
      }
      // Scroll up Button script end
  
      // Fade In & Fade Out Elements on Scroll script start
      $(".fadein").each(function (i) {
        var bottom_of_element = $(this).offset().top + $(this).outerHeight();
        var bottom_of_window = $(window).scrollTop() + $(window).height();
  
        if (bottom_of_window > bottom_of_element) {
          $(this).addClass("showme");
        }
        if (bottom_of_window < bottom_of_element) {
          $(this).removeClass("showme");
        }
      });
      // Fade In & Fade Out Elements on Scroll script end
    });
  
    // Scroll up Button script start
    $(".scroll-up-btn").click(function () {
      $("html").animate({ scrollTop: 0 });
    });
    // Scroll up Button script end
  
    // animation Script for display
    const animationScript = ["Front End Developer", "Full-Stack Developer"];
  
    // Typing animation script start
    new Typed(".typing", {
      strings: animationScript,
      typeSpeed: 60,
      backSpeed: 60,
      loop: true,
    });
  
    new Typed(".typing2", {
      strings: animationScript,
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
    });
    // Typing animation script End
  
    // toggle menu/navbar script start
    $(".menu-btn").click(function () {
      $(".navbar .menu").toggleClass("active");
      $(".menu-btn i").toggleClass("active");
    });
    // toggle menu/navbar script end
  
    // owl carousel script start
    $(".carousel").owlCarousel({
      margin: 20,
      loop: true,
      autoplayTimeOut: 2000,
      autoplayHoverPause: true,
      responsive: {
        0: {
          items: 1,
          nav: false,
        },
        600: {
          items: 2,
          nav: false,
        },
        1000: {
          items: 3,
          nav: false,
        },
      },
    });
    // owl carousel script end
  });
  
  // Get the current year
  const currentYear = new Date().getFullYear();
  // Set the current year in the span with id "year"
  document.getElementById('year').textContent = currentYear;


/* Accessible dot navigation for each project carousel */
(function initialiseProjectCarousels() {
  function setupProjectCarousel(carousel) {
    const track = carousel.querySelector("[data-project-track]");
    const dotsContainer = carousel.querySelector("[data-carousel-dots]");
    if (!track || !dotsContainer) return;

    const cards = Array.from(track.children);
    cards.forEach(card => card.classList.toggle("is-single", cards.length === 1));

    let animationFrame = null;

    function getPageCount() {
      const viewportWidth = track.clientWidth || 1;
      const maxScroll = Math.max(0, track.scrollWidth - viewportWidth);
      return Math.max(1, Math.ceil(maxScroll / viewportWidth) + 1);
    }

    function renderDots() {
      const pageCount = getPageCount();
      dotsContainer.replaceChildren();

      for (let i = 0; i < pageCount; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot";
        dot.setAttribute("aria-label", "Show page " + (i + 1) + " of " + pageCount);
        dot.addEventListener("click", function () {
          const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
          track.scrollTo({
            left: Math.min(i * track.clientWidth, maxScroll),
            behavior: "smooth"
          });
        });
        dotsContainer.appendChild(dot);
      }
      updateActiveDot();
    }

    function updateActiveDot() {
      const dots = Array.from(dotsContainer.children);
      if (!dots.length) return;

      const page = Math.round(track.scrollLeft / (track.clientWidth || 1));
      const activeIndex = Math.max(0, Math.min(page, dots.length - 1));

      dots.forEach((dot, index) => {
        const active = index === activeIndex;
        dot.classList.toggle("is-active", active);
        if (active) {
          dot.setAttribute("aria-current", "page");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }

    track.addEventListener("scroll", function () {
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(function () {
        updateActiveDot();
        animationFrame = null;
      });
    }, { passive: true });

    renderDots();

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(renderDots);
      observer.observe(track);
    } else {
      window.addEventListener("resize", renderDots);
    }
  }

  function initialise() {
    document.querySelectorAll("[data-project-carousel]").forEach(setupProjectCarousel);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialise);
  } else {
    initialise();
  }
})();
