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
	const getConfig = path => path.split('.').reduce((value, key) => value?.[key], CONFIG);

	// Text content: <p data-config="bandName">...</p>
	document.querySelectorAll('[data-config]').forEach(el => {
		const value = getConfig(el.dataset.config);
		if (value) {
			el.textContent = value;
		}
	});
	// Links: <a data-config-href="social.facebook">
	document.querySelectorAll('[data-config-href]').forEach(el => {
		const value = getConfig(el.dataset.configHref);
		if (value) {
			el.href = value;
		}
	});
	// Alt attributes: <img data-config-alt="{bandName} on Facebook">
	document.querySelectorAll('[data-config-alt]').forEach(el => {
		el.alt = fillTemplate(el.dataset.configAlt);
	});
});

// Build the members cards and the shows list from config.js
// (registered before the scroll animations so the new elements get animated too)
document.addEventListener('DOMContentLoaded', function () {
	const el = (tag, attributes = {}, children = []) => {
		const node = document.createElement(tag);
		Object.entries(attributes).forEach(([key, value]) => {
			if (key === 'text') {
				node.textContent = value;
			} else {
				node.setAttribute(key, value);
			}
		});
		children.forEach(child => node.appendChild(child));
		return node;
	};
	
	// Members
	const membersContainer = document.getElementById('members');
	if (membersContainer && Array.isArray(CONFIG.members)) {
		CONFIG.members.forEach(member => {
			const content = [
				el('img', {
					src: member.photo,
					loading: 'lazy',
					width: '500',
					height: '500',
					alt: `${member.name}, ${member.role} of ${CONFIG.bandName}`
				}),
				el('p', {text: member.name}),
				el('p', {text: member.role})
			];
			membersContainer.appendChild(member.link
				? el('a', {class: 'card animatableY', href: member.link}, content)
				: el('div', {class: 'card animatableY'}, content));
		});
	}
	
	// Shows: only upcoming ones, sorted by date
	const toDate = iso => {
		const [year, month, day] = iso.split('-').map(Number);
		return new Date(year, month - 1, day);
	};
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const upcoming = (CONFIG.shows || [])
		.filter(show => show.date && toDate(show.date) >= today)
		.sort((a, b) => toDate(a.date) - toDate(b.date));
	const locale = CONFIG.dateLocale || 'en-GB';
	const noShow = CONFIG.noShowMessage || 'No upcoming show for now, stay tuned!';
	
	const table = document.getElementById('showsTable');
	if (table) {
		if (upcoming.length === 0) {
			table.appendChild(el('tr', {class: 'animatableY'}, [el('td', {text: noShow})]));
		}
		upcoming.forEach(show => {
			const venue = show.venueUrl
				? el('a', {href: show.venueUrl, text: show.venue})
				: document.createTextNode(show.venue);
			table.appendChild(el('tr', {class: 'animatableY'}, [
				el('td', {text: toDate(show.date).toLocaleDateString(locale)}),
				el('td', {}, [el('span', {class: 'white'}, [venue]), el('br'), document.createTextNode(show.city || '')]),
				el('td', {text: show.time || ''})
			]));
		});
	}
	
	const nextShow = document.getElementById('nextShowText');
	if (nextShow) {
		const next = upcoming[0];
		nextShow.textContent = next
			? `${toDate(next.date).toLocaleDateString(locale, {day: '2-digit', month: '2-digit'})} | ${next.venue}${next.city ? ' - ' + next.city : ''}`
			: noShow;
	}
});

// Main menu
document.addEventListener('DOMContentLoaded', function () {
	const toggle = document.querySelector('.menu');
	const items = document.querySelectorAll('.ss-menu');
	if (!toggle) {
		return;
	}
	const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
	const setOpen = open => {
		toggle.classList.toggle('active', open);
		toggle.setAttribute('aria-expanded', String(open));
		items.forEach((item, index) => item.classList.toggle('visible' + (index + 1), open));
	};
	
	toggle.addEventListener('click', () => setOpen(!isOpen()));
	items.forEach(item => item.addEventListener('click', () => setOpen(false)));
	
	// Escape closes the menu and gives the focus back to the button
	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape' && isOpen()) {
			setOpen(false);
			toggle.focus();
		}
	});
	
	window.addEventListener('scroll', function () {
		if (isOpen()) {
			setOpen(false);
		}
	});
});

// Parallax effect
document.addEventListener('DOMContentLoaded', function () {
	const parallax = document.querySelectorAll('.rellax');
	if (parallax.length && typeof Rellax === 'function') {
		parallax.forEach(el => {
			el.style.transform = 'translateX(-50%)';
		});
		new Rellax('.rellax');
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
			const valid = validationFn(field.value);
			// The help element is an aria-live region linked to the field with aria-describedby
			helpField.textContent = valid ? '' : message;
			field.setAttribute('aria-invalid', String(!valid));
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
	const submitBtn = this.querySelector('[type="submit"]');
	const messageForm = document.querySelector('#message-container');
	const robotField = document.querySelector('#checkRobot');
	const robotHelp = document.querySelector('#helpRobot');
	messageForm.textContent = '';
	
	if (data.checkRobot.trim() === '7') {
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
					messageForm.textContent = htmlToText(html) || 'There seems to be a problem ...';
					submitBtn.disabled = false;
					return;
				}
				this.style.display = 'none';
				messageForm.innerHTML = html;
			})
			.catch(error => {
				console.error('Contact form failed:', error);
				messageForm.textContent = 'There seems to be a problem, please try again later.';
				submitBtn.disabled = false;
			});
	} else {
		robotHelp.textContent = 'Incorrect result of the operation';
		robotField.setAttribute('aria-invalid', 'true');
		robotField.focus();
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
	const submitBtn = form.querySelector('[type="submit"]');
	const honeypot = form.querySelector('#websiteNews');

	const showHelp = message => {
		help.textContent = message;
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
	}
});

