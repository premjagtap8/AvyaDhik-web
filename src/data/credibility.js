// Only add REAL, VERIFIED information here.
// Any section with no data stays hidden automatically.

const credibility = {
  hero: {
    eyebrow: 'Trust & Credibility',
    title: 'Trust. Transparency. Capabilities.',
    intro:
      'At AVYADHIK Healthcare Group, we believe credibility is built through transparent communication, responsible business practices, clearly defined capabilities and verifiable information. This page presents our organisational profile, credentials, capabilities, partnerships and selected work.',
  },

  // Leave a value as '' to hide that row. If all are empty, the block is hidden.
  companyProfile: {
    legalName: '',
    brandName: '',
    established: '',
    registeredOffice: '',
    operatingLocations: '',
    registrationDetails: '',
    gstDetails: '',
    contact: '',
    website: '',
  },

  // [{ name: 'GST Registration', detail: 'GSTIN ...' }]
  registrations: [],

  // [{ label: 'Years of relevant experience', value: '8+' }]
  metrics: [],

  // Always shown (taken from the brief)
  capabilities: [
    'Regulatory and licensing assistance',
    'Insurance and TPA empanelment',
    'Government scheme empanelment',
    'Healthcare equipment sourcing',
    'Equipment maintenance and AMC',
    'Facility equipment and maintenance',
    'Healthcare recruitment assistance',
    'ERP and business software',
    'Website and digital services',
  ],

  // Add only with permission and confirmation.
  // [{ category: 'Supplier Partners', names: ['...'], permission: true }]
  partners: [],

  // [{ title, organisationType, requirement, scope, services, outcome, location }]
  selectedWork: [],

  // Genuine testimonials only. permission must be true to be shown.
  // [{ name, organisation, quote, permission: true }]
  testimonials: [],

  cta: {
    title: 'Would You Like to Work With Us?',
    text: 'We would be happy to discuss your requirements and explore how our capabilities may be relevant to your organisation.',
    button: 'Contact AVYADHIK',
  },
};

export default credibility;