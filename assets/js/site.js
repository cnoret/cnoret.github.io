/*
	Theme (light/dark) and language (EN/FR) toggles.
	English is the text written in index.html; French lives below.
	The initial theme and language are set by the inline script in <head>.
*/

(function() {

	var root = document.documentElement;

	var FR = {
		'meta.description': "Christophe Noret · Data Analyst et Analytics Engineer à Angers / Nantes. Projets data de bout en bout\u00a0: KPI, prévisions, tableaux de bord.",

		'nav.intro': 'Accueil',
		'nav.about': 'À propos',
		'social.email': 'E-mail',

		'hero.title': 'Les bons chiffres, au bon moment, pour les bonnes personnes.',
		'hero.text': 'Pendant 8 ans, j’ai utilisé les données pour décider sur le terrain. Aujourd’hui, je construis toute la chaîne, des pipelines aux tableaux de bord.',
		'hero.location': 'Angers / Nantes · télétravail possible',
		'hero.cta': 'Me contacter',
		'hero.alt': 'Quatre tableaux de bord de projets\u00a0: performance des magasins, délais de location, détection de fraude et sentiment de la presse',

		'portfolio.intro': 'Quatre projets, chacun mené du nettoyage des données jusqu’à une application en ligne que vous pouvez tester.',
		'portfolio.demoNote': 'Les démos tournent sur un hébergement gratuit\u00a0: l’une d’elles peut mettre jusqu’à une minute à se réveiller.',
		'link.demo': 'Démo',

		'p1.title': 'Revue de performance de 45 magasins (Walmart)',
		'p1.desc': '<p class="item-question">Quels magasins et quels rayons un directeur régional doit-il prioriser l’an prochain&nbsp;?</p><ul class="item-points"><li><strong>7&nbsp;magasins à auditer</strong>, pour un potentiel de <strong>139&nbsp;M$ par an</strong></li><li>5&nbsp;recommandations chiffrées sur 45&nbsp;magasins</li><li>Chaque chiffre recalculé en SQL (DuckDB) et vérifié en CI</li></ul>',
		'p1.alt': 'Revue de performance de 45 magasins (Walmart)',
		'p2.title': 'Délais et tarification de location (Getaround)',
		'p2.desc': '<p class="item-question">Quel délai imposer entre deux locations&nbsp;?</p><ul class="item-points"><li>60&nbsp;minutes évitent <strong>70&nbsp;% des conflits de restitution</strong></li><li>en ne bloquant que <strong>2&nbsp;% des locations</strong> (21&nbsp;310 analysées)</li><li>Modèle de prix précis à <strong>10,7&nbsp;€</strong> près, deux fois mieux qu’une référence médiane</li></ul>',
		'p2.alt': 'Délais et tarification de location (Getaround)',
		'p3.title': 'Analyse énergétique en France (Hexa Watts)',
		'p3.desc': 'Projet d’équipe à trois, repris ensuite en solo&nbsp;: comment la météo pèse-t-elle sur la consommation électrique des régions&nbsp;? 4&nbsp;sources ouvertes croisées (RTE, INSEE, Météo France, Eurostat) et un modèle qui prévoit la demande à 5,5&nbsp;% près sur 12&nbsp;mois jamais vus, contre 7,3&nbsp;% pour une référence naïve.',
		'p3.alt': 'Analyse énergétique en France (Hexa Watts)',
		'p4.title': 'Détection de spam SMS',
		'p4.desc': 'Peut-on filtrer les spams sans bloquer de vrais SMS&nbsp;? Évalué sans fuite de données, un réseau de neurones mots + caractères atteint un F1 de 0,96 avec 1&nbsp;seul SMS légitime bloqué sur 1&nbsp;032, au niveau d’une référence TF-IDF.',
		'p4.alt': 'Détection de spam SMS',

		'p5.title': 'Sentiment de la presse économique (NYT)',
		'p5.alt': 'Sentiment de la presse économique (NYT)',
		'p5.desc': '<p class="item-question">Comment évolue le ton de l’actualité économique du New York Times&nbsp;?</p><ul class="item-points"><li>Articles négatifs <strong>4&nbsp;fois plus nombreux</strong> que les positifs</li><li>Indice de sentiment quotidien (DistilBERT) prévu à <strong>30&nbsp;jours</strong></li><li>Pipeline Airflow (PostgreSQL, S3, MLflow), mis à jour chaque semaine par GitHub Actions</li></ul>',
		'p4.short': 'Réseau de neurones qui filtre les spams SMS&nbsp;: F1 de 0,96 évalué sans fuite de données, au niveau d’une référence <span class="nowrap">TF-IDF</span>.',
		'p6.title': 'Next Chapter (recommandation de livres)',
		'p6.short': 'Projet d’équipe repris en solo&nbsp;: recommandeur de livres Streamlit qui combine KNN sur le contenu et goûts communs des lecteurs, sur 42&nbsp;331 notes de 3&nbsp;217 livres.',
		'ml.title': 'Autres projets',
		'ml.intro': 'Des projets plus courts, surtout en machine learning, qui complètent mon profil data.',

		'p7.title': 'Pipeline de détection de fraude',
		'p7.alt': 'Pipeline de détection de fraude',
		'p7.desc': '<p class="item-question">Combien de fraudes un modèle peut-il repérer sur des paiements jamais vus&nbsp;?</p><ul class="item-points"><li><strong>80&nbsp;% des fraudes détectées</strong>, <strong>85&nbsp;% des alertes justes</strong> (F1&nbsp;0,82) sur 6&nbsp;mois inédits</li><li>Pipeline horaire&nbsp;: API de transactions → API du modèle → PostgreSQL</li><li>Qualité des données supervisée par des contrôles SQL</li></ul>',
		'p3.short': 'Projet d’équipe repris en solo&nbsp;: la consommation électrique régionale en France à partir de 4&nbsp;sources ouvertes, avec un modèle qui la prévoit à 5,5&nbsp;% près sur 12&nbsp;mois jamais vus.',
		'about.title': 'À propos',
		'about.p1': 'Après 8 ans en retail à suivre les ventes et les KPI, j’ai choisi la data.',
		'about.p2': 'Aujourd’hui je suis Teaching Assistant data en freelance chez Jedha AI School&nbsp;: j’accompagne les apprenants en SQL, Python et machine learning.',
		'about.p3': 'J’aime construire des pipelines complets et en faire des outils que les gens utilisent vraiment.',
		'about.github': 'Voir mon GitHub',

		'certs.title': 'Formation',
		'certs.degrees': 'Diplômes',
		'certs.d1': 'Titre RNCP niveau 7 (Bac+5) – Architecte en Intelligence Artificielle (Jedha, 2025)',
		'certs.d2': 'Titre RNCP niveau 6 (Bac+3/4) – Concepteur-développeur en science des données (Jedha, 2025)',
		'certs.d3': 'Data Analyst (DataScientest, co-certifié par MINES Paris – PSL, 2023)',
		'certs.online': 'Certifications',

		'fact.retail': 'ans d’expérience métier en retail',
		'fact.cohorts': 'promotions Jedha accompagnées',
		'fact.stack': 'Stack principale',

		'contact.lead': 'Je recherche un poste de Data Analyst ou d’Analytics Engineer à Angers / Nantes ou en télétravail. Parlons-en&nbsp;!',
		'contact.email': 'M’écrire',

		'footer.design': 'Design&nbsp;: <a href="https://html5up.net">HTML5 UP</a>',
		'footer.rights': '&copy; 2026 Christophe Noret. Tous droits réservés.'
	};

	var UI = {
		en: { dark: 'Switch to dark mode', light: 'Switch to light mode', langButton: 'FR', langButtonLang: 'fr', langLabel: 'FR – Voir le site en français' },
		fr: { dark: 'Passer en mode sombre', light: 'Passer en mode clair', langButton: 'EN', langButtonLang: 'en', langLabel: 'EN – View the site in English' }
	};

	// Remember the English text written in the page.
		var EN = {};

		function each(attr, fn) {
			var els = document.querySelectorAll('[' + attr + ']');
			for (var i = 0; i < els.length; i++) fn(els[i], els[i].getAttribute(attr));
		}

		each('data-i18n', function(el, key) { EN[key] = el.innerHTML; });
		each('data-i18n-alt', function(el, key) { EN[key] = el.getAttribute('alt'); });
		each('data-i18n-content', function(el, key) { EN[key] = el.getAttribute('content'); });
		each('data-i18n-aria', function(el, key) { EN[key] = el.getAttribute('aria-label'); });

	function currentLang() {
		return root.getAttribute('lang') === 'fr' ? 'fr' : 'en';
	}

	function text(lang, key) {
		return (lang === 'fr' && FR[key] !== undefined) ? FR[key] : EN[key];
	}

	// Theme toggle.
		var themeButton = document.getElementById('theme-toggle'),
			themeIcon = themeButton.querySelector('.icon');

		function renderTheme() {
			var dark = root.getAttribute('data-theme') === 'dark',
				label = UI[currentLang()][dark ? 'light' : 'dark'];

			themeIcon.classList.toggle('fa-sun', dark);
			themeIcon.classList.toggle('fa-moon', !dark);
			themeButton.setAttribute('aria-label', label);
			themeButton.setAttribute('title', label);
		}

		themeButton.addEventListener('click', function() {
			var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
			root.setAttribute('data-theme', next);
			try { localStorage.setItem('theme', next); } catch (e) {}
			renderTheme();
		});

	// Language toggle.
		var langButton = document.getElementById('lang-toggle'),
			langLabel = langButton.querySelector('.lang-label');

		function renderLang() {
			var lang = currentLang(),
				ui = UI[lang];

			each('data-i18n', function(el, key) { el.innerHTML = text(lang, key); });
			each('data-i18n-alt', function(el, key) { el.setAttribute('alt', text(lang, key)); });
			each('data-i18n-content', function(el, key) { el.setAttribute('content', text(lang, key)); });
			each('data-i18n-aria', function(el, key) { el.setAttribute('aria-label', text(lang, key)); });

			langLabel.textContent = ui.langButton;
			langLabel.setAttribute('lang', ui.langButtonLang);
			langButton.setAttribute('aria-label', ui.langLabel);
			langButton.setAttribute('title', ui.langLabel);

			renderTheme();
		}

		langButton.addEventListener('click', function() {
			var next = currentLang() === 'fr' ? 'en' : 'fr';
			root.setAttribute('lang', next);
			try { localStorage.setItem('lang', next); } catch (e) {}
			renderLang();
		});

	renderLang();

})();
