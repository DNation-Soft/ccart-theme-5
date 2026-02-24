
//end -- used in home details and category page 

const buttons = document.querySelectorAll('.compare,.favorite');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('marked');
  });
});


$('.toggle-all-cat').on('click', function () {
  $('.all-categories-custom-dropdown').removeClass('show');
});
$('.all-categories').on('click', function () {
  $('.all-categories-custom-dropdown').addClass('show');
});
if ($(window).width() < 980) { $('.all-categories-custom-dropdown').removeClass('show'); }


$(document).ready(function () {
  $(".quantity-stepper .btn-minus").click(function () {
    let $input = $(this).siblings("input[name='quantity']");
    let value = parseInt($input.val()) || 0;
    if (value > 0) {
      $input.val(value - 1);
    }
  });

  $(".quantity-stepper .btn-plus").click(function () {
    let $input = $(this).siblings("input[name='quantity']");
    let value = parseInt($input.val()) || 0;
    $input.val(value + 1);
  });
});