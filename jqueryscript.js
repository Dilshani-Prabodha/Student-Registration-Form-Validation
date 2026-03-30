$(function () {
    function clearFieldError($field) {
        $field.removeClass('error-field');
        $field.closest('.field').find('.field-error').text('');
    }

    function setFieldError($field, message) {
        $field.addClass('error-field');
        $field.closest('.field').find('.field-error').text(message);
    }

    function validateFullName() {
        const value = $('#fullName').val().trim();
        const valid = value.length >= 3 && /^[A-Za-z ]+$/.test(value);
        clearFieldError($('#fullName'));
        if (!valid) setFieldError($('#fullName'), 'Full Name must be at least 3 letters and spaces only.');
        return valid;
    }

    function validateEmail() {
        const value = $('#email').val().trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        clearFieldError($('#email'));
        if (!valid) setFieldError($('#email'), 'Must be a valid email address.');
        return valid;
    }

    function validatePassword() {
        const value = $('#password').val();
        const valid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(value);
        clearFieldError($('#password'));
        if (!valid) setFieldError($('#password'), 'Password must be min 8 chars with upper/lower/number.');
        return valid;
    }

    function validateConfirmPassword() {
        const pw = $('#password').val();
        const cpw = $('#confirmPassword').val();
        const valid = pw === cpw && cpw.length > 0;
        clearFieldError($('#confirmPassword'));
        if (!valid) setFieldError($('#confirmPassword'), 'Confirm password must match password.');
        return valid;
    }

    function validateNIC() {
        const value = $('#nic').val().trim();
        const valid = /^(\d{9}[VvXx]|\d{12})$/.test(value);
        clearFieldError($('#nic'));
        if (!valid) setFieldError($('#nic'), 'NIC must be old or new Sri Lankan format.');
        return valid;
    }

    function validatePhone() {
        const value = $('#phone').val().trim();
        const valid = /^\d{10}$/.test(value);
        clearFieldError($('#phone'));
        if (!valid) setFieldError($('#phone'), 'Phone must be exactly 10 digits.');
        return valid;
    }

    function validateDob() {
        const value = $('#dob').val();
        const age = value ? (function () {
            const now = new Date();
            const dob = new Date(value);
            let a = now.getFullYear() - dob.getFullYear();
            const m = now.getMonth() - dob.getMonth();
            if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) {
                a -= 1;
            }
            return a;
        })() : 0;

        const valid = value && age >= 18;
        clearFieldError($('#dob'));
        if (!valid) setFieldError($('#dob'), 'Must be at least 18 years old.');
        return valid;
    }

    function validateGender() {
        const selected = $('input[name="gender"]:checked').length > 0;
        const $error = $('input[name="gender"]').first().closest('.radio-group').find('.field-error');
        $error.text('');
        if (!selected) {
            $error.text('Please choose your gender.');
        }
        return selected;
    }

    function validateAgreement() {
        const checked = $('#agreement').prop('checked');
        const $error = $('#agreement').closest('.field').find('.field-error');
        $error.text('');
        if (!checked) {
            $error.text('You must agree to continue.');
        }
        return checked;
    }

    function runJQueryValidation() {

    let errors = [];

    $('#error-block').hide().html('');

    if (!validateFullName()) {
        errors.push("Full Name is invalid");
    }

    if (!validateEmail()) {
        errors.push("Email is invalid");
    }

    if (!validatePassword()) {
        errors.push("Password is invalid");
    }

    if (!validateConfirmPassword()) {
        errors.push("Passwords do not match");
    }

    if (!validateNIC()) {
        errors.push("NIC is invalid");
    }

    if (!validatePhone()) {
        errors.push("Phone number must be 10 digits");
    }

    if (!validateDob()) {
        errors.push("You must be at least 18 years old");
    }

    if (!validateGender()) {
        errors.push("Please select gender");
    }

    if (!validateAgreement()) {
        errors.push("You must agree to terms");
    }

    //-------- Display errors in Error Block --------
    if (errors.length > 0) {
        let errorHtml = "<ul>";
        errors.forEach(err => {
            errorHtml += `<li>${err}</li>`;
        });
        errorHtml += "</ul>";

        $('#error-block').html(errorHtml).show();
        return false;
    }

    return true;
}

    //--------- realtime validations ---------
    $('#fullName').on('input blur', validateFullName);
    $('#email').on('input blur', validateEmail);
    $('#password').on('input blur', validatePassword);
    $('#confirmPassword').on('input blur', validateConfirmPassword);
    $('#nic').on('input blur', validateNIC);
    $('#phone').on('input blur', validatePhone);
    $('#dob').on('change blur', validateDob);
    $('input[name="gender"]').on('change', validateGender);
    $('#agreement').on('change', validateAgreement);

    $('#registrationForm').on('submit', function (e) {
        if (!runJQueryValidation()) {
            e.preventDefault();
            $('#success-message').addClass('hidden');
        } else {
            e.preventDefault();
            $('#error-block').hide();
            $('#success-message').addClass('hidden');
            
            Swal.fire({
                title: 'Success!',
                text: 'Your registration has been completed successfully.',
                icon: 'success',
                confirmButtonText: 'OK',
                confirmButtonColor: '#1976d2',
                background: 'rgba(255, 255, 255, 0.95)',
                didClose: () => {
                    // Optional: You can add additional actions here after the alert closes
                }
            });
            
            $('#registrationForm')[0].reset();
        }
    });
});