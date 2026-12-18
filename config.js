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
 */
window.SITE_CONFIG = {
  // Band identity
  bandName: 'Your Band Name',
  slogan: 'Rock shows',
  city: 'New York',
  foundedYear: '2027',

  // SEO: browser tab title and search engine description
  pageTitle: 'Your Band Name - Official website',
  pageDescription:
    'Official website of Your Band Name: shows, music and contact.',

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

  // Video section
  clipName: 'Your clip name here',

  // Footer
  copyrightYear: '2020',
};
