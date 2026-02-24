$(document).ready(function () {

    // Cache elements
    const $createCheckbox = $('#createAccount');
    const $passwordFields = $('#passwordFields');

    // Initially hide password fields (already has .d-none, but ensure)
    $passwordFields.hide();

    // Toggle password fields when checkbox changes
    $createCheckbox.on('change', function () {
        if ($(this).is(':checked')) {
            // Show fields with slide animation
            $passwordFields.slideDown(300).removeClass('d-none');

            // Make fields required when visible
            $('#password, #confirmPassword').prop('required', true);
        } else {
            // Hide fields
            $passwordFields.slideUp(200, function () {
                // Optional: clear values when hidden
                $('#password, #confirmPassword').val('');
            }).addClass('d-none');

            // Remove required when hidden (prevents form validation error)
            $('#password, #confirmPassword').prop('required', false)
                .removeClass('is-invalid');
        }
    });

    // Optional: Basic client-side password match validation (on blur/submit)
    $('#confirmPassword').on('input', function () {
        const password = $('#password').val();
        const confirm = $(this).val();

        if (confirm && password !== confirm) {
            $(this).addClass('is-invalid');
        } else {
            $(this).removeClass('is-invalid');
        }
    });

});