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
	pageTitle: 'Your Band Name - Official website',
	pageDescription: 'Official website of Your Band Name: shows, music and contact.',
	contactEmail: { name: 'contact', domain: 'yourbandname.com' },
	social: { facebook: 'https://facebook.com/', instagram: 'https://www.instagram.com/' },
	clipName: 'Your clip name here',
	copyrightYear: '2020'
};
```

These values are automatically injected into the page (titles, texts, `alt` attributes, email, social links).

:three: Edit **`datas/config.php`** to set up the contact and newsletter forms (server side, never visible to visitors):

```php
return [
    'site_name' => 'yourbandname.com',
    'recipient' => 'contact@yourbandname.com', // receives the form messages
    'from' => 'form@yourbandname.com',         // sender address
    'smtp_host' => '',                          // optional (Windows servers only)
];
```

:four: Update the content that is specific to your band directly in 'index.html':

* band biography, members (names, instruments, photos)
* show dates
* your clip in the video tag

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
