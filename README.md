# :trollface: Free Rock Band Website Template :guitar:

<p align="center">
  <img width="500" height="283" src="./img/screenshots/desktop.png" alt="Illustrations web page desktop">
</p>
<p align="center">
  <img width="300" height="500" src="./img/screenshots/mobile.png" alt="Illustrations web page mobile">
</p>
<p align="center">
  <img width="300" height="500" src="./img/screenshots/mobile-menu.png" alt="Illustrations web page mobile menu">
</p>


:point_right:[Show webpage here](https://gtcore902.github.io/free-rock-band-website-template/):metal:

## :free: You can use this template for your Rock Band web site !

### How to ?

:one:

```
mkdir <your directory>
git clone https://github.com/gtcore902/free-rock-band-website-template.git
```

:two: Edit **`config.js`** (at the root of the project) with your band information:

```js
window.SITE_CONFIG = {
  bandName: 'Your Band Name',
  slogan: 'Rock shows',
  city: 'New York',
  foundedYear: '2020',
  contactEmail: { name: 'contact', domain: 'yourbandname.com' },
  social: { facebook: 'https://facebook.com/', instagram: 'https://www.instagram.com/' },
  members: [
    { name: 'Greg', role: 'Guitars', photo: './img/guitar-rec.jpg', link: 'https://www.instagram.com/' },
    // ...
  ],
  shows: [
    { date: '2027-11-29', time: '9 pm', venue: 'Madison Square Garden', city: 'Manhattan', venueUrl: '' },
    // ...
  ],
  clipName: 'Your clip name here',
  copyrightYear: '2020',
  legal: { publisherName: '...', publisherAddress: '...', hostName: '...' /* ... */ },
};
```

These values are automatically injected into the page: texts, band members, shows (past ones are hidden automatically, the next one is displayed in the "Next show" section), email, social links and the legal notice page.

:three: Edit **`datas/config.php`** to set up the contact and newsletter forms (server side, never visible to visitors):

```php
return [
    'site_name' => 'yourbandname.com',
    'recipient' => 'contact@yourbandname.com', // receives the form messages
    'from' => 'form@yourbandname.com',         // sender address
    'smtp_host' => '',                          // optional (Windows servers only)
];
```

:four: Update directly in **`index.html`**:

* the page title, description and social sharing preview (top of the file): social networks don't run JavaScript, so these values can't come from `config.js`
* the band biography
* your clip in the video tag

:five: Check **`legal-notice.html`**: its values come from the `legal` block of `config.js`, adapt the texts to the rules of your country.

:six: To customize colors, fonts or layout, edit **`css/style.css`** directly: plain CSS, no build step needed.

That's all:exclamation:
Deploy this code on your server.

### :sunglasses: Want to contribute :question:

Fork this repository :stuck_out_tongue_winking_eye:

```
mkdir <your directory>
git clone https://github.com/gtcore902/free-rock-band-website-template.git
git checkout -b newfeature
git commit -am 'your feature'
git push origin newfeature
```

## :page_facing_up: License

This project is licensed under the [MIT License](./LICENSE) : free to use, modify and distribute, for personal or commercial projects.
