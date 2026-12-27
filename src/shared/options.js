// Single source of truth for both forms: the React UI renders from it and the API validates against it.
// Each field `name` is also the Supabase column name.

export const OTHER = 'Other'

// keepZero: the leading 0 is part of the international number in these countries.
const AFRICA = [
  ['DZ', 'Algeria', '213'], ['AO', 'Angola', '244'], ['BJ', 'Benin', '229', true], ['BW', 'Botswana', '267'],
  ['BF', 'Burkina Faso', '226'], ['BI', 'Burundi', '257'], ['CV', 'Cabo Verde', '238'], ['CM', 'Cameroon', '237'],
  ['CF', 'Central African Republic', '236'], ['TD', 'Chad', '235'], ['KM', 'Comoros', '269'],
  ['CG', 'Congo', '242', true], ['CD', 'DR Congo', '243'], ['CI', "Côte d'Ivoire", '225', true],
  ['DJ', 'Djibouti', '253'], ['EG', 'Egypt', '20'], ['GQ', 'Equatorial Guinea', '240'], ['ER', 'Eritrea', '291'],
  ['SZ', 'Eswatini', '268'], ['ET', 'Ethiopia', '251'], ['GA', 'Gabon', '241'], ['GM', 'Gambia', '220'],
  ['GH', 'Ghana', '233'], ['GN', 'Guinea', '224'], ['GW', 'Guinea-Bissau', '245'], ['KE', 'Kenya', '254'],
  ['LS', 'Lesotho', '266'], ['LR', 'Liberia', '231'], ['LY', 'Libya', '218'], ['MG', 'Madagascar', '261'],
  ['MW', 'Malawi', '265'], ['ML', 'Mali', '223'], ['MR', 'Mauritania', '222'], ['MU', 'Mauritius', '230'],
  ['MA', 'Morocco', '212'], ['MZ', 'Mozambique', '258'], ['NA', 'Namibia', '264'], ['NE', 'Niger', '227'],
  ['NG', 'Nigeria', '234'], ['RW', 'Rwanda', '250'], ['ST', 'São Tomé and Príncipe', '239'],
  ['SN', 'Senegal', '221'], ['SC', 'Seychelles', '248'], ['SL', 'Sierra Leone', '232'], ['SO', 'Somalia', '252'],
  ['ZA', 'South Africa', '27'], ['SS', 'South Sudan', '211'], ['SD', 'Sudan', '249'], ['TZ', 'Tanzania', '255'],
  ['TG', 'Togo', '228'], ['TN', 'Tunisia', '216'], ['UG', 'Uganda', '256'], ['ZM', 'Zambia', '260'],
  ['ZW', 'Zimbabwe', '263'],
]

// Where much of the African diaspora lives. A code can cost more here, so add countries deliberately.
const DIASPORA = [
  ['AT', 'Austria', '43'], ['BH', 'Bahrain', '973'], ['BE', 'Belgium', '32'], ['BR', 'Brazil', '55'],
  ['CA', 'Canada', '1'], ['CN', 'China', '86'], ['DK', 'Denmark', '45'], ['FI', 'Finland', '358'],
  ['FR', 'France', '33'], ['DE', 'Germany', '49'], ['IN', 'India', '91'], ['IE', 'Ireland', '353'],
  ['IT', 'Italy', '39'], ['KW', 'Kuwait', '965'], ['LB', 'Lebanon', '961'], ['LU', 'Luxembourg', '352'],
  ['MY', 'Malaysia', '60'], ['NL', 'Netherlands', '31'], ['NO', 'Norway', '47'], ['OM', 'Oman', '968'],
  ['PL', 'Poland', '48'], ['PT', 'Portugal', '351'], ['QA', 'Qatar', '974'], ['SA', 'Saudi Arabia', '966'],
  ['ES', 'Spain', '34'], ['SE', 'Sweden', '46'], ['CH', 'Switzerland', '41'], ['TR', 'Turkey', '90'],
  ['AE', 'United Arab Emirates', '971'], ['GB', 'United Kingdom', '44'], ['US', 'United States', '1'],
]

const toCountry = (inAfrica) => ([code, name, dial, keepZero = false]) => ({ code, name, dial, keepZero, inAfrica })

export const COUNTRIES = [...AFRICA.map(toCountry(true)), ...DIASPORA.map(toCountry(false))]

export const UNDER_AGE = 'Under 18'

const city = { name: 'city', label: 'City', type: 'text', placeholder: 'e.g. Douala, Lagos, Abidjan' }

export const FORMS = {
  earn: {
    table: 'waitlist_users',
    fields: [
      { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
      { name: 'profession', label: 'What do you do?', type: 'choice', options: ['Student', 'Worker', OTHER], otherLabel: 'Tell us what you do' },
      { name: 'status_views', label: 'How many people watch your WhatsApp Status per day?', type: 'choice', options: ['Less than 50', '50 – 100', '100 – 250', '250 – 500', '500 – 1,000', 'More than 1,000'] },
      { name: 'age_range', label: 'Age range', type: 'choice', options: [UNDER_AGE, '18 – 24', '25 – 34', '35 – 44', '45 and above'] },
      city,
    ],
  },
  business: {
    table: 'waitlist_businesses',
    fields: [
      { name: 'business_name', label: 'Business name', type: 'text', autoComplete: 'organization' },
      { name: 'contact_name', label: 'Your name', type: 'text', autoComplete: 'name' },
      { name: 'sector', label: 'Sector', type: 'select', otherLabel: 'Tell us your sector', options: ['Food & Restaurants', 'Fashion & Clothing', 'Beauty & Cosmetics', 'Retail & E-commerce', 'Electronics & Phones', 'Tech & Telecom', 'Finance & Fintech', 'Education & Training', 'Health & Pharmacy', 'Events & Entertainment', 'Real Estate', 'Transport & Logistics', 'Travel & Hospitality', 'Agriculture', OTHER] },
      { name: 'company_size', label: 'Number of employees', type: 'choice', options: ['Just me', '2 – 5', '6 – 20', '21 – 50', '51 – 200', 'More than 200'] },
      { name: 'budget_range', label: 'Monthly advertising budget (USD or equivalent)', type: 'choice', options: ['Under $25', '$25 – $100', '$100 – $500', '$500 – $2,000', 'More than $2,000', 'Not sure yet'] },
      city,
      { name: 'email', label: 'Email', type: 'email', optional: true, autoComplete: 'email' },
    ],
  },
}
