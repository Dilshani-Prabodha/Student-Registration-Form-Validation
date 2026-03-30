(function () {
    const form = document.getElementById('registrationForm');
    const errorBlock = document.getElementById('error-block');

    // ---------- Functions Validation ----------
    function isValidFullName(name) {
        return name.trim().length >= 3 && /^[A-Za-z ]+$/.test(name);
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isValidPassword(password) {
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
    }

    function isValidNIC(nic) {
        return /^(\d{9}[VvXx]|\d{12})$/.test(nic);
    }

    function isValidPhone(phone) {
        return /^\d{10}$/.test(phone);
    }

    function getAge(dob) {
        const today = new Date();
        const birth = new Date(dob);
        let age = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
        return age;
    }

    // ---------- Display Errors in UI ----------
    function setError(field, message) {
        field.classList.add('error-field');
        field.closest('.field').querySelector('.field-error').textContent = message;
    }

    function clearError(field) {
        field.classList.remove('error-field');
        field.closest('.field').querySelector('.field-error').textContent = '';
    }

    function showErrorBlock(errors) {
        if (errors.length === 0) {
            errorBlock.style.display = "none";
            errorBlock.innerHTML = "";
            return;
        }

        let html = "<ul>";
        errors.forEach(err => html += `<li>${err}</li>`);
        html += "</ul>";

        errorBlock.innerHTML = html;
        errorBlock.style.display = "block";
    }

    // ---------- Validations of Individual Fields ----------
    function validateSingleField(field) {
        clearError(field);

        const id = field.id;
        const value = field.value;

        if (id === "fullName") {
            if (!isValidFullName(value)) setError(field, "Full Name must be at least 3 letters and spaces only");
        }

        if (id === "email") {
            if (!isValidEmail(value)) setError(field, "Must be a valid email address");
        }

        if (id === "password") {
            if (!isValidPassword(value)) setError(field, "Password must be min 8 chars with upper/lower/number");
        }

        if (id === "confirmPassword") {
            const password = document.getElementById("password").value;

            if (password.length > 0) {
                if (!value) {
                    setError(field, "Confirm password is required");
                } else if (value !== password) {
                    setError(field, "Passwords do not match");
                }
            }
        }

        if (id === "nic") {
            if (!isValidNIC(value)) setError(field, "NIC must be old or new Sri Lankan format.");
        }

        if (id === "phone") {
            if (!isValidPhone(value)) setError(field, "Phone must be exactly 10 digits.");
        }

        if (id === "dob") {
            if (!value || getAge(value) < 18) setError(field, "Must be at least 18 years old.");
        }
    }

    // ---------- Validations for Radio Buttons & Checkboxes ----------
    function validateGender() {
        const gender = document.querySelector('input[name="gender"]:checked');
        document.querySelector('.radio-group .field-error').textContent = "";

        if (!gender) {
            document.querySelector('.radio-group .field-error').textContent = "Please choose your gender.";
        }
    }

    function validateAgreement() {
        const agreement = document.getElementById('agreement');
        agreement.closest('.field').querySelector('.field-error').textContent = "";

        if (!agreement.checked) {
            agreement.closest('.field').querySelector('.field-error').textContent = "You must agree to continue.";
        }
    }

    function validateExtras() {
        validateGender();
        validateAgreement();
    }

    // ---------- Display Errors in Error Block ----------
    function collectErrors() {
        const errors = [];

        if (!isValidFullName(document.getElementById('fullName').value))
            errors.push("Full Name is invalid");

        if (!isValidEmail(document.getElementById('email').value))
            errors.push("Email is invalid");

        if (!isValidPassword(document.getElementById('password').value))
            errors.push("Password is invalid");

        if (document.getElementById('confirmPassword').value && document.getElementById('password').value !== document.getElementById('confirmPassword').value)
            errors.push("Passwords do not match");

        if (!isValidNIC(document.getElementById('nic').value))
            errors.push("NIC is invalid");

        if (!isValidPhone(document.getElementById('phone').value))
            errors.push("Phone must be 10 digits");

        if (!document.getElementById('dob').value || getAge(document.getElementById('dob').value) < 18)
            errors.push("You must be at least 18 years old");

        if (!document.querySelector('input[name="gender"]:checked'))
            errors.push("Please select gender");

        if (!document.getElementById('agreement').checked)
            errors.push("You must agree to terms");

        return errors;
    }

    // ---------- Submit, Keyup & Blur EVENTS ----------
    function attachEvents() {
        ['fullName','email','password','confirmPassword','nic','phone','dob'].forEach(id => {
            const el = document.getElementById(id);

            el.addEventListener('input', () => validateSingleField(el));
            el.addEventListener('blur', () => validateSingleField(el));
        });

        document.getElementById('password').addEventListener('input', () => {
            const confirmPasswordField = document.getElementById('confirmPassword');
            if (confirmPasswordField.value.length > 0) {
                validateSingleField(confirmPasswordField);
            }
        });

        document.getElementById('password').addEventListener('blur', () => {
            const confirmPasswordField = document.getElementById('confirmPassword');
            validateSingleField(confirmPasswordField);
        });

        document.querySelectorAll('input[name="gender"]').forEach(r => {
            r.addEventListener('change', validateGender);
        });

        document.getElementById('agreement').addEventListener('change', validateAgreement);
    }

    // ---------- SUBMIT Details ----------
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        document.querySelectorAll('#registrationForm input').forEach(input => {
            validateSingleField(input);
        });

        validateExtras();

        const errors = collectErrors();

        if (errors.length > 0) {
            showErrorBlock(errors);
        } else {
            showErrorBlock([]);
            Swal.fire("Success!", "Registration completed!", "success");
            form.reset();
        }
    });

    attachEvents();
})();