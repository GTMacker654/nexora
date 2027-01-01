import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const store = {
  get(key, fallback) { try { const value = localStorage.getItem(`nexora_${key}`); return value ? JSON.parse(value) : fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`nexora_${key}`, JSON.stringify(value)); } catch {} }
};

const tools = [
  {id:'qr',name:'Générateur de QR code',desc:'Transformez un lien ou un texte en QR code.',category:'QR codes',icon:'▦',tag:'QR'},
  {id:'pdf-merge',name:'Fusionner des PDF',desc:'Assemblez plusieurs documents PDF en un seul.',category:'PDF',icon:'▤',tag:'PDF'},
  {id:'pdf-split',name:'Extraire une page PDF',desc:'Créez un PDF avec la page de votre choix.',category:'PDF',icon:'⇱',tag:'PDF'},
  {id:'pdf-info',name:'Informations PDF',desc:'Consultez les pages et les dimensions d’un PDF.',category:'PDF',icon:'ⓘ',tag:'PDF'},
  {id:'img-resize',name:'Redimensionner une image',desc:'Changez les dimensions d’une image facilement.',category:'Images',icon:'↗',tag:'IMAGE'},
  {id:'img-compress',name:'Compresser une image',desc:'Réduisez le poids d’une image dans le navigateur.',category:'Images',icon:'⇣',tag:'IMAGE'},
  {id:'img-convert',name:'Convertir une image',desc:'Exportez une image en PNG, JPEG ou WebP.',category:'Images',icon:'◫',tag:'IMAGE'},
  {id:'img-gray',name:'Noir et blanc',desc:'Appliquez un effet noir et blanc à une image.',category:'Images',icon:'◐',tag:'IMAGE'},
  {id:'text-count',name:'Compteur de texte',desc:'Comptez les mots, caractères et phrases.',category:'Texte',icon:'¶',tag:'TEXTE'},
  {id:'text-case',name:'Convertisseur de casse',desc:'Passez en majuscules, minuscules ou titre.',category:'Texte',icon:'Aa',tag:'TEXTE'},
  {id:'text-clean',name:'Nettoyer un texte',desc:'Supprimez les lignes vides et les doublons.',category:'Texte',icon:'≋',tag:'TEXTE'},
  {id:'lorem',name:'Texte Lorem Ipsum',desc:'Générez rapidement du faux texte.',category:'Texte',icon:'☷',tag:'TEXTE'},
  {id:'json',name:'Formateur JSON',desc:'Formatez et validez vos données JSON.',category:'Développeurs',icon:'{}',tag:'DEV'},
  {id:'base64',name:'Encodeur Base64',desc:'Encodez ou décodez une chaîne en Base64.',category:'Développeurs',icon:'⇄',tag:'DEV'},
  {id:'url',name:'Encodeur URL',desc:'Encodez ou décodez du texte pour une URL.',category:'Développeurs',icon:'🔗',tag:'DEV'},
  {id:'password',name:'Générateur de mots de passe',desc:'Créez un mot de passe aléatoire robuste.',category:'Générateurs',icon:'⚿',tag:'SÉCURITÉ'},
  {id:'random',name:'Nombre aléatoire',desc:'Tirez un nombre dans une plage définie.',category:'Générateurs',icon:'⚄',tag:'ALÉATOIRE'},
  {id:'dice',name:'Lancer de dés',desc:'Lancez un ou plusieurs dés virtuels.',category:'Générateurs',icon:'⚀',tag:'ALÉATOIRE'},
  {id:'coin',name:'Pile ou face',desc:'Laissez le hasard décider.',category:'Générateurs',icon:'◉',tag:'ALÉATOIRE'},
  {id:'calculator',name:'Calculatrice',desc:'Effectuez vos calculs dans une interface simple.',category:'Calculatrices',icon:'＋',tag:'CALCUL'},
  {id:'percent',name:'Calculateur de pourcentage',desc:'Calculez un pourcentage ou une évolution.',category:'Calculatrices',icon:'％',tag:'CALCUL'},
  {id:'units',name:'Convertisseur d’unités',desc:'Convertissez longueurs, masses et températures.',category:'Calculatrices',icon:'⇌',tag:'CONVERSION'},
  {id:'date',name:'Calculateur de dates',desc:'Calculez le nombre de jours entre deux dates.',category:'Productivité',icon:'▣',tag:'DATE'},
  {id:'pomodoro',name:'Minuteur Pomodoro',desc:'Alternez périodes de travail et pauses.',category:'Productivité',icon:'◷',tag:'TEMPS'},
  {id:'color',name:'Convertisseur de couleurs',desc:'Explorez une couleur et obtenez ses codes HEX/RGB.',category:'Développeurs',icon:'◒',tag:'DESIGN'},
  {id:'uuid',name:'Générateur UUID',desc:'Créez des identifiants uniques.',category:'Développeurs',icon:'⠿',tag:'DEV'},
  {id:'hash',name:'Générateur SHA-256',desc:'Calculez l’empreinte SHA-256 d’un texte.',category:'Développeurs',icon:'#',tag:'DEV'},
  {id:'regex',name:'Testeur Regex',desc:'Testez une expression régulière sur un texte.',category:'Développeurs',icon:'.*',tag:'DEV'},
  {id:'markdown',name:'Aperçu Markdown',desc:'Prévisualisez les bases du Markdown.',category:'Étudiants',icon:'M↓',tag:'ÉCRITURE'},
  {id:'gradient',name:'Générateur de dégradés CSS',desc:'Créez un dégradé et copiez son CSS.',category:'Développeurs',icon:'◩',tag:'CSS'}
];
const categories = ['Tous','QR codes','PDF','Images','Texte','Calculatrices','Générateurs','Développeurs','Étudiants','Productivité'];
const i18n = {
  fr:{nav_home:'Accueil',nav_tools:'Outils',nav_community:'Communauté',nav_favorites:'Favoris',sign_in:'Se connecter',hero_badge:'Votre boîte à outils numérique',hero_title:'Tout ce qu’il vous faut.<br><span>Au même endroit.</span>',hero_text:'Des outils pratiques, rapides et simples à utiliser. Pas de prise de tête, juste ce dont vous avez besoin.',search_placeholder:'Que souhaitez-vous faire ?',popular:'Populaires :',trust_fast:'Rapide et simple',trust_private:'Traitement local quand possible',trust_free:'Gratuit pour commencer',explore:'À DÉCOUVRIR',tools_title:'Les outils à portée de main',tools_subtitle:'Choisissez un outil et passez à l’action.',see_all:'Voir tous les outils',search_tool_placeholder:'Rechercher un outil…',nothing_found:'Aucun outil trouvé',try_other:'Essayez un autre mot-clé ou une autre catégorie.',reset_filters:'Réinitialiser les filtres'},
  en:{nav_home:'Home',nav_tools:'Tools',nav_community:'Community',nav_favorites:'Favorites',sign_in:'Sign in',hero_badge:'Your digital toolbox',hero_title:'Everything you need.<br><span>All in one place.</span>',hero_text:'Practical, fast and easy-to-use tools. No fuss, just what you need.',search_placeholder:'What would you like to do?',popular:'Popular:',trust_fast:'Fast and simple',trust_private:'Local processing when possible',trust_free:'Free to get started',explore:'DISCOVER',tools_title:'Your tools, one click away',tools_subtitle:'Choose a tool and get things done.',see_all:'See all tools',search_tool_placeholder:'Search for a tool…',nothing_found:'No tools found',try_other:'Try another keyword or category.',reset_filters:'Reset filters'},
  es:{nav_home:'Inicio',nav_tools:'Herramientas',nav_community:'Comunidad',nav_favorites:'Favoritos',sign_in:'Iniciar sesión',hero_badge:'Tu caja de herramientas digital',hero_title:'Todo lo que necesitas.<br><span>En un solo lugar.</span>',hero_text:'Herramientas prácticas, rápidas y fáciles de usar.',search_placeholder:'¿Qué quieres hacer?',popular:'Populares:',trust_fast:'Rápido y sencillo',trust_private:'Procesamiento local cuando es posible',trust_free:'Gratis para empezar',explore:'DESCUBRIR',tools_title:'Herramientas a tu alcance',tools_subtitle:'Elige una herramienta y empieza.',see_all:'Ver todas',search_tool_placeholder:'Buscar herramienta…',nothing_found:'No se encontraron herramientas',try_other:'Prueba otra palabra o categoría.',reset_filters:'Restablecer filtros'},
  de:{nav_home:'Startseite',nav_tools:'Werkzeuge',nav_community:'Community',nav_favorites:'Favoriten',sign_in:'Anmelden',hero_badge:'Dein digitaler Werkzeugkasten',hero_title:'Alles, was du brauchst.<br><span>An einem Ort.</span>',hero_text:'Praktische, schnelle und einfache Werkzeuge.',search_placeholder:'Was möchtest du tun?',popular:'Beliebt:',trust_fast:'Schnell und einfach',trust_private:'Lokale Verarbeitung, wenn möglich',trust_free:'Kostenlos starten',explore:'ENTDECKEN',tools_title:'Werkzeuge griffbereit',tools_subtitle:'Wähle ein Werkzeug und leg los.',see_all:'Alle Werkzeuge',search_tool_placeholder:'Werkzeug suchen…',nothing_found:'Keine Werkzeuge gefunden',try_other:'Probiere einen anderen Begriff.',reset_filters:'Filter zurücksetzen'},
  it:{nav_home:'Home',nav_tools:'Strumenti',nav_community:'Community',nav_favorites:'Preferiti',sign_in:'Accedi',hero_badge:'La tua cassetta degli attrezzi digitale',hero_title:'Tutto ciò che ti serve.<br><span>In un unico posto.</span>',hero_text:'Strumenti pratici, rapidi e facili da usare.',search_placeholder:'Cosa vuoi fare?',popular:'Popolari:',trust_fast:'Veloce e semplice',trust_private:'Elaborazione locale quando possibile',trust_free:'Gratis per iniziare',explore:'SCOPRI',tools_title:'Strumenti a portata di mano',tools_subtitle:'Scegli uno strumento e inizia.',see_all:'Tutti gli strumenti',search_tool_placeholder:'Cerca uno strumento…',nothing_found:'Nessuno strumento trovato',try_other:'Prova un’altra parola o categoria.',reset_filters:'Azzera filtri'},
  pt:{nav_home:'Início',nav_tools:'Ferramentas',nav_community:'Comunidade',nav_favorites:'Favoritos',sign_in:'Entrar',hero_badge:'Sua caixa de ferramentas digital',hero_title:'Tudo o que você precisa.<br><span>Em um só lugar.</span>',hero_text:'Ferramentas práticas, rápidas e fáceis de usar.',search_placeholder:'O que você quer fazer?',popular:'Populares:',trust_fast:'Rápido e simples',trust_private:'Processamento local quando possível',trust_free:'Grátis para começar',explore:'DESCOBRIR',tools_title:'Ferramentas ao seu alcance',tools_subtitle:'Escolha uma ferramenta e comece.',see_all:'Ver todas',search_tool_placeholder:'Pesquisar ferramenta…',nothing_found:'Nenhuma ferramenta encontrada',try_other:'Tente outra palavra ou categoria.',reset_filters:'Limpar filtros'},
  zh:{nav_home:'首页',nav_tools:'工具',nav_community:'社区',nav_favorites:'收藏',sign_in:'登录',hero_badge:'您的数字工具箱',hero_title:'您需要的一切。<br><span>尽在一处。</span>',hero_text:'实用、快速且易于使用的工具。',search_placeholder:'您想做什么？',popular:'热门：',trust_fast:'快速简单',trust_private:'尽可能在本地处理',trust_free:'免费开始',explore:'探索',tools_title:'触手可及的工具',tools_subtitle:'选择工具并开始使用。',see_all:'查看全部工具',search_tool_placeholder:'搜索工具…',nothing_found:'没有找到工具',try_other:'尝试其他关键词或类别。',reset_filters:'重置筛选'},
  ar:{nav_home:'الرئيسية',nav_tools:'الأدوات',nav_community:'المجتمع',nav_favorites:'المفضلة',sign_in:'تسجيل الدخول',hero_badge:'صندوق أدواتك الرقمي',hero_title:'كل ما تحتاج إليه.<br><span>في مكان واحد.</span>',hero_text:'أدوات عملية وسريعة وسهلة الاستخدام.',search_placeholder:'ماذا تريد أن تفعل؟',popular:'الأكثر شيوعًا:',trust_fast:'سريع وبسيط',trust_private:'معالجة محلية عند الإمكان',trust_free:'ابدأ مجانًا',explore:'اكتشف',tools_title:'أدوات في متناول يدك',tools_subtitle:'اختر أداة وابدأ العمل.',see_all:'عرض كل الأدوات',search_tool_placeholder:'ابحث عن أداة…',nothing_found:'لم يتم العثور على أدوات',try_other:'جرّب كلمة أو فئة أخرى.',reset_filters:'إعادة ضبط الفلاتر'},
  ja:{nav_home:'ホーム',nav_tools:'ツール',nav_community:'コミュニティ',nav_favorites:'お気に入り',sign_in:'ログイン',hero_badge:'あなたのデジタルツールボックス',hero_title:'必要なものをすべて。<br><span>ひとつの場所に。</span>',hero_text:'便利で高速、使いやすいツールを集めました。',search_placeholder:'何をしますか？',popular:'人気:',trust_fast:'高速でシンプル',trust_private:'可能な場合はローカル処理',trust_free:'無料でスタート',explore:'見つける',tools_title:'すぐ使えるツール',tools_subtitle:'ツールを選んで始めましょう。',see_all:'すべて見る',search_tool_placeholder:'ツールを検索…',nothing_found:'ツールが見つかりません',try_other:'別のキーワードを試してください。',reset_filters:'フィルターをリセット'}
};

let activeCategory = 'Tous';
let searchTerm = '';
let favorites = store.get('favorites', []);
let historyItems = store.get('history', []);
let currentTool = null;
let supabase = null;
let currentUser = null;
let currentProfile = null;
let pomodoroInterval = null;
let authMode = 'signin';
let activeView = 'home';

function toast(message, type='') {
  const node = document.createElement('div'); node.className = `toast ${type}`; node.textContent = message;
  $('#toast-region').append(node); setTimeout(() => node.remove(), 3400);
}
function t(key) { const lang = store.get('language','fr'); return (i18n[lang] || i18n.fr)[key] || i18n.fr[key] || key; }
function setLanguage(lang) {
  store.set('language', lang); document.documentElement.lang = lang; document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('#language-select option').forEach(o => o.selected = o.value === lang);
  $$('[data-i18n]').forEach(el => { const val=t(el.dataset.i18n); el.innerHTML=val; });
  $$('[data-i18n-placeholder]').forEach(el => el.placeholder=t(el.dataset.i18nPlaceholder));
}
function initTheme() {
  const theme = store.get('theme','light'); document.body.classList.toggle('dark', theme === 'dark');
  $('#theme-toggle').textContent = theme === 'dark' ? '☼' : '☾';
}
function renderCategories() {
  $('#category-list').innerHTML = categories.map(cat => `<button class="category-chip ${cat===activeCategory?'active':''}" data-category="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`).join('');
}
function filteredTools() {
  let list = [...tools];
  if (activeView === 'favorites') list = list.filter(x => favorites.includes(x.id));
  else if (activeView === 'tools') {} else if (activeView === 'home') list = list;
  if (activeCategory !== 'Tous') list = list.filter(x => x.category === activeCategory);
  if (searchTerm) list = list.filter(x => `${x.name} ${x.desc} ${x.category}`.toLowerCase().includes(searchTerm.toLowerCase()));
  return list;
}
function renderTools() {
  const list = filteredTools();
  $('#tools-grid').innerHTML = list.map((tool,index) => `<article class="tool-card" data-open-tool="${tool.id}" style="animation-delay:${Math.min(index*35,280)}ms" tabindex="0" role="button" aria-label="Ouvrir ${escapeHTML(tool.name)}">
    <div class="tool-card-top"><span class="tool-icon">${tool.icon}</span><button class="favorite-button ${favorites.includes(tool.id)?'is-favorite':''}" data-favorite="${tool.id}" aria-label="${favorites.includes(tool.id)?'Retirer des':'Ajouter aux'} favoris">${favorites.includes(tool.id)?'♥':'♡'}</button></div>
    <h3>${escapeHTML(tool.name)}</h3><p>${escapeHTML(tool.desc)}</p><div class="tool-card-bottom"><span class="tool-tag">${escapeHTML(tool.tag)}</span><span class="tool-arrow">→</span></div></article>`).join('');
  $('#results-count').textContent = `${list.length} outil${list.length>1?'s':''}`;
  $('#empty-state').classList.toggle('hidden', list.length !== 0);
  $('#tools-grid').classList.toggle('hidden', list.length === 0);
}
function setView(view) {
  activeView = view;
  $$('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.view === view));
  $('#main-content').classList.toggle('view-mode', view !== 'home' && view !== 'tools');
  if (view === 'home' || view === 'tools' || view === 'favorites') {
    $('#dynamic-view').classList.add('hidden');
    $('#hero-section').classList.toggle('hidden', view !== 'home');
    $('#tool-section').classList.remove('hidden');
    $$('.trust-strip,.feature-banner,.bottom-cta').forEach(el => el.classList.toggle('hidden', view !== 'home'));
    $('#section-title').textContent = view === 'favorites' ? 'Vos outils favoris' : view === 'tools' ? 'Tous les outils' : t('tools_title');
    $('#section-subtitle').textContent = view === 'favorites' ? 'Vos raccourcis enregistrés.' : view === 'tools' ? 'Explorez les 30 outils disponibles.' : t('tools_subtitle');
    $('#category-list').classList.toggle('hidden', view === 'favorites');
    if (view === 'favorites') activeCategory='Tous';
    renderCategories(); renderTools();
    if (view !== 'home') $('#tool-section').scrollIntoView({behavior:'smooth',block:'start'});
  } else {
    $('#dynamic-view').classList.remove('hidden');
    $('#hero-section').classList.add('hidden'); $('#tool-section').classList.add('hidden');
    $$('.trust-strip,.feature-banner,.bottom-cta').forEach(el=>el.classList.add('hidden'));
    renderPage(view);
    window.scrollTo({top:0,behavior:'smooth'});
  }
  $('.main-nav').classList.remove('open');
}
function goTo(view) { location.hash = view; setView(view); }
function updateHistory(id) { historyItems = [id,...historyItems.filter(x=>x!==id)].slice(0,30); store.set('history',historyItems); }
function toggleFavorite(id) { favorites = favorites.includes(id) ? favorites.filter(x=>x!==id) : [...favorites,id]; store.set('favorites',favorites); renderTools(); toast(favorites.includes(id)?'Ajouté aux favoris.':'Retiré des favoris.','success'); }

const input = (label,id,placeholder='',type='text',value='') => `<div class="field"><label for="${id}">${label}</label><input id="${id}" class="tool-input" type="${type}" placeholder="${escapeHTML(placeholder)}" value="${escapeHTML(value)}"></div>`;
const textarea = (label,id,placeholder='') => `<div class="field"><label for="${id}">${label}</label><textarea id="${id}" class="tool-input" placeholder="${escapeHTML(placeholder)}"></textarea></div>`;
const select = (label,id,options) => `<div class="field"><label for="${id}">${label}</label><select id="${id}" class="tool-input">${options.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></div>`;
const fileInput = (label='Choisir un fichier',accept='*',multiple=false) => `<div class="field"><label>${label}</label><input class="file-input" id="tool-file" type="file" accept="${accept}" ${multiple?'multiple':''}></div>`;
const runButton = (text='Exécuter') => `<div class="tool-actions"><button class="button button-primary" data-action="run">${text} <span>→</span></button><button class="button button-soft" data-action="clear">Effacer</button></div><div class="output-box" id="tool-output" aria-live="polite"></div>`;
function toolTemplate(id) {
  const commonNote = '<div class="tool-note">Cet outil fonctionne dans votre navigateur. Vos données ne sont pas envoyées à Nexora.</div>';
  switch(id) {
    case 'qr': return commonNote+input('Texte ou URL','value','https://exemple.com')+'<div class="field"><label for="qr-size">Taille du QR code</label><select id="qr-size" class="tool-input"><option>160</option><option selected>220</option><option>300</option><option>400</option></select></div>'+runButton('Générer le QR code');
    case 'pdf-merge': return '<div class="tool-note">Sélectionnez au moins deux PDF. Les fichiers sont traités localement. La bibliothèque PDF est chargée depuis un CDN.</div>'+fileInput('Choisir plusieurs PDF','application/pdf',true)+runButton('Fusionner les PDF');
    case 'pdf-split': return commonNote+fileInput('Choisir un PDF','application/pdf')+input('Numéro de page à extraire','page','1','number','1')+runButton('Extraire la page');
    case 'pdf-info': return commonNote+fileInput('Choisir un PDF','application/pdf')+runButton('Lire les informations');
    case 'img-resize': return commonNote+fileInput('Choisir une image','image/*')+`<div class="form-grid">${input('Largeur (px)','width','800','number','800')}${input('Hauteur (px)','height','600','number','600')}</div><label class="field-label"><input id="keep-ratio" type="checkbox" checked> Conserver les proportions</label>`+runButton('Redimensionner');
    case 'img-compress': return commonNote+fileInput('Choisir une image','image/*')+input('Qualité (0,1 à 1)','quality','0.8','number','0.8')+runButton('Compresser');
    case 'img-convert': return commonNote+fileInput('Choisir une image','image/*')+select('Format de sortie','format',[['image/png','PNG'],['image/jpeg','JPEG'],['image/webp','WebP']])+runButton('Convertir');
    case 'img-gray': return commonNote+fileInput('Choisir une image','image/*')+runButton('Appliquer le noir et blanc');
    case 'text-count': return commonNote+textarea('Votre texte','value','Saisissez ou collez votre texte ici…')+runButton('Compter');
    case 'text-case': return commonNote+textarea('Votre texte','value','Saisissez votre texte…')+select('Transformation','mode',[['upper','MAJUSCULES'],['lower','minuscules'],['title','Première lettre des mots'],['sentence','Phrase']])+runButton('Transformer');
    case 'text-clean': return commonNote+textarea('Votre texte','value','Une ligne par élément…')+`<label class="field-label"><input type="checkbox" id="dedupe" checked> Supprimer les doublons</label>`+runButton('Nettoyer');
    case 'lorem': return commonNote+input('Nombre de paragraphes','count','3','number','3')+runButton('Générer du texte');
    case 'json': return commonNote+textarea('JSON à formater','value','{"nom":"Nexora","outils":30}')+select('Indentation','indent',[['2','2 espaces'],['4','4 espaces'],['0','Compact']])+runButton('Valider et formater');
    case 'base64': return commonNote+textarea('Texte','value','Votre texte…')+select('Action','mode',[['encode','Encoder'],['decode','Décoder']])+runButton('Convertir');
    case 'url': return commonNote+textarea('Texte ou URL','value','Votre texte…')+select('Action','mode',[['encode','Encoder'],['decode','Décoder']])+runButton('Convertir');
    case 'password': return commonNote+input('Longueur','length','20','number','20')+`<div class="form-grid"><label class="field-label"><input id="upper" type="checkbox" checked> Majuscules</label><label class="field-label"><input id="lower" type="checkbox" checked> Minuscules</label><label class="field-label"><input id="numbers" type="checkbox" checked> Chiffres</label><label class="field-label"><input id="symbols" type="checkbox" checked> Symboles</label></div>`+runButton('Générer un mot de passe');
    case 'random': return `<div class="form-grid">${input('Minimum','min','1','number','1')}${input('Maximum','max','100','number','100')}</div>`+runButton('Tirer un nombre');
    case 'dice': return input('Nombre de dés (1 à 20)','count','2','number','2')+runButton('Lancer les dés');
    case 'coin': return commonNote+runButton('Lancer la pièce');
    case 'calculator': return commonNote+input('Calcul','value','(12 + 8) * 3','text','')+'<div class="tool-note">Opérateurs pris en charge : + − × ÷, parenthèses et décimales. Pas de code JavaScript.</div>'+runButton('Calculer');
    case 'percent': return `<div class="form-grid">${input('Valeur','value','200','number','200')}${input('Pourcentage','percent','15','number','15')}</div>`+runButton('Calculer le pourcentage');
    case 'units': return `<div class="form-grid">${input('Valeur','value','1','number','1')}${select('Type','unitType',[['length','Longueur'],['mass','Masse'],['temp','Température']])}</div><div class="form-grid">${select('De','from',[['m','Mètre'],['km','Kilomètre'],['cm','Centimètre'],['mi','Mile'],['kg','Kilogramme'],['g','Gramme'],['lb','Livre'],['c','Celsius'],['f','Fahrenheit'],['k','Kelvin']])}${select('Vers','to',[['km','Kilomètre'],['m','Mètre'],['cm','Centimètre'],['mi','Mile'],['g','Gramme'],['kg','Kilogramme'],['lb','Livre'],['f','Fahrenheit'],['c','Celsius'],['k','Kelvin']])}</div>`+runButton('Convertir');
    case 'date': return `<div class="form-grid">${input('Date de début','start','','date')}${input('Date de fin','end','','date')}</div>`+runButton('Calculer la différence');
    case 'pomodoro': return '<div class="tool-note">Un minuteur simple : 25 minutes de travail puis 5 minutes de pause.</div><div class="pomodoro-display" id="pomodoro-display">25:00</div><div class="tool-actions"><button class="button button-primary" data-action="timer-start">Démarrer</button><button class="button button-soft" data-action="timer-reset">Réinitialiser</button></div><div class="output-box" id="tool-output">Prêt à se concentrer ?</div>';
    case 'color': return `<div class="field"><label for="color-picker">Choisir une couleur</label><input id="color-picker" type="color" value="#7557e8" style="width:100%;height:65px;border:0;background:transparent"></div>`+runButton('Afficher les codes');
    case 'uuid': return input('Nombre d’identifiants','count','5','number','5')+runButton('Générer les UUID');
    case 'hash': return commonNote+textarea('Texte à hacher','value','Saisissez votre texte…')+runButton('Calculer SHA-256');
    case 'regex': return input('Expression régulière','pattern','\\bNexora\\b')+textarea('Texte à tester','value','Collez le texte ici…')+runButton('Tester');
    case 'markdown': return commonNote+textarea('Markdown','value','# Bonjour\n\nVoici du **texte en gras** et une liste :\n- Premier élément\n- Deuxième élément')+runButton('Prévisualiser');
    case 'gradient': return `<div class="form-grid">${input('Couleur 1','color1','#7557e8','color','#7557e8')}${input('Couleur 2','color2','#d8ccff','color','#d8ccff')}</div>${select('Direction','direction',[['to right','→ Horizontal'],['to bottom','↓ Vertical'],['135deg','↘ Diagonale'],['to top right','↗ Diagonale inversée']])}<div class="gradient-preview" id="gradient-preview"></div>`+runButton('Générer le CSS');
    default: return '<p>Outil indisponible.</p>';
  }
}
function openTool(id) {
  const tool=tools.find(x=>x.id===id); if(!tool) return;
  currentTool=id; updateHistory(id); $('#modal-kicker').textContent=tool.category.toUpperCase(); $('#modal-title').textContent=tool.name; $('#modal-description').textContent=tool.desc; $('#modal-body').innerHTML=toolTemplate(id);
  $('#modal-backdrop').classList.remove('hidden'); $('#modal-backdrop').setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  if(id==='gradient') updateGradientPreview();
  if(id==='color') $('#color-picker').addEventListener('input',()=>{});
  $('#modal-close').focus();
}
function closeModal(){ $('#modal-backdrop').classList.add('hidden'); $('#modal-backdrop').setAttribute('aria-hidden','true'); document.body.style.overflow=''; currentTool=null; if(pomodoroInterval){clearInterval(pomodoroInterval);pomodoroInterval=null;} }
function output(html){$('#tool-output').innerHTML=html;}
function outputText(text){const node=$('#tool-output');node.replaceChildren();const pre=document.createElement('pre');pre.textContent=text;node.append(pre);}
function downloadBlob(blob,filename){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);}
function downloadDataURL(url,filename){const a=document.createElement('a');a.href=url;a.download=filename;a.click();}
function getFile(){return $('#tool-file')?.files?.[0]||null;}
function loadImage(file){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file);const img=new Image();img.onload=()=>{URL.revokeObjectURL(url);resolve(img)};img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Impossible de lire cette image.'))};img.src=url;});}
function canvasBlob(canvas,type='image/png',quality=.9){return new Promise(resolve=>canvas.toBlob(resolve,type,quality));}
function safeMath(expression){
  const s=expression.replace(/,/g,'.').replace(/[×x]/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\s/g,'');
  if(!/^[0-9+\-*/().%]+$/.test(s)||!s.length) throw new Error('Expression invalide.');
  const tokens=s.match(/\d*\.?\d+|[()+\-*/%]/g); if(!tokens||tokens.join('')!==s) throw new Error('Expression invalide.');
  const output=[],ops=[],prec={'+':1,'-':1,'*':2,'/':2,'%':2,'u-':3};let prev='start';
  for(const tok of tokens){if(/^\d/.test(tok)){output.push(Number(tok));prev='num';}else if(tok==='('){ops.push(tok);prev='op';}else if(tok===')'){while(ops.length&&ops.at(-1)!=='(')output.push(ops.pop());if(ops.pop()!=='(')throw new Error('Parenthèses incorrectes.');prev='num';}else{const op=tok==='-'&&(prev==='start'||prev==='op'||prev==='(')?'u-':tok;while(ops.length&&ops.at(-1)!=='('&&prec[ops.at(-1)]>=prec[op])output.push(ops.pop());ops.push(op);prev='op';}}
  while(ops.length){const op=ops.pop();if(op==='(')throw new Error('Parenthèses incorrectes.');output.push(op);}
  const stack=[];for(const tok of output){if(typeof tok==='number')stack.push(tok);else if(tok==='u-'){if(!stack.length)throw new Error('Expression invalide.');stack.push(-stack.pop());}else{if(stack.length<2)throw new Error('Expression invalide.');const b=stack.pop(),a=stack.pop();stack.push(tok==='+'?a+b:tok==='-'?a-b:tok==='*'?a*b:tok==='/'?a/b:a%b);}}
  if(stack.length!==1||!Number.isFinite(stack[0]))throw new Error('Résultat impossible.');return stack[0];
}
function updateGradientPreview(){const a=$('#color1')?.value||'#7557e8',b=$('#color2')?.value||'#d8ccff',d=$('#direction')?.value||'to right';const css=`linear-gradient(${d}, ${a}, ${b})`;const el=$('#gradient-preview');if(el)el.style.background=css;}
async function runTool(){
  const id=currentTool; if(!id)return;
  try{
    const val=$('#value')?.value??'';
    switch(id){
      case 'qr': {const text=val.trim();if(!text)throw new Error('Saisissez un texte ou une URL.');const size=Number($('#qr-size').value);const holder=document.createElement('div');holder.id='qr-render';holder.style.cssText='display:flex;justify-content:center;padding:12px;background:white;border-radius:12px';output('');$('#tool-output').append(holder);if(!window.QRCode)throw new Error('La bibliothèque QR n’a pas pu être chargée. Vérifiez votre connexion.');new QRCode(holder,{text,width:size,height:size,colorDark:'#201a30',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});setTimeout(()=>{const canvas=holder.querySelector('canvas');if(canvas){const btn=document.createElement('button');btn.className='button button-soft';btn.textContent='Télécharger le QR code';btn.onclick=()=>canvas.toBlob(blob=>downloadBlob(blob,'nexora-qr.png'));$('#tool-output').append(btn);}},80);break;}
      case 'pdf-merge': {const files=[...$('#tool-file').files];if(files.length<2)throw new Error('Choisissez au moins deux PDF.');if(!window.PDFLib)throw new Error('La bibliothèque PDF n’a pas pu être chargée.');const {PDFDocument}=PDFLib;const merged=await PDFDocument.create();for(const file of files){const doc=await PDFDocument.load(await file.arrayBuffer());const pages=await merged.copyPages(doc,doc.getPageIndices());pages.forEach(p=>merged.addPage(p));}downloadBlob(new Blob([await merged.save()],{type:'application/pdf'}),'nexora-fusion.pdf');outputText(`${files.length} fichiers PDF fusionnés.`);break;}
      case 'pdf-split': {const file=getFile();if(!file)throw new Error('Choisissez un PDF.');if(!window.PDFLib)throw new Error('Bibliothèque PDF indisponible.');const doc=await PDFLib.PDFDocument.load(await file.arrayBuffer());const page=Number($('#page').value)-1;if(!Number.isInteger(page)||page<0||page>=doc.getPageCount())throw new Error('Numéro de page invalide.');const out=await PDFLib.PDFDocument.create();const [p]=await out.copyPages(doc,[page]);out.addPage(p);downloadBlob(new Blob([await out.save()],{type:'application/pdf'}),'nexora-page.pdf');outputText('Page extraite avec succès.');break;}
      case 'pdf-info': {const file=getFile();if(!file)throw new Error('Choisissez un PDF.');if(!window.PDFLib)throw new Error('Bibliothèque PDF indisponible.');const doc=await PDFLib.PDFDocument.load(await file.arrayBuffer());const pages=doc.getPages();const first=pages[0]?.getSize()||{};outputText(`Nom : ${file.name}\nTaille : ${(file.size/1024).toFixed(1)} Ko\nNombre de pages : ${pages.length}\nPremière page : ${Math.round(first.width||0)} × ${Math.round(first.height||0)} points`);break;}
      case 'img-resize':case 'img-compress':case 'img-convert':case 'img-gray': {const file=getFile();if(!file)throw new Error('Choisissez une image.');const img=await loadImage(file);const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');let w=img.naturalWidth,h=img.naturalHeight,type='image/png',quality=.9;
        if(id==='img-resize'){w=Math.max(1,Number($('#width').value)||w);h=Math.max(1,Number($('#height').value)||h);if($('#keep-ratio').checked){const ratio=Math.min(w/img.width,h/img.height);w=Math.round(img.width*ratio);h=Math.round(img.height*ratio);}}
        if(id==='img-compress'){type='image/jpeg';quality=Math.min(1,Math.max(.1,Number($('#quality').value)||.8));}
        if(id==='img-convert')type=$('#format').value;
        canvas.width=w;canvas.height=h;ctx.drawImage(img,0,0,w,h);if(id==='img-gray'){const data=ctx.getImageData(0,0,w,h);for(let i=0;i<data.data.length;i+=4){const gray=.299*data.data[i]+.587*data.data[i+1]+.114*data.data[i+2];data.data[i]=data.data[i+1]=data.data[i+2]=gray;}ctx.putImageData(data,0,0);}
        const blob=await canvasBlob(canvas,type,quality);if(!blob)throw new Error('Export impossible.');const ext=type.split('/')[1].replace('jpeg','jpg');downloadBlob(blob,`nexora-image.${ext}`);const url=URL.createObjectURL(blob);output(`<p>Image traitée : ${w} × ${h} px · ${(blob.size/1024).toFixed(1)} Ko</p><img class="tool-result-canvas" src="${url}" alt="Aperçu du résultat">`);break;}
      case 'text-count': {const words=val.trim()?val.trim().split(/\s+/).length:0;const chars=[...val].length;const noSpace=[...val.replace(/\s/g,'')].length;const sentences=val.split(/[.!?…]+/).filter(s=>s.trim()).length;outputText(`Mots : ${words}\nCaractères : ${chars}\nCaractères sans espaces : ${noSpace}\nPhrases estimées : ${sentences}\nLignes : ${val?val.split(/\r?\n/).length:0}`);break;}
      case 'text-case': {const mode=$('#mode').value;let out=val;if(mode==='upper')out=val.toLocaleUpperCase();if(mode==='lower')out=val.toLocaleLowerCase();if(mode==='title')out=val.toLocaleLowerCase().replace(/(^|\s|[-’'])\p{L}/gu,m=>m.toLocaleUpperCase());if(mode==='sentence')out=val.toLocaleLowerCase().replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu,m=>m.toLocaleUpperCase());outputText(out);break;}
      case 'text-clean': {let lines=val.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if($('#dedupe').checked)lines=[...new Set(lines)];outputText(lines.join('\n'));break;}
      case 'lorem': {const n=Math.min(10,Math.max(1,Number($('#count').value)||3));const p='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo at lectus posuere consequat. Sed consequat, nibh sit amet porta tincidunt, neque sem aliquet erat, sed facilisis erat nisl vel mi.';outputText(Array.from({length:n},()=>p).join('\n\n'));break;}
      case 'json': {const parsed=JSON.parse(val);outputText(JSON.stringify(parsed, null, Number($('#indent').value)));break;}
      case 'base64': {if($('#mode').value==='encode'){const bytes=new TextEncoder().encode(val);let binary='';bytes.forEach(b=>binary+=String.fromCharCode(b));outputText(btoa(binary));}else{const binary=atob(val.trim());const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));outputText(new TextDecoder('utf-8',{fatal:true}).decode(bytes));}break;}
      case 'url': outputText($('#mode').value==='encode'?encodeURIComponent(val):decodeURIComponent(val));break;
      case 'password': {const chars=(($('#upper').checked?'ABCDEFGHJKLMNPQRSTUVWXYZ':'')+(($('#lower').checked?'abcdefghijkmnopqrstuvwxyz':''))+(($('#numbers').checked?'23456789':''))+(($('#symbols').checked?'!@#$%^&*()-_=+[]{}?':'')));if(!chars)throw new Error('Choisissez au moins un type de caractère.');const len=Math.min(128,Math.max(8,Number($('#length').value)||20));const bytes=crypto.getRandomValues(new Uint8Array(len));outputText([...bytes].map(b=>chars[b%chars.length]).join(''));break;}
      case 'random': {let a=Number($('#min').value),b=Number($('#max').value);if(!Number.isFinite(a)||!Number.isFinite(b)||a>b)throw new Error('Vérifiez les limites.');a=Math.ceil(a);b=Math.floor(b);const range=b-a+1;if(range<=0||range>Number.MAX_SAFE_INTEGER)throw new Error('Plage trop grande.');const n=a+Math.floor(Math.random()*range);outputText(String(n));break;}
      case 'dice': {const n=Math.min(20,Math.max(1,Number($('#count').value)||1));const rolls=Array.from({length:n},()=>1+Math.floor(Math.random()*6));outputText(`Résultats : ${rolls.join(' · ')}\nTotal : ${rolls.reduce((a,b)=>a+b,0)}`);break;}
      case 'coin': outputText(Math.random()<.5?'Pile !':'Face !');break;
      case 'calculator': outputText(String(safeMath(val)));break;
      case 'percent': {const a=Number($('#value').value),p=Number($('#percent').value);if(!Number.isFinite(a)||!Number.isFinite(p))throw new Error('Valeurs invalides.');outputText(`${p}% de ${a} = ${(a*p/100).toLocaleString('fr-FR')}\nAprès augmentation : ${(a*(1+p/100)).toLocaleString('fr-FR')}\nAprès réduction : ${(a*(1-p/100)).toLocaleString('fr-FR')}`);break;}
      case 'units': {const value=Number($('#value').value),from=$('#from').value,to=$('#to').value;const groups={length:{m:1,km:1000,cm:.01,mi:1609.344},mass:{kg:1,g:.001,lb:.45359237}};let result;if(['c','f','k'].includes(from)&&['c','f','k'].includes(to)){let c=from==='c'?value:from==='f'?(value-32)*5/9:value-273.15;result=to==='c'?c:to==='f'?c*9/5+32:c+273.15;}else{const group=groups[$('#unitType').value];if(!group||!group[from]||!group[to])throw new Error('Choisissez des unités du même type.');result=value*group[from]/group[to];}outputText(`${value} ${from.toUpperCase()} = ${Number(result.toPrecision(10))} ${to.toUpperCase()}`);break;}
      case 'date': {const a=new Date($('#start').value+'T12:00:00'),b=new Date($('#end').value+'T12:00:00');if(Number.isNaN(+a)||Number.isNaN(+b))throw new Error('Choisissez deux dates.');const days=Math.round(Math.abs(b-a)/86400000);outputText(`${days} jour(s) d’écart.\n${(days/7).toFixed(1)} semaine(s).`);break;}
      case 'color': {const hex=$('#color-picker').value;const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);outputText(`HEX : ${hex.toUpperCase()}\nRGB : rgb(${r}, ${g}, ${b})\nHSL : ${rgbToHsl(r,g,b)}`);break;}
      case 'uuid': {const n=Math.min(50,Math.max(1,Number($('#count').value)||5));outputText(Array.from({length:n},()=>crypto.randomUUID()).join('\n'));break;}
      case 'hash': {const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(val));outputText([...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join(''));break;}
      case 'regex': {const re=new RegExp($('#pattern').value,'g');const matches=[...val.matchAll(re)];outputText(matches.length?matches.map((m,i)=>`${i+1}. «${m[0]}» — position ${m.index}`).join('\n'):`Aucune correspondance.\n${val.length} caractères testés.`);break;}
      case 'markdown': {const safe=escapeHTML(val).replace(/^### (.*)$/gm,'<h3>$1</h3>').replace(/^## (.*)$/gm,'<h2>$1</h2>').replace(/^# (.*)$/gm,'<h1>$1</h1>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/^- (.*)$/gm,'• $1').replace(/\n/g,'<br>');output(`<div class="markdown-preview">${safe}</div>`);break;}
      case 'gradient': {updateGradientPreview();const css=`background: linear-gradient(${$('#direction').value}, ${$('#color1').value}, ${$('#color2').value});`;outputText(css);break;}
    }
  }catch(err){toast(err.message||'Une erreur est survenue.','error');}
}
function rgbToHsl(r,g,b){r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b);let h,s,l=(max+min)/2;if(max===min)h=s=0;else{const d=max-min;s=l>.5?d/(2-max-min):d/(max+min);switch(max){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;default:h=(r-g)/d+4;}h/=6;}return `${Math.round(h*360)}°, ${Math.round(s*100)}%, ${Math.round(l*100)}%`;}

function renderPage(view){
  const main=$('#dynamic-view');
  if(view==='community'){
    main.innerHTML=`<section class="view-page"><div class="section-kicker">NEXORA COMMUNITY</div><h1>La communauté</h1><p class="view-lead">Partagez vos créations, découvrez les idées des autres et proposez de nouveaux outils.</p><div class="community-layout"><div class="panel"><h3>Publications récentes</h3><div id="community-posts"><p>Les publications de la communauté apparaîtront ici lorsque Supabase sera configuré.</p></div><button class="button button-primary" id="create-post">Créer une publication</button></div><div class="panel"><h3>Participer à Nexora</h3><p>Proposez une idée d’outil ou partagez une création. Les publications sont soumises à validation pour protéger la communauté.</p><button class="button button-soft" id="suggest-open">Proposer un outil</button></div></div></section>`;
    loadCommunity();
  }else if(view==='profile'){
    main.innerHTML=`<section class="view-page"><div class="section-kicker">VOTRE ESPACE</div><h1>Mon profil</h1><p class="view-lead">Retrouvez votre compte, vos préférences et votre activité.</p><div class="profile-layout"><div class="panel" id="profile-panel"><h3>Compte Nexora</h3><p>${currentUser?`Connecté en tant que ${escapeHTML(currentUser.email)}`:'Connectez-vous pour synchroniser vos données entre appareils.'}</p><button class="button button-primary" id="profile-auth">${currentUser?'Gérer mon compte':'Se connecter / créer un compte'}</button></div><div class="panel"><h3>Votre activité sur cet appareil</h3><div class="list-row"><span>Outils favoris</span><b>${favorites.length}</b></div><div class="list-row"><span>Outils récemment utilisés</span><b>${historyItems.length}</b></div><div class="list-row"><span>Langue</span><b>${escapeHTML(store.get('language','fr').toUpperCase())}</b></div><div class="list-row"><span>Thème</span><b>${escapeHTML(store.get('theme','light'))}</b></div></div></div><div class="panel" style="margin-top:18px"><h3>Activité récente</h3>${historyItems.length?historyItems.map(id=>{const x=tools.find(t=>t.id===id);return x?`<div class="list-row"><span>${x.icon} ${escapeHTML(x.name)}</span><button class="text-link" data-open-tool="${x.id}">Ouvrir →</button></div>`:''}).join(''):'<p>Aucun outil utilisé récemment.</p>'}</div></section>`;
  }else if(view==='admin'){
    main.innerHTML=`<section class="view-page"><div class="section-kicker">ESPACE RESTREINT</div><h1>Administration</h1><p class="view-lead">Gestion de la plateforme Nexora.</p><div class="panel" id="admin-panel"><p>Vérification des droits administrateur…</p></div></section>`;loadAdmin();
  }else if(view==='help'){
    main.innerHTML=`<section class="view-page"><div class="section-kicker">CENTRE D’AIDE</div><h1>Comment utiliser Nexora ?</h1><p class="view-lead">Quelques réponses pour bien commencer.</p><div class="prose"><h2>Les outils sont-ils gratuits ?</h2><p>Les outils disponibles dans cette première version sont gratuits. Certains services avancés pourront être ajoutés ultérieurement.</p><h2>Mes fichiers sont-ils envoyés sur un serveur ?</h2><p>Les outils PDF et images sont conçus pour traiter les fichiers dans votre navigateur. Les bibliothèques nécessaires sont chargées depuis des CDN. Le partage de fichiers en ligne n'est pas activé dans cette version.</p><h2>Pourquoi créer un compte ?</h2><p>La connexion servira à synchroniser les favoris, gérer le profil et participer à la communauté. La plupart des outils restent utilisables sans compte.</p><h2>Une idée ou un problème ?</h2><p>Utilisez le formulaire de suggestion ou le lien de contact lorsqu'il sera configuré.</p></div></section>`;
  }else if(view==='privacy'){
    main.innerHTML=`<section class="view-page"><div class="section-kicker">TRANSPARENCE</div><h1>Confidentialité</h1><p class="view-lead">La protection de vos données doit être une priorité.</p><div class="prose"><h2>Traitement local</h2><p>Les outils de traitement de texte, calcul, images et PDF fonctionnent localement dans le navigateur. Les données saisies ne sont pas envoyées à Nexora par ces outils.</p><h2>Stockage local</h2><p>Les favoris, l'historique et les préférences sont actuellement enregistrés dans le stockage local de votre navigateur. Ils ne sont pas synchronisés entre appareils dans cette version.</p><h2>Comptes et services externes</h2><p>La connexion Supabase n'est pas activée tant que le propriétaire du site n'a pas configuré son projet. Une politique de confidentialité complète et des paramètres de cookies devront être ajoutés avant l'ouverture publique avec comptes et statistiques.</p><h2>Vos droits</h2><p>Avant le lancement public, le propriétaire devra publier une politique conforme au RGPD et mettre en place les moyens d'exercer les droits d'accès, de rectification et d'effacement.</p></div></section>`;
  }
}

async function initSupabase(){
  if(!SUPABASE_URL||!SUPABASE_ANON_KEY){return;}
  try{const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');supabase=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);const {data}=await supabase.auth.getSession();currentUser=data.session?.user||null;if(currentUser)await loadProfile();supabase.auth.onAuthStateChange(async(_event,session)=>{currentUser=session?.user||null;currentProfile=null;if(currentUser)await loadProfile();updateAccountButton();if(activeView==='profile')renderPage('profile');if(activeView==='admin')loadAdmin();if(activeView==='community')loadCommunity();});updateAccountButton();if(activeView==='admin')loadAdmin();if(activeView==='community')loadCommunity();}catch(e){console.error('Supabase:',e);toast('Connexion à Supabase impossible. Vérifiez la configuration.','error');}
}
async function loadProfile(){if(!supabase||!currentUser)return;const {data,error}=await supabase.from('profiles').select('id,username,display_name,role,avatar_url,bio').eq('id',currentUser.id).maybeSingle();if(error){console.warn(error);return;}currentProfile=data;}
function updateAccountButton(){$('#account-button').textContent=currentUser?(currentProfile?.display_name||currentUser.email.split('@')[0]):t('sign_in');}
function openAuth(){
  $('#modal-kicker').textContent='COMPTE NEXORA';$('#modal-title').textContent=currentUser?'Votre compte':'Bienvenue sur Nexora';$('#modal-description').textContent='Connectez-vous pour retrouver votre espace sur vos appareils.';
  if(!supabase){$('#modal-body').innerHTML=`<div class="tool-note">L’authentification n’est pas encore configurée. Le site et ses outils fonctionnent déjà, mais les comptes nécessitent un projet Supabase.</div><p class="status-line">À configurer dans <code>assets/js/config.js</code> avec l’URL du projet et la clé anon/publishable.</p><a class="button button-soft" href="https://supabase.com/dashboard" target="_blank" rel="noopener">Ouvrir Supabase ↗</a>`;}
  else if(currentUser){$('#modal-body').innerHTML=`<p>Connecté avec <b>${escapeHTML(currentUser.email)}</b>.</p><div class="tool-actions"><button class="button button-primary" id="signout-button">Se déconnecter</button></div>`;}
  else{$('#modal-body').innerHTML=authForm();}
  $('#modal-backdrop').classList.remove('hidden');$('#modal-backdrop').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function authForm(){return `<div class="auth-tabs"><button class="${authMode==='signin'?'active':''}" data-auth-mode="signin">Connexion</button><button class="${authMode==='signup'?'active':''}" data-auth-mode="signup">Créer un compte</button></div><div class="auth-form"><div class="field"><label for="auth-email">Adresse email</label><input id="auth-email" type="email" autocomplete="email" placeholder="vous@exemple.com"></div><div class="field"><label for="auth-password">Mot de passe</label><input id="auth-password" type="password" autocomplete="${authMode==='signup'?'new-password':'current-password'}" placeholder="8 caractères minimum"></div><button class="button button-primary" id="email-auth">${authMode==='signup'?'Créer mon compte':'Se connecter'}</button><div class="status-line" id="auth-status">${authMode==='signup'?'Un email de confirmation pourra être envoyé selon les réglages Supabase.':''}</div><div class="tool-actions"><button class="button button-soft" id="google-auth">Continuer avec Google</button></div></div>`;}
async function handleEmailAuth(){const email=$('#auth-email').value.trim(),password=$('#auth-password').value;if(!email||password.length<8){toast('Indiquez un email et un mot de passe d’au moins 8 caractères.','error');return;}const status=$('#auth-status');status.textContent='Connexion…';let result;if(authMode==='signup')result=await supabase.auth.signUp({email,password});else result=await supabase.auth.signInWithPassword({email,password});if(result.error){status.textContent=result.error.message;return;}status.textContent=authMode==='signup'?'Compte créé. Vérifiez votre email si une confirmation est demandée.':'Connexion réussie.';toast(status.textContent,'success');if(result.data.session){currentUser=result.data.user;await loadProfile();updateAccountButton();setTimeout(closeModal,700);}}
async function handleGoogleAuth(){const {error}=await supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)toast(error.message,'error');}
async function loadCommunity(){if(!supabase)return;const box=$('#community-posts');if(!box)return;const {data,error}=await supabase.from('posts').select('id,title,body,created_at,profiles!posts_user_id_fkey(username,display_name)').eq('status','published').order('created_at',{ascending:false}).limit(20);if(error){box.textContent='Impossible de charger les publications.';return;}box.innerHTML=data.length?data.map(p=>`<article class="list-row"><div><b>${escapeHTML(p.title)}</b><p>${escapeHTML(p.body)}</p><small>${escapeHTML(p.profiles?.display_name||p.profiles?.username||'Membre')}</small></div></article>`).join(''):'<p>Aucune publication pour le moment.</p>';}
async function submitSuggestion(){if(!supabase||!currentUser){toast('Connectez Supabase et connectez-vous pour envoyer une suggestion.','error');return;}const title=$('#suggest-title').value.trim(),description=$('#suggest-description').value.trim();if(!title||!description){toast('Complétez le titre et la description.','error');return;}const {error}=await supabase.from('suggestions').insert({user_id:currentUser.id,title,description});if(error)toast(error.message,'error');else{toast('Suggestion envoyée pour validation.','success');closeModal();}}
async function createPost(){if(!currentUser){openAuth();return;}$('#modal-kicker').textContent='COMMUNAUTÉ';$('#modal-title').textContent='Créer une publication';$('#modal-description').textContent='Votre publication sera soumise à validation.';$('#modal-body').innerHTML=`${input('Titre','post-title','Votre création ou votre idée')}${textarea('Description','post-body','Présentez votre publication…')}<button class="button button-primary" id="post-submit">Envoyer pour validation</button>`;$('#modal-backdrop').classList.remove('hidden');document.body.style.overflow='hidden';}
async function submitPost(){const title=$('#post-title').value.trim(),body=$('#post-body').value.trim();if(!title||!body)return toast('Complétez les champs.','error');const {error}=await supabase.from('posts').insert({user_id:currentUser.id,title,body,status:'pending'});if(error)toast(error.message,'error');else{toast('Publication envoyée pour validation.','success');closeModal();}}
async function loadAdmin(){const box=$('#admin-panel');if(!supabase){box.innerHTML='<p>Supabase doit être configuré pour activer l’administration.</p>';return;}if(!currentUser){box.innerHTML='<p>Connectez-vous avec votre compte administrateur.</p><button class="button button-primary" id="admin-auth">Se connecter</button>';return;}if(currentProfile?.role!=='admin'){box.innerHTML='<p>Accès refusé. Ce compte ne possède pas le rôle administrateur.</p>';return;}const [{count:users},{data:suggestions},{data:posts}]=await Promise.all([supabase.from('profiles').select('*',{count:'exact',head:true}),supabase.from('suggestions').select('id,title,description,created_at').eq('status','pending').order('created_at',{ascending:false}),supabase.from('posts').select('id,title,status').eq('status','pending')]);box.innerHTML=`<div class="form-grid"><div class="panel"><small>MEMBRES</small><h2>${users??'—'}</h2></div><div class="panel"><small>SUGGESTIONS EN ATTENTE</small><h2>${suggestions?.length??'—'}</h2></div></div><h3 style="margin-top:22px">Suggestions à examiner</h3>${suggestions?.length?suggestions.map(s=>`<div class="list-row"><div><b>${escapeHTML(s.title)}</b><p>${escapeHTML(s.description)}</p></div><button class="button button-soft" data-approve-suggestion="${s.id}">Valider</button></div>`).join(''):'<p>Aucune suggestion en attente.</p>'}<h3 style="margin-top:22px">Publications en attente</h3>${posts?.length?posts.map(p=>`<div class="list-row"><b>${escapeHTML(p.title)}</b><button class="button button-soft" data-approve-post="${p.id}">Publier</button></div>`).join(''):'<p>Aucune publication en attente.</p>'}`;}
async function approveItem(table,id){if(!supabase||currentProfile?.role!=='admin')return toast('Action non autorisée.','error');const {error}=await supabase.from(table).update({status:'published'}).eq('id',id);if(error)toast(error.message,'error');else{toast('Élément validé.','success');loadAdmin();}}
function openSuggestion(){if(!supabase){toast('Le formulaire en ligne sera activé après configuration de Supabase.','error');return;}if(!currentUser){openAuth();return;}$('#modal-kicker').textContent='PARTICIPER';$('#modal-title').textContent='Proposer un outil';$('#modal-description').textContent='Décrivez votre idée. Elle sera examinée avant publication.';$('#modal-body').innerHTML=`${input('Nom de l’outil','suggest-title','Ex. Convertisseur de fichiers')}${textarea('Description','suggest-description','À quoi servirait cet outil ?')}<button class="button button-primary" id="suggest-submit">Envoyer la suggestion</button>`;$('#modal-backdrop').classList.remove('hidden');document.body.style.overflow='hidden';}

// Events
$('#theme-toggle').addEventListener('click',()=>{const next=document.body.classList.contains('dark')?'light':'dark';store.set('theme',next);initTheme();});
$('#language-select').addEventListener('change',e=>setLanguage(e.target.value));
$('#mobile-menu').addEventListener('click',()=>$('.main-nav').classList.toggle('open'));
$('#account-button').addEventListener('click',openAuth);
$('#modal-close').addEventListener('click',closeModal);
$('#modal-backdrop').addEventListener('click',e=>{if(e.target.id==='modal-backdrop')closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();if(e.key==='Enter'&&document.activeElement===$('#hero-search')){searchTerm=$('#hero-search').value;activeCategory='Tous';goTo('tools');$('#tools-search').value=searchTerm;renderCategories();renderTools();}});
$('#hero-search').addEventListener('input',e=>{searchTerm=e.target.value;activeCategory='Tous';renderCategories();renderTools();});
$('#tools-search').addEventListener('input',e=>{searchTerm=e.target.value;renderTools();});
$('#clear-filters').addEventListener('click',()=>{searchTerm='';activeCategory='Tous';$('#tools-search').value='';$('#hero-search').value='';renderCategories();renderTools();});
$('#category-list').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;activeCategory=b.dataset.category;renderCategories();renderTools();});
document.addEventListener('click',e=>{
  const fav=e.target.closest('[data-favorite]');if(fav){e.stopPropagation();toggleFavorite(fav.dataset.favorite);return;}
  const open=e.target.closest('[data-open-tool]');if(open){openTool(open.dataset.openTool);return;}
  const view=e.target.closest('[data-view-link]');if(view){e.preventDefault();goTo(view.dataset.viewLink);return;}
  const nav=e.target.closest('[data-view]');if(nav){e.preventDefault();goTo(nav.dataset.view);return;}
  const quick=e.target.closest('[data-search]');if(quick){searchTerm=quick.dataset.search;goTo('tools');$('#tools-search').value=searchTerm;renderTools();}
});
$('#modal-body').addEventListener('click',async e=>{
  const action=e.target.closest('[data-action]')?.dataset.action;
  if(action==='run'){runTool();return;}
  if(action==='clear'){const form=$('#modal-body');$$('input:not([type=checkbox]),textarea',form).forEach(x=>{if(x.type==='file')x.value='';else x.value='';});if($('#tool-output'))$('#tool-output').innerHTML='';return;}
  if(action==='timer-start'){if(pomodoroInterval)return;let seconds=25*60;const display=$('#pomodoro-display');const existing=display.dataset.remaining;if(existing)seconds=Number(existing);pomodoroInterval=setInterval(()=>{seconds--;display.textContent=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;display.dataset.remaining=seconds;if(seconds<=0){clearInterval(pomodoroInterval);pomodoroInterval=null;toast('Temps écoulé ! Faites une pause.','success');}},1000);return;}
  if(action==='timer-reset'){clearInterval(pomodoroInterval);pomodoroInterval=null;const d=$('#pomodoro-display');d.textContent='25:00';d.dataset.remaining='';return;}
  if(e.target.id==='signout-button'){const {error}=await supabase.auth.signOut();if(error)toast(error.message,'error');else{currentUser=null;currentProfile=null;updateAccountButton();closeModal();toast('Déconnexion réussie.','success');}return;}
  if(e.target.id==='email-auth'){handleEmailAuth();return;}
  if(e.target.id==='google-auth'){handleGoogleAuth();return;}
  if(e.target.dataset.authMode){authMode=e.target.dataset.authMode;$('#modal-body').innerHTML=authForm();return;}
  if(e.target.id==='suggest-submit'){submitSuggestion();return;}
  if(e.target.id==='post-submit'){submitPost();return;}
});
$('#modal-body').addEventListener('input',e=>{if(['color1','color2','direction'].includes(e.target.id))updateGradientPreview();});
document.addEventListener('click',e=>{
  if(e.target.id==='suggest-open'||e.target.id==='footer-suggest'){e.preventDefault();openSuggestion();}
  if(e.target.id==='create-post'){if(!supabase){toast('La communauté nécessite Supabase.','error');return;}createPost();}
  if(e.target.id==='profile-auth'){openAuth();}
  if(e.target.id==='admin-auth'){openAuth();}
  const suggestion=e.target.closest('[data-approve-suggestion]');if(suggestion)approveItem('suggestions',suggestion.dataset.approveSuggestion);
  const post=e.target.closest('[data-approve-post]');if(post)approveItem('posts',post.dataset.approvePost);
});
$('#year').textContent=new Date().getFullYear();
setLanguage(store.get('language','fr'));initTheme();renderCategories();renderTools();initSupabase();
const initialView=location.hash.replace('#','');if(['home','tools','favorites','community','profile','admin','help','privacy'].includes(initialView))setView(initialView);else setView('home');
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
