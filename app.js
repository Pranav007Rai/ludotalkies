// Application data
const appData = {
  podcast: {
    name: "Ludo Talkies ZERO to HERO",
    tagline: "Rising Business Stars from Tier 2 Cities of India",
    description: "A unique podcast showcasing inspiring entrepreneurs who rose from ZERO to HERO in India's Tier 2 cities"
  },
  benefits: [
    "Gain nationwide recognition for your entrepreneurial journey",
    "Inspire thousands who see themselves in your shoes", 
    "Connect with business leaders and expand your network",
    "Opportunity to share your story on major platforms"
  ],
  process_steps: [
    "Submit your nomination form with your story",
    "Initial screening by our expert panel", 
    "Shortlisted candidates will be contacted for interviews",
    "Final guests selected for podcast recording"
  ],
  criteria: [
    "Origin from a Tier 2 city in India",
    "Proven entrepreneurial journey from scratch to success",
    "Impact on community or industry", 
    "Story of overcoming significant challenges",
    "Willingness to share authentic, inspiring experiences"
  ],
  tier2_cities: [
    "Pune", "Jaipur", "Lucknow", "Kanpur", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Patna", 
    "Vadodara", "Ghaziabad", "Ludhiana", "Agra", "Nashik", "Faridabad", "Meerut", "Rajkot", "Kalyan-Dombivali",
    "Vasai-Virar", "Varanasi", "Srinagar", "Aurangabad", "Dhanbad", "Amritsar", "Navi Mumbai", "Allahabad",
    "Howrah", "Ranchi", "Gwalior", "Jabalpur", "Coimbatore", "Vijayawada", "Jodhpur", "Madurai", "Raipur",
    "Kota", "Chandigarh", "Guwahati"
  ],
  testimonials: [
    {
      name: "Rajesh Kumar", 
      city: "Indore",
      quote: "Being featured on this podcast changed my business trajectory completely. The recognition helped me expand to 3 new cities!"
    },
    {
      name: "Priya Sharma",
      city: "Jaipur", 
      quote: "This platform gave voice to my story. Now I mentor other women entrepreneurs from small cities."
    },
    {
      name: "Amit Patel",
      city: "Vadodara",
      quote: "The networking opportunities after the podcast were incredible. Connected with investors I never thought possible."
    }
  ],
  contact: {
    email: "nominations@ludotalkies.com",
    phone: "+91 98765 43210",
    address: "Mumbai, Maharashtra, India"
  },
  social_links: {
    facebook: "#",
    linkedin: "#", 
    twitter: "#",
    instagram: "#",
    youtube: "#"
  }
};

class LudoTalkiesApp {
  constructor() {
    this.currentTestimonial = 0;
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.populateCities();
    this.populateCityDropdown();
    this.setupSmoothScrolling();
    this.setupBackToTop();
    this.setupTestimonialCarousel();
    this.setupFormValidation();
    this.setupSocialSharing();
    this.setupStickyHeader();
    this.setupCTAButtons();
  }

  setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('nav');
    
    if (mobileMenuToggle && nav) {
      mobileMenuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
      });
    }

    // Close mobile menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
      });
    });
  }

  // setupCTAButtons() {
  //   // Define CTA button selectors and their actions
  //   const ctaButtonConfigs = [
  //     {
  //       selectors: [
  //         '.header__cta',
  //         '.hero__cta-primary',
  //         '.why-nominate__cta',
  //         '.process__cta',
  //         '.criteria__cta'
  //       ],
  //       action: () => this.scrollToElement('#nominate')
  //     },
  //     {
  //       selectors: ['.hero__cta-secondary'],
  //       action: () => this.shareOnSocial('whatsapp')
  //     },
  //     {
  //       selectors: ['.about__cta', '.testimonials__cta'],
  //       action: () => {
  //         alert('Thank you for your interest! Our podcast episodes will be available soon on major platforms like Spotify, Apple Podcasts, and YouTube.');
  //       }
  //     },
  //     {
  //       selectors: ['.cities__cta'],
  //       action: () => this.scrollToElement('#nominate')
  //     }
  //   ];

  //   // Apply event listeners based on configuration
  //   ctaButtonConfigs.forEach(config => {
  //     config.selectors.forEach(selector => {
  //       const buttons = document.querySelectorAll(selector);
  //       buttons.forEach(btn => {
  //         btn.addEventListener('click', (e) => {
  //           if (btn.type !== 'submit') {
  //             e.preventDefault();
  //             config.action();
  //           }
  //         });
  //       });
  //     });
  //   });

  //   // Handle social sharing section buttons
  //   const socialSharingCTAs = document.querySelectorAll('.social-sharing__ctas .btn');
  //   socialSharingCTAs.forEach(btn => {
  //     btn.addEventListener('click', (e) => {
  //       e.preventDefault();
  //       const text = btn.textContent.trim();
  //       if (text.includes('Refer')) {
  //         this.scrollToElement('#nominate');
  //       } else if (text.includes('Share')) {
  //         this.shareOnSocial('whatsapp');
  //       }
  //     });
  //   });
  // }

  setupStickyHeader() {
    const header = document.getElementById('header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 100) {
        header.style.transform = currentScrollY < lastScrollY ? 'translateY(0)' : 'translateY(-100%)';
      } else {
        header.style.transform = 'translateY(0)';
      }
      
      lastScrollY = currentScrollY;
    });
  }

  setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        this.scrollToElement(targetId);
      });
    });
  }

  scrollToElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
      const headerHeight = document.getElementById('header').offsetHeight;
      const elementPosition = element.offsetTop - headerHeight - 20;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  }

  setupBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (backToTopBtn) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      });

      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  }

  populateCities() {
    const citiesGrid = document.getElementById('cities-grid');
    if (citiesGrid) {
      citiesGrid.innerHTML = appData.tier2_cities.map(city => 
        `<div class="city-item">${city}</div>`
      ).join('');

      // Add click handlers to city items
      const cityItems = citiesGrid.querySelectorAll('.city-item');
      cityItems.forEach(item => {
        item.addEventListener('click', () => {
          const citySelect = document.getElementById('city');
          if (citySelect) {
            citySelect.value = item.textContent;
            this.scrollToElement('#nominate');
          }
        });
      });
    }
  }

  populateCityDropdown() {
    const citySelect = document.getElementById('city');
    if (citySelect) {
      appData.tier2_cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
      });
    }
  }

  setupTestimonialCarousel() {
    const testimonials = document.querySelectorAll('.testimonial');
    const navBtns = document.querySelectorAll('.testimonial-nav-btn');
    
    if (testimonials.length === 0 || navBtns.length === 0) return;

    // Auto-rotate testimonials every 5 seconds
    setInterval(() => {
      this.nextTestimonial();
    }, 5000);

    // Manual navigation
    navBtns.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        this.showTestimonial(index);
      });
    });
  }

  showTestimonial(index) {
    const testimonials = document.querySelectorAll('.testimonial');
    const navBtns = document.querySelectorAll('.testimonial-nav-btn');
    
    // Hide all testimonials
    testimonials.forEach(testimonial => {
      testimonial.classList.remove('active');
    });
    
    // Remove active from all nav buttons
    navBtns.forEach(btn => {
      btn.classList.remove('active');
    });
    
    // Show selected testimonial
    if (testimonials[index]) {
      testimonials[index].classList.add('active');
    }
    
    // Activate corresponding nav button
    if (navBtns[index]) {
      navBtns[index].classList.add('active');
    }
    
    this.currentTestimonial = index;
  }

  nextTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial');
    this.currentTestimonial = (this.currentTestimonial + 1) % testimonials.length;
    this.showTestimonial(this.currentTestimonial);
  }

  setupFormValidation() {
    const form = document.getElementById('nomination-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmission(form);
    });


    
    return isValid;
  }

  showFieldError(field, message) {
    field.classList.add('error');
    field.classList.remove('success');
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }
    
    // Add new error message
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    field.parentNode.appendChild(errorElement);
  }

  showFieldSuccess(field) {
    field.classList.remove('error');
    field.classList.add('success');
  }

  clearFieldError(field) {
    field.classList.remove('error', 'success');
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
      errorMessage.remove();
    }
  }

  handleFormSubmission(form) {
    const formData = new FormData(form);
    const inputs = form.querySelectorAll('.form-control');
    let isFormValid = true;

    // Validate all fields
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      alert('Please correct the errors in the form before submitting.');
      return;
    }

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Submitting...';
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      // Reset button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      // Show success message
      alert('Thank you for your nomination! We have received your application and will review it shortly. You will hear from us within 7-10 business days.');
      
      // Reset form
      form.reset();
      
      // Clear all validation states
      inputs.forEach(input => {
        this.clearFieldError(input);
      });
    }, 2000);
  }

  setupSocialSharing() {
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const platform = btn.dataset.platform;
        this.shareOnSocial(platform);
      });
    });
  }

  shareOnSocial(platform) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Check out this amazing opportunity to share your entrepreneurial journey! Ludo Talkies is featuring inspiring ZERO to HERO stories from Tier 2 cities of India. #ZeroToHero #Entrepreneurship #LudoTalkies');
    
    let shareUrl = '';
    
    switch (platform) {
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${text}%20${url}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
        break;
      default:
        // Fallback to Web Share API or copy to clipboard
        if (navigator.share) {
          navigator.share({
            title: 'Ludo Talkies ZERO to HERO',
            text: 'Check out this amazing opportunity to share your entrepreneurial journey!',
            url: window.location.href
          });
          return;
        } else {
          // Copy to clipboard as fallback
          navigator.clipboard.writeText(`${window.location.href} - Check out this amazing opportunity to share your entrepreneurial journey!`);
          alert('Link copied to clipboard!');
          return;
        }
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  }

  // Utility method for checking if city is in list
  isCityIncluded(cityName) {
    return appData.tier2_cities.some(city => 
      city.toLowerCase().includes(cityName.toLowerCase())
    );
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new LudoTalkiesApp();
});

// Handle page visibility for testimonial carousel
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    // Resume carousel when page becomes visible
    const app = window.ludoTalkiesApp;
    if (app && app.setupTestimonialCarousel) {
      app.setupTestimonialCarousel();
    }
  }
});

// Add smooth scroll behavior for better UX
window.addEventListener('scroll', () => {
  // Add any scroll-based animations or effects here
  const sections = document.querySelectorAll('section');
  const scrollPosition = window.scrollY + window.innerHeight / 2;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    
    if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
      // Section is in view - could add animations here
      section.classList.add('in-view');
    }
  });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
  // ESC key closes mobile menu
  if (e.key === 'Escape') {
    const nav = document.getElementById('nav');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    
    if (nav && nav.classList.contains('active')) {
      nav.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
    }
  }
});

// Performance optimization - lazy load certain content
const observerOptions = {
  threshold: 0.1,
  rootMargin: '50px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, observerOptions);

// Observe sections for animations
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    observer.observe(section);
  });
});