/**
 * ============================================================
 *  SITE CONFIGURATION — edit this file to customize your site
 * ============================================================
 *
 * Every value below is injected into index.html when the page loads.
 * You don't need to touch index.html or js/mainFunctions.js for these.
 *
 * Mail sending (contact / newsletter forms) is configured separately,
 * server side, in datas/config.php.
 *
 * Page title, description and social sharing preview (Open Graph) are
 * at the top of index.html: social networks don't run JavaScript.
 */
window.SITE_CONFIG = {
  // Band identity
  bandName: 'Your Band Name',
  slogan: 'Rock shows',
  city: 'New York',
  foundedYear: '2027',

  // Public contact email displayed on the page.
  // Split in two parts so spam bots can't read it from the source code.
  contactEmail: {
    name: 'contact',
    domain: 'yourbandname.com',
  },

  // Social networks links
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://www.instagram.com/',
  },

  // Band members (square photos look best, 500x500 recommended).
  // "link" is optional: the card becomes a link (e.g. the member's Instagram).
  members: [
    {
      name: 'Greg',
      role: 'Guitars',
      photo: './img/guitar-rec.jpg',
      link: 'https://www.instagram.com/',
    },
    {
      name: 'Charly',
      role: 'Drums',
      photo: './img/drums-rec.jpg',
      link: 'https://www.instagram.com/',
    },
    {
      name: 'Jim',
      role: 'Bass - Keyboards',
      photo: './img/bass-rec.jpg',
      link: 'https://www.instagram.com/',
    },
  ],

  // Shows: date as YYYY-MM-DD. Past shows are hidden automatically,
  // the next one is displayed in the "Next show" section.
  // "venueUrl" is optional.
  shows: [
    {
      date: '2027-05-10',
      time: '9 pm',
      venue: '924 Gilman Street',
      city: 'Berkeley',
      venueUrl: '',
    },
    {
      date: '2027-07-20',
      time: '9 pm',
      venue: 'Apollo Theater',
      city: 'Manhattan',
      venueUrl: '',
    },
    {
      date: '2027-07-26',
      time: '9 pm',
      venue: 'Fox Theater',
      city: 'Detroit',
      venueUrl: '',
    },
    {
      date: '2027-09-20',
      time: '9 pm',
      venue: 'Carnegie Hall',
      city: 'Manhattan',
      venueUrl: '',
    },
    {
      date: '2027-11-29',
      time: '9 pm',
      venue: 'Madison Square Garden',
      city: 'Manhattan',
      venueUrl: '',
    },
  ],
  // Date display format (e.g. 'en-GB' = 29/11/2027, 'en-US' = 11/29/2027)
  dateLocale: 'en-GB',
  noShowMessage: 'No upcoming show for now, stay tuned!',

  // Video section
  clipName: 'Your clip name here',

  // Footer
  copyrightYear: '2020',

  // Legal notice page (legal-notice.html), required in many countries (e.g. France)
  legal: {
    publisherName: 'Your Band Name (association / company name)',
    publisherAddress: '1 Rock Street, 10001 New York, USA',
    publicationDirector: 'Firstname Lastname',
    hostName: 'Your hosting provider',
    hostAddress: 'Hosting provider address',
    hostPhone: '+1 000 000 0000',
  },
};
