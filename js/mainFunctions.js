// Site configuration (see config.js)
const CONFIG = window.SITE_CONFIG || {};

// Anti spam: seconds spent on the page, checked server side (datas/formHelpers.php)
const pageLoadedAt = Date.now();
const secondsOnPage = () => Math.round((Date.now() - pageLoadedAt) / 1000);

// Plain text of an HTML fragment returned by the PHP form handlers
const htmlToText = html => new DOMParser().parseFromString(html, 'text/html').body.textContent.trim();

// Inject configuration values into the page
document.addEventListener('DOMContentLoaded', function () {
	const fillTemplate = template => template.replace(/\{(\w+)\}/g, (match, key) => CONFIG[key] ?? match);

	if (CONFIG.pageTitle) {
		document.title = CONFIG.pageTitle;
	}
	if (CONFIG.pageDescription) {
		document.querySelector('meta[name="description"]')?.setAttribute('content', CONFIG.pageDescription);
	}
	// Text content: <p data-config="bandName">...</p>
	document.querySelectorAll('[data-config]').forEach(el => {
		const value = CONFIG[el.dataset.config];
		if (value) {
			el.textContent = value;
		}
	});
	// Alt attributes: <img data-config-alt="{bandName} on Facebook">
	document.querySelectorAll('[data-config-alt]').forEach(el => {
		el.alt = fillTemplate(el.dataset.configAlt);
	});
});

// Toggle class menu
document.addEventListener('DOMContentLoaded', function () {
	document.querySelector('.menu')?.addEventListener('click', function () {
		this.classList.toggle('active');
		const menus = [
			'.ss-menu1',
			'.ss-menu2',
			'.ss-menu3',
			'.ss-menu4',
			'.ss-menu5'
		];
		menus.forEach(menu => {
			document.querySelector(menu)?.classList.toggle('visible' + menu[8], this.classList.contains('active'));
		});
	});
	
	document.querySelectorAll('.ss-menu').forEach(ssMenu => {
		ssMenu.addEventListener('click', function () {
			document.querySelector('.menu')?.classList.remove('active');
			document.querySelectorAll('[class*="ss-menu"]').forEach(el => {
				el.classList.remove('visible' + el.className.match(/\d+/)[0]);
			});
		});
	});
	
	window.addEventListener('scroll', function () {
		if (document.querySelector('.menu')?.classList.contains('active')) {
			document.querySelector('.menu').classList.remove('active');
			document.querySelectorAll('[class*="ss-menu"]').forEach(el => {
				el.classList.remove('visible' + el.className.match(/\d+/)[0]);
			});
		}
	});
});

// Parallax effect
document.addEventListener('DOMContentLoaded', function () {
	if (!window.location.pathname.includes('mentions')) {
		document.querySelectorAll('.rellax').forEach(el => {
			el.style.transform = 'translateX(-50%)';
		});
		if (typeof Rellax === 'function') {
			new Rellax('.rellax');
		}
	}
});


// Email script
window.addEventListener('load', function () {
	const divMail = document.getElementById('insertMail');
	if (divMail) {
		const {name, domain} = CONFIG.contactEmail || {};
		if (!name || !domain) {
			return;
		}
		const newAhref = document.createElement('a');
		newAhref.href = `mailto:${name}@${domain}`;
		newAhref.textContent = `${name}@${domain}`;
		divMail.appendChild(newAhref);
	}
});

// Manage form validations
document.addEventListener('DOMContentLoaded', function () {
	const validateField = (selector, helpSelector, validationFn, message) => {
		const field = document.querySelector(selector);
		const helpField = document.querySelector(helpSelector);
		if (!field || !helpField) {
			return;
		}
		field.addEventListener('blur', function () {
			if (!validationFn(field.value)) {
				helpField.textContent = message;
				helpField.style.display = 'block';
			} else {
				helpField.style.display = 'none';
			}
		});
	};
	
	validateField('#name', '#helpName', val => val.trim().length > 0 && val.length <= 50, 'Name required (50 characters max)');
	// Optional field: empty is valid, otherwise an international format (+33 6 12 34 56 78, (555) 123-4567...)
	validateField('#telephone', '#helpTel', val => val.trim() === '' || /^\+?[0-9 .()-]{6,20}$/.test(val.trim()), 'Incorrect phone number');
	validateField('#mail', '#helpMail', val => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim()), 'Incorrect email address');
	validateField('#checkRobot', '#helpRobot', val => val.trim() === '7', 'Incorrect result of the operation');
	validateField('#message', '#helpMessage', val => val.trim().length > 0 && val.length <= 3000, 'Message required (3000 characters max)');
});

// Contact form
document.querySelector('.contactForm')?.addEventListener('submit', function (e) {
	e.preventDefault();
	const data = {
		name: document.querySelector('#name').value,
		telephone: document.querySelector('#telephone').value,
		mail: document.querySelector('#mail').value,
		message: document.querySelector('#message').value,
		newsletter: document.querySelector('input[name="newsletter"]:checked')?.value,
		checkRobot: document.querySelector('#checkRobot').value,
		website: document.querySelector('#website').value,
		elapsed: secondsOnPage()
	};
	const submitBtn = this.querySelector('input[type="submit"]');
	const messageForm = document.querySelector('#message-container');
	
	if (data.checkRobot === '7') {
		submitBtn.disabled = true;
		fetch('datas/sendFormContact.php', {
			method: 'POST',
			headers: {'Content-Type': 'application/x-www-form-urlencoded'},
			body: new URLSearchParams(data)
		})
			.then(response => response.text().then(html => ({ok: response.ok, html})))
			.then(({ok, html}) => {
				if (!ok) {
					// Validation error: keep the form so the visitor can fix it
					alert(htmlToText(html) || 'There seems to be a problem ...');
					submitBtn.disabled = false;
					return;
				}
				this.style.display = 'none';
				messageForm.style.cssText = `
                padding: 10px;
                margin: 160px auto;
                color: white;
                font-size: 1rem;
                text-align: center;
            `;
				messageForm.innerHTML = html;
			})
			.catch(error => {
				console.error('Contact form failed:', error);
				alert('There seems to be a problem, please try again later.');
				submitBtn.disabled = false;
			});
	} else {
		alert('Incorrect anti robot check result !');
	}
});

// Newsletter form
document.addEventListener('DOMContentLoaded', function () {
	const form = document.querySelector('.newsletterForm');
	if (!form) {
		return;
	}
	const emailInput = form.querySelector('#emailNews');
	const robotBlock = form.querySelector('#hideNews');
	const robotInput = form.querySelector('#checkRobotNews');
	const help = form.querySelector('#helpMailNews');
	const result = document.querySelector('#retourNewsFormulaire');
	const submitBtn = form.querySelector('input[type="submit"]');
	const honeypot = form.querySelector('#websiteNews');

	const showHelp = message => {
		help.textContent = message;
		help.setAttribute('aria-hidden', message ? 'false' : 'true');
	};

	// Display the anti robot check once the visitor starts typing an email
	emailInput.addEventListener('focus', function () {
		robotBlock.style.display = 'block';
	});

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		robotBlock.style.display = 'block';

		const email = emailInput.value.trim();
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
			showHelp('Incorrect email address');
			emailInput.focus();
			return;
		}
		if (robotInput.value.trim() !== '7') {
			showHelp('Incorrect result of the operation');
			robotInput.focus();
			return;
		}
		showHelp('');
		submitBtn.disabled = true;

		fetch('datas/sendFormSubscription.php', {
			method: 'POST',
			headers: {'Content-Type': 'application/x-www-form-urlencoded'},
			body: new URLSearchParams({
				mail: email,
				checkRobot: robotInput.value.trim(),
				website: honeypot?.value || '',
				elapsed: secondsOnPage()
			})
		})
			.then(response => response.text().then(html => ({ok: response.ok, html})))
			.then(({ok, html}) => {
				if (!ok) {
					showHelp(htmlToText(html) || 'There seems to be a problem ...');
					submitBtn.disabled = false;
					return;
				}
				form.style.display = 'none';
				result.innerHTML = html;
				result.setAttribute('aria-hidden', 'false');
			})
			.catch(error => {
				console.error('Newsletter subscription failed:', error);
				showHelp('There seems to be a problem, please try again later.');
				submitBtn.disabled = false;
			});
	});
});

// Handle animations on scroll: show elements once they enter the viewport
document.addEventListener('DOMContentLoaded', function () {
	const animated = document.querySelectorAll('.animatableY, .animatableX, .animatableOpacity');

	if (!('IntersectionObserver' in window)) {
		animated.forEach(el => el.classList.add('showed'));
		return;
	}

	const observer = new IntersectionObserver(entries => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('showed');
				observer.unobserve(entry.target);
			}
		});
	}, {rootMargin: '0px 0px -100px 0px'}); // trigger 100px before the bottom of the screen

	animated.forEach(el => observer.observe(el));
});

// Scroll Up Button
document.addEventListener('DOMContentLoaded', function () {
	const upArrow = document.getElementById('upArrow');
	
	if (upArrow) {
		let lastScrollTop = 0;
		
		window.addEventListener('scroll', function () {
			const currentScroll = window.scrollY;
			
			if (currentScroll > 600 && currentScroll < lastScrollTop) {
				upArrow.style.display = 'block';
			} else {
				upArrow.style.display = 'none';
			}
			
			lastScrollTop = currentScroll;
		});
		
		upArrow.addEventListener('click', function () {
			window.scrollTo({top: 0, behavior: 'smooth'});
		});
	}
});

// Social icons
document.addEventListener('DOMContentLoaded', function () {
	const socialLinks = CONFIG.social || {};

	// Locations
	const cards = document.querySelectorAll('.card');
	cards.forEach(card => {
		card.addEventListener('click', function () {
			window.location.href = socialLinks.instagram;
		});
	});
	
	// Location socials
	const facebookLinks = document.querySelectorAll('.facebook');
	facebookLinks.forEach(facebook => {
		facebook.addEventListener('click', function (event) {
			event.preventDefault();
			window.location.href = socialLinks.facebook;
		});
	});
	
	const instagramLinks = document.querySelectorAll('.instagram');
	instagramLinks.forEach(instagram => {
		instagram.addEventListener('click', function (event) {
			event.preventDefault();
			window.location.href = socialLinks.instagram;
		});
	});
});
