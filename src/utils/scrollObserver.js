export class ScrollObserver {
  constructor(options = {}) {
    this.options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15,
      ...options
    };
    
    this.init();
  }

  init() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Optional: Stop observing once visible to save performance
          this.observer.unobserve(entry.target);
        }
      });
    }, this.options);

    // Select all elements to animate
    document.querySelectorAll('[class*="animate-"]').forEach(el => {
      this.observer.observe(el);
    });
  }
}
