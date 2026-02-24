$(document).ready(function() {
  $('.toggle-password').on('click', function() {
    const $input = $(this).closest('.position-relative').find('input');
    const $icon  = $(this).find('i');

    if ($input.attr('type') === 'password') {
      $input.attr('type', 'text');
      $icon.removeClass('bi-eye-slash').addClass('bi-eye');
    } else {
      $input.attr('type', 'password');
      $icon.removeClass('bi-eye').addClass('bi-eye-slash');
    }
  });
});

document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('label.required').forEach(label => {

        if (!label.querySelector('.required-star')) {
            const star = document.createElement('span');
            star.textContent = '*';
            star.className = 'required-star';
            star.style.color = 'red';
            label.appendChild(star);
        }
    });
});
