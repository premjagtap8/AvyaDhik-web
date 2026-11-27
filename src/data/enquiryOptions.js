export const enquiryTypes = [
  'Hospital / Nursing Home',
  'Maternity Home / Clinic',
  'Diagnostic / Imaging Centre',
  'Healthcare Professional',
  'Eldercare / Homecare Provider',
  'Business / Institution',
  'Individual / Family',
  'Other',
];

export const serviceGroups = [
  {
    category: 'Hospital & Healthcare',
    services: [
      'Form C / Nursing Home Registration',
      'Biomedical Waste Management',
      'Fire Safety / NOC Assistance',
      'MPCB',
      'ROHINI',
      'Other Regulatory Compliance',
      'Insurance / TPA Empanelment',
      'Government Scheme Empanelment',
      'Hospital Information Services',
    ],
  },
  {
    category: 'Care, Equipment & Facility',
    services: [
      'Eldercare Information',
      'Healthcare Recruitment Assistance',
      'Medical Equipment Purchase',
      'Medical Equipment Maintenance / AMC',
      'Facility Equipment',
      'Facility Maintenance',
    ],
  },
  {
    category: 'Digital & Technology',
    services: [
      'Hospital ERP',
      'Pharmacy ERP',
      'Eldercare ERP',
      'Custom Software',
      'Website Development',
      'Digital Marketing',
      'Traditional Marketing',
      'Other',
    ],
  },
];

export const contactMethods = ['Call', 'WhatsApp', 'Email'];

// Fill in REAL details only. Empty values are hidden automatically.
//
// whatsapp  -> REQUIRED for the floating WhatsApp button to appear.
//              Use the country code, e.g. '+91 98765 43210'
//              (a bare 10-digit number also works; 91 is added automatically).
// phone     -> becomes a tap-to-call link
// email     -> becomes a mailto link
// mapUrl    -> the src of a Google Maps "Embed a map" iframe (not a normal map link)
export const contactInfo = {
  address: '',
  phone: '',
  whatsapp: '+91 70409 56091',
  email: '',
  hours: '',
  mapUrl: '',
};