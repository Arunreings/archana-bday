/* GALLERY CAROUSEL (Owl Carousel): change speed or cards per screen here */
jQuery(".owl-carousel").owlCarousel({
  loop: true, margin: 20, center: true, nav: true, dots: true, autoplay: true, autoplayTimeout: 3000, autoplayHoverPause: true,
  navText: ["‹", "›"],
  responsive: { 0: { items: 1, stagePadding: 40 }, 600: { items: 2 }, 1000: { items: 4 } }
});
