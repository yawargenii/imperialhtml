(function ($) {
    "use strict";
    jQuery(document).ready(function ($) {
        $('.social-proof-gallery').slick({
            speed: 3000,
            autoplay: true,
            autoplaySpeed: 0,
            slidesToShow: 5,
            slidesToScroll: 1,
            infinite: true,
            swipeToSlide: false,
            centerMode: true,
            focusOnSelect: false,
            arrows:false,
            pauseOnHover: true, // disable this
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 800,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 750,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 2
                    }
                }
    ]
        });
        
        $('.testimonial-slider').slick({
            speed: 700,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: true,
            arrows:false,
            fade:true,
            
        });

        $('.recipe-slider').slick({
            speed: 700,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 5,
            slidesToScroll: 1,
            infinite: true,
            swipeToSlide: true,
            centerMode: false,
            focusOnSelect: false,
            pauseOnHover: false, // disable this
            arrows:false,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 800,
                    settings: {
                        slidesToShow: 2,
                         dots:true
                    }
                },
                {
                    breakpoint: 750,
                    settings: {
                        slidesToShow: 2,
                         dots:true
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 2,
                         dots:true
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        dots:true
                    }
                }
    ]
        });
        
        $('.craft-slider').slick({
            speed: 700,
            arrows:false,
            autoplay: false,
            autoplaySpeed: 5000,
            slidesToShow: 4,
            slidesToScroll: 1,
            infinite: false,
            swipeToSlide: true,
            centerMode: false,
            focusOnSelect: false,
            pauseOnHover: false, // disable this
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 800,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 750,
                    settings: {
                        slidesToShow: 4
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 2,
                        dots:true
                    }
                }
    ]
        });
        
        $('.featured-product-slider').slick({
            speed: 700,
            arrows:false,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: false,
            swipeToSlide: true,
            centerMode: false,
            focusOnSelect: false,
            pauseOnHover: false, // disable this
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 991,
                    settings: {
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 800,
                    settings: {
                        slidesToShow: 2,
                        dots:true
                    }
                },
                {
                    breakpoint: 750,
                    settings: {
                        slidesToShow: 2,
                        dots:true
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        slidesToShow: 2,
                        dots:true
                    }
                },
                {
                    breakpoint: 480,
                    settings: {
                        slidesToShow: 1,
                        dots:true
                    }
                }
    ]
        });

        $('.social-cta-up').slick({
            vertical: true,
            slidesToShow: 1,
            autoplay: true,
            autoplaySpeed: 0,
            arrows: false,
            dots: false,
            infinite: true,
            speed: 5000,
              cssEase: 'linear',
            pauseOnHover: true,
            
        });

        $('.social-cta-down').slick({
            vertical: true,
            slidesToShow: 1,
            autoplay: true,
            autoplaySpeed: 0,
            arrows: false,
            dots: false,
            infinite: true,
            speed: 5000,
              cssEase: 'linear',
            pauseOnHover: true,
        });

        $('.social-proof-gallery').on('mouseenter', function () {
            $(this).slick('slickPause');
        });
        $('.social-proof-gallery').on('mouseleave', function () {
            $(this).slick('slickPlay');
        });
        
        
         $('#menu-toggle').on('click', function () {
            $('.mobile-menu').addClass('active');
        });
        $('.close-menu').on('click', function () {
            $('.mobile-menu').removeClass('active');
        });
         



    });





}(jQuery));

document.addEventListener("DOMContentLoaded", function () {
  const target = document.getElementById("animate-section");
  if (!target) return; // Exit early if the element doesn't exist

  const paths = document.querySelectorAll("svg path:not(.nopath)");

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        paths.forEach((path, index) => {
          setTimeout(() => {
            path.classList.add("animated");
          }, index * 20); // stagger animation
        });
        observer.unobserve(entry.target); // only run once
      }
    });
  }, {
    threshold: 0.5
  });

  observer.observe(target);
});

