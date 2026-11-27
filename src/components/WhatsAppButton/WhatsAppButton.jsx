import { useLocation } from 'react-router-dom';
import { contactInfo } from '../../data/enquiryOptions';
import './WhatsAppButton.css';

// Message that appears pre-filled when the chat opens. Edit freely.
const PREFILLED_MESSAGE =
  'Hello AVYADHIK Healthcare Group, I would like to make an enquiry.';

// Builds a wa.me link from whatever is stored in contactInfo.whatsapp.
// - uses the first number if several are listed ("a / b", "a, b")
// - keeps digits only (wa.me does not accept +, spaces or dashes)
// - a bare 10-digit Indian mobile number gets the 91 country code added
function buildWhatsAppUrl(raw) {
  if (typeof raw !== 'string') return null;
  let digits = raw.split(/[\/,;]/)[0].replace(/\D/g, '');
  if (digits.length === 10) digits = `91${digits}`;
  if (digits.length < 11) return null; // not a usable number: render nothing
  return `https://wa.me/${digits}?text=${encodeURIComponent(PREFILLED_MESSAGE)}`;
}

const url = buildWhatsAppUrl(contactInfo.whatsapp);

// Pages where the button is hidden (the visitor is already on the enquiry form).
// Remove '/contact' from this list to show the button there too.
const HIDDEN_ON = ['/contact'];

export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/'; // treat /contact/ like /contact

  if (!url || HIDDEN_ON.includes(path)) return null;

  return (
    <a
      className="wa-fab"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Help: chat with us on WhatsApp (opens in a new tab)"
    >
      <svg
        className="wa-fab__icon"
        viewBox="0 0 32 32"
        width="28"
        height="28"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.19 1.6 6.01L4 29l8.14-1.56a12.03 12.03 0 0 0 3.9.65h.01C22.69 28.09 28 22.7 28 16.06 28 9.4 22.69 3 16.04 3Zm0 22.05h-.01a10 10 0 0 1-5.1-1.4l-.37-.22-4.83.93.98-4.7-.24-.38a9.97 9.97 0 0 1-1.54-5.3c0-5.5 4.5-9.98 10.04-9.98 5.52 0 10.02 4.48 10.02 9.99 0 5.52-4.5 10.06-10.95 10.06Zm5.5-7.48c-.3-.15-1.78-.88-2.06-.98-.27-.1-.47-.15-.67.15-.2.3-.77.98-.94 1.18-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.38-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.35Z"
        />
      </svg>
      <span className="wa-fab__label">Help</span>
      <span className="wa-fab__dot" aria-hidden="true" />
    </a>
  );
}