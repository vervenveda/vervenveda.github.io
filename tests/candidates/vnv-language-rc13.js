/* Verve N Veda 13-language public interface layer.
 * Curated translations are private/offline. An installed browser translation model
 * can finish public UI; MyMemory is never contacted without explicit confirmation.
 * Page-local learner responses and admin inputs are excluded from remote translation.
 * Content remains English when no verified translation is available. */
(()=>{"use strict";
if(window.VNVLanguage)return;
const RELEASE="20261204-universal-rc13-candidate";
const CODES=["en","es","fr","ar","zh","de","ru","pt","hi","ja","ko","it","bn"];
// Optional repo/page-specific audited language pack. No learner records or runtime data included.
const PAGE_PACK=window.VNV_I18N_PAGE_PACK||{};
const OFFLINE_ONLY=window.VNV_TRANSLATION_OFFLINE_ONLY===true;
const CURATED_ONLY=window.VNV_TRANSLATION_CURATED_ONLY===true;
const ROWS=[["Explore","Explorar","Explorer","استكشف","探索","Entdecken","Исследовать"],["Halls","Salas","Salles","القاعات","展馆","Hallen","Залы"],["Matrix","Matriz","Matrice","المصفوفة","矩阵","Matrix","Матрица"],["Civic","Cívica","Civique","المدنية","公民","Bürgerwesen","Гражданское"],["Promise","Compromiso","Engagement","الوعد","承诺","Versprechen","Обещание"],["Donate","Donar","Faire un don","تبرع","捐助","Spenden","Пожертвовать"],["News","Noticias","Actualités","الأخبار","新闻","Nachrichten","Новости"],["Weather","Clima","Météo","الطقس","天气","Wetter","Погода"],["Creative","Creatividad","Créativité","الإبداع","创意","Kreatives","Творчество"],["Professional","Profesional","Professionnel","المهني","专业","Berufliches","Профессиональное"],["Education","Educación","Éducation","التعليم","教育","Bildung","Образование"],["Games","Juegos","Jeux","الألعاب","游戏","Spiele","Игры"],["Earth","Tierra","Terre","الأرض","地球","Erde","Земля"],["Health","Salud","Santé","الصحة","健康","Gesundheit","Здоровье"],["Connect","Conectar","Connexion","تواصل","连接","Verbinden","Связь"],["Finance","Finanzas","Finance","المالية","金融","Finanzen","Финансы"],["Research","Investigación","Recherche","البحث","研究","Forschung","Исследования"],["Knowledge","Conocimiento","Connaissances","المعرفة","知识","Wissen","Знания"],["Public Service","Servicio público","Service public","الخدمة العامة","公共服务","Öffentlicher Dienst","Общественная служба"],["Creative & Professional","Creativo y profesional","Créativité et métiers","الإبداع والمهن","创意与专业","Kreatives und Berufliches","Творчество и профессии"],["Gateways","Portales","Portails","البوابات","门户","Portale","Порталы"],["Pages","Páginas","Pages","الصفحات","页面","Seiten","Страницы"],["Apps","Aplicaciones","Applications","التطبيقات","应用","Apps","Приложения"],["Tools","Herramientas","Outils","الأدوات","工具","Werkzeuge","Инструменты"],["Courses","Cursos","Cours","الدورات","课程","Kurse","Курсы"],["Resources","Recursos","Ressources","الموارد","资源","Ressourcen","Ресурсы"],["Portals","Portales","Portails","البوابات","门户","Portale","Порталы"],["Workshops","Talleres","Ateliers","ورش العمل","工作坊","Workshops","Мастер-классы"],["Studios","Estudios","Studios","الاستوديوهات","工作室","Studios","Студии"],["Assessments","Evaluaciones","Évaluations","التقييمات","测评","Bewertungen","Оценивания"],["Mentors & Guides","Mentores y guías","Mentors et guides","الموجهون والمرشدون","导师与指南","Mentoren und Begleiter","Наставники и гиды"],["Explore the Ecosystem","Explorar el ecosistema","Explorer l'écosystème","استكشف المنظومة","探索生态系统","Ökosystem entdecken","Исследовать экосистему"],["Discover the Halls","Descubrir las salas","Découvrir les salles","اكتشف القاعات","发现各展馆","Hallen entdecken","Открыть залы"],["Open 333 Network","Abrir la red 333","Ouvrir le réseau 333","افتح شبكة 333","打开 333 网络","333-Netzwerk öffnen","Открыть сеть 333"],["Scroll to Explore","Desplázate para explorar","Défiler pour explorer","مرّر للاستكشاف","滚动探索","Zum Entdecken scrollen","Листайте для знакомства"],["Featured Sites","Sitios destacados","Sites à découvrir","المواقع المميزة","精选网站","Ausgewählte Seiten","Избранные сайты"],["Choose a doorway or browse its complete resources.","Elige una entrada o explora todos sus recursos.","Choisissez un portail ou parcourez toutes ses ressources.","اختر بوابة أو تصفح مواردها الكاملة.","选择入口或浏览全部资源。","Wählen Sie einen Zugang oder erkunden Sie alle Ressourcen.","Выберите раздел или изучите все его ресурсы."],["The Four Great Halls","Las cuatro grandes salas","Les quatre grandes salles","القاعات الأربع الكبرى","四大展馆","Die vier großen Hallen","Четыре главных зала"],["Many public resources. One organized home.","Muchos recursos públicos. Un espacio organizado.","De nombreuses ressources publiques. Un espace organisé.","موارد عامة كثيرة في مكان واحد منظم.","众多公共资源，汇于一处。","Viele öffentliche Ressourcen. Ein geordnetes Zuhause.","Множество открытых ресурсов. Единая система."],["Featured Public Destinations","Destinos públicos destacados","Destinations publiques à découvrir","وجهات عامة مميزة","精选公共站点","Ausgewählte öffentliche Angebote","Избранные общественные ресурсы"],["Featured across Verve N Veda","Destacado en Verve N Veda","À découvrir dans Verve N Veda","مميز عبر فيرف إن فيدا","Verve N Veda 精选","Vorgestellt bei Verve N Veda","Рекомендуем в Verve N Veda"],["Discover the ecosystem","Descubre el ecosistema","Découvrez l'écosystème","اكتشف المنظومة","发现生态系统","Entdecken Sie das Ökosystem","Откройте экосистему"],["Open in ecosystem viewer","Abrir en el visor","Ouvrir dans la visionneuse","افتح في عارض المنظومة","在站点查看器中打开","Im Ökosystem-Betrachter öffnen","Открыть в просмотрщике"],["Pause","Pausar","Pause","إيقاف مؤقت","暂停","Pause","Пауза"],["Resume","Reanudar","Reprendre","استئناف","继续","Fortsetzen","Продолжить"],["Print","Imprimir","Imprimer","طباعة","打印","Drucken","Печать"],["Verve N Veda Directory","Directorio Verve N Veda","Annuaire Verve N Veda","دليل فيرف إن فيدا","Verve N Veda 目录","Verve N Veda Verzeichnis","Каталог Verve N Veda"],["Search the complete directory","Buscar en el directorio completo","Rechercher dans tout l'annuaire","ابحث في الدليل الكامل","搜索完整目录","Gesamtes Verzeichnis durchsuchen","Поиск по всему каталогу"],["Search education, law, weather, art, veterans…","Buscar educación, derecho, clima, arte, veteranos…","Rechercher éducation, droit, météo, art, anciens combattants…","ابحث عن التعليم والقانون والطقس والفن والمحاربين القدامى…","搜索教育、法律、天气、艺术、退伍军人…","Bildung, Recht, Wetter, Kunst, Veteranen suchen…","Поиск: образование, право, погода, искусство, ветераны…"],["The Verve N Veda Promise","El compromiso de Verve N Veda","L'engagement de Verve N Veda","وعد فيرف إن فيدا","Verve N Veda 的承诺","Das Verve N Veda Versprechen","Обещание Verve N Veda"],["Welcome Home","Bienvenidos","Bienvenue","أهلاً بكم","欢迎","Willkommen","Добро пожаловать"],["Support Independent Creation","Apoya la creación independiente","Soutenir la création indépendante","ادعم الإبداع المستقل","支持独立创作","Unabhängige Kreativität unterstützen","Поддержать независимое творчество"],["Accounts","Cuentas","Comptes","الحسابات","账户","Konten","Аккаунты"],["Find My School","Encontrar mi escuela","Trouver mon école","ابحث عن مدرستي","寻找学校","Meine Schule finden","Найти школу"],["Academy Services","Servicios de la Academia","Services de l'Académie","خدمات الأكاديمية","学院服务","Akademie-Dienste","Услуги Академии"],["Beta Program","Programa beta","Programme bêta","البرنامج التجريبي","测试计划","Beta-Programm","Бета-программа"],["Help Desk","Centro de ayuda","Centre d'aide","مركز المساعدة","帮助中心","Hilfezentrum","Служба помощи"],["Front Desk","Recepción","Accueil","الاستقبال","服务台","Empfang","Приёмная"],["Schools","Escuelas","Écoles","المدارس","学校","Schulen","Школы"],["Services","Servicios","Services","الخدمات","服务","Dienste","Услуги"],["Beta","Beta","Bêta","تجريبي","测试版","Beta","Бета"],["Help","Ayuda","Aide","مساعدة","帮助","Hilfe","Помощь"],["Student Entry","Acceso de estudiantes","Accès élève","دخول الطالب","学生入口","Schülerzugang","Вход ученика"],["Create / Manage Account","Crear o gestionar cuenta","Créer ou gérer un compte","إنشاء أو إدارة حساب","创建或管理账户","Konto erstellen oder verwalten","Создать или управлять аккаунтом"],["What do you need today?","¿Qué necesitas hoy?","De quoi avez-vous besoin aujourd'hui ?","ما الذي تحتاجه اليوم؟","今天需要什么帮助？","Was brauchen Sie heute?","Что вам нужно сегодня?"],["One calm path through the front desk.","Un camino claro desde la recepción.","Un parcours serein depuis l'accueil.","مسار واضح عبر مكتب الاستقبال.","从服务台开始的清晰路径。","Ein klarer Weg durch den Empfang.","Понятный путь через приёмную."],["Go directly to the learning stage you need.","Ve directamente a la etapa educativa que necesitas.","Accédez directement au niveau d'études souhaité.","انتقل مباشرة إلى المرحلة التعليمية التي تحتاجها.","直达所需学习阶段。","Direkt zur passenden Lernstufe.","Перейдите сразу к нужной ступени обучения."],["Common questions, direct answers.","Preguntas frecuentes, respuestas claras.","Questions fréquentes, réponses directes.","أسئلة شائعة وإجابات مباشرة.","常见问题，直接解答。","Häufige Fragen, klare Antworten.","Частые вопросы, прямые ответы."],["Preschool","Preescolar","Maternelle","مرحلة ما قبل المدرسة","学前班","Vorschule","Дошкольное обучение"],["Kinder Garden","Jardín de infancia","Jardin d'enfants","رياض الأطفال","幼儿园","Kindergarten","Детский сад"],["Elementary","Primaria","École primaire","الابتدائية","小学","Grundschule","Начальная школа"],["Middle School","Escuela intermedia","Collège","المرحلة المتوسطة","初中","Mittelstufe","Средняя школа"],["High School","Secundaria superior","Lycée","المرحلة الثانوية","高中","Oberstufe","Старшая школа"],["Higher Learning","Educación superior","Enseignement supérieur","التعليم العالي","高等教育","Höhere Bildung","Высшее образование"],["Linguistics","Lingüística","Linguistique","اللغويات","语言学","Linguistik","Лингвистика"],["Student","Estudiante","Élève","طالب","学生","Lernende","Ученик"],["Family","Familia","Famille","الأسرة","家庭","Familie","Семья"],["Family / Parent","Familia / Padres","Famille / Parents","الأسرة / الوالدين","家庭／家长","Familie / Eltern","Семья / Родители"],["Teacher / Faculty","Docentes","Enseignants","المعلمون","教师","Lehrkräfte","Преподаватели"],["Adult Scholar","Estudiante adulto","Apprenant adulte","متعلم بالغ","成人学员","Erwachsene Lernende","Взрослый учащийся"],["Account","Cuenta","Compte","الحساب","账户","Konto","Аккаунт"],["School","Escuela","École","المدرسة","学校","Schule","Школа"],["Learning","Aprendizaje","Apprentissage","التعلم","学习","Lernen","Обучение"],["Records","Expedientes","Dossiers","السجلات","记录","Unterlagen","Документы"],["Academy Compass","Guía de la Academia","Boussole de l'Académie","بوصلة الأكاديمية","学院导航","Akademie-Kompass","Навигатор Академии"],["Open Student Portal","Abrir portal del estudiante","Ouvrir l'espace élève","افتح بوابة الطالب","打开学生门户","Schülerportal öffnen","Открыть портал ученика"],["Open Family Portal","Abrir portal familiar","Ouvrir l'espace famille","افتح بوابة الأسرة","打开家庭门户","Familienportal öffnen","Открыть семейный портал"],["Teacher Administration","Administración docente","Administration pédagogique","إدارة المعلمين","教师管理","Lehrerverwaltung","Управление преподавателями"],["Adult Learning","Aprendizaje para adultos","Formation des adultes","تعليم الكبار","成人学习","Erwachsenenbildung","Образование взрослых"],["Open Preschool","Abrir preescolar","Ouvrir la maternelle","افتح ما قبل المدرسة","打开学前班","Vorschule öffnen","Открыть дошкольное обучение"],["Open Kindergarten","Abrir jardín de infancia","Ouvrir le jardin d'enfants","افتح الروضة","打开幼儿园","Kindergarten öffnen","Открыть детский сад"],["Open Elementary","Abrir primaria","Ouvrir l'école primaire","افتح الابتدائية","打开小学","Grundschule öffnen","Открыть начальную школу"],["Open Middle School","Abrir escuela intermedia","Ouvrir le collège","افتح المرحلة المتوسطة","打开初中","Mittelstufe öffnen","Открыть среднюю школу"],["Open High School","Abrir secundaria","Ouvrir le lycée","افتح الثانوية","打开高中","Oberstufe öffnen","Открыть старшую школу"],["Open Higher Learning","Abrir educación superior","Ouvrir l'enseignement supérieur","افتح التعليم العالي","打开高等教育","Höhere Bildung öffnen","Открыть высшее образование"],["Open Linguistics","Abrir lingüística","Ouvrir linguistique","افتح اللغويات","打开语言学","Linguistik öffnen","Открыть лингвистику"],["Open Help Desk →","Abrir centro de ayuda →","Ouvrir l'aide →","افتح مركز المساعدة ←","打开帮助中心 →","Hilfe öffnen →","Открыть помощь →"],["Join Beta Testing →","Participar en pruebas beta →","Rejoindre le programme bêta →","انضم للاختبار التجريبي ←","加入测试 →","Am Betatest teilnehmen →","Участвовать в бета-тесте →"],["Placement & Pathways","Asignación y trayectorias","Placement et parcours","التسكين والمسارات","分班与学习路径","Einstufung und Lernwege","Распределение и траектории"],["Records & Reports","Expedientes e informes","Dossiers et rapports","السجلات والتقارير","记录与报告","Unterlagen und Berichte","Документы и отчёты"],["Help & Orientation","Ayuda y orientación","Aide et orientation","المساعدة والإرشاد","帮助与指引","Hilfe und Orientierung","Помощь и ориентация"],["Beta & Improvement","Pruebas y mejoras","Tests et améliorations","الاختبار والتحسين","测试与改进","Beta und Verbesserung","Тестирование и улучшения"]];
const POLYGLOT_ROWS=[["Language Apps","Aplicaciones de idiomas","Applications linguistiques","تطبيقات اللغات","语言应用","Sprach-Apps","Языковые приложения"],["Voice Studio","Estudio de voz","Studio vocal","استوديو الصوت","语音工作室","Sprachstudio","Голосовая студия"],["World Atlas","Atlas mundial","Atlas mondial","الأطلس العالمي","世界图集","Weltatlas","Мировой атлас"],["The World in Words","El mundo en palabras","Le monde en mots","العالم بالكلمات","语言中的世界","Die Welt in Worten","Мир в словах"],["Formal Academy","Academia formal","Académie des langues","الأكاديمية النظامية","正式学院","Sprachakademie","Языковая академия"],["Arabic Suite","Estudio de árabe","Atelier d'arabe","مجموعة العربية","阿拉伯语学习","Arabisch-Lernwelt","Арабский комплекс"],["German Studio","Estudio de alemán","Atelier d'allemand","استوديو الألمانية","德语工作室","Deutschstudio","Студия немецкого"],["Russian Studio","Estudio de ruso","Atelier de russe","استوديو الروسية","俄语工作室","Russischstudio","Студия русского"],["Language Tools","Herramientas lingüísticas","Outils linguistiques","أدوات اللغات","语言工具","Sprachwerkzeuge","Языковые инструменты"],["Enter Five-Language Academy","Entrar a la Academia de cinco idiomas","Entrer dans l'Académie des cinq langues","ادخل أكاديمية اللغات الخمس","进入五语学院","Fünf-Sprachen-Akademie öffnen","Войти в Академию пяти языков"],["Choose a voice","Elegir una voz","Choisir une voix","اختر صوتًا","选择语音","Stimme wählen","Выбрать голос"],["Begin with a greeting.","Comienza con un saludo.","Commencez par une salutation.","ابدأ بتحية.","从问候语开始。","Beginne mit einer Begrüßung.","Начните с приветствия."],["Hear phrase","Escuchar frase","Écouter la phrase","استمع للعبارة","播放短语","Satz anhören","Прослушать фразу"],["Next phrase","Siguiente frase","Phrase suivante","العبارة التالية","下一句","Nächster Satz","Следующая фраза"],["Formal Language Academy","Academia de idiomas","Académie des langues","أكاديمية اللغات","语言学院","Sprachakademie","Языковая академия"],["Open the Academy","Abrir la Academia","Ouvrir l'Académie","افتح الأكاديمية","打开学院","Akademie öffnen","Открыть Академию"],["Language Studios & Tools","Estudios y herramientas lingüísticas","Ateliers et outils linguistiques","استوديوهات وأدوات اللغات","语言工作室与工具","Sprachstudios und Werkzeuge","Языковые студии и инструменты"],["Clear","Limpiar","Effacer","مسح","清除","Löschen","Очистить"],["Hear practice text","Escuchar texto de práctica","Écouter le texte","استمع إلى نص التدريب","朗读练习文本","Übungstext anhören","Прослушать учебный текст"],["Stop speech","Detener audio","Arrêter la lecture","أوقف النطق","停止朗读","Sprachausgabe stoppen","Остановить речь"],["Use browser default","Usar voz predeterminada","Utiliser la voix par défaut","استخدم الصوت الافتراضي","使用浏览器默认语音","Browserstandard verwenden","По умолчанию"],["Listening","Comprensión auditiva","Écoute","الاستماع","听力","Hören","Аудирование"],["Speaking","Expresión oral","Expression orale","التحدث","口语","Sprechen","Говорение"],["Reading","Lectura","Lecture","القراءة","阅读","Lesen","Чтение"],["Writing","Escritura","Écriture","الكتابة","写作","Schreiben","Письмо"],["Mediation","Mediación","Médiation","الوساطة اللغوية","语言调解","Sprachmittlung","Медиация"],["Translation","Traducción","Traduction","الترجمة","翻译","Übersetzung","Перевод"],["Culture","Cultura","Culture","الثقافة","文化","Kultur","Культура"],["Formal Study","Estudios formales","Études structurées","الدراسة النظامية","正式学习","Formales Lernen","Формальное обучение"],["Local Studios","Estudios locales","Ateliers locaux","استوديوهات محلية","本地工作室","Lokale Studios","Локальные студии"],["Campus & Support","Campus y ayuda","Campus et assistance","الحرم والدعم","校园与支持","Campus und Hilfe","Кампус и поддержка"],["Return to Top","Volver arriba","Retour en haut","العودة للأعلى","返回顶部","Nach oben","Наверх"],["Connected Learning Matrix","Red de aprendizaje conectado","Réseau d'apprentissage connecté","شبكة التعلم المتصل","互联学习矩阵","Vernetzte Lernmatrix","Матрица взаимосвязанного обучения"],["Support Polyglot","Apoyar Polyglot","Soutenir Polyglot","ادعم بوليغلوت","支持 Polyglot","Polyglot unterstützen","Поддержать Polyglot"],["Open Academy","Abrir Academia","Ouvrir l'Académie","افتح الأكاديمية","打开学院","Akademie öffnen","Открыть Академию"],["Open Field Lab","Abrir laboratorio de campo","Ouvrir le laboratoire de terrain","افتح المختبر الميداني","打开实地实验室","Feldlabor öffnen","Открыть полевую лабораторию"],["Open PROSE","Abrir PROSE","Ouvrir PROSE","افتح PROSE","打开 PROSE","PROSE öffnen","Открыть PROSE"],["Open ARSHIF","Abrir ARSHIF","Ouvrir ARSHIF","افتح أرشيف","打开 ARSHIF","ARSHIF öffnen","Открыть ARSHIF"],["Switch color theme","Cambiar tema visual","Changer le thème","بدّل المظهر","切换主题","Farbschema wechseln","Сменить тему"],["Open navigation","Abrir navegación","Ouvrir la navigation","افتح التنقل","打开导航","Navigation öffnen","Открыть навигацию"],["Search language apps","Buscar aplicaciones de idiomas","Rechercher les applications","ابحث عن تطبيقات اللغات","搜索语言应用","Sprach-Apps suchen","Поиск языковых приложений"],["Language filter","Filtro de idioma","Filtre de langue","مرشح اللغة","语言筛选","Sprachfilter","Фильтр языка"],["Voice","Voz","Voix","الصوت","语音","Stimme","Голос"],["Practice text","Texto de práctica","Texte d'entraînement","نص التدريب","练习文本","Übungstext","Текст для практики"],["Speech rate","Velocidad de voz","Débit de parole","سرعة النطق","语速","Sprechtempo","Темп речи"],["Voice pitch","Tono de voz","Hauteur de voix","طبقة الصوت","音高","Tonhöhe","Высота голоса"],["All available languages","Todos los idiomas disponibles","Toutes les langues disponibles","جميع اللغات المتاحة","所有可用语言","Alle verfügbaren Sprachen","Все доступные языки"],["Browser default voice","Voz predeterminada","Voix par défaut","الصوت الافتراضي","浏览器默认语音","Browser-Standardstimme","Голос браузера по умолчанию"],["Primary navigation","Navegación principal","Navigation principale","التنقل الرئيسي","主导航","Hauptnavigation","Основная навигация"],["Quick access","Acceso rápido","Accès rapide","وصول سريع","快速访问","Schnellzugriff","Быстрый доступ"]];
for(const row of POLYGLOT_ROWS){if(!ROWS.some(existing=>existing[0]===row[0]))ROWS.push(row)}
const REVIEWED_PUBLIC_COPY={"One calm entrance to formal language study, linguistics, pronunciation, scripts, translation, cultural understanding and a growing library of local language applications—from first words through lower-division collegiate study.":{"es":"Un acceso sereno al estudio formal de idiomas, la lingüística, la pronunciación, los sistemas de escritura, la traducción, la comprensión cultural y una biblioteca creciente de aplicaciones locales, desde las primeras palabras hasta los estudios universitarios iniciales.","fr":"Une entrée sereine vers l'étude structurée des langues, la linguistique, la prononciation, les écritures, la traduction, la compréhension culturelle et une bibliothèque croissante d'applications locales, des premiers mots aux premières années d'études supérieures."},"Hear a phrase using voices already available in the learner's browser or operating system.":{"es":"Escucha una frase con las voces disponibles en el navegador o sistema operativo del estudiante.","fr":"Écoutez une phrase avec les voix déjà disponibles dans le navigateur ou le système de l'apprenant."},"Five complete pathways. Middle school through College 202.":{"es":"Cinco trayectorias completas. Desde secundaria básica hasta el nivel universitario 202.","fr":"Cinq parcours complets, du collège jusqu'au niveau universitaire 202."},"The Five-Language Academy is now the academic centerpiece of this Linguistics repository. Its 206-dossier World Language Atlas remains open beyond these five formal programs.":{"es":"La Academia de Cinco Idiomas es el núcleo académico de este repositorio de Lingüística. Su Atlas de Lenguas del Mundo, con 206 expedientes, sigue abierto más allá de estos cinco programas formales.","fr":"L'Académie des cinq langues constitue le cœur pédagogique de ce dépôt de linguistique. Son Atlas des langues du monde, riche de 206 dossiers, reste accessible au-delà de ces cinq programmes."},"Thirty local applications for focused study, practice, play, reference and exploration.":{"es":"Treinta aplicaciones locales para estudiar, practicar, jugar, consultar y explorar.","fr":"Trente applications locales pour étudier, s'exercer, jouer, consulter et explorer."},"Choose a browser voice, pace and pitch that support your practice.":{"es":"Elige una voz del navegador, una velocidad y un tono adecuados para practicar.","fr":"Choisissez une voix du navigateur, une vitesse et une hauteur adaptées à vos exercices."},"No voice recordings are collected or uploaded. The page stores only the selected voice name, language filter, rate and pitch in this browser.":{"es":"No se recopilan ni suben grabaciones de voz. Esta página solo guarda en el navegador el nombre de la voz, el filtro de idioma, la velocidad y el tono seleccionados.","fr":"Aucun enregistrement vocal n'est collecté ni téléversé. La page conserve uniquement dans ce navigateur le nom de la voix choisie, le filtre de langue, le débit et la hauteur."},"The formal Academy begins with five pathways; the archive remains open to 206 language dossiers.":{"es":"La Academia formal comienza con cinco trayectorias; el archivo mantiene disponibles 206 expedientes lingüísticos.","fr":"L'Académie formelle commence par cinq parcours; les archives restent ouvertes à 206 dossiers linguistiques."},"Language study can move naturally into research, writing, experiential learning and the wider Academy.":{"es":"El aprendizaje de idiomas puede continuar de forma natural hacia la investigación, la escritura, el aprendizaje práctico y el resto de la Academia.","fr":"L'étude des langues peut se prolonger naturellement par la recherche, l'écriture, l'apprentissage pratique et les autres espaces de l'Académie."},"Return to the central campus, student and family pathways.":{"es":"Vuelve al campus central y a los recorridos para estudiantes y familias.","fr":"Retournez au campus central et aux parcours pour les élèves et les familles."},"Think of this page as the Academy front desk. Create or resume an account, find the right school or grade, enter student and family portals, reach teacher administration, join the beta program, or simply explore the Academy.":{"es":"Piensa en esta página como la recepción de la Academia. Crea o retoma una cuenta, encuentra la escuela o el grado adecuado, entra en los portales de estudiantes y familias, accede a la administración docente, participa en el programa beta o simplemente explora la Academia.","fr":"Considérez cette page comme l'accueil de l'Académie. Créez ou reprenez un compte, trouvez l'école ou le niveau adapté, accédez aux portails élèves et familles, à l'administration pédagogique, au programme bêta, ou explorez simplement l'Académie."},"Choose the doorway that matches your role. You should not need to understand the Academy's internal architecture just to get where you are going.":{"es":"Elige el acceso correspondiente a tu función. No necesitas conocer la estructura interna de la Academia para llegar a tu destino.","fr":"Choisissez l'entrée correspondant à votre rôle. Vous n'avez pas besoin de comprendre l'organisation interne de l'Académie pour trouver votre chemin."},"All campuses remain publicly browsable. Formal enrollment and placement are handled through the appropriate learner/family account.":{"es":"Todos los campus pueden explorarse públicamente. La inscripción y la asignación de nivel se gestionan mediante la cuenta correspondiente del estudiante o la familia.","fr":"Tous les campus restent accessibles à la consultation publique. L'inscription et le placement officiel passent par le compte élève ou famille approprié."},"Common questions, direct answers.":{"es":"Preguntas frecuentes, respuestas claras.","fr":"Questions fréquentes, réponses directes."},"Keep the learner record clear and portable.":{"es":"Mantén el expediente del estudiante claro y transferible.","fr":"Gardez le dossier de l'apprenant clair et transférable."},"Free learning, even without internet access.":{"es":"Aprendizaje gratuito, incluso sin conexión a internet.","fr":"Un apprentissage gratuit, même sans connexion internet."},"An elegant public gateway to education, research, creativity, health, civic knowledge, environmental stewardship, compassionate service, and intelligent navigation through the connected Verve N Veda ecosystem.":{"es":"Un elegante portal público hacia la educación, la investigación, la creatividad, la salud, el conocimiento cívico, la protección ambiental, el servicio solidario y la navegación inteligente por el ecosistema conectado de Verve N Veda.","fr":"Un portail public élégant vers l'éducation, la recherche, la créativité, la santé, les savoirs civiques, la protection de l'environnement, la solidarité et une navigation intelligente dans l'écosystème connecté de Verve N Veda."},"Choose a doorway or browse its complete resources.":{"es":"Elige una entrada o explora todos sus recursos.","fr":"Choisissez une entrée ou parcourez l'ensemble de ses ressources."},"The ecosystem is arranged into four balanced families so visitors can find the right doorway without being overwhelmed.":{"es":"El ecosistema se organiza en cuatro grupos equilibrados para que los visitantes encuentren el acceso adecuado sin sentirse abrumados.","fr":"L'écosystème est organisé en quatre ensembles équilibrés afin que les visiteurs trouvent facilement leur entrée, sans être submergés."},"Many public resources. One organized home.":{"es":"Muchos recursos públicos. Un hogar organizado.","fr":"De nombreuses ressources publiques, réunies en un lieu organisé."},"A network designed to connect rather than divide.":{"es":"Una red diseñada para unir, no para dividir.","fr":"Un réseau conçu pour rassembler plutôt que diviser."},"Enter through one doorway. Discover an entire world.":{"es":"Entra por una puerta. Descubre un mundo entero.","fr":"Franchissez une porte. Découvrez tout un monde."},"Verve N Veda is built as a public bridge between knowledge, creativity, service, community, and the lifelong practice of becoming.":{"es":"Verve N Veda es un puente público entre el conocimiento, la creatividad, el servicio, la comunidad y el aprendizaje y desarrollo personal a lo largo de la vida.","fr":"Verve N Veda est un pont ouvert à tous entre les connaissances, la créativité, le service, la communauté et l'évolution personnelle tout au long de la vie."}};
const EXPANDED_PHRASES={"All":{"es":"Todos","fr":"Tout","ar":"الكل","zh":"全部","de":"Alle","ru":"Все","pt":"Todos","hi":"सभी","ja":"すべて","ko":"전체","it":"Tutti","bn":"সব"},"Open":{"es":"Abrir","fr":"Ouvrir","ar":"افتح","zh":"打开","de":"Öffnen","ru":"Открыть","pt":"Abrir","hi":"खोलें","ja":"開く","ko":"열기","it":"Apri","bn":"খুলুন"},"Browse 30 local apps":{"es":"Explorar 30 aplicaciones locales","fr":"Explorer 30 applications locales","ar":"تصفح 30 تطبيقًا محليًا","zh":"浏览30个本地应用","de":"30 lokale Apps entdecken","ru":"Посмотреть 30 локальных приложений","pt":"Explorar 30 aplicativos locais","hi":"30 स्थानीय ऐप देखें","ja":"30個のアプリを見る","ko":"로컬 앱 30개 보기","it":"Esplora 30 app locali","bn":"৩০টি স্থানীয় অ্যাপ দেখুন"},"Five-Language Academy":{"es":"Academia de cinco idiomas","fr":"Académie des cinq langues","ar":"أكاديمية اللغات الخمس","zh":"五语学院","de":"Fünf-Sprachen-Akademie","ru":"Академия пяти языков","pt":"Academia de cinco idiomas","hi":"पाँच भाषा अकादमी","ja":"五言語アカデミー","ko":"5개 언어 아카데미","it":"Accademia delle cinque lingue","bn":"পাঁচ ভাষার একাডেমি"},"Sovereign Translator":{"es":"Traductor soberano","fr":"Traducteur souverain","ar":"المترجم المستقل","zh":"自主翻译工具","de":"Souveräner Übersetzer","ru":"Независимый переводчик","pt":"Tradutor soberano","hi":"स्वतंत्र अनुवादक","ja":"自主翻訳ツール","ko":"독립 번역기","it":"Traduttore sovrano","bn":"স্বাধীন অনুবাদক"},"Arabic Language":{"es":"Lengua árabe","fr":"Langue arabe","ar":"اللغة العربية","zh":"阿拉伯语","de":"Arabische Sprache","ru":"Арабский язык","pt":"Língua árabe","hi":"अरबी भाषा","ja":"アラビア語","ko":"아랍어","it":"Lingua araba","bn":"আরবি ভাষা"},"English / ESL":{"es":"Inglés / ESL","fr":"Anglais / ALS","ar":"الإنجليزية / تعليمها لغير الناطقين","zh":"英语／第二语言学习","de":"Englisch / ESL","ru":"Английский / ESL","pt":"Inglês / ESL","hi":"अंग्रेज़ी / ESL","ja":"英語／ESL","ko":"영어 / ESL","it":"Inglese / ESL","bn":"ইংরেজি / ESL"},"Qur'anic Arabic":{"es":"Árabe coránico","fr":"Arabe coranique","ar":"العربية القرآنية","zh":"古兰经阿拉伯语","de":"Koranarabisch","ru":"Коранический арабский","pt":"Árabe corânico","hi":"क़ुरआनी अरबी","ja":"クルアーン・アラビア語","ko":"꾸란 아랍어","it":"Arabo coranico","bn":"কোরআনিক আরবি"},"Language Compass":{"es":"Brújula de idiomas","fr":"Boussole des langues","ar":"بوصلة اللغات","zh":"语言指南针","de":"Sprachenkompass","ru":"Языковой компас","pt":"Bússola de idiomas","hi":"भाषा दिशा-सूचक","ja":"言語コンパス","ko":"언어 나침반","it":"Bussola linguistica","bn":"ভাষা দিকদর্শন"},"Start at the Front Desk":{"es":"Empezar en recepción","fr":"Commencer à l'accueil","ar":"ابدأ من الاستقبال","zh":"从服务台开始","de":"Am Empfang beginnen","ru":"Начать с приёмной","pt":"Começar na recepção","hi":"स्वागत कक्ष से शुरू करें","ja":"受付から始める","ko":"안내 데스크에서 시작","it":"Inizia dall'accoglienza","bn":"অভ্যর্থনা থেকে শুরু করুন"},"Welcome to the Academy":{"es":"Bienvenidos a la Academia","fr":"Bienvenue à l'Académie","ar":"أهلًا بك في الأكاديمية","zh":"欢迎来到学院","de":"Willkommen in der Akademie","ru":"Добро пожаловать в Академию","pt":"Boas-vindas à Academia","hi":"अकादमी में स्वागत है","ja":"アカデミーへようこそ","ko":"아카데미에 오신 것을 환영합니다","it":"Benvenuti all'Accademia","bn":"একাডেমিতে স্বাগতম"},"The Four Great Halls":{"es":"Las cuatro grandes salas","fr":"Les quatre grandes salles","ar":"القاعات الأربع الكبرى","zh":"四大展馆","de":"Die vier großen Hallen","ru":"Четыре великих зала","pt":"Os quatro grandes salões","hi":"चार विशाल सभागार","ja":"四大ホール","ko":"네 개의 큰 홀","it":"Le quattro grandi sale","bn":"চারটি প্রধান হল"},"Welcome Home":{"es":"Bienvenidos a casa","fr":"Bienvenue chez vous","ar":"أهلًا بك في بيتك","zh":"欢迎回家","de":"Willkommen zu Hause","ru":"Добро пожаловать домой","pt":"Boas-vindas ao lar","hi":"घर में स्वागत है","ja":"おかえりなさい","ko":"집에 오신 것을 환영합니다","it":"Benvenuti a casa","bn":"বাড়িতে স্বাগতম"},"Browse Every Public Hall":{"es":"Explorar todas las salas públicas","fr":"Explorer toutes les salles publiques","ar":"تصفح جميع القاعات العامة","zh":"浏览所有公共展馆","de":"Alle öffentlichen Hallen entdecken","ru":"Все открытые залы","pt":"Explorar todos os salões públicos","hi":"सभी सार्वजनिक सभागार देखें","ja":"すべての公開ホールを見る","ko":"모든 공개 홀 보기","it":"Esplora tutte le sale pubbliche","bn":"সব উন্মুক্ত হল দেখুন"}};
const TITLE_TRANSLATIONS={"Polyglot | Khaemenes Academy Linguistics & World Language Campus":{"es":"Polyglot | Khaemenes Academy: Lingüística e idiomas del mundo","fr":"Polyglot | Khaemenes Academy : linguistique et langues du monde","ar":"Polyglot | أكاديمية خيمينيس: اللغويات ولغات العالم","zh":"Polyglot | Khaemenes 学院：语言学与世界语言","de":"Polyglot | Khaemenes Academy: Linguistik und Weltsprachen","ru":"Polyglot | Академия Хеменес: лингвистика и языки мира","pt":"Polyglot | Academia Khaemenes: Linguística e línguas do mundo","hi":"Polyglot | खेमेनेस अकादमी: भाषाविज्ञान और विश्व भाषाएँ","ja":"Polyglot | Khaemenes Academy：言語学と世界の言語","ko":"Polyglot | Khaemenes Academy: 언어학과 세계 언어","it":"Polyglot | Accademia Khaemenes: linguistica e lingue del mondo","bn":"Polyglot | খেমেনেস একাডেমি: ভাষাবিজ্ঞান ও বিশ্বভাষা"},"Khaemenes Academy | Front Desk":{"es":"Khaemenes Academy | Recepción","fr":"Khaemenes Academy | Accueil","ar":"أكاديمية خيمينيس | الاستقبال","zh":"Khaemenes 学院 | 服务台","de":"Khaemenes Academy | Empfang","ru":"Академия Хеменес | Приёмная","pt":"Academia Khaemenes | Recepção","hi":"खेमेनेस अकादमी | स्वागत कक्ष","ja":"Khaemenes Academy | 受付","ko":"Khaemenes Academy | 안내 데스크","it":"Accademia Khaemenes | Accoglienza","bn":"খেমেনেস একাডেমি | অভ্যর্থনা"},"Verve N Veda | Public Gateway":{"es":"Verve N Veda | Portal público","fr":"Verve N Veda | Portail public","ar":"فيرف إن فيدا | البوابة العامة","zh":"Verve N Veda | 公共门户","de":"Verve N Veda | Öffentliches Portal","ru":"Verve N Veda | Общедоступный портал","pt":"Verve N Veda | Portal público","hi":"Verve N Veda | सार्वजनिक पोर्टल","ja":"Verve N Veda | 公開ポータル","ko":"Verve N Veda | 공개 포털","it":"Verve N Veda | Portale pubblico","bn":"Verve N Veda | উন্মুক্ত প্রবেশদ্বার"}};
const EXTENDED={"Language":["Idioma","भाषा","言語","언어","Lingua","ভাষা"],"Explore":["Explorar","देखें","探索","탐색","Esplora","অন্বেষণ"],"Halls":["Salões","सभागार","ホール","홀","Sale","হল"],"Matrix":["Matriz","मैट्रिक्स","マトリックス","매트릭스","Matrice","ম্যাট্রিক্স"],"Academy":["Academia","अकादमी","アカデミー","아카데미","Accademia","একাডেমি"],"Education":["Educação","शिक्षा","教育","교육","Istruzione","শিক্ষা"],"Language Apps":["Aplicativos de idiomas","भाषा ऐप","語学アプリ","언어 앱","App linguistiche","ভাষা অ্যাপ"],"Voice Studio":["Estúdio de voz","वॉइस स्टूडियो","音声スタジオ","음성 스튜디오","Studio vocale","ভয়েস স্টুডিও"],"World Atlas":["Atlas mundial","विश्व एटलस","世界地図帳","세계 지도책","Atlante mondiale","বিশ্ব অ্যাটলাস"],"Research":["Pesquisa","अनुसंधान","研究","연구","Ricerca","গবেষণা"],"News":["Notícias","समाचार","ニュース","뉴스","Notizie","সংবাদ"],"Weather":["Clima","मौसम","天気","날씨","Meteo","আবহাওয়া"],"Creative":["Criatividade","सृजनात्मक","創作","창작","Creatività","সৃজনশীল"],"Professional":["Profissional","पेशेवर","専門","전문","Professionale","পেশাদার"],"Games":["Jogos","खेल","ゲーム","게임","Giochi","গেম"],"Earth":["Terra","पृथ्वी","地球","지구","Terra","পৃথিবী"],"Health":["Saúde","स्वास्थ्य","健康","건강","Salute","স্বাস্থ্য"],"Connect":["Conectar","जुड़ें","つながる","연결","Connetti","সংযুক্ত করুন"],"Finance":["Finanças","वित्त","金融","재정","Finanza","অর্থব্যবস্থা"],"Civic":["Cidadania","नागरिक","市民","시민","Civico","নাগরিক"],"Promise":["Compromisso","वादा","約束","약속","Impegno","প্রতিশ্রুতি"],"Donate":["Doar","दान करें","寄付","기부","Dona","অনুদান দিন"],"Gateways":["Portais","प्रवेश द्वार","入口","포털","Portali","প্রবেশপথ"],"Pages":["Páginas","पृष्ठ","ページ","페이지","Pagine","পৃষ্ঠা"],"Apps":["Aplicativos","ऐप","アプリ","앱","App","অ্যাপ"],"Tools":["Ferramentas","उपकरण","ツール","도구","Strumenti","সরঞ্জাম"],"Courses":["Cursos","पाठ्यक्रम","コース","과정","Corsi","কোর্স"],"Resources":["Recursos","संसाधन","資料","자료","Risorse","রিসোর্স"],"Portals":["Portais","पोर्टल","ポータル","포털","Portali","পোর্টাল"],"Workshops":["Oficinas","कार्यशालाएँ","ワークショップ","워크숍","Laboratori","কর্মশালা"],"Studios":["Estúdios","स्टूडियो","スタジオ","스튜디오","Studi","স্টুডিও"],"Assessments":["Avaliações","मूल्यांकन","評価","평가","Valutazioni","মূল্যায়ন"],"Language Tools":["Ferramentas de idiomas","भाषा उपकरण","言語ツール","언어 도구","Strumenti linguistici","ভাষার সরঞ্জাম"],"Formal Academy":["Academia formal","औपचारिक अकादमी","正規アカデミー","정규 아카데미","Accademia formale","আনুষ্ঠানিক একাডেমি"],"Formal Study":["Estudo formal","औपचारिक अध्ययन","正規学習","정규 학습","Studi formali","আনুষ্ঠানিক শিক্ষা"],"Local Studios":["Estúdios locais","स्थानीय स्टूडियो","ローカルスタジオ","로컬 스튜디오","Studi locali","স্থানীয় স্টুডিও"],"Schools":["Escolas","विद्यालय","学校","학교","Scuole","স্কুল"],"Services":["Serviços","सेवाएँ","サービス","서비스","Servizi","সেবা"],"Accounts":["Contas","खाते","アカウント","계정","Account","অ্যাকাউন্ট"],"Help Desk":["Central de ajuda","सहायता केंद्र","ヘルプデスク","안내 데스크","Centro assistenza","সহায়তা কেন্দ্র"],"Beta Program":["Programa beta","बीटा कार्यक्रम","ベータプログラム","베타 프로그램","Programma beta","বিটা প্রোগ্রাম"],"Help":["Ajuda","सहायता","ヘルプ","도움말","Aiuto","সাহায্য"],"Beta":["Beta","बीटा","ベータ","베타","Beta","বিটা"],"Student":["Estudante","विद्यार्थी","学生","학생","Studente","শিক্ষার্থী"],"Family":["Família","परिवार","家族","가족","Famiglia","পরিবার"],"Teacher":["Professor","शिक्षक","教師","교사","Insegnante","শিক্ষক"],"Learning":["Aprendizagem","सीखना","学習","학습","Apprendimento","শেখা"],"Records":["Registros","अभिलेख","記録","기록","Documenti","নথি"],"Linguistics":["Linguística","भाषाविज्ञान","言語学","언어학","Linguistica","ভাষাবিজ্ঞান"],"Spanish":["Espanhol","स्पेनिश","スペイン語","스페인어","Spagnolo","স্প্যানিশ"],"French":["Francês","फ़्रेंच","フランス語","프랑스어","Francese","ফরাসি"],"German":["Alemão","जर्मन","ドイツ語","독일어","Tedesco","জার্মান"],"Russian":["Russo","रूसी","ロシア語","러시아어","Russo","রুশ"],"Arabic":["Árabe","अरबी","アラビア語","아랍어","Arabo","আরবি"],"Mandarin Chinese":["Chinês mandarim","मंदारिन चीनी","中国語（普通話）","중국어(표준어)","Cinese mandarino","ম্যান্ডারিন চীনা"],"Japanese":["Japonês","जापानी","日本語","일본어","Giapponese","জাপানি"],"Listening":["Escuta","सुनना","聞くこと","듣기","Ascolto","শোনা"],"Speaking":["Fala","बोलना","話すこと","말하기","Conversazione","বলা"],"Reading":["Leitura","पढ़ना","読むこと","읽기","Lettura","পড়া"],"Writing":["Escrita","लिखना","書くこと","쓰기","Scrittura","লেখা"],"Translation":["Tradução","अनुवाद","翻訳","번역","Traduzione","অনুবাদ"],"Culture":["Cultura","संस्कृति","文化","문화","Cultura","সংস্কৃতি"],"Mediation":["Mediação","मध्यस्थता","仲介","중재","Mediazione","মধ্যস্থতা"],"Voice":["Voz","आवाज़","音声","음성","Voce","কণ্ঠ"],"Search":["Pesquisar","खोजें","検索","검색","Cerca","অনুসন্ধান"],"Clear":["Limpar","साफ़ करें","クリア","지우기","Cancella","মুছুন"],"Begin with a greeting.":["Comece com uma saudação.","एक अभिवादन से शुरू करें।","あいさつから始めましょう。","인사말로 시작하세요.","Inizia con un saluto.","একটি অভিবাদন দিয়ে শুরু করুন।"],"Hear phrase":["Ouvir frase","वाक्य सुनें","フレーズを聞く","문구 듣기","Ascolta la frase","বাক্যটি শুনুন"],"Next phrase":["Próxima frase","अगला वाक्य","次のフレーズ","다음 문구","Frase successiva","পরবর্তী বাক্য"],"Choose a voice":["Escolher uma voz","आवाज़ चुनें","音声を選択","음성 선택","Scegli una voce","কণ্ঠ বেছে নিন"],"Open the Academy":["Abrir a Academia","अकादमी खोलें","アカデミーを開く","아카데미 열기","Apri l'Accademia","একাডেমি খুলুন"],"Open Academy":["Abrir Academia","अकादमी खोलें","アカデミーを開く","아카데미 열기","Apri Accademia","একাডেমি খুলুন"],"Support Polyglot":["Apoiar o Polyglot","पॉलीग्लॉट का समर्थन करें","Polyglotを支援","Polyglot 후원","Sostieni Polyglot","Polyglot-কে সহায়তা করুন"],"Switch color theme":["Alterar tema de cores","रंग थीम बदलें","テーマを切り替える","테마 변경","Cambia tema","রঙের থিম বদলান"],"Open navigation":["Abrir navegação","नेविगेशन खोलें","ナビゲーションを開く","탐색 메뉴 열기","Apri navigazione","নেভিগেশন খুলুন"],"Language filter":["Filtro de idioma","भाषा फ़िल्टर","言語フィルター","언어 필터","Filtro lingua","ভাষা ফিল্টার"],"Practice text":["Texto de prática","अभ्यास पाठ","練習テキスト","연습 텍스트","Testo di esercizio","অনুশীলনের পাঠ্য"],"Speech rate":["Velocidade da fala","बोलने की गति","読み上げ速度","말하기 속도","Velocità voce","বলার গতি"],"Voice pitch":["Tom da voz","आवाज़ की पिच","声の高さ","음성 높이","Tono della voce","কণ্ঠের স্বর"],"Hear practice text":["Ouvir texto de prática","अभ्यास पाठ सुनें","練習テキストを聞く","연습 텍스트 듣기","Ascolta testo","অনুশীলনের পাঠ্য শুনুন"],"Stop speech":["Parar fala","बोलना रोकें","読み上げを停止","음성 중지","Ferma lettura","কণ্ঠ বন্ধ করুন"],"Use browser default":["Usar padrão do navegador","ब्राउज़र डिफ़ॉल्ट उपयोग करें","ブラウザーの既定を使用","브라우저 기본값 사용","Usa predefinito","ব্রাউজারের ডিফল্ট ব্যবহার করুন"],"Return to Top":["Voltar ao topo","ऊपर जाएँ","ページの先頭へ","맨 위로","Torna su","উপরে ফিরুন"],"Primary navigation":["Navegação principal","मुख्य नेविगेशन","メインナビゲーション","기본 탐색","Navigazione principale","প্রধান নেভিগেশন"],"Quick access":["Acesso rápido","त्वरित पहुँच","クイックアクセス","빠른 접근","Accesso rapido","দ্রুত প্রবেশ"],"World Language Atlas":["Atlas das línguas do mundo","विश्व भाषा एटलस","世界言語アトラス","세계 언어 지도","Atlante delle lingue del mondo","বিশ্ব ভাষা অ্যাটলাস"]};
const MAP=new Map(ROWS.map(row=>[row[0],row]));
const META={"en":["English","Language"],"es":["Español","Idioma"],"fr":["Français","Langue"],"ar":["العربية","اللغة"],"zh":["中文","语言"],"de":["Deutsch","Sprache"],"ru":["Русский","Язык"],"pt":["Português","Idioma"],"hi":["हिन्दी","भाषा"],"ja":["日本語","言語"],"ko":["한국어","언어"],"it":["Italiano","Lingua"],"bn":["বাংলা","ভাষা"]};
const CONTROL_LABELS={"en":["Translate remaining text","Translation audit","Working…","English source","translated","phrases to review"],"es":["Traducir texto pendiente","Informe de traducción","Traduciendo…","Texto original en inglés","traducido","frases por revisar"],"fr":["Traduire le texte restant","Rapport de traduction","Traduction…","Texte original anglais","traduit","expressions à revoir"],"ar":["ترجمة النص المتبقي","تقرير الترجمة","جارٍ الترجمة…","النص الأصلي بالإنجليزية","مترجم","عبارات للمراجعة"],"zh":["翻译剩余文本","翻译检查报告","翻译中…","英文原文","已翻译","条待审核"],"de":["Restlichen Text übersetzen","Übersetzungsbericht","Übersetzung läuft…","Englischer Originaltext","übersetzt","Einträge zur Prüfung"],"ru":["Перевести оставшийся текст","Отчёт о переводе","Перевод…","Английский оригинал","переведено","фраз на проверку"],"pt":["Traduzir texto restante","Relatório de tradução","Traduzindo…","Texto original em inglês","traduzido","frases para revisar"],"hi":["शेष पाठ का अनुवाद","अनुवाद रिपोर्ट","अनुवाद जारी…","मूल अंग्रेज़ी पाठ","अनूदित","वाक्यांश समीक्षा के लिए"],"ja":["残りの文章を翻訳","翻訳レポート","翻訳中…","英語の原文","翻訳済み","要確認の文"],"ko":["남은 텍스트 번역","번역 검토 보고서","번역 중…","영어 원문","번역됨","검토할 문구"],"it":["Traduci testo rimanente","Rapporto traduzioni","Traduzione in corso…","Testo inglese originale","tradotto","frasi da rivedere"],"bn":["বাকি পাঠ্য অনুবাদ করুন","অনুবাদ প্রতিবেদন","অনুবাদ চলছে…","মূল ইংরেজি পাঠ্য","অনূদিত","পর্যালোচনার বাক্য"]};
const KEY="vnv_language_v1",PARAM="lang";
const original=new WeakMap(),lastRendered=new WeakMap(),attributeBase=new WeakMap(),lastAttrs=new WeakMap();
const titleState={source:document.title,rendered:null};
let coverageScheduled=false;
/* Translation coverage engine: static and dynamically inserted public UI only. */
// Historical draft storage is read-only, exact-match, and display-eligible only.
const SESSION_TRANSLATION_KEY="vnv_public_translation_consent_v3";
let translationsCache=Object.create(null);
const draftProviders=new Map();
const providerMetrics={browserAttempts:0,browserSuccess:0,myMemoryRequests:0,myMemorySuccess:0,failedPhrases:0,budgetBlocked:0};
const RAIN_BUDGET_KEY="vnv-rain-mymemory-budget-v1",RAIN_DAILY_BYTES=4500;
const rainDay=()=>new Date().toISOString().slice(0,10);
function rainBudget(){
 try{
  const raw=localStorage.getItem(RAIN_BUDGET_KEY);
  if(raw===null)return {day:rainDay(),used:0};
  const row=JSON.parse(raw);
  if(!row||!/^\d{4}-\d{2}-\d{2}$/.test(row.day)||!Number.isSafeInteger(row.used)||row.used<0||row.used>RAIN_DAILY_BYTES||row.day>rainDay())return null;
  return row.day===rainDay()?row:{day:rainDay(),used:0};
 }catch{return null}
}
async function reserveRainBudget(bytes,allowed){
 if(!Number.isSafeInteger(bytes)||bytes<1||bytes>RAIN_DAILY_BYTES||!navigator.locks?.request)return false;
 try{return await navigator.locks.request(RAIN_BUDGET_KEY,()=>{
  if(!allowed())return false;
  const row=rainBudget();
  if(!row||row.used+bytes>RAIN_DAILY_BYTES)return false;
  row.used+=bytes;localStorage.setItem(RAIN_BUDGET_KEY,JSON.stringify(row));return true;
 });}catch{return false}
}
function rainProviderStatus(){
 const row=rainBudget();
 return {priority:["sovereign","browser-translator","mymemory"],browserApi:typeof window.Translator?.create==="function",onlineConsent:getConsent()==="yes",offlineOnly:OFFLINE_ONLY,localBudget:{unit:"UTF-8 source bytes",scope:"browser origin, UTC day; not provider account/IP quota",limit:RAIN_DAILY_BYTES,used:row?.used??null,remaining:row?RAIN_DAILY_BYTES-row.used:null,locking:!!navigator.locks?.request},metrics:{...providerMetrics}};
}
const importedPublicPairs=new Map();
let translationBusy=false,translationStop=false,translationGeneration=0;
const publicSources=new WeakMap(), displaySources=new WeakMap();
const PAGE_PRIVATE_SELECTOR="form,[contenteditable],[data-private],[data-learner],[data-student],[data-account],[data-i18n-no-online],[data-i18n-section='protected'],#adminGate,[autocomplete],dialog,[role='dialog'],[data-vnv-no-dictionary]";
// Section permission is display-only and limited to the initial audited DOM snapshot.
const SECTION_STATIC_MODES=new Set(["public","navigation","curriculum","vocabulary"]);
const SECTION_BOUNDARY="[data-i18n-section], [data-i18n-section-exclude]";
const SECTION_EXCLUSIONS="input,button,output,[role='status'],[role='alert'],[aria-live],[hidden],[aria-hidden='true'],template,[data-i18n-section-exclude],[data-i18n-section='protected'],[data-i18n-section='dynamic'],#middleEnrolledTools,#featureShowcase,#ecosystemPageResults,#ecosystemPanelGrid,#toolGrid,#networkGrid";
const SECTION_TEXT_HOST="h1,h2,h3,h4,h5,h6,p,li,dt,dd,th,td,caption,figcaption,label,a,button,strong,em,b,i,span,small,sub,sup";
const sectionSources=new WeakMap();
const sectionRoots=[];
function sectionRootFor(el){
 if(!el||ignored(el)||el.closest(PAGE_PRIVATE_SELECTOR)||el.closest(SECTION_EXCLUSIONS))return null;
 const root=el.closest(SECTION_BOUNDARY);
 return root&&root.matches("section,article,nav,header,footer,aside,div")&&SECTION_STATIC_MODES.has(root.getAttribute("data-i18n-section"))?root:null;
}
function captureSectionSources(){
 for(const root of document.querySelectorAll("[data-i18n-section]")){
  if(sectionRootFor(root)!==root)continue;
  const entry={root,mode:root.getAttribute("data-i18n-section"),nodes:[]};
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let n;
  while((n=walker.nextNode())){
   const parent=n.parentElement,source=normalize(n.nodeValue);
   if(sectionRootFor(parent)!==root||!parent.matches(SECTION_TEXT_HOST)||!shouldTranslateText(source)||source.length>4000||sensitiveCandidate(source))continue;
   const record={root,parent,source,node:n,mode:entry.mode,rainAuthorized:root.getAttribute("data-i18n-conserve")==="public"&&!parent.closest("[data-i18n-conserve=\'exclude\']")};
   sectionSources.set(n,record);entry.nodes.push(record);
  }
  sectionRoots.push(entry);
 }
}
function eligibleSectionSource(n,source){
 const record=sectionSources.get(n);
 return !!(record&&n.isConnected&&record.root.isConnected&&record.parent===n.parentElement&&record.mode===record.root.getAttribute("data-i18n-section")&&sectionRootFor(n.parentElement)===record.root&&record.source===normalize(source)&&(normalize(n.nodeValue)===record.source||n.nodeValue===lastRendered.get(n)));
}
// Aggregate only: never export source text, DOM IDs, selectors, or private values.
// Protected/dynamic boundary counts describe containers, not their contents.
const SECTION_BLOCK_HOST="h1,h2,h3,h4,h5,h6,p,li,dt,dd,th,td,caption,figcaption,label";
const SECTION_BOUNDARY_REPORT=PAGE_PRIVATE_SELECTOR+",[data-i18n-section-exclude],[data-i18n-section='dynamic'],[data-i18n-ignore],[hidden],[aria-hidden='true'],[aria-live],[role='status'],[role='alert'],#middleEnrolledTools,#featureShowcase,#ecosystemPageResults,#ecosystemPanelGrid,#toolGrid,#networkGrid";
const SECTION_DYNAMIC_REPORT="[data-i18n-section='dynamic'],[aria-live],[role='status'],[role='alert'],#featureShowcase,#ecosystemPageResults,#ecosystemPanelGrid,#toolGrid,#networkGrid";
function sectionBoundaryCounts(root){
 const counts={protectedBoundaries:0,dynamicBoundaries:0,otherExcludedBoundaries:0};
 if(!root.isConnected)return counts;
 for(const el of root.querySelectorAll(SECTION_BOUNDARY_REPORT)){
  // Count only outermost boundaries owned by this section; never inspect contents.
  if(el.parentElement?.closest(SECTION_BOUNDARY)!==root||el.parentElement?.closest(SECTION_BOUNDARY_REPORT))continue;
  if(el.matches(PAGE_PRIVATE_SELECTOR+",[data-i18n-ignore],[data-i18n-section-exclude],#middleEnrolledTools"))counts.protectedBoundaries++;
  else if(el.matches(SECTION_DYNAMIC_REPORT))counts.dynamicBoundaries++;
  else counts.otherExcludedBoundaries++;
 }
 return counts;
}
function sectionCoverage(){
 const keys=["eligible","rendered","sourceLanguage","unavailable","withheld","untranslated","pendingRender","restorationMismatch","modified","detached","boundaryChanged","uncaptured","protectedBoundaries","dynamicBoundaries","otherExcludedBoundaries","completeBlocks","partialBlocks","untranslatedBlocks"];
 const sections=sectionRoots.map((entry,index)=>{
  const counts=Object.fromEntries(keys.map(k=>[k,0]));
  const blocks=new Map();
  for(const record of entry.nodes){
   const {node,source}=record;
   if(!node.isConnected||!entry.root.isConnected){counts.withheld++;counts.detached++;continue;}
   if(node.parentElement!==record.parent||sectionRootFor(node.parentElement)!==entry.root||record.mode!==entry.root.getAttribute("data-i18n-section")){counts.withheld++;counts.boundaryChanged++;continue;}
   if(!eligibleSectionSource(node,source)||normalize(original.get(node)??node.nodeValue)!==source){counts.withheld++;counts.modified++;continue;}
   counts.eligible++;
   const host=node.parentElement.closest(SECTION_BLOCK_HOST)||node.parentElement;
   const block=blocks.get(host)||{eligible:0,rendered:0};
   block.eligible++;blocks.set(host,block);
   if(lang==="en"){
    if(normalize(node.nodeValue)===source){counts.sourceLanguage++;block.rendered++;}
    else counts.restorationMismatch++;
    continue;
   }
   const expected=translate(source,true);
   if(expected&&normalize(expected)!==source){
    if(normalize(node.nodeValue)===normalize(expected)){counts.rendered++;block.rendered++;}
    else {counts.unavailable++;counts.pendingRender++;}
   }else{counts.unavailable++;counts.untranslated++;}
  }
  for(const block of blocks.values()){
   if(block.rendered===block.eligible)counts.completeBlocks++;
   else if(block.rendered)counts.partialBlocks++;
   else counts.untranslatedBlocks++;
  }
  Object.assign(counts,sectionBoundaryCounts(entry.root));
  if(entry.root.isConnected){
   const walk=document.createTreeWalker(entry.root,NodeFilter.SHOW_TEXT);let n;
   while((n=walk.nextNode())){
    // Do not inspect private/excluded text, and never grant new authorization.
    const parent=n.parentElement;
    if(sectionRootFor(parent)!==entry.root||!parent.matches(SECTION_TEXT_HOST)||sectionSources.has(n))continue;
    if(shouldTranslateText(normalize(n.nodeValue)))counts.uncaptured++;
   }
  }
  return {section:index+1,mode:entry.mode,...counts};
 });
 const totals=sections.reduce((a,s)=>{for(const k of keys)a[k]+=s[k];return a},Object.fromEntries(keys.map(k=>[k,0])));
 return {schema:"vnv-section-coverage-v2",release:RELEASE,language:lang,sections,totals,meaning:"Initial captured eligible text-node occurrences and expected DOM rendering, not linguistic accuracy or viewport visibility. Blocks group eligible text only; excluded boundary counts are containers; uncaptured text is never authorized."};
}
function capturePublicSources(){
 for(const el of document.querySelectorAll("[data-i18n-public]")){
  if(el.children.length||el.closest(PAGE_PRIVATE_SELECTOR)||ignored(el))continue;
  const sources={text:normalize(el.textContent)};
  for(const key of ["placeholder","aria-label","title","alt"])if(el.hasAttribute(key))sources[key]=normalize(el.getAttribute(key));
  publicSources.set(el,sources);
 }
}
function eligiblePublicSource(el,source,key="text"){
 return !!(el?.isConnected&&el.hasAttribute("data-i18n-public")&&!el.children.length&&!el.closest(PAGE_PRIVATE_SELECTOR)&&!ignored(el)&&publicSources.get(el)?.[key]===normalize(source));
}
// Display-only eligibility is explicit, captured once, and never grants retention.
function captureDisplaySources(){
 for(const el of document.querySelectorAll("[data-i18n-display]")){
  if(el.children.length||el.closest(PAGE_PRIVATE_SELECTOR)||ignored(el))continue;
  const sources={text:normalize(el.textContent)};
  for(const key of ["aria-label","title","alt"])if(el.hasAttribute(key))sources[key]=normalize(el.getAttribute(key));
  displaySources.set(el,sources);
 }
}
function eligibleDisplaySource(el,source,key="text"){
 return eligiblePublicSource(el,source,key)||!!(el?.isConnected&&el.hasAttribute("data-i18n-display")&&!el.children.length&&!el.closest(PAGE_PRIVATE_SELECTOR)&&!ignored(el)&&displaySources.get(el)?.[key]===normalize(source));
}
// Explicit formatted display blocks: capture original text nodes, never flatten markup.
const formattedSources=new WeakMap();
const FORMATTED_INLINE="strong,em,b,i,span,a,small,sub,sup";
function captureFormattedSources(){
 for(const root of document.querySelectorAll("p[data-i18n-formatted]")){
  if(ignored(root)||root.closest(PAGE_PRIVATE_SELECTOR))continue;
  if([...root.querySelectorAll("*")].some(el=>!el.matches(FORMATTED_INLINE)||ignored(el)||el.closest(PAGE_PRIVATE_SELECTOR)))continue;
  const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let n;
  while((n=walk.nextNode())){
   const source=normalize(n.nodeValue);
   if(source.length>=2&&!sensitiveCandidate(source)&&source.length<=4000)formattedSources.set(n,{root,parent:n.parentElement,source});
  }
 }
}
function eligibleFormattedSource(n,source){
 const entry=formattedSources.get(n);
 return !!(entry&&n.isConnected&&entry.root.isConnected&&entry.root.hasAttribute("data-i18n-formatted")&&entry.root.contains(n)&&n.parentElement===entry.parent&&!ignored(n.parentElement)&&!n.parentElement.closest(PAGE_PRIVATE_SELECTOR)&&entry.source===normalize(source));
}
// Only the master gateway's explicit public registry renderers may register
// display-only leaf values. Never infer authority from a DOM mutation.
const registrySources=new WeakMap();
const REGISTRY_FIELDS=Object.freeze({
 categories:["ecosystemCategoryGrid",".ecosystem-category-link > span"],
 panel:["ecosystemPanelGrid",".ecosystem-subgroup-title,.ecosystem-link-copy > strong,.ecosystem-link-copy > small"],
 index:["ecosystemPageResults",".complete-index-card > strong"]
});
let registryRefreshPending=false;
function registerRegistryDisplay(kind,element,source){
 if(!/^\/(?:index\.html)?$/.test(location.pathname)||!["vervenveda.com","www.vervenveda.com","vervenveda.github.io"].includes(location.hostname))return false;
 const rule=REGISTRY_FIELDS[kind];
 if(!rule||!element?.isConnected||element.children.length||!element.matches(rule[1])||!document.getElementById(rule[0])?.contains(element)||ignored(element)||element.closest(PAGE_PRIVATE_SELECTOR))return false;
 if(typeof source!=="string"||source!==normalize(element.textContent)||source.length<2||source.length>4000||sensitiveCandidate(source))return false;
 registrySources.set(element,{kind,source});
 translateTree(element);
 scheduleCoverage();
 return true;
}
function eligibleRegistrySource(n,source){
 const el=n.parentElement,entry=registrySources.get(el),rule=entry&&REGISTRY_FIELDS[entry.kind];
 return !!(rule&&n.isConnected&&!el.children.length&&el.matches(rule[1])&&document.getElementById(rule[0])?.contains(el)&&!ignored(el)&&!el.closest(PAGE_PRIVATE_SELECTOR)&&entry.source===normalize(source));
}
function finishRegistryDisplay(){
 if(registryRefreshPending)return;
 registryRefreshPending=true;
 requestAnimationFrame(()=>{registryRefreshPending=false;if(!translationBusy)completeWithInstalledModel(lang,false)});
}
function eligibleTextDisplay(n,source){
 return eligibleDisplaySource(n.parentElement,source)||eligibleFormattedSource(n,source)||eligibleRegistrySource(n,source)||eligibleSectionSource(n,source);
}
function getConsent(){try{return sessionStorage.getItem(SESSION_TRANSLATION_KEY)}catch{return null}}
function setConsent(v){try{sessionStorage.setItem(SESSION_TRANSLATION_KEY,v)}catch{}}
function requestOnlineConsent(){
 const answer=window.confirm("Translate explicitly marked public interface text, audited static sections and authorized public directory labels with MyMemory? Unregistered dynamic text, search queries, learner answers, account data and private workspaces are excluded. Display-only translations stay in session memory; eligible vocabulary candidates may be saved locally for review. Cancel keeps this page offline.");
 setConsent(answer?"yes":"no");return answer;
}
function cacheKey(src,code){return code+"|"+src}
function cachedTranslation(src,code){return translationsCache[cacheKey(src,code)]||null}
function cacheTranslation(src,code,value,provider){
 if(!value||!value.trim())return;
 translationsCache[cacheKey(src,code)]=value;
 draftProviders.set(cacheKey(src,code),provider);
 const all=Object.entries(translationsCache);if(all.length>600)translationsCache=Object.assign(Object.create(null),Object.fromEntries(all.slice(-400)));
}
const PAGE_PAIRS_KEY="vnv_page_dictionary_candidates_v1";
const PAGE_PAIRS_MAX=900, PAGE_PAIR_LENGTH=4000, PAGE_VARIANTS_MAX=8;
const candidateSeen=new WeakMap(), candidatePending=new Map();
let candidateFlushScheduled=false;
const candidateStats={accepted:0,saved:0,withheld:0,storageFailures:0,capacityBlocked:0,conflicts:0};
const sensitiveCandidate=s=>/(?:https?:\/\/|www\.|@|\b\d{5,}\b)/i.test(s);
function lexicalCategory(text){
 if(/^[\p{L}\p{M}’'-]+$/u.test(text))return "word";
 if((text.match(/[.!?。！？](?=\s|$)/g)||[]).length>1)return "paragraph";
 if(/[.!?。！？]$/.test(text))return "sentence";
 return "phrase";
}
function candidateDomain(el){
 const allowed=["navigation","education","research","science","mathematics","arts","health","civic","environment","service","technology","general"];
 const value=el.getAttribute("data-i18n-domain")||"general";
 return allowed.includes(value)?value:"general";
}
function rememberPagePair(source,translated,element,field="text"){
 if(lang==="en"||!eligiblePublicSource(element,source,field))return;
 const a=normalize(source),b=normalize(translated);
 if(a.length<2||b.length<2||a===b||a.length>PAGE_PAIR_LENGTH||b.length>PAGE_PAIR_LENGTH||sensitiveCandidate(a)||sensitiveCandidate(b)){candidateStats.withheld++;return}
 const k=lang+"|"+a, signature=field+"|"+k+"|"+b;
 let seen=candidateSeen.get(element);
 if(!seen){seen=new Set();candidateSeen.set(element,seen)}
 if(seen.has(signature))return;
 seen.add(signature);
 if(importedPublicDraft(a)===b&&!retainedPublicDraft(a)){candidateStats.withheld++;return} // session imports must not silently persist
 const category=lexicalCategory(a),evidence=translationEvidence(a,true);
 if(evidence==="legacy-cache-draft"){candidateStats.withheld++;return} // legacy provenance is insufficient for automatic retention
 const provider=evidence==="machine-or-browser-cache"?(retainedPublicDraft(a)===b?"retained-public-draft":draftProviders.get(cacheKey(a,lang))||"machine-unspecified"):evidence;
 const domain=candidateDomain(element),page=location.pathname.slice(0,220);
 const row={source:a,translation:b,from:"en",to:lang,kind:category==="word"?"word-candidate":"contextual-phrase",category,domain,status:"unreviewed-page-translation",page,sourceType:"public-rendered-text",field,evidence,provider,savedAt:new Date().toISOString(),occurrences:1};
 const pendingKey=JSON.stringify([k,b,domain,field,provider]);
 const pending=candidatePending.get(pendingKey);
 if(pending)pending.occurrences++;
 else candidatePending.set(pendingKey,row);
 candidateStats.accepted++;
 if(!candidateFlushScheduled){candidateFlushScheduled=true;queueMicrotask(flushPageCandidates)}
}
function flushPageCandidates(){
 candidateFlushScheduled=false;if(!candidatePending.size)return;
 try{
  const raw=localStorage.getItem(PAGE_PAIRS_KEY),rows=raw===null?{}:JSON.parse(raw);
  if(!rows||typeof rows!=="object"||Array.isArray(rows))throw Error("Invalid existing candidate store");
  let count=Object.keys(rows).length, changed=false;
  for(const [pendingKey,row] of candidatePending){
   const k=row.to+"|"+row.source,existing=Object.prototype.hasOwnProperty.call(rows,k)?rows[k]:null;
   if(existing){
    if(existing.source!==row.source||existing.from!==row.from||existing.to!==row.to||existing.status!=="unreviewed-page-translation"){candidateStats.withheld++;candidatePending.delete(pendingKey);continue}
    const next={...existing};
    if(existing.translation===row.translation){
     next.occurrences=(Number.isSafeInteger(existing.occurrences)&&existing.occurrences>=1?existing.occurrences:1)+row.occurrences;
     for(const key of ["category","domain","field","evidence","provider"])if(next[key]===undefined)next[key]=row[key];
     next.lastSeenAt=row.savedAt;
    }else{
     const variants=Array.isArray(existing.alternatives)?existing.alternatives.slice():[];
     const pos=variants.findIndex(x=>x?.translation===row.translation);
     if(pos>=0)variants[pos]={...variants[pos],occurrences:(Number.isSafeInteger(variants[pos].occurrences)?variants[pos].occurrences:1)+row.occurrences,lastSeenAt:row.savedAt};
     else if(variants.length<PAGE_VARIANTS_MAX)variants.push({translation:row.translation,evidence:row.evidence,provider:row.provider,domain:row.domain,field:row.field,page:row.page,occurrences:row.occurrences,savedAt:row.savedAt,status:"unreviewed-page-translation"});
     else{candidateStats.capacityBlocked++;continue}
     next.alternatives=variants;next.conflict=true;candidateStats.conflicts++;
    }
    rows[k]=next;
   }else{
    if(count>=PAGE_PAIRS_MAX){candidateStats.capacityBlocked++;continue}
    rows[k]=row;count++;
   }
   changed=true;
  }
  if(changed){localStorage.setItem(PAGE_PAIRS_KEY,JSON.stringify(rows));candidateStats.saved+=candidatePending.size}
  candidatePending.clear();
 }catch{candidateStats.storageFailures++;candidatePending.clear()}
}
function vocabularyCaptureStatus(){return {...candidateStats,pending:candidatePending.size,limit:PAGE_PAIRS_MAX,maxAlternatives:PAGE_VARIANTS_MAX}}
function shouldTranslateText(src){return /[\p{L}]/u.test(src) && src.length>=2}
function sourceDictionaryDraft(source,hit){
 if(!hit||hit.verified!==false||typeof hit.translation!=="string"||!hit.translation.trim())return null;
 if(!["sovereign-preschool-dictionary","sovereign-campus-draft"].includes(hit.source))return null;
 if(hit.source==="sovereign-preschool-dictionary"&&!/^[\p{L}\p{M}’'-]+$/u.test(source))return null;
 return hit.translation;
}
// Recover only exact public source matches; never enumerate legacy keys into an export.
const LEGACY_CACHE_KEY="vnv_translated_phrases_v2";
let legacySnapshotRaw=null,legacySnapshot=null;
function legacyPublicDraft(source){
 if(CURATED_ONLY||lang==="en"||!CODES.includes(lang)||typeof source!=="string"||source.length<2||source.length>4000||source!==normalize(source)||sensitiveCandidate(source))return null;
 try{
  const raw=localStorage.getItem(LEGACY_CACHE_KEY);
  if(!raw||raw.length>8000000)return null;
  if(raw!==legacySnapshotRaw){
   legacySnapshotRaw=raw;legacySnapshot=null;
   const parsed=JSON.parse(raw);
   if(parsed&&typeof parsed==="object"&&!Array.isArray(parsed)&&Object.keys(parsed).length<=2000)legacySnapshot=parsed;
  }
  const key=cacheKey(source,lang);
  if(!legacySnapshot||!Object.prototype.hasOwnProperty.call(legacySnapshot,key))return null;
  const value=legacySnapshot[key];
  if(typeof value!=="string"||value.length<2||value.length>4000||value!==normalize(value)||value===source||sensitiveCandidate(value)||/[\u0000-\u001f\u007f<>]/.test(value))return null;
  const rows=JSON.parse(localStorage.getItem(PAGE_PAIRS_KEY)||"{}");
  if(!rows||typeof rows!=="object"||Array.isArray(rows))return null;
  const row=rows[key];
  if(row&&(row.conflict||row.alternatives?.length||row.translation!==value))return null;
  if(importedPublicPairs.has(key)&&importedPublicPairs.get(key)!==value)return null;
  return value;
 }catch{return null}
}
function retainedPublicDraft(source){
 try{
  const rows=JSON.parse(localStorage.getItem(PAGE_PAIRS_KEY)||"{}"),row=rows?.[lang+"|"+source];
  if(!row||row.source!==source||row.from!=="en"||row.to!==lang||row.status!=="unreviewed-page-translation"||row.sourceType!=="public-rendered-text"||row.conflict||row.alternatives?.length)return null;
  if(!["mymemory","browser-translator","curated-public-copy","locally-reviewed","unreviewed-source-draft","composed-interface"].includes(row.provider))return null;
  if(typeof row.translation!=="string"||!row.translation.trim()||row.translation.length>4000||sensitiveCandidate(source)||sensitiveCandidate(row.translation))return null;
  return row.translation;
 }catch{return null}
}
function portableCandidate(row){
 if(!row||row.from!=="en"||!CODES.includes(row.to)||row.to==="en"||row.status!=="unreviewed-page-translation"||row.sourceType!=="public-rendered-text"||row.conflict||row.alternatives?.length)return false;
 if(!["mymemory","browser-translator","curated-public-copy","locally-reviewed","unreviewed-source-draft","composed-interface"].includes(row.provider))return false;
 return [row.source,row.translation].every(v=>typeof v==="string"&&v.length>=2&&v.length<=4000&&v===normalize(v)&&!sensitiveCandidate(v)&&!/[\u0000-\u001f\u007f]/.test(v))&&row.source!==row.translation;
}
function publicVocabularyPack(){
 const entries=[];
 try{
  const rows=JSON.parse(localStorage.getItem(PAGE_PAIRS_KEY)||"{}");
  for(const row of Object.values(rows)){if(portableCandidate(row))entries.push({from:"en",to:row.to,source:row.source,translation:row.translation,provider:row.provider,status:"unreviewed-page-translation",sourceType:"public-rendered-text"});}
 }catch{}
 return {schema:"vnv-public-phrase-pack-v1",release:RELEASE,reviewStatus:"unreviewed",entries};
}
function importPublicVocabularyPack(pack){
 if(!pack||pack.schema!=="vnv-public-phrase-pack-v1"||pack.reviewStatus!=="unreviewed"||!Array.isArray(pack.entries)||pack.entries.length>900||pack.entries.some(row=>!portableCandidate(row)))return {ok:false,reason:"Invalid or oversized public phrase pack"};
 const next=new Map(importedPublicPairs);
 for(const row of pack.entries){
  const key=cacheKey(row.source,row.to),old=next.get(key);
  if(old===null)continue;
  if(old&&old!==row.translation)next.set(key,null);
  else next.set(key,row.translation);
 }
 if(next.size>900)return {ok:false,reason:"Session pack capacity exceeded"};
 importedPublicPairs.clear();for(const [k,v] of next)importedPublicPairs.set(k,v);
 translateTree(document.body);translatePageTitle();updateCoverage();
 return {ok:true,entries:next.size,conflicts:[...next.values()].filter(v=>v===null).length,persistent:false};
}
function importedPublicDraft(source){
 const key=cacheKey(source,lang),value=importedPublicPairs.get(key);
 if(typeof value!=="string")return null;
 try{const row=JSON.parse(localStorage.getItem(PAGE_PAIRS_KEY)||"{}")?.[lang+"|"+source];if(row&&(row.conflict||row.alternatives?.length||row.translation!==value))return null}catch{return null}
 return value;
}
function translationEvidence(source,allowDraft=false){
 if(lang==="en")return "source-language";
 const hit=window.KhaemenesSovereignTranslate?.lookupLocal?.({from:"en",to:lang,text:source});
 if(hit?.verified===true&&hit.translation)return "locally-reviewed";
 const idx=CODES.indexOf(lang),row=MAP.get(source);
 if(PAGE_PACK[source]?.[lang]||EXPANDED_PHRASES[source]?.[lang]||(row&&idx<7&&row[idx])||(idx>=7&&EXTENDED[source]?.[idx-7])||TITLE_TRANSLATIONS[source]?.[lang]||REVIEWED_PUBLIC_COPY[source]?.[lang])return "curated-public-copy";
 if(/^Open (.+)$/.test(source)&&EXPANDED_PHRASES.Open?.[lang]&&translate(source))return "composed-interface";
 if(allowDraft&&!CURATED_ONLY&&sourceDictionaryDraft(source,hit))return "unreviewed-source-draft";
 if(allowDraft&&!CURATED_ONLY&&(retainedPublicDraft(source)||cachedTranslation(source,lang)))return "machine-or-browser-cache";
 if(allowDraft&&!CURATED_ONLY&&importedPublicDraft(source))return "unreviewed-source-draft";
 if(allowDraft&&!CURATED_ONLY&&legacyPublicDraft(source))return "legacy-cache-draft";
 return "untranslated";
}
function coverage(){
 const eligibleEvidence=Object.create(null);let eligibleTotal=0;
 const missing=new Set();let total=0,covered=0,ineligibleUntranslated=0,eligibleUntranslatedOccurrences=0;
 const evidence={"source-language":0,"locally-reviewed":0,"curated-public-copy":0,"composed-interface":0,"unreviewed-source-draft":0,"machine-or-browser-cache":0,"legacy-cache-draft":0,"untranslated":0};
 function count(source,eligible){const type=translationEvidence(source,eligible);if(eligible){eligibleTotal++;eligibleEvidence[type]=(eligibleEvidence[type]||0)+1;}total++;evidence[type]++;if(type==="untranslated"){if(eligible){missing.add(source);eligibleUntranslatedOccurrences++;}else ineligibleUntranslated++;}else covered++;}

 const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=walk.nextNode())){if(!n.parentElement||ignored(n.parentElement))continue;
  const source=normalize(original.get(n)===undefined?n.nodeValue:original.get(n));
  if(!shouldTranslateText(source))continue;
  count(source,eligibleTextDisplay(n,source));
 }
 for(const el of document.querySelectorAll("[placeholder],[aria-label],[title],[alt]")){
  if(ignored(el))continue;
  const attrs=attributeBase.get(el)||{};
  for(const key of ["placeholder","aria-label","title","alt"]){
   const source=normalize(attrs[key]??el.getAttribute(key)??"");
   if(!shouldTranslateText(source))continue;
   count(source,eligibleDisplaySource(el,source,key));
  }
 }
 if(shouldTranslateText(titleState.source)){
  count(titleState.source,false);
 }
 return {language:lang,total,translated:covered,missing:missing.size,evidence,eligibleTotal,eligibleEvidence,eligibleUntranslatedOccurrences,ineligibleUntranslated,sovereignResources:{...sovereignResourceStatus},coverageMeaning:"Source-string lookup categories; missing list and samples contain explicitly marked static public display or vocabulary phrases, not private or dynamic content.",samples:[...missing].slice(0,20),untranslated:[...missing]};
}
function updateCoverage(){
 const c=coverage(),labels=CONTROL_LABELS[lang]||CONTROL_LABELS.en;
 for(const el of document.querySelectorAll("[data-vnv-coverage]")){
  // Show provenance rather than suggesting every available phrase is independently verified.
  const e=c.evidence;
  const drafts=e["unreviewed-source-draft"]+e["machine-or-browser-cache"]+e["legacy-cache-draft"];
  const message=lang==="en"?labels[3]:
   `${Math.round(100*c.translated/Math.max(c.total,1))}% available · ${e["locally-reviewed"]} reviewed · ${e["curated-public-copy"]} curated · ${drafts} drafts · ${e.untranslated} untranslated`;
  if(el.textContent!==message)el.textContent=message;
  const hint="Source-string matches, not a human accuracy score. Composed interface: "+e["composed-interface"]+
   "; unreviewed source: "+e["unreviewed-source-draft"]+"; machine/browser cache: "+e["machine-or-browser-cache"]+
   "; original language: "+e["source-language"]+". Export Translation audit for full details.";
  if(el.title!==hint)el.title=hint;
  if(el.lang!=="en")el.lang="en";if(el.dir!=="ltr")el.dir="ltr";
 }
}
function scheduleCoverage(){
 if(coverageScheduled)return;
 coverageScheduled=true;
 requestAnimationFrame(()=>{coverageScheduled=false;updateCoverage()});
}
// Aggregate current-language recovery only; no cache key enumeration or raw text export.
function legacyRecoveryInventory(){
 const categories={word:0,phrase:0,sentence:0,paragraph:0};
 const seen=new Set(),rendered=new Set(),reviewEligible=new Set();
 let occurrences=0,renderedOccurrences=0;
 function count(source,current,eligible,review){
  if(!eligible||!shouldTranslateText(source)||translationEvidence(source,true)!=="legacy-cache-draft")return;
  const value=legacyPublicDraft(source);
  if(!value)return;
  occurrences++;
  if(!seen.has(source)){seen.add(source);categories[lexicalCategory(source)]++;}
  if(review)reviewEligible.add(source);
  if(normalize(current)===value){rendered.add(source);renderedOccurrences++;}
 }
 const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=walk.nextNode())){
  const el=n.parentElement;if(!el||ignored(el))continue;
  const source=normalize(original.get(n)??n.nodeValue);
  count(source,n.nodeValue,eligibleTextDisplay(n,source),eligiblePublicSource(el,source));
 }
 for(const el of document.querySelectorAll("[placeholder],[aria-label],[title],[alt]")){
  if(ignored(el))continue;
  for(const key of ["placeholder","aria-label","title","alt"]){
   const current=el.getAttribute(key);if(current===null)continue;
   const source=normalize(attributeBase.get(el)?.[key]??current);
   count(source,current,eligibleDisplaySource(el,source,key),eligiblePublicSource(el,source,key));
  }
 }
 return {schema:"vnv-legacy-recovery-inventory-v1",release:RELEASE,language:lang,distinctPairs:seen.size,occurrences,renderedDistinctPairs:rendered.size,renderedOccurrences,publicVocabularyMarkedPairs:reviewEligible.size,categories,reviewStatus:"unreviewed-unknown-provenance",scope:"Current document and selected language only; aggregate counts, no phrase export or retention."};
}
function independenceMetrics(){
 const c=coverage(),e=c.eligibleEvidence,local=(e["locally-reviewed"]||0)+(e["curated-public-copy"]||0)+(e["composed-interface"]||0)+(e["unreviewed-source-draft"]||0);
 return {release:RELEASE,language:lang,eligibleOccurrences:c.eligibleTotal,eligibleEvidence:{...e},localResourceOccurrences:local,cachedDraftOccurrences:e["machine-or-browser-cache"]||0,legacyDraftOccurrences:e["legacy-cache-draft"]||0,untranslatedOccurrences:e.untranslated||0,localResourcePercent:lang==="en"||!c.eligibleTotal?null:Math.round(100*local/c.eligibleTotal),providerSession:{...providerMetrics},scope:"Current document static display/vocabulary eligible occurrences and current-session provider activity; not ecosystem-wide or translation accuracy"};
}
function exportTranslationAudit(){
 const report={version:1,page:location.pathname,language:lang,generatedAt:new Date().toISOString(),...coverage(),independence:independenceMetrics(),vocabularyCapture:vocabularyCaptureStatus()};
 const blob=new Blob([JSON.stringify(report,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");
 a.download="translation-coverage-"+lang+".json";a.href=url;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function openVocabularyPackControls(){
 if(document.getElementById("vnv-public-pack-dialog"))return;
 const dialog=document.createElement("dialog");dialog.id="vnv-public-pack-dialog";dialog.setAttribute("data-i18n-ignore","");dialog.setAttribute("aria-label","Public vocabulary packs");
 dialog.style.cssText="max-width:min(440px,90vw);padding:20px;border:1px solid #928674;border-radius:7px;background:#fff8e9;color:#252b2b;font:16px/1.5 system-ui";
 const heading=document.createElement("h2");heading.textContent="Public vocabulary packs";heading.style.cssText="font-size:20px;margin:0 0 10px";
 const note=document.createElement("p");note.textContent="Export eligible public draft pairs, or import a pack for this session only. Imported pairs are not approved or automatically stored.";
 const status=document.createElement("p");status.setAttribute("role","status");
 const button=(label,action)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="background:#252b2b;color:#fff8e9;border:0;border-radius:7px;padding:8px 12px;margin:4px;font:inherit";b.addEventListener("click",action);return b};
 const input=document.createElement("input");input.type="file";input.accept=".json,application/json";input.setAttribute("aria-label","Import public vocabulary JSON");
 input.addEventListener("change",async()=>{try{const file=input.files?.[0];if(!file)return;if(file.size>8*1024*1024)throw Error("Pack exceeds 8 MiB");const result=importPublicVocabularyPack(JSON.parse(await file.text()));status.textContent=result.ok?result.entries+" session entries · "+result.conflicts+" withheld conflicts":result.reason;}catch{status.textContent="Invalid or unreadable vocabulary pack."}finally{input.value=""}});
 const download=button("Export pack",()=>{const pack=publicVocabularyPack();const blob=new Blob([JSON.stringify(pack,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="vnv-public-phrase-pack.json";dialog.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent=pack.entries.length+" draft pairs exported."});
 const close=button("Close",()=>dialog.close());
 dialog.append(heading,note,download,input,status,close);document.body.append(dialog);dialog.addEventListener("close",()=>dialog.remove(),{once:true});dialog.showModal();
}
function addCoverageControl(wrap){
 const progress=document.createElement("span");progress.dataset.vnvCoverage="1";progress.setAttribute("role","status");progress.setAttribute("data-i18n-ignore","");progress.style.cssText="font-size:11px;line-height:1.4;color:#544f42;white-space:normal;max-width:165px";
 const btn=document.createElement("button");btn.type="button";btn.textContent=(CONTROL_LABELS[lang]||CONTROL_LABELS.en)[0];btn.className="vnv-translate-complete";
 btn.title="Complete missing public-page translations on this device when possible; online service only after consent";btn.setAttribute("data-i18n-ignore","");
 btn.addEventListener("click",completeMissingTranslations);
 const audit=document.createElement("button");audit.type="button";
 audit.textContent=(CONTROL_LABELS[lang]||CONTROL_LABELS.en)[1];audit.className="vnv-translation-audit";
 audit.setAttribute("data-i18n-ignore","");
 audit.title="Export missing visible public page phrases as JSON";
 audit.addEventListener("click",exportTranslationAudit);
 if(OFFLINE_ONLY){btn.title="Translate using an installed on-device browser model only";btn.textContent="On-device translation"}
 if(CURATED_ONLY)btn.hidden=true;
 const packs=document.createElement("button");packs.type="button";packs.className="vnv-translation-audit vnv-pack-control";packs.textContent="Packs";packs.setAttribute("data-i18n-ignore","");packs.setAttribute("aria-label","Public vocabulary packs");packs.addEventListener("click",openVocabularyPackControls);
 wrap.append(progress,btn,audit,packs);
}
async function localTranslator(target){
 const api=window.Translator;
 if(!api||typeof api.create!=="function")return null;
 let result;try{result=typeof api.availability==="function"?await api.availability({sourceLanguage:"en",targetLanguage:target}):"available"}catch{return null}
 if(result==="unavailable")return null;
 try{return await api.create({sourceLanguage:"en",targetLanguage:target})}catch{return null}
}
async function onlineTranslate(src,target,allowed=()=>true){
 if(!allowed())throw Error("Translation cancelled");
 if(src.length>410){
  const words=src.split(/\s+/u),pieces=[],parts=[];let part="";
  for(const word of words){
   if((part+" "+word).length>380&&part){pieces.push(part);part=word}else part+=(part?" ":"")+word;
  }
  if(part)pieces.push(part);
  for(const piece of pieces){if(piece.length>410)throw Error("Public phrase contains an oversized token");parts.push(await onlineTranslate(piece,target,allowed));}
  return parts.join(" ");
 }
 const bytes=new TextEncoder().encode(src).length;
 if(!await reserveRainBudget(bytes,allowed)){providerMetrics.budgetBlocked++;throw Error("Local MyMemory budget unavailable or exhausted")}
 if(!allowed())throw Error("Translation cancelled");
 providerMetrics.myMemoryRequests++;
 const query=new URL("https://api.mymemory.translated.net/get");
 query.searchParams.set("q",src);query.searchParams.set("langpair","en|"+target);
 if(!allowed())throw Error("Translation cancelled");
 const response=await fetch(query.href,{method:"GET",credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store"});
 if(!response.ok)throw Error("Translation service unavailable");
 const payload=await response.json();
 const txt=String(payload?.responseData?.translatedText||"").trim();
 if(!txt||Number(payload.responseStatus||200)>=400)throw Error("Translation service rejected request");
 const holder=document.createElement("textarea");holder.innerHTML=txt;return holder.value;
}
function updateProgress(msg){for(const el of document.querySelectorAll("[data-vnv-coverage]"))el.textContent=msg}
async function completeMissingTranslations(options={}){
 const requestedLanguage=lang;
 await activateSovereignResources();
 if(lang!==requestedLanguage)return;
 if(lang==="en"||translationBusy||CURATED_ONLY)return;
 const target=lang,generation=translationGeneration;translationBusy=true;translationStop=false;
 document.querySelectorAll(".vnv-translate-complete").forEach(b=>{b.disabled=true;b.textContent=(CONTROL_LABELS[lang]||CONTROL_LABELS.en)[2]});
 try{
  const originals=new Map();const add=(text,el,key,node=null)=>{if((node?eligibleTextDisplay(node,text):eligibleDisplaySource(el,text,key))&&shouldTranslateText(text)&&!sensitiveCandidate(text)&&text.length<=4000&&!translate(text,true)){const items=originals.get(text)||[];items.push({el,key,node});originals.set(text,items)}};const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode())){
   if(!node.parentElement||ignored(node.parentElement)||node.parentElement.closest("#adminGate,form,[data-private],[data-learner],[data-student],[data-account],[data-i18n-no-online]"))continue;
   const text=normalize(original.get(node)??node.nodeValue);
   add(text,node.parentElement,"text",node);
  }
  for(const el of document.querySelectorAll("[placeholder],[aria-label],[title],[alt]")){
   if(ignored(el)||el.closest("#adminGate,form,[data-private],[data-learner],[data-student],[data-account],[data-i18n-no-online]"))continue;
   const attrs=attributeBase.get(el)||{};
   for(const key of ["placeholder","aria-label","title","alt"]){
    const text=normalize(attrs[key]??el.getAttribute(key)??"");
    add(text,el,key);
   }
  }
  const remaining=[...originals.keys()];if(!remaining.length){updateProgress("No eligible untranslated static public phrases on this page.");return}
  let done=0,failed=0,machine=null,machineChecked=false;
  const active=()=>target===lang&&!translationStop&&generation===translationGeneration;
  const valid=(value,text)=>typeof value==="string"&&value.trim()&&normalize(value)!==text&&!sensitiveCandidate(value)&&value.length<=4000;
  let allowOnline=!OFFLINE_ONLY&&getConsent()==="yes";
  const interactive=options?.interactive!==false;
  const browser=async(text,stillPublic)=>{
   if(!machineChecked){machineChecked=true;machine=await localTranslator(target);}
   if(!machine||!active()||!stillPublic())return null;
   providerMetrics.browserAttempts++;
   try{const value=await machine.translate(text);return valid(value,text)?value:null}catch{return null}
  };
  const remote=async(text,stillPublic)=>{
   if(!allowOnline||!active()||!stillPublic()||getConsent()!=="yes")return null;
   try{const value=await onlineTranslate(text,target,()=>active()&&stillPublic()&&getConsent()==="yes");return valid(value,text)?value:null}catch{return null}
   finally{await new Promise(r=>setTimeout(r,260))}
  };
  try{
   for(const text of remaining){
    if(!active())break;
    const stillPublic=()=>originals.get(text).some(({el,key,node})=>node?(eligibleTextDisplay(node,text)&&normalize(node.nodeValue)===text):(eligibleDisplaySource(el,text,key)&&normalize(el.getAttribute(key))===text));
    if(!stillPublic()||translate(text,true))continue;
    let value=null,provider=null;
    // Local lookup first, then Chrome, then consented and budgeted MyMemory.
    if(active()&&stillPublic()){value=await browser(text,stillPublic);if(value)provider="browser-translator";}
    if(!value&&active()&&stillPublic()&&allowOnline){value=await remote(text,stillPublic);if(value)provider="mymemory";}
    if(!value&&active()&&stillPublic()&&!OFFLINE_ONLY&&!allowOnline&&interactive&&getConsent()!=="no"){
     allowOnline=requestOnlineConsent();
     if(allowOnline){value=await remote(text,stillPublic);if(value)provider="mymemory";}
    }
    if(!active())break;
    if(!stillPublic())continue;
    if(value){
     // Only fresh provider output from explicitly authorized, initially captured static
     // section text can enter the optional reservoir. Display eligibility alone is insufficient.
     const reservoir=window.VNVRainReservoir,policy=window.VNV_RAIN_REUSE_POLICY;
     const approved=()=>active()&&originals.get(text).some(({node})=>{
      if(!node||normalize(node.nodeValue)!==text||!eligibleSectionSource(node,text))return false;
      const record=sectionSources.get(node);
      return record?.rainAuthorized===true&&record.root.getAttribute("data-i18n-conserve")==="public"&&!node.parentElement.closest("[data-i18n-conserve='exclude']");
     });
     if(reservoir&&policy&&approved()){
      try{await reservoir.conserve({source:text,translation:normalize(value),from:"en",to:target,provider,release:RELEASE,authorized:true,sourceType:"audited-static-public-text"},policy,approved)}catch{}
     }
     if(!active()||!stillPublic())continue;
     cacheTranslation(text,target,value.trim(),provider);if(provider==="mymemory")providerMetrics.myMemorySuccess++;else providerMetrics.browserSuccess++;
    }
    else{failed++;providerMetrics.failedPhrases++;}
    done++;if(done%3===0||done===remaining.length){translateTree(document.body);updateProgress(`${done}/${remaining.length} checked · ${failed} unavailable`)}
   }
  }finally{if(machine&&typeof machine.destroy==="function")try{machine.destroy()}catch{}}
  translateTree(document.body);translatePageTitle();updateCoverage();
  if(failed)updateProgress(`${coverage().translated}/${coverage().total} available · ${failed} automated translations unavailable · ${providerMetrics.budgetBlocked} budget blocks`);
 }finally{translationBusy=false;document.querySelectorAll(".vnv-translate-complete").forEach(b=>{b.disabled=false;b.textContent=(CONTROL_LABELS[lang]||CONTROL_LABELS.en)[0]})}
}
const normalize=s=>String(s).replace(/\s+/g," ").trim();
function readPref(){try{return localStorage.getItem(KEY)}catch{return null}}
function storePref(v){try{localStorage.setItem(KEY,v)}catch{}}
const params=new URLSearchParams(location.search);
const urlLang=params.get(PARAM);
let lang=CODES.includes(urlLang)?urlLang:(CODES.includes(readPref())?readPref():"en");
if(urlLang&&CODES.includes(urlLang))storePref(lang);
function translate(s,allowDraft=false){
 const source=normalize(s),idx=CODES.indexOf(lang);
 if(idx===0)return source;
 // Reuse the canonical sovereign Interlingual library. A genuinely reviewed
 // browser-local pair outranks public draft interface translations.
 const sovereign=window.KhaemenesSovereignTranslate?.lookupLocal?.({from:"en",to:lang,text:source});
 if(sovereign?.verified===true&&sovereign.translation)return sovereign.translation;
 if(PAGE_PACK[source]?.[lang])return PAGE_PACK[source][lang];
 if(EXPANDED_PHRASES[source]?.[lang])return EXPANDED_PHRASES[source][lang];
 const row=MAP.get(source);
 if(row&&idx<7&&row[idx])return row[idx];
 if(idx>=7&&EXTENDED[source]?.[idx-7])return EXTENDED[source][idx-7];
 if(TITLE_TRANSLATIONS[source]?.[lang])return TITLE_TRANSLATIONS[source][lang];
 if(EXPANDED_PHRASES[source]?.[lang])return EXPANDED_PHRASES[source][lang];
 if(REVIEWED_PUBLIC_COPY[source]?.[lang])return REVIEWED_PUBLIC_COPY[source][lang];
 if(lang!=="en"){
  const match=source.match(/^Open (.+)$/);
  if(match&&EXPANDED_PHRASES.Open?.[lang])return EXPANDED_PHRASES.Open[lang]+" "+(translate(match[1])||match[1]);
 }
 if(!allowDraft||CURATED_ONLY)return null;
 return sourceDictionaryDraft(source,sovereign)||retainedPublicDraft(source)||cachedTranslation(source,lang)||importedPublicDraft(source)||legacyPublicDraft(source)||null;
}
function ignored(el){
 return !!(el&&el.closest("script,style,noscript,svg,math,code,pre,textarea,select,option,form,[lang]:not(html):not([lang=en]),[contenteditable],#adminGate,[data-private],[data-student],[data-learner],[data-i18n-ignore],[data-account],[data-i18n-no-online],[data-vnv-no-dictionary],[data-i18n-section='protected'],[autocomplete],dialog,[role='dialog'],.world-ribbon,.phrase-main,.phrase-translation,.phrase-language"));
}
function textTranslate(n){
 const parent=n.parentElement;
 if(!parent||ignored(parent))return;
 let base=original.get(n);
 if(base===undefined||n.nodeValue!==lastRendered.get(n)){base=n.nodeValue;original.set(n,base)}
 const phrase=normalize(base);if(!phrase)return;
 const replacement=translate(phrase,eligibleTextDisplay(n,phrase));
 const value=lang==="en"||!replacement?base:base.match(/^\s*/)[0]+replacement+base.match(/\s*$/)[0];
 if(replacement&&lang!=="en"&&replacement!==phrase)rememberPagePair(phrase,replacement,parent);
 if(n.nodeValue!==value)n.nodeValue=value;
 lastRendered.set(n,value);
}
function attrsTranslate(el){
 if(ignored(el))return;
 let base=attributeBase.get(el),recent=lastAttrs.get(el);
 if(!base){base={};recent={};attributeBase.set(el,base);lastAttrs.set(el,recent)}
 for(const key of ["placeholder","aria-label","title","alt"]){
  const current=el.getAttribute(key);if(current===null)continue;
  if(!(key in base)||current!==recent[key])base[key]=current;
  const replacement=translate(base[key],eligibleDisplaySource(el,base[key],key)),next=replacement||base[key];
  if(replacement&&lang!=="en"&&replacement!==normalize(base[key]))rememberPagePair(base[key],replacement,el,key);
  if(current!==next)el.setAttribute(key,next);
  recent[key]=next;
 }
}
function translatePageTitle(){
 const current=document.title;
 if(current!==titleState.rendered&&current!==titleState.source)titleState.source=current;
 const replacement=translate(titleState.source),next=replacement||titleState.source;
 if(current!==next)document.title=next;
 titleState.rendered=next;
}
function translateTree(root){
 if(root.nodeType===Node.TEXT_NODE){textTranslate(root);return}
 if(root.nodeType!==Node.ELEMENT_NODE&&root.nodeType!==Node.DOCUMENT_NODE)return;
 if(root.nodeType===Node.ELEMENT_NODE){if(ignored(root))return;attrsTranslate(root)}
 const tree=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
 let node;
 while((node=tree.nextNode())){
  if(node.nodeType===Node.TEXT_NODE)textTranslate(node);
  else if(!ignored(node))attrsTranslate(node);
 }
}
const styles=document.createElement("style");
styles.textContent=`
#vnv-language-actions{display:flex;justify-self:end;align-items:center;justify-content:flex-end;gap:8px;min-width:0}
.vnv-language-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;justify-self:end;min-width:0}
.vnv-language-actions .menu-button{flex:0 0 40px}
#vnv-language-switch-drawer{display:flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;margin:10px auto 16px;max-width:100%;padding:8px;border:1px solid rgba(87,74,48,.3);border-radius:7px;background:#fffdf8;color:#162b24;font:400 12px/1.4 Arial,sans-serif}
#vnv-language-switch-drawer select{max-width:175px;min-width:112px;padding:7px 9px;border:1px solid #a89a79;border-radius:7px;background:#fff;color:#17211d;font:inherit}
#vnv-language-switch-drawer label{white-space:nowrap}
body > #vnv-language-switch{display:flex;width:max-content;max-width:calc(100% - 24px);margin:10px auto;min-height:45px}
#vnv-language-switch{display:inline-flex;align-items:center;justify-content:center;gap:7px;flex-wrap:wrap;padding:7px 10px;margin:7px;border:1px solid rgba(87,74,48,.3);border-radius:7px;background:#fffdf8;color:#162b24;font:400 12px/1.4 "Brandon Grotesque","Avenir Next",Arial,sans-serif;text-align:center;max-width:100%;position:relative;z-index:1550}
#vnv-language-switch label{font-weight:400;white-space:nowrap}
#vnv-language-select{appearance:auto;max-width:175px;min-width:112px;padding:7px 9px;border:1px solid #a89a79;border-radius:7px;background:#fff;color:#17211d;font:inherit}
#vnv-language-select:focus-visible{outline:3px solid #b48b45;outline-offset:2px}
html[dir="rtl"] #vnv-language-switch,html[dir="rtl"] #vnv-language-switch-drawer{direction:rtl}
.vnv-translate-complete,.vnv-translation-audit{padding:6px 9px;border:1px solid #a89a79;border-radius:7px;background:#f5f0e4;color:#14261c;cursor:pointer;font:inherit;font-size:11px}.vnv-translate-complete:disabled{opacity:.6;cursor:wait}
/* Compact parchment language rail, preserving all translation functions. */
#vnv-language-switch{
  gap:6px;padding:6px 10px;margin:7px auto;
  border-color:rgba(87,74,48,.18);background:rgba(255,253,248,.88);
  box-shadow:0 2px 12px rgba(40,45,35,.045);
  font-size:11px;line-height:1.35;
}
body > #vnv-language-switch{
  min-height:40px;width:fit-content;max-width:calc(100% - 20px);
  margin:8px auto 10px;
}
#vnv-language-select{
  min-height:40px;min-width:104px;max-width:155px;
  padding:5px 8px;border-color:rgba(87,74,48,.26);background:#fffdf9;
}
#vnv-language-switch .vnv-translate-complete,
#vnv-language-switch .vnv-translation-audit{
  min-height:40px;padding:6px 9px;
  border-color:rgba(87,74,48,.2);background:#f5f0e6;font-size:10px;
}
@media(max-width:480px){
  #vnv-language-switch{gap:5px;padding:6px;justify-content:center}
  #vnv-language-switch label{font-size:10px}
}
/* Canonical charcoal translation rail. Preserve selectors and translation controls. */
#vnv-language-switch,
#vnv-language-switch-drawer{
  background:#243038;
  color:#fff8e9;
  border:1px solid #b48b45;
  box-shadow:0 2px 12px rgba(20,28,24,.14);
}
#vnv-language-switch label,
#vnv-language-switch-drawer label{
  color:#fff8e9;
  -webkit-text-fill-color:#fff8e9;
}
#vnv-language-switch #vnv-language-select,
#vnv-language-switch-drawer #vnv-language-select-drawer{
  background:#fff8e9;
  color:#243038;
  -webkit-text-fill-color:#243038;
  border-color:#b48b45;
}
#vnv-language-switch .vnv-translate-complete,
#vnv-language-switch .vnv-translation-audit,
#vnv-language-switch-drawer .vnv-translate-complete,
#vnv-language-switch-drawer .vnv-translation-audit{
  background:#fff8e9;
  color:#243038;
  -webkit-text-fill-color:#243038;
  border-color:#b48b45;
}
#vnv-language-switch :is(select,button):focus-visible,
#vnv-language-switch-drawer :is(select,button):focus-visible{
  outline:3px solid #e3c389;
  outline-offset:2px;
}
/* Full-width charcoal language band beneath the VNV gateway header. */
#vnv-language-rail{
  box-sizing:border-box;
  width:100%;
  padding:7px 16px 8px;
  background:#243038;
  border-bottom:1px solid #b48b45;
}
#vnv-language-rail #vnv-language-switch{
  display:flex;
  width:fit-content;
  max-width:100%;
  min-height:36px;
  gap:8px;
  margin:0 auto;
  padding:0;
  border:0;
  border-radius:7px;
  box-shadow:none;
  background:transparent;
  color:#fff8e9;
  font-size:16px;
}
#vnv-language-rail #vnv-language-switch label{
  font-size:16px;
  color:#fff8e9;
  -webkit-text-fill-color:#fff8e9;
}
#vnv-language-rail #vnv-language-select,
#vnv-language-rail .vnv-translate-complete,
#vnv-language-rail .vnv-translation-audit{
  box-sizing:border-box;
  min-height:36px;
  height:auto;
  padding:6px 11px;
  border:1px solid #b48b45;
  border-radius:7px;
  font-size:16px;
  line-height:1.3;
  font-weight:400;
  background:#fff8e9;
  color:#243038;
  -webkit-text-fill-color:#243038;
}
#vnv-language-rail #vnv-language-switch [data-vnv-coverage]{
  font-size:13px!important;
  color:#fff8e9!important;
  -webkit-text-fill-color:#fff8e9!important;
}
@media(max-width:650px){
  #vnv-language-rail{padding:8px 12px;}
  #vnv-language-rail #vnv-language-switch{width:100%;justify-content:center;gap:7px;flex-wrap:wrap;}
  #vnv-language-rail #vnv-language-select,
  #vnv-language-rail .vnv-translate-complete,
  #vnv-language-rail .vnv-translation-audit{min-height:38px;}
}
/* Crisp cream translator controls, scoped to the full-width gateway band. */
#vnv-language-rail #vnv-language-switch .vnv-translate-complete,
#vnv-language-rail #vnv-language-switch .vnv-translation-audit,
#vnv-language-rail #vnv-language-switch #vnv-language-select{
  background-color:#fffaf0;
  background-image:none;
  color:#243038;
  -webkit-text-fill-color:#243038;
  border:1px solid #cab58c;
  border-radius:7px;
  min-height:38px;
  padding:7px 13px;
  font:400 16px/1.35 "Brandon Grotesque",Nunito,Arial,sans-serif;
  letter-spacing:.005em;
  box-shadow:0 1px 2px rgba(0,0,0,.12);
  transition:background-color .15s ease,border-color .15s ease;
}
#vnv-language-rail #vnv-language-switch :is(.vnv-translate-complete,.vnv-translation-audit):hover{
  background-color:#f3e6d0;
  border-color:#b48b45;
}
#vnv-language-rail #vnv-language-switch :is(.vnv-translate-complete,.vnv-translation-audit):disabled{
  opacity:.7;
  cursor:wait;
}
#vnv-language-switch-drawer :is(.vnv-translate-complete,.vnv-translation-audit),
#vnv-language-switch-drawer #vnv-language-select-drawer{
  background-color:#fffaf0;
  color:#243038;
  -webkit-text-fill-color:#243038;
  border:1px solid #cab58c;
  border-radius:7px;
  font:400 16px/1.35 "Brandon Grotesque",Nunito,Arial,sans-serif;
}
/* Refined 2026-11-21: one elegant edge-to-edge charcoal translator bar.
   Presentation only: all translation, review, consent and export controls remain intact. */
#vnv-language-rail{
  width:100%;
  max-width:none;
  min-height:25px;
  padding:2px clamp(8px,2vw,18px);
  background:#252b2b;
  border-top:1px solid rgba(255,248,233,.12);
  border-bottom:1px solid #b48b45;
}
#vnv-language-rail #vnv-language-switch{
  display:flex;
  flex-flow:row nowrap;
  align-items:center;
  justify-content:center;
  gap:7px;
  width:max-content;
  max-width:100%;
  min-height:21px;
  margin:0 auto;
  padding:0;
  background:transparent;
  border:0;
  box-shadow:none;
  font:400 16px/1.25 "Brandon Grotesque",Nunito,Arial,sans-serif;
}
#vnv-language-rail #vnv-language-switch label{
  flex:0 0 auto;
  font:400 16px/1.25 "Brandon Grotesque",Nunito,Arial,sans-serif;
  white-space:nowrap;
}
#vnv-language-rail #vnv-language-switch :is(#vnv-language-select,.vnv-translate-complete,.vnv-translation-audit){
  flex:0 0 auto;
  width:auto;
  min-width:110px;
  max-width:200px;
  min-height:21px;
  height:21px;
  margin:0;
  padding:0 9px;
  border:1px solid #d1c1a3;
  border-radius:7px;
  background:#fff8e9;
  color:#252b2b;
  -webkit-text-fill-color:#252b2b;
  font:400 16px/1.25 "Brandon Grotesque",Nunito,Arial,sans-serif;
  text-align:center;
  white-space:nowrap;
  box-shadow:none;
}
#vnv-language-rail #vnv-language-switch [data-vnv-coverage]{
  flex:0 0 auto;
  font:400 16px/1.25 "Brandon Grotesque",Nunito,Arial,sans-serif!important;
  white-space:nowrap;
}
@media(max-width:760px){
  #vnv-language-rail{
    overflow-x:auto;
    overscroll-behavior-x:contain;
    -webkit-overflow-scrolling:touch;
    padding:2px 8px;
  }
  #vnv-language-rail #vnv-language-switch{
    flex-wrap:nowrap;
    justify-content:flex-start;
    width:max-content;
    max-width:none;
    margin:0 auto;
    gap:6px;
  }
  #vnv-language-rail #vnv-language-switch :is(#vnv-language-select,.vnv-translate-complete,.vnv-translation-audit){
    min-height:21px;
    height:21px;
  }
}
@media(prefers-reduced-motion:reduce){
  #vnv-language-rail #vnv-language-switch :is(.vnv-translate-complete,.vnv-translation-audit){transition:none}
}
html[dir="rtl"] .ecosystem-category-grid,html[dir="rtl"] .quick-grid,html[dir="rtl"] .school-grid{direction:ltr}
html[dir="rtl"] .ecosystem-category-grid > *,html[dir="rtl"] .quick-grid > *,html[dir="rtl"] .school-grid > *{direction:rtl}
@media(max-width:480px){#vnv-language-switch{margin:6px auto}#vnv-language-select{min-width:106px}}

/* Universal compact single-line translator, including standalone page mounts.
   Do not reduce typography to make the controls fit. On narrow devices the
   rail scrolls horizontally; it never grows a second row. */
html:root body #vnv-language-rail{
 box-sizing:border-box!important;width:100%!important;max-width:100%!important;
 padding:0 8px!important;margin:0!important;min-height:0!important;
 background:#292827!important;border:0!important;
}
html:root body #vnv-language-switch,
html:root body #vnv-language-rail #vnv-language-switch,
html:root body #vnv-language-switch-drawer{
 box-sizing:border-box!important;display:flex!important;flex-flow:row nowrap!important;
 align-items:center!important;justify-content:safe center!important;
 gap:6px!important;width:max-content!important;max-width:calc(100% - 16px)!important;
 min-width:0!important;min-height:0!important;height:auto!important;
 margin:4px auto!important;padding:3px 7px!important;
 overflow-x:auto!important;overflow-y:hidden!important;overscroll-behavior-x:contain;
 -webkit-overflow-scrolling:touch;background:#292827!important;color:#f8f0df!important;
 border:1px solid #b48b45!important;border-radius:7px!important;box-shadow:none!important;
 font:400 16px/1.25 Nunito,"Brandon Grotesque",Arial,sans-serif!important;
 scrollbar-width:thin;scrollbar-color:#b48b45 #292827;
}
html:root body #vnv-language-rail #vnv-language-switch{margin:0 auto!important;border-color:transparent!important;max-width:100%!important}
html:root body :is(#vnv-language-switch,#vnv-language-switch-drawer) > :is(label,span,select,button){
 flex:0 0 auto!important;white-space:nowrap!important;max-width:none!important;
 font:400 16px/1.25 Nunito,"Brandon Grotesque",Arial,sans-serif!important;
 letter-spacing:0!important;margin:0!important;
}
html:root body :is(#vnv-language-switch,#vnv-language-switch-drawer) > :is(label,[data-vnv-coverage]){
 color:#f8f0df!important;-webkit-text-fill-color:#f8f0df!important;
}
html:root body :is(#vnv-language-switch,#vnv-language-switch-drawer) > :is(select,button){
 box-sizing:border-box!important;width:auto!important;min-width:0!important;
 min-height:30px!important;height:30px!important;padding:2px 9px!important;
 border:1px solid #cdbfa8!important;border-radius:7px!important;
 background:#f8f0df!important;color:#292827!important;-webkit-text-fill-color:#292827!important;
 box-shadow:none!important;text-transform:none!important;
}
html:root body :is(#vnv-language-switch,#vnv-language-switch-drawer) > select{min-width:100px!important;max-width:160px!important}
html:root body :is(#vnv-language-switch,#vnv-language-switch-drawer) > :is(select,button):focus-visible{outline:2px solid #d8b66b!important;outline-offset:-2px!important}
@media(max-width:760px){
 html:root body :is(#vnv-language-switch,#vnv-language-switch-drawer),
 html:root body #vnv-language-rail #vnv-language-switch{justify-content:flex-start!important}
}

/* Canonical header slot: keep the existing selector and all its event handlers. */
html:root body [data-vnv-language-slot]{min-width:0;max-width:100%;width:max-content;height:33px;box-sizing:border-box;justify-self:center;overflow:hidden}
html:root body [data-vnv-language-slot] #vnv-language-switch{height:33px!important;min-height:33px!important;max-height:33px!important;max-width:100%!important;margin:0!important;padding:2px 4px!important;gap:4px!important;position:static!important;overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none;justify-content:safe center!important}
html:root body [data-vnv-language-slot] #vnv-language-switch::-webkit-scrollbar{display:none}
html:root body [data-vnv-language-slot] #vnv-language-switch > :is(select,button){height:27px!important;min-height:27px!important;max-height:27px!important;padding:1px 6px!important;line-height:1.15!important}
html:root body [data-vnv-language-slot] #vnv-language-switch > label{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)}
@media(max-width:1000px){html:root body [data-vnv-language-slot]{width:100%;max-width:max-content}html:root body [data-vnv-language-slot] #vnv-language-switch{justify-content:flex-start!important}}
`;
document.head.append(styles);
function mountHeaderSelector(){const slot=document.querySelector("[data-vnv-language-slot]"),wrap=document.getElementById("vnv-language-switch");if(!slot||!wrap)return false;if(wrap.parentElement!==slot){const previous=wrap.parentElement;slot.append(wrap);if(previous?.id==="vnv-language-rail"&&!previous.children.length)previous.remove()}return true}
document.addEventListener("vnv:header-ready",mountHeaderSelector);
function makeSelector(){
 if(document.getElementById("vnv-language-switch")){mountHeaderSelector();return}
 const wrap=document.createElement("div");wrap.id="vnv-language-switch";wrap.setAttribute("data-i18n-ignore","");
 const label=document.createElement("label");label.htmlFor="vnv-language-select";
 const select=document.createElement("select");select.id="vnv-language-select";
 select.setAttribute("aria-label","Choose interface language");
 for(const c of CODES){const opt=document.createElement("option");opt.value=c;opt.textContent=META[c][0];select.append(opt)}
 select.value=lang;wrap.append(label,select);addCoverageControl(wrap);
 let target;
 if(document.querySelector("[data-vnv-language-slot]")){document.querySelector("[data-vnv-language-slot]").append(wrap);}
 else if(document.querySelector(".site-header .header-inner")){
  const main=document.querySelector("main");
  if(main){
   let rail=document.getElementById("vnv-language-rail");
   if(!rail){rail=document.createElement("div");rail.id="vnv-language-rail";rail.setAttribute("role","group");rail.setAttribute("aria-label","Page translation tools");main.before(rail)}
   rail.append(wrap);
  }else document.body.append(wrap);
  const drawer=document.getElementById("menuDrawer");
  if(drawer){
   const mirror=wrap.cloneNode(true);
   mirror.id="vnv-language-switch-drawer";
   mirror.querySelector("label").htmlFor="vnv-language-select-drawer";
   const mirrorSelect=mirror.querySelector("select");
   mirrorSelect.id="vnv-language-select-drawer";
   const heading=drawer.querySelector(".drawer-top");
   if(heading)heading.after(mirror);else drawer.prepend(mirror);
   mirrorSelect.addEventListener("change",()=>setLanguage(mirrorSelect.value,true));
   const mirrorButton=mirror.querySelector(".vnv-translate-complete");
   if(mirrorButton)mirrorButton.addEventListener("click",completeMissingTranslations);
   const auditButton=mirror.querySelector(".vnv-translation-audit:not(.vnv-pack-control)");
   const packButton=mirror.querySelector(".vnv-pack-control");
   if(packButton)packButton.addEventListener("click",openVocabularyPackControls);
   if(auditButton)auditButton.addEventListener("click",exportTranslationAudit);
  }
 }else if(document.querySelector(".header-main-inner")){
  const main=document.querySelector("main");if(main)main.before(wrap);else document.body.append(wrap);
 }else if(document.querySelector(".ribbon")){
  const main=document.querySelector("main");
  if(main)main.before(wrap);else{target=document.querySelector(".ribbon");target.after(wrap)}
 }else{
  const main=document.querySelector("main");
  if(main)main.before(wrap);else document.body.prepend(wrap);
 }
 select.addEventListener("change",()=>setLanguage(select.value,true));
 updateLabel();
}
function updateLabel(){
 document.querySelectorAll('#vnv-language-switch label,#vnv-language-switch-drawer label').forEach(lab=>lab.textContent=META[lang][1]+":");
 for(const name of ["vnv-language-select","vnv-language-select-drawer"]){const sel=document.getElementById(name);if(sel)sel.value=lang;}
 const control=CONTROL_LABELS[lang]||CONTROL_LABELS.en;
 document.querySelectorAll(".vnv-translate-complete").forEach(b=>{if(!translationBusy)b.textContent=OFFLINE_ONLY?"On-device translation":control[0]});
 document.querySelectorAll(".vnv-translation-audit:not(.vnv-pack-control)").forEach(b=>b.textContent=control[1]);
}
async function completeWithInstalledModel(selected,interactive=false){
 await activateSovereignResources();
 if(lang!==selected)return;
 if(selected==="en"||!coverage().missing||CURATED_ONLY)return;
 const generation=translationGeneration;
 let available=false;
 try{
  if(window.Translator?.availability){
   const state=await window.Translator.availability({sourceLanguage:"en",targetLanguage:selected});
   available=state==="available"||(interactive&&["downloadable","downloading"].includes(state));
  }
 }catch{}
 if(lang!==selected||generation!==translationGeneration)return;
 if(available){completeMissingTranslations({interactive});return}
 if(OFFLINE_ONLY)return;
 if(getConsent()==="yes"){completeMissingTranslations({interactive:false});return}
 if(interactive&&getConsent()!=="no"&&requestOnlineConsent()){completeMissingTranslations({interactive:false})}
}
function setLanguage(next,interactive=false){
 if(!CODES.includes(next))return;
 translationGeneration++;lang=next;storePref(lang);
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 translationStop=true;
 updateLabel();translateTree(document.body);translatePageTitle();updateCoverage();
 completeWithInstalledModel(lang,interactive);
 document.dispatchEvent(new CustomEvent("vnv:language-change",{detail:{language:lang}}));
}
function internalRoute(url){
 // Only first-party ecosystem hosts receive the interface preference.
 // Never append it to unrelated links, downloads, mail, or third-party sites.
 if(url.protocol!=="https:")return false;
 const host=url.hostname.toLowerCase();
 return host==="vervenveda.com"||host==="www.vervenveda.com"||
  host==="vervenveda.github.io"||host==="khaemenesacademy.github.io"||
  host==="artist1970.github.io";
}
document.addEventListener("click",event=>{
 const link=event.target.closest&&event.target.closest("a[href]");
 if(!link||lang==="en"||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const href=link.getAttribute("href");if(!href||href.startsWith("#"))return;
 let url;try{url=new URL(href,location.href)}catch{return}
 if(!internalRoute(url))return;
 url.searchParams.set(PARAM,lang);
 link.href=url.href;
},true);
// EF-TR03: first-party vocabulary activation, never sends page text.
let sovereignActivation=null;
let sovereignResourceStatus={state:"pending"};
function activateSovereignResources(){
 if(sovereignActivation)return sovereignActivation;
 sovereignActivation=(async()=>{
  try{
   let loader=window.KhaemenesTranslatorLoader;
   if(!loader?.ensure){
    if(OFFLINE_ONLY){sovereignResourceStatus={state:"offline-local-fallback"};return;}
    const src="https://vervenveda.com/Khaemenes_Linguistics.github.io/assets/khaemenes-translator-loader.js?v=1.1.2";
    await new Promise((resolve,reject)=>{
     const existing=[...document.scripts].find(s=>s.src&&new URL(s.src,location.href).pathname.endsWith("/assets/khaemenes-translator-loader.js"));
     const tag=existing||document.createElement("script");
     let timer;
     const finish=(error)=>{clearTimeout(timer);tag.removeEventListener("load",loaded);tag.removeEventListener("error",failed);error?reject(error):resolve()};
     const loaded=()=>finish(),failed=()=>finish(Error("loader unavailable"));
     tag.addEventListener("load",loaded,{once:true});tag.addEventListener("error",failed,{once:true});
     timer=setTimeout(failed,10000);
     if(!existing){tag.src=src;tag.async=true;document.head.append(tag);}
    });
    loader=window.KhaemenesTranslatorLoader;
   }
   if(!loader?.ensure)throw Error("loader unavailable");
   const report=await loader.ensure({full:true,upgradeLegacyCore:true});
   const complete=report?.canonicalCore===true&&report.mode==="complete"&&report.records?.length===7&&report.records.every(r=>["loaded","existing"].includes(r.state));
   sovereignResourceStatus={state:complete?"complete":"partial",version:report?.version||null,records:(report?.records||[]).map(({key,state})=>({key,state}))};
   if(complete)document.documentElement.dataset.vnvTranslatorAuthority="linguistics";
   translateTree(document.body);translatePageTitle();updateCoverage();
  }catch{sovereignResourceStatus={state:"local-fallback"};}
 })();
 return sovereignActivation;
}
function init(){
 capturePublicSources();
 captureDisplaySources();
 captureFormattedSources();
 captureSectionSources();
 makeSelector();
 setLanguage(lang);
 void activateSovereignResources();
 const highCourse=/\/Khaemenes_High\.github\.io\/courses\//i.test(location.pathname);
 if(highCourse){
  const refresh=()=>{translateTree(document.body);translatePageTitle();scheduleCoverage()};
  [120,480,1400,3200].forEach(ms=>setTimeout(refresh,ms));
  window.addEventListener("khaemenes-high-chrome-ready",refresh,{once:true});
  window.addEventListener("khaemenes-math-content-ready",refresh,{once:true});
  window.addEventListener("khaemenes-learning-continuation-ready",refresh,{once:true});
  window.addEventListener("pageshow",refresh,{once:true});
  return;
 }
 const observer=new MutationObserver(records=>{
  let changed=false;
  for(const record of records){
   const host=record.target.nodeType===Node.TEXT_NODE?record.target.parentElement:record.target;
   if(host?.closest?.("[data-i18n-ignore]"))continue;
   if(record.type==="childList"){
    for(const node of record.addedNodes){translateTree(node);changed=true}
   }else if(record.type==="characterData"){
    translateTree(record.target);changed=true;
   }else if(record.type==="attributes"){
    attrsTranslate(record.target);changed=true;
   }
  }
  if(changed)scheduleCoverage();
 });
 observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder","aria-label","title","alt"]});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
window.VNVLanguage=Object.freeze({release:RELEASE,registerRegistryDisplay,finishRegistryDisplay,sovereignResourceStatus:()=>({...sovereignResourceStatus}),getLanguage:()=>lang,setLanguage,availableLanguages:()=>CODES.slice(),coverage,refresh:()=>{translateTree(document.body);translatePageTitle();updateCoverage()},translateRemaining:completeMissingTranslations,exportAudit:exportTranslationAudit,vocabularyCaptureStatus,independenceMetrics,legacyRecoveryInventory,sectionCoverage,rainProviderStatus,publicVocabularyPack,importPublicVocabularyPack});
})();