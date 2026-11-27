/*
	Traduction du site (FR / EN / ES) + petite vidéo de présentation.
	Le texte français est lu directement dans index.html :
	seules les versions anglaise et espagnole sont écrites ici.
*/
(function() {

	var translations = {

		en: {
			'meta.title': 'Anthony REY – Portfolio | Business & Marketing student, IUT Montpellier-Sète',
			'meta.description': 'Portfolio of Anthony REY, second-year Business and Marketing (BUT TC) student at IUT Montpellier-Sète.',
			'banner.p': 'Second-year student in a Bachelor of Technology in Business and Marketing (BUT TC) at <a href="https://iut-montpellier-sete.edu.umontpellier.fr" target="_blank" rel="noopener">IUT Montpellier-Sète</a>. Dynamic, thorough and a strong people person.',
			'banner.btn': 'View my profile',
			'video.hint': 'Click to enlarge',
			'home.h2': 'Welcome',
			'home.major': 'Welcome to my portfolio!',
			'home.p': 'As a Business and Marketing student at IUT Montpellier-Sète, I present here my skills, the projects I carried out in my first and second years (university projects, internship, communication, IT), my background and my career plan in sales, negotiation and customer relations.',
			'skills.h2': 'My skills',
			'skills.p': 'Time management, organisation, communication, team spirit, versatility and interpersonal skills. Languages: English (B1) and Spanish (B1). Find out more about my background in my CV.',
			'cv.btn': 'View my CV (French)',
			'skills.lmP': 'And read my cover letter.',
			'skills.lm': 'Cover letter (French)',
			'gal.h2': 'Project gallery',
			'gal.p': 'Here is an overview of the projects I carried out during my first and second years.',
			'g.excel.p': 'I can create and format pivot tables to group, sort and organise information according to different criteria. I can also filter data, compare several categories and highlight relevant indicators to support analysis and decision-making.',
			'g.canva.p': 'I can design visual communication materials, working on layout, colours, typography and graphic elements. I can create a consistent visual identity, showcase a product and adapt an advertising message to a specific target audience.',
			'g.gimp.p': 'I master photo editing and montage features, including layering several images, cutting out, managing layers and adjusting colours. I can combine different visual elements to create a harmonious and consistent composition.',
			'g.site.h': 'Website',
			'g.site.p': 'I know the basics of HTML: structuring a web page, organising its sections and adding content such as text, images and links. I can build a web page on my own using the main HTML tags and organise its content clearly and consistently.',
			'g.sae.h': 'University project (SAÉ)',
			'g.sae.p': 'This project helped me develop my skills in market analysis, information research and understanding the competitive environment. I learned to identify trends in the automotive sector, study consumer expectations and analyse a brand\'s positioning against its competitors.',
			'g.stage.h': 'Internship at Century 21',
			'g.stage.p': 'This experience helped me develop my sales skills, from prospecting to closing a sale. I learned to identify customer needs, build a tailored sales pitch, present an offer and negotiate to reach a satisfactory agreement.',
			'g.bde.h': 'Student union: treasurer',
			'g.bde.p': 'This experience helped me develop my skills in project management, event planning and budget management. I took part in coordinating every stage of the event, from preparation to delivery, taking financial, logistical and human constraints into account.',
			'g.money.h': 'Building a personal finance app',
			'g.money.p': 'This experience helped me develop my programming skills and my use of artificial intelligence: a tool that helps you manage your work better, without ever replacing it.',
			'enlarge': 'Enlarge',
			'contact.h2': 'Contact',
			'contact.p': 'If my profile caught your attention, feel free to contact me. I remain at your disposal for any further information.',
			'c.mail.p': 'Two possible addresses:',
			'c.tel.h': 'Phone',
			'c.tel.p': 'Available from 7:30 am to 7 pm on:',
			'form.h2': 'Get in touch',
			'form.name': 'Name',
			'form.msg': 'Message',
			'form.send': 'Send message',
			'exp.h2': 'My journey',
			'exp.p': 'My work experience and commitments, in chronological order.',
			't1.date': '2024 – 2026',
			't1.title': 'Village festival committee – Saint-Martin-de-Londres',
			't1.desc': 'Partnerships team: finding and following up partners for the organisation of the village festival.',
			't2.date': 'July 2025',
			't2.title': 'Seasonal work – INRAE, Mauguio',
			't2.desc': 'Quickly adapted to the team and environment; careful, precise work so as not to disrupt agricultural research.',
			't3.date': '2025 – 2026',
			't3.title': 'Coach – Union sportive Saint-Martinoise',
			't3.desc': 'Supervising and leading training sessions.',
			't4.date': 'December 2025',
			't4.title': 'Negotiation internship – Century 21 Granié Immobilier, Montpellier',
			't4.desc': '2-week internship: hands-on approach to customer relations and active listening to meet clients\' needs.',
			't5.date': 'June – July 2026',
			't5.title': 'Seasonal work – INRAE, Mauguio',
			't5.desc': 'Quick integration, teamwork, adaptability and stamina in a demanding environment.',
			't6.date': 'Since August 2026',
			't6.title': 'Waiter – Belamour, Lattes',
			't6.desc': 'Taking orders and advising customers; responding quickly to requests to ensure customer satisfaction.',
			't7.date': '2026 – 2027',
			't7.title': 'Treasurer – Business & Marketing student union, Montpellier',
			't7.desc': 'Budget management and event planning for Business and Marketing students.',
			'tag.pro': 'Work experience',
			'tag.vol': 'Volunteering',
			'tag.now': 'Current'
		},

		es: {
			'meta.title': 'Anthony REY – Portafolio | Estudiante de Comercio y Marketing, IUT Montpellier-Sète',
			'meta.description': 'Portafolio de Anthony REY, estudiante de segundo año de Técnicas de Comercialización (BUT TC) en el IUT Montpellier-Sète.',
			'banner.p': 'Estudiante de segundo año del grado universitario en Técnicas de Comercialización (BUT TC) en el <a href="https://iut-montpellier-sete.edu.umontpellier.fr" target="_blank" rel="noopener">IUT Montpellier-Sète</a>. Dinámico, riguroso y con facilidad para las relaciones personales.',
			'banner.btn': 'Ver mi perfil',
			'video.hint': 'Haz clic para ampliar',
			'home.h2': 'Inicio',
			'home.major': '¡Bienvenido a mi portafolio!',
			'home.p': 'Como estudiante de Técnicas de Comercialización en el IUT Montpellier-Sète, presento aquí mis competencias, los proyectos realizados en primer y segundo año (proyectos universitarios, prácticas, comunicación, informática), mi trayectoria y mi proyecto profesional en la venta, la negociación y la relación con el cliente.',
			'skills.h2': 'Mis competencias',
			'skills.p': 'Gestión del tiempo, organización, comunicación, trabajo en equipo, polivalencia y habilidades sociales. Idiomas: inglés (B1) y español (B1). Descubre mi trayectoria en detalle en mi CV.',
			'cv.btn': 'Ver mi CV (en francés)',
			'skills.lmP': 'Y descubre mi carta de motivación.',
			'skills.lm': 'Carta de motivación (en francés)',
			'gal.h2': 'Galería de proyectos',
			'gal.p': 'Aquí tienes un resumen de los proyectos que he realizado en primer y segundo año.',
			'g.excel.p': 'Domino la creación y el formato de tablas dinámicas para agrupar, ordenar y organizar la información según distintos criterios. También sé filtrar datos, comparar varias categorías y destacar indicadores relevantes para facilitar el análisis y la toma de decisiones.',
			'g.canva.p': 'Domino el diseño de soportes de comunicación visual: maquetación, colores, tipografías y elementos gráficos. Sé crear una identidad visual coherente, poner en valor un producto y adaptar el mensaje publicitario a un público objetivo.',
			'g.gimp.p': 'Domino las funciones de retoque y montaje fotográfico: superposición de imágenes, recorte, gestión de capas y ajuste de colores. Sé combinar distintos elementos visuales para crear una composición armoniosa y coherente.',
			'g.site.h': 'Sitio web',
			'g.site.p': 'Domino las bases del lenguaje HTML: estructurar una página web, organizar sus secciones e integrar contenidos como textos, imágenes y enlaces. Sé construir una página web de forma autónoma con las principales etiquetas HTML y organizar su contenido de forma clara y coherente.',
			'g.sae.h': 'Proyecto universitario (SAÉ)',
			'g.sae.p': 'Este trabajo me permitió desarrollar mis competencias en análisis de mercado, búsqueda de información y comprensión del entorno competitivo. Aprendí a identificar las tendencias del sector del automóvil, a estudiar las expectativas de los consumidores y a analizar el posicionamiento de una marca frente a sus competidores.',
			'g.stage.h': 'Prácticas en Century 21',
			'g.stage.p': 'Esta experiencia me permitió desarrollar mis competencias comerciales, desde la búsqueda de clientes potenciales hasta el cierre de una venta. Aprendí a identificar las necesidades de los clientes, construir un argumentario adaptado, presentar una oferta y negociar para llegar a un acuerdo satisfactorio.',
			'g.bde.h': 'Asociación de estudiantes: tesorero',
			'g.bde.p': 'Esta experiencia me permitió desarrollar mis competencias en gestión de proyectos, organización de eventos y gestión presupuestaria. Participé en la coordinación de todas las etapas del evento, desde su preparación hasta su realización, teniendo en cuenta las limitaciones financieras, logísticas y humanas.',
			'g.money.h': 'Creación de una aplicación de gestión financiera',
			'g.money.p': 'Esta experiencia me permitió desarrollar mis competencias en programación y en el uso de la inteligencia artificial: una herramienta que ayuda a gestionar mejor el trabajo, sin sustituirlo nunca.',
			'enlarge': 'Ampliar',
			'contact.h2': 'Contacto',
			'contact.p': 'Si mi perfil te interesa, no dudes en contactarme. Quedo a tu entera disposición para cualquier información adicional.',
			'c.mail.p': 'Dos direcciones posibles:',
			'c.tel.h': 'Teléfono',
			'c.tel.p': 'Disponible de 7:30 a 19:00 en el:',
			'form.h2': 'Contáctame',
			'form.name': 'Nombre',
			'form.msg': 'Mensaje',
			'form.send': 'Enviar mensaje',
			'exp.h2': 'Mi trayectoria',
			'exp.p': 'Mis experiencias profesionales y mis compromisos, en orden cronológico.',
			't1.date': '2024 – 2026',
			't1.title': 'Comisión de fiestas – Saint-Martin-de-Londres',
			't1.desc': 'Área de patrocinios: búsqueda y seguimiento de socios para la organización de las fiestas del pueblo.',
			't2.date': 'Julio de 2025',
			't2.title': 'Trabajo de temporada – INRAE, Mauguio',
			't2.desc': 'Rápida adaptación al equipo y al entorno; trabajo riguroso y minucioso para no interferir en la investigación agrícola.',
			't3.date': '2025 – 2026',
			't3.title': 'Entrenador – Union sportive Saint-Martinoise',
			't3.desc': 'Dirección y animación de las sesiones de entrenamiento.',
			't4.date': 'Diciembre de 2025',
			't4.title': 'Prácticas de negociación – Century 21 Granié Immobilier, Montpellier',
			't4.desc': 'Prácticas de 2 semanas: enfoque concreto de la relación con el cliente y escucha activa para responder a sus necesidades.',
			't5.date': 'Junio – julio de 2026',
			't5.title': 'Trabajo de temporada – INRAE, Mauguio',
			't5.desc': 'Integración rápida, trabajo en equipo, capacidad de adaptación y resistencia en un entorno exigente.',
			't6.date': 'Desde agosto de 2026',
			't6.title': 'Camarero – Belamour, Lattes',
			't6.desc': 'Toma de pedidos y asesoramiento a los clientes; rapidez de respuesta para garantizar su satisfacción.',
			't7.date': '2026 – 2027',
			't7.title': 'Tesorero – Asociación de estudiantes TC Montpellier',
			't7.desc': 'Gestión presupuestaria y organización de eventos para los estudiantes de TC.',
			'tag.pro': 'Experiencia profesional',
			'tag.vol': 'Voluntariado',
			'tag.now': 'Actualmente'
		}

	};

	var supported = ['fr', 'en', 'es'],
		textNodes = document.querySelectorAll('[data-i18n]'),
		valueNodes = document.querySelectorAll('[data-i18n-value]'),
		buttons = document.querySelectorAll('.lang-switch button'),
		metaDescription = document.querySelector('meta[name="description"]'),
		french = { 'meta.title': document.title, 'meta.description': metaDescription ? metaDescription.content : '' };

	// Le français est la langue d'origine : on le mémorise depuis la page.
		textNodes.forEach(function(el) { french[el.getAttribute('data-i18n')] = el.innerHTML; });
		valueNodes.forEach(function(el) { french[el.getAttribute('data-i18n-value')] = el.value; });
		translations.fr = french;

	function setLanguage(lang) {

		if (supported.indexOf(lang) === -1)
			lang = 'fr';

		var dict = translations[lang];

		textNodes.forEach(function(el) {
			var key = el.getAttribute('data-i18n');
			if (dict[key] !== undefined) el.innerHTML = dict[key];
		});

		valueNodes.forEach(function(el) {
			var key = el.getAttribute('data-i18n-value');
			if (dict[key] !== undefined) el.value = dict[key];
		});

		document.documentElement.lang = lang;
		document.title = dict['meta.title'];
		if (metaDescription) metaDescription.content = dict['meta.description'];

		buttons.forEach(function(b) {
			var active = b.getAttribute('data-lang') === lang;
			b.classList.toggle('is-active', active);
			b.setAttribute('aria-pressed', active ? 'true' : 'false');
		});

		try { localStorage.setItem('lang', lang); } catch (e) {}

	}

	buttons.forEach(function(b) {
		b.addEventListener('click', function() { setLanguage(b.getAttribute('data-lang')); });
	});

	// Langue de départ : ?lang=en dans l'adresse, sinon dernier choix, sinon français.
		var start = 'fr';
		try {
			var param = new URLSearchParams(window.location.search).get('lang');
			start = param || localStorage.getItem('lang') || 'fr';
		} catch (e) {}
		setLanguage(start);

	// Petite vidéo : lecture automatique (sans son), clic = plein écran avec commandes.
		var video = document.querySelector('.intro-video video');

		if (video) {

			var play = function() { var p = video.play(); if (p && p.catch) p.catch(function() {}); };
			play();

			document.querySelector('.intro-video').addEventListener('click', function() {
				var fs = video.requestFullscreen || video.webkitRequestFullscreen || video.webkitEnterFullscreen;
				video.controls = true;
				video.currentTime = 0;
				play();
				if (fs) fs.call(video);
			});

			var exitFs = function() {
				if (!document.fullscreenElement && !document.webkitFullscreenElement) video.controls = false;
			};
			document.addEventListener('fullscreenchange', exitFs);
			document.addEventListener('webkitfullscreenchange', exitFs);
			video.addEventListener('webkitendfullscreen', function() { video.controls = false; });

		}

})();
