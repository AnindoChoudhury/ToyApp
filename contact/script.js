/* ============================================
   CONTACT PAGE FUNCTIONS
   Form validation and submission handling
   ============================================ */

/**
 * Validates a contact form field
 */
function validateContactField(input, type) {
  var value = input.value.trim();
  var isValid = false;

  // Check which type of validation to use
  if (type === "name") {
    // Name must have at least 2 characters
    isValid = value.length >= 2;
  } else if (type === "email") {
    // Email must contain @ symbol
    isValid = validateEmail(value);
  } else if (type === "phone") {
    // Phone is optional, but if provided must be valid
    if (value === "") {
      // Remove validation styling if empty (it's optional)
      input.classList.remove("valid", "invalid");
      return true;
    }
    isValid = validatePhone(value);
  } else if (type === "message") {
    // Message must have at least 10 characters
    isValid = value.length >= 10;
  }

  // Apply visual feedback
  setValidationState(input, isValid);

  return isValid;
}

/**
 * Handles the contact form submission
 */
function handleContactSubmit(event) {
  // Prevent the form from actually submitting
  event.preventDefault();

  // Get all required form fields
  var firstName = document.getElementById("firstName");
  var lastName = document.getElementById("lastName");
  var email = document.getElementById("contactEmail");
  var subject = document.getElementById("subject");
  var message = document.getElementById("message");

  // Validate all required fields
  var isFirstNameValid = validateContactField(firstName, "name");
  var isLastNameValid = validateContactField(lastName, "name");
  var isEmailValid = validateContactField(email, "email");
  var isMessageValid = validateContactField(message, "message");

  // Validate subject (dropdown)
  var isSubjectValid = subject.value !== "";
  if (!isSubjectValid) {
    setValidationState(subject, false);
  } else {
    setValidationState(subject, true);
  }

  // Check if all validations passed
  var allValid =
    isFirstNameValid &&
    isLastNameValid &&
    isEmailValid &&
    isSubjectValid &&
    isMessageValid;

  if (allValid) {
    // Show success message
    showToast(
      "Message sent successfully! We'll get back to you soon.",
      "success",
    );

    // Reset the form
    document.getElementById("contactForm").reset();

    // Remove validation styling
    var inputs = document.querySelectorAll("#contactForm .form-input");
    for (var i = 0; i < inputs.length; i++) {
      inputs[i].classList.remove("valid", "invalid");
    }

    // Trigger a small celebration
    triggerConfetti();
  } else {
    showToast("Please fill in all required fields correctly", "error");
  }

  return false;
}
