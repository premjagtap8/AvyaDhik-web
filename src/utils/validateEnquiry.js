const MOBILE_REGEX = /^(\+91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const mobile = values.mobile.replace(/[\s-]/g, '');
  if (!mobile) {
    errors.mobile = 'Please enter your mobile number.';
  } else if (!MOBILE_REGEX.test(mobile)) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }

  if (values.email.trim() && !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.enquiryType) {
    errors.enquiryType = 'Please select an enquiry type.';
  }

  if (!values.consent) {
    errors.consent = 'Please provide your consent so we can contact you.';
  }

  return errors;
}