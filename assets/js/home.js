// $('.product-slider').slick({
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: false,
//     autoplaySpeed: 3000,
//     arrows: true,
//     gap: 30,
//     dots: true,
//     prevArrow: '<button type="button" class="slick-prev silk-arrow" aria-label="Slider prev" ><i class="bi bi-chevron-left"></i></button>',
//     nextArrow: '<button type="button" class="slick-next silk-arrow" aria-label="Slider next" ><i class="bi bi-chevron-right"></i></button>',
//     responsive: [
//         {
//             breakpoint: 992,
//             settings: { slidesToShow: 3 }
//         },
//         {
//             breakpoint: 768,
//             settings: { slidesToShow: 2 }
//         },
//         {
//             breakpoint: 576,
//             settings: { slidesToShow: 1 }
//         }]
// });
// $('.deal-slider').slick({
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: false,
//     autoplaySpeed: 4000,
//     arrows: true,
//     dots: false,
//     prevArrow: '<button type="button" class="slick-prev silk-arrow" aria-label="Slider prev" ><i class="bi bi-chevron-left"></i></button>',
//     nextArrow: '<button type="button" class="slick-next silk-arrow" aria-label="Slider next" ><i class="bi bi-chevron-right"></i></button>',
// });
// $('.promo-slider').slick({
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: false,
//     autoplaySpeed: 4000,
//     arrows: true,
//     dots: false,
//     prevArrow: '<button type="button" class="slick-prev silk-arrow" aria-label="Slider prev" ><i class="bi bi-chevron-left"></i></button>',
//     nextArrow: '<button type="button" class="slick-next silk-arrow" aria-label="Slider next" ><i class="bi bi-chevron-right"></i></button>',
// });
// $('.regular-product-slider').slick({
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: false,
//     autoplaySpeed: 3000,
//     arrows: true,
//     gap: 30,
//     dots: true,
//     prevArrow: '<button type="button" class="slick-prev silk-arrow" aria-label="Slider prev" ><i class="bi bi-chevron-left"></i></button>',
//     nextArrow: '<button type="button" class="slick-next silk-arrow" aria-label="Slider next" ><i class="bi bi-chevron-right"></i></button>',
//     responsive: [
//         {
//             breakpoint: 992,
//             settings: { slidesToShow: 1 }
//         },
//     ]
// });
// $('.best-selling-product-slider').slick({
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: false,
//     autoplaySpeed: 4000,
//     arrows: true,
//     dots: true,
//     prevArrow: '<button type="button" class="slick-prev silk-arrow" aria-label="Slider prev" ><i class="bi bi-chevron-left"></i></button>',
//     nextArrow: '<button type="button" class="slick-next silk-arrow" aria-label="Slider next" ><i class="bi bi-chevron-right"></i></button>',
//     responsive: [
//         { breakpoint: 992, settings: { slidesToShow: 2 } },
//         { breakpoint: 768, settings: { slidesToShow: 1 } }
//     ],
//     // useTransform: false, // disables translate3d 
//     cssEase: 'linear' // optional, keeps transitions simple
// });
// $('.client-say-slider').slick({
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: false,
//     autoplaySpeed: 4000,
//     arrows: false,
//     dots: true,
//     prevArrow: '<button type="button" class="slick-prev silk-arrow" aria-label="Slider prev" ><i class="bi bi-chevron-left"></i></button>',
//     nextArrow: '<button type="button" class="slick-next silk-arrow" aria-label="Slider next" ><i class="bi bi-chevron-right"></i></button>',
//     responsive: [
//         { breakpoint: 992, settings: { slidesToShow: 2 } },
//         { breakpoint: 768, settings: { slidesToShow: 1 } }
//     ]
// });
$('.tabs-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 4,
    autoplay: false,
    // autoplaySpeed: 4000,
    arrows: false,
    dots: false,
});


function initCountdowns() {
    $('.countdown').each(function () {
        var $countdown = $(this);
        var targetDate = new Date($countdown.data('date')).getTime();

        function updateCountdown() {
            var now = new Date().getTime();
            var distance = targetDate - now;

            if (distance < 0) {
                $countdown.closest('.countdown-container').find('.cTitle').html(' ');
                $countdown.html("Offer Expired!");
                return;
            }

            var days = Math.floor(distance / (1000 * 60 * 60 * 24));
            var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            var seconds = Math.floor((distance % (1000 * 60)) / 1000);

            $countdown.find('.days').text(days);
            $countdown.find('.hours').text(hours.toString().padStart(2, '0'));
            $countdown.find('.minutes').text(minutes.toString().padStart(2, '0'));
            $countdown.find('.seconds').text(seconds.toString().padStart(2, '0'));
        }

        setInterval(updateCountdown, 1000);
        updateCountdown();
    });
}

// Initialize all countdowns
$(document).ready(function () {
    initCountdowns();
});