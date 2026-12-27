// All text of the site: EN / DE / AZ. Rules: short, factual, calm. No "luxury", "unique", "best". Units m².
export const LANGS = ['en', 'de', 'az'];
const L = (en, de, az) => ({ en, de, az });

export const CONTACT = {
  email: 'studio@lachinguluyev.com', phone: '+994 51 609 60 23', tel: '+994516096023',
  social: [
    ['Instagram', 'https://www.instagram.com/lachin.interiors'],
    ['Behance', 'https://www.behance.net/lachinguluyev'],
    ['LinkedIn', 'https://www.linkedin.com/in/lachinguluyev/'],
    ['YouTube', 'https://www.youtube.com/@lachinguluyev'],
  ],
};

export const T = {
  nav: { projects: L('Projects', 'Projekte', 'Layihələr'), interiors: L('Interiors', 'Interieurs', 'İnteryer'), visuals: L('Visuals', 'Visualisierung', 'Vizual'), services: L('Services', 'Leistungen', 'Xidmətlər'), about: L('About', 'Über uns', 'Haqqımızda'), contact: L('Contact', 'Kontakt', 'Əlaqə'), menu: L('Menu', 'Menü', 'Menyu'), close: L('Close', 'Schließen', 'Bağla'), skip: L('Skip to content', 'Zum Inhalt', 'Məzmuna keç'), lang: L('Language', 'Sprache', 'Dil') },
  role: { id: L('Interiors', 'Interieurs', 'İnteryer'), viz: L('Visuals', 'Visualisierung', 'Vizual'), rt: L('Real-time interactive technology', 'Interaktive Echtzeit-Technologie', 'Real vaxt interaktiv texnologiya') },
  home: {
    h1: [L('Interior design', 'Interior Design', 'İnteryer dizaynı'), L('and visuals', 'und Visualisierung', 'və vizualizasiya')],
    pause: L('Pause', 'Pause', 'Dayandır'), play: L('Play', 'Abspielen', 'Davam et'), show: L('Show', 'Zeigen', 'Göstər'),
    more: L('See the service', 'Zur Leistung', 'Xidmətə bax'),
    fields: {
      id: L('Layout, materials and light, with the drawings needed to build the room.', 'Grundriss, Materialien und Licht, mit den Zeichnungen, die für den Bau nötig sind.', 'Plan, material və işıq, otağı tikmək üçün lazım olan çertyojlarla birlikdə.'),
      viz: L('Photorealistic images, films and 360° tours. You see the room and decide before work starts.', 'Fotorealistische Bilder, Filme und 360°-Touren. Sie sehen den Raum und entscheiden, bevor die Arbeiten beginnen.', 'Fotorealistik şəkillər, filmlər və 360° turlar. Otağı görür, qərarı iş başlamazdan əvvəl verirsiniz.'),
      rt: L('The design as an interactive model in Unreal Engine. Walk through the rooms and change the time of day.', 'Der Entwurf als interaktives Modell in Unreal Engine. Gehen Sie durch die Räume und ändern Sie die Tageszeit.', 'Dizayn Unreal Engine-də interaktiv model kimi. Otaqları gəzir, günün vaxtını dəyişirsiniz.'),
    },
    title: L('LACHIN INTERIORS | Interior design and 3D visualisation, Baku', 'LACHIN INTERIORS | Interior Design und 3D-Visualisierung, Baku', 'LACHIN INTERIORS | İnteryer dizaynı və 3D vizualizasiya, Bakı'),
    desc: L('Interior design studio in Baku, founded by Lachin Guluyev. Residential, hospitality and commercial interiors, from the first concept and visualisation to the finished space.', 'Interior-Design-Studio in Baku, gegründet von Lachin Guluyev. Wohnräume, Hotels, Restaurants und Gewerberäume, vom ersten Konzept und der Visualisierung bis zum fertigen Raum.', 'Bakıda interyer dizaynı studiyası, təsisçi Lachin Guluyev. Yaşayış, otel, restoran və kommersiya məkanları: ilk konsepsiya və vizualizasiyadan hazır məkana qədər.'),
    intro: L('We design residential, hospitality and commercial interiors, from the first concept and visualisation to the finished space.', 'Wir gestalten Wohnräume, Hotels, Restaurants und Gewerberäume, vom ersten Konzept und der Visualisierung bis zum fertigen Raum.', 'Yaşayış, otel, restoran və kommersiya məkanlarını layihələndiririk: ilk konsepsiya və vizualizasiyadan hazır məkana qədər.'),
    introLink: L('What we do', 'Was wir tun', 'Nə edirik'),
    sel: L('Selected projects', 'Ausgewählte Projekte', 'Seçilmiş layihələr'),
    all: L('All projects', 'Alle Projekte', 'Bütün layihələr'),
    pair: [L('Rendered,', 'Gerendert,', 'Əvvəl render,'), L('then built', 'dann gebaut', 'sonra tikilmiş otaq')],
    pairText: L('We draw a room in 3D before it is built, so layout, materials and light are decided early. Drag the line to compare the render with the photograph.', 'Wir zeichnen einen Raum in 3D, bevor er gebaut wird. So stehen Grundriss, Materialien und Licht früh fest. Ziehen Sie die Linie, um Rendering und Foto zu vergleichen.', 'Otağı tikilməzdən əvvəl 3D-də çəkirik, ona görə plan, material və işıq erkən qərarlaşır. Render ilə fotonu müqayisə etmək üçün xətti sürüşdürün.'),
    recog: L('Recognition', 'Auszeichnungen', 'Mükafat və media'),
  },
  pair: { render: L('Render', 'Rendering', 'Render'), photo: L('Photograph', 'Foto', 'Foto'), site: L('On site', 'Baustelle', 'Tikintidə'), scene: L('3ds Max scene', '3ds-Max-Szene', '3ds Max səhnəsi'), aria: L('Compare the two images', 'Die beiden Bilder vergleichen', 'İki şəkli müqayisə et') },
  proj: {
    title: L('Projects | LACHIN INTERIORS', 'Projekte | LACHIN INTERIORS', 'Layihələr | LACHIN INTERIORS'),
    desc: L('Interiors, finished projects and 3D visualisation by LACHIN INTERIORS, Baku.', 'Interieurs, realisierte Projekte und 3D-Visualisierung von LACHIN INTERIORS, Baku.', 'LACHIN INTERIORS studiyasının interyerləri, tikilmiş layihələri və 3D vizualizasiyaları, Bakı.'),
    all: L('All', 'Alle', 'Hamısı'),
    titles: { interiors: L('Interiors | LACHIN INTERIORS', 'Interieurs | LACHIN INTERIORS', 'İnteryer | LACHIN INTERIORS'), visuals: L('Visuals | LACHIN INTERIORS', 'Visualisierung | LACHIN INTERIORS', 'Vizual | LACHIN INTERIORS') },
    descs: { interiors: L('Residential, hospitality and commercial interiors by LACHIN INTERIORS, Baku.', 'Wohnräume, Hotels, Restaurants und Gewerberäume von LACHIN INTERIORS, Baku.', 'LACHIN INTERIORS studiyasının yaşayış, otel, restoran və kommersiya interyerləri, Bakı.'), visuals: L('Architectural renders, product visuals, real-time interactive technology and 360° virtual reality by LACHIN INTERIORS, Baku.', 'Architektur-Renderings, Produktbilder, interaktive Echtzeit-Technologie und 360° Virtual Reality von LACHIN INTERIORS, Baku.', 'LACHIN INTERIORS studiyasının memarlıq renderləri, məhsul vizualları, real vaxt interaktiv texnologiyası və 360° virtual reallıq turları, Bakı.') },
    none: L('No project is published in this category yet.', 'In dieser Kategorie ist noch kein Projekt veröffentlicht.', 'Bu bölmədə hələ dərc olunmuş layihə yoxdur.'), noneB: L('Tell us about yours', 'Erzählen Sie uns von Ihrem', 'Öz layihəniz haqqında yazın'),
    prev: L('Previous project', 'Vorheriges Projekt', 'Əvvəlki layihə'),
    filter: L('Filter projects', 'Projekte filtern', 'Layihələri seç'),
    next: L('Next project', 'Nächstes Projekt', 'Növbəti layihə'), plan: L('Floor plan', 'Grundriss', 'Plan'), film: L('Watch the film on YouTube', 'Film auf YouTube ansehen', 'Filmə YouTube-da bax'),
    prevImg: L('Previous image', 'Vorheriges Bild', 'Əvvəlki şəkil'), nextImg: L('Next image', 'Nächstes Bild', 'Növbəti şəkil'), open: L('Enlarge image and show details', 'Bild vergrößern und Details anzeigen', 'Şəkli böyüt və məlumata bax'), info: L('Show info', 'Info anzeigen', 'Məlumat'), hide: L('Hide info', 'Info ausblenden', 'Məlumatı gizlət'),
  },
  about: {
    title: L('About | LACHIN INTERIORS', 'Über uns | LACHIN INTERIORS', 'Haqqımızda | LACHIN INTERIORS'),
    desc: L('LACHIN INTERIORS is an interior design & visualisation studio in Baku, founded by Lachin Guluyev.', 'LACHIN INTERIORS ist ein Studio für Interior Design & Visualisierung in Baku, gegründet von Lachin Guluyev.', 'LACHIN INTERIORS Bakıda interyer dizayn və vizualizasiya studiyasıdır, təsisçisi Lachin Guluyevdir.'),
    ask: L('Who are we?', 'Wer sind wir?', 'Biz kimik?'),
    say: L('We are an interior design & visualisation studio in Baku.', 'Wir sind ein Studio für Interior Design & Visualisierung in Baku.', 'Biz Bakıda interyer dizayn və vizualizasiya studiyasıyıq.'),
    p: [
      L('We design residential apartments, private homes, hotels, restaurants and offices. The work starts with the plan: how you move, where things are kept, where the light comes from.', 'Wir gestalten Wohnungen, Privathäuser, Hotels, Restaurants und Büros. Die Arbeit beginnt mit dem Grundriss: wie Sie sich bewegen, wo die Dinge ihren Platz haben, woher das Licht kommt.', 'Mənzil, fərdi ev, otel, restoran və ofis interyerləri edirik. İş plandan başlayır: otaqda necə hərəkət edirsiniz, əşyalar harada saxlanır, işıq haradan düşür.'),
      L('Then we build the room in 3D. You see the materials, the furniture and the evening light before anything is bought, and you can still change your mind.', 'Dann bauen wir den Raum in 3D. Sie sehen Materialien, Möbel und Abendlicht, bevor etwas gekauft wird, und können sich noch umentscheiden.', 'Sonra otağı 3D-də qururuq. Materialı, mebeli və axşam işığını hələ heç nə alınmadan görürsünüz, fikrinizi də dəyişə bilərsiniz.'),
      L('We make these images for others too. Architects, developers and brands send us a design, and we return renders, films, real-time applications and 360° tours.', 'Solche Bilder machen wir auch für andere. Architekturbüros, Bauträger und Marken schicken uns einen Entwurf, und wir liefern Renderings, Filme, Echtzeit-Anwendungen und 360°-Touren.', 'Bu vizualları başqaları üçün də hazırlayırıq. Memarlar, developerlər və brendlər bizə dizaynı göndərir, biz render, film, real vaxt tətbiqi və 360° tur təhvil veririk.'),
      L('The studio was founded by Lachin Guluyev, an interior designer and 3D visualisation artist with 8 years of experience.', 'Gegründet wurde das Studio von Lachin Guluyev, Interior Designer und 3D Visualisation Artist mit 8 Jahren Erfahrung.', 'Studiyanı 8 illik təcrübəsi olan interyer dizayneri və 3D vizualizasiya artisti Lachin Guluyev təsis edib.'),
    ],
    role: L('Founder, Interior Designer & 3D Visualisation Artist', 'Founder, Interior Designer & 3D Visualisation Artist', 'Təsisçi, Interior Designer & 3D Visualisation Artist'),
  },
  svc: {
    title: L('Services | LACHIN INTERIORS', 'Leistungen | LACHIN INTERIORS', 'Xidmətlər | LACHIN INTERIORS'),
    desc: L('Interior design and 3D visualisation: layout, materials, lighting, renders, animation and 360° tours.', 'Interior Design und 3D-Visualisierung: Grundriss, Materialien, Licht, Renderings, Animation und 360°-Touren.', 'İnteryer dizaynı və 3D vizualizasiya: plan, material, işıq, render, animasiya və 360° turlar.'),
    lead: L('We design interiors for the people who will use them. Visuals we also make as an outsourced service for architects, developers and brands.', 'Interieurs entwerfen wir für die Menschen, die sie nutzen. Visualisierungen machen wir auch als externer Service für Architekturbüros, Bauträger und Marken.', 'İnteryeri orada yaşayan və işləyən insanlar üçün layihələndiririk. Vizualı memarlar, developerlər və brendlər üçün autsors xidmət kimi də hazırlayırıq.'),
    // one row per service: name, one or two sentences, what you receive
    rows: [
      [L('Interior design', 'Interior Design', 'İnteryer dizaynı'),
        L('Residential apartments, private homes, hotels, restaurants and offices, from the floor plan to the drawings the builders work from.', 'Wohnungen, Privathäuser, Hotels, Restaurants und Büros, vom Grundriss bis zu den Zeichnungen, nach denen gebaut wird.', 'Mənzil, fərdi ev, otel, restoran və ofislər: plandan ustaların işlədiyi çertyojlara qədər.'),
        [L('Floor and furniture plan', 'Grundriss und Möblierung', 'Otaq və mebel planı'), L('Moodboard and materials', 'Moodboard und Materialien', 'Moodboard və materiallar'), L('Lighting plan', 'Lichtplan', 'İşıq planı'), L('Renders of the rooms', 'Renderings der Räume', 'Otaqların renderi')]],
      [L('Architectural renders', 'Architektur-Renderings', 'Memarlıq renderləri'),
        L('Houses, residential complexes and hotels, shown before they are built.', 'Häuser, Wohnanlagen und Hotels, gezeigt bevor sie gebaut sind.', 'Evlər, yaşayış kompleksləri və otellər tikilməzdən əvvəl göstərilir.'),
        [L('Exteriors and interiors', 'Außenansichten und Innenräume', 'Eksteryer və interyer'), L('Still images', 'Bilder', 'Şəkillər'), L('Short films', 'Kurze Filme', 'Qısa filmlər')]],
      [L('Product visuals', 'Produktbilder', 'Məhsul vizualları'),
        L('Furniture, objects and vehicles in a scene built for them.', 'Möbel, Objekte und Fahrzeuge in einer eigens gebauten Szene.', 'Mebel, əşya və avtomobillər onlar üçün qurulan səhnədə.'),
        [L('Images for the catalogue', 'Bilder für den Katalog', 'Kataloq üçün şəkillər'), L('Images for the website', 'Bilder für die Website', 'Sayt üçün şəkillər'), L('Close-ups', 'Nahaufnahmen', 'Yaxın planlar')]],
      [L('Real-time interactive technology', 'Interaktive Echtzeit-Technologie', 'Real vaxt interaktiv texnologiya'),
        L('The design as an interactive model in Unreal Engine. You walk through it on a screen or a tablet.', 'Der Entwurf als interaktives Modell in Unreal Engine. Sie gehen am Bildschirm oder Tablet hindurch.', 'Dizayn Unreal Engine-də interaktiv model kimi. Onu ekranda və ya planşetdə gəzirsiniz.'),
        [L('Drone and walking view', 'Drohnen- und Fußgängeransicht', 'Dron və piyada görünüşü'), L('Time of day and weather', 'Tageszeit und Wetter', 'Günün vaxtı və hava'), L('Furnished rooms', 'Möblierte Räume', 'Mebelli otaqlar')]],
      [L('360° virtual reality', '360° Virtual Reality', '360° virtual reallıq'),
        L('A tour from room to room that you open with a link.', 'Ein Rundgang von Raum zu Raum, den Sie über einen Link öffnen.', 'Linklə açılan, otaqdan otağa keçən tur.'),
        [L('In the browser', 'Im Browser', 'Brauzerdə'), L('On the phone', 'Auf dem Handy', 'Telefonda'), L('With a VR headset', 'Mit VR-Brille', 'VR eynəyi ilə')]],
    ],
    end: L('What are you working on?', 'Woran arbeiten Sie?', 'Siz nə üzərində işləyirsiniz?'),
    endB: L('Write to us', 'Schreiben Sie uns', 'Bizə yazın'),
    see: L('See projects', 'Projekte ansehen', 'Layihələrə bax'),
    vrTitle: L('360° virtual reality | LACHIN INTERIORS', '360° Virtual Reality | LACHIN INTERIORS', '360° virtual reallıq | LACHIN INTERIORS'), vrDesc: L('Walk through an apartment by LACHIN INTERIORS in Baku as a 360° tour, in the browser or with a VR headset.', 'Eine Wohnung von LACHIN INTERIORS in Baku als 360°-Tour, im Browser oder mit VR-Brille.', 'LACHIN INTERIORS studiyasının Bakıdakı mənzilini 360° turda gəzin, brauzerdə və ya VR eynəyi ilə.'),
    vrKind: L('360° virtual reality', '360° Virtual Reality', '360° virtual reallıq'),
    tourH: [L('Walk through', 'Rundgang', 'Mənzili gəzin'), L('an apartment', 'durch eine Wohnung', '360° turda')],
    tourT: L('Armoni Residence in Baku as a 360° tour. Drag to look around, and choose a room from the small images below.', 'Armoni Residence in Baku als 360°-Tour. Ziehen, um sich umzusehen, und den Raum über die kleinen Bilder unten wählen.', 'Bakıda Armoni Residence 360° tur kimi. Ətrafa baxmaq üçün sürüşdürün, otağı aşağıdakı kiçik şəkillərdən seçin.'),
    tourB: L('Start the 360° tour', '360°-Tour starten', '360° turu başlat'), tourO: L('Open in a new window', 'In neuem Fenster öffnen', 'Yeni pəncərədə aç'),
    three: [L('Site,', 'Baustelle,', 'Tikinti,'), L('then render', 'dann Rendering', 'sonra render')],
    threeT: L('Villa 143 in Baku: the house during construction and the design from the same viewpoints.', 'Villa 143 in Baku: das Haus während der Bauzeit und der Entwurf aus denselben Blickwinkeln.', 'Bakıda Villa 143: tikinti vaxtı ev və eyni bucaqlardan dizaynı.'),
  },
  rt: {
    title: L('Real-time walkthroughs in Unreal Engine | LACHIN INTERIORS', 'Echtzeit-Rundgänge in Unreal Engine | LACHIN INTERIORS', 'Unreal Engine-də real vaxt gəzintisi | LACHIN INTERIORS'),
    desc: L('Interiors and residential projects as interactive models in Unreal Engine: walk through the rooms before they are built.', 'Interieurs und Wohnprojekte als interaktive Modelle in Unreal Engine: durch die Räume gehen, bevor sie gebaut sind.', 'İnteryerlər və yaşayış layihələri Unreal Engine-də interaktiv model kimi: otaqları tikilməzdən əvvəl gəzin.'),
    h: [L('Walk through it', 'Hindurchgehen,', 'Tikilməzdən əvvəl'), L('before it is built', 'bevor gebaut wird', 'içində gəzin')],
    lead: L('We turn a design into an interactive model in Unreal Engine. On a screen or a tablet, you move through the rooms freely instead of looking at fixed images.', 'Wir machen aus einem Entwurf ein interaktives Modell in Unreal Engine. Am Bildschirm oder Tablet bewegen Sie sich frei durch die Räume, statt feste Bilder anzusehen.', 'Dizaynı Unreal Engine-də interaktiv modelə çeviririk. Ekranda və ya planşetdə hazır şəkillərə baxmaq əvəzinə otaqlarda sərbəst hərəkət edirsiniz.'),
    use: [
      [L('For a home', 'Für ein Zuhause', 'Ev üçün'), L('Check the layout, the heights and the materials at 1:1 scale before anything is ordered.', 'Grundriss, Höhen und Materialien im Maßstab 1:1 prüfen, bevor etwas bestellt wird.', 'Sifarişdən əvvəl planı, hündürlükləri və materialları 1:1 ölçüdə yoxlayın.')],
      [L('For a development', 'Für ein Bauprojekt', 'Yaşayış layihəsi üçün'), L('A sales application with drone view, surroundings and furnished interiors, for the showroom or a client meeting.', 'Eine Vertriebsanwendung mit Drohnenansicht, Umgebung und möblierten Innenräumen, für den Showroom oder das Kundengespräch.', 'Satış ofisi və ya müştəri görüşü üçün tətbiq: dron görünüşü, ətraf mühit və mebelli interyerlər.')],
    ],
    can: [
      [L('Views', 'Ansichten', 'Görünüş'), L('Drone view and walking view', 'Drohnen- und Fußgängeransicht', 'Dron və piyada görünüşü')],
      [L('Interiors', 'Innenräume', 'İnteryer'), L('Furnished rooms at 1:1 scale', 'Möblierte Räume im Maßstab 1:1', '1:1 ölçüdə mebelli otaqlar')],
      [L('Light', 'Licht', 'İşıq'), L('Season, weather and time of day', 'Jahreszeit, Wetter und Tageszeit', 'Fəsil, hava və günün vaxtı')],
      [L('Surroundings', 'Umgebung', 'Ətraf'), L('Nearby places with distances', 'Orte in der Nähe mit Entfernung', 'Yaxın yerlər və məsafələr')],
      [L('Images', 'Bilder', 'Şəkil'), L('Gallery, film camera and screenshots', 'Galerie, Filmkamera und Screenshots', 'Qalereya, kino kamerası və skrinşot')],
    ],
    cap: L('Recorded in the application', 'In der Anwendung aufgenommen', 'Tətbiqin içindən çəkilib'),
    film: L('Full presentation', 'Gesamte Präsentation', 'Tam təqdimat'), film2: L('Interior mode', 'Interior-Modus', 'İnteryer rejimi'), yt: L('Film on YouTube', 'Film auf YouTube', 'YouTube-da film'),
    more: L('More about real time', 'Mehr über Echtzeit', 'Real vaxt haqqında'),
  },
  con: {
    title: L('Contact | LACHIN INTERIORS', 'Kontakt | LACHIN INTERIORS', 'Əlaqə | LACHIN INTERIORS'),
    desc: L('Contact LACHIN INTERIORS in Baku: studio@lachinguluyev.com, +994 51 609 60 23.', 'Kontakt zu LACHIN INTERIORS in Baku: studio@lachinguluyev.com, +994 51 609 60 23.', 'Bakıda LACHIN INTERIORS ilə əlaqə: studio@lachinguluyev.com, +994 51 609 60 23.'),
    ask: [L('Tell us', 'Erzählen Sie uns', 'Məkanınız'), L('about your space', 'von Ihrem Raum', 'haqqında yazın')],
    baku: L('Baku', 'Baku', 'Bakı'), bakuA: L('Khagani Street, Nasimi', 'Khagani-Straße, Nasimi', 'Xaqani küçəsi, Nəsimi'),
    sum: L('Sumgayit', 'Sumgait', 'Sumqayıt'), sumA: L('Bulvar Street 67A, AZ5000', 'Bulvar-Straße 67A, AZ5000', 'Bulvar küçəsi 67A, AZ5000'),
    hours: L('Monday to Friday, 09:00–18:00', 'Montag bis Freitag, 09:00–18:00', 'Bazar ertəsi – cümə, 09:00–18:00'),
    name: L('Name', 'Name', 'Ad'), mail: L('Email', 'E-Mail', 'E-poçt'), need: L('What do you need?', 'Was benötigen Sie?', 'Sizə nə lazımdır?'), both: L('Both', 'Beides', 'Hər ikisi'),
    area: L('Area in m² (optional)', 'Fläche in m² (optional)', 'Sahə, m² (istəyə bağlı)'), msg: L('Project and location', 'Projekt und Ort', 'Layihə və yerləşdiyi yer'),
    files: L('Plans or photos (optional, up to 10 MB)', 'Pläne oder Fotos (optional, bis 10 MB)', 'Plan və ya fotolar (istəyə bağlı, 10 MB-a qədər)'),
    send: L('Send enquiry', 'Anfrage senden', 'Müraciəti göndər'), sending: L('Sending…', 'Wird gesendet…', 'Göndərilir…'),
    ok: L('Thank you, your enquiry was sent. We will reply by email.', 'Danke, Ihre Anfrage wurde gesendet. Wir antworten per E-Mail.', 'Təşəkkür edirik, müraciətiniz göndərildi. E-poçtla cavab verəcəyik.'),
    err: L('The enquiry was not sent. Please write to studio@lachinguluyev.com.', 'Die Anfrage wurde nicht gesendet. Bitte schreiben Sie an studio@lachinguluyev.com.', 'Müraciət göndərilmədi. Zəhmət olmasa studio@lachinguluyev.com ünvanına yazın.'),
    big: L('The files are larger than 10 MB. Please send them by email.', 'Die Dateien sind größer als 10 MB. Bitte per E-Mail senden.', 'Fayllar 10 MB-dan böyükdür. Zəhmət olmasa e-poçtla göndərin.'),
    local: L('Local preview: the form is not connected here.', 'Lokale Vorschau: Das Formular ist hier nicht verbunden.', 'Lokal baxış: forma burada qoşulu deyil, heç nə göndərilmədi.'),
    miss: L('Please fill in name, email and project.', 'Bitte Name, E-Mail und Projekt ausfüllen.', 'Zəhmət olmasa ad, e-poçt və layihə xanalarını doldurun.'),
  },
  foot: { call: [L('Start', 'Ein Projekt', 'Layihəyə'), L('a project', 'beginnen', 'başlayaq')], write: L('Write to us', 'Schreiben Sie uns', 'Bizə yazın') },
  meta: {
    cat: L('Category', 'Kategorie', 'Kateqoriya'),
    design: L('Design', 'Design', 'Dizayn'), lead: L('Lead designer', 'Lead Designer', 'Baş dizayner'), viz: L('Visualisation', 'Visualisierung', 'Vizualizasiya'), place: L('Location', 'Ort', 'Yer'), area: L('Area', 'Fläche', 'Sahə'), year: L('Year', 'Jahr', 'İl'), status: L('Status', 'Status', 'Status'), built: L('Built', 'Realisiert', 'Tikilib'), constr: L('Built', 'Realisiert', 'Tikilib'), unbuilt: L('Unbuilt', 'Nicht realisiert', 'Tikilməyib'), tech: L('Technique', 'Technik', 'Texnika'), cgi: L('Full CGI, no AI', 'Vollständig CGI, keine KI', 'Tam CGI, AI yoxdur'), soft: L('Software', 'Software', 'Proqramlar'), arch: L('Architect', 'Architekt', 'Memar'), dteam: L('Design team', 'Entwurfsteam', 'Dizayn komandası'), drone: L('Drone photography', 'Drohnenfotografie', 'Dron çəkilişi'), award: L('Award', 'Auszeichnung', 'Mükafat'), feat: L('Featured by', 'Vorgestellt von', 'Paylaşan') },
};

// Two main categories and their parts. [key, name, what it covers]. A project carries its keys in `cat`.
export const CATS = {
  interiors: [
    ['residential', L('Residential', 'Wohnen', 'Yaşayış'), L('Apartments, houses and villas', 'Wohnungen, Häuser und Villen', 'Mənzillər, evlər və villalar')],
    ['hospitality', L('Hospitality', 'Hotel und Gastronomie', 'Otel və restoran'), L('Hotels, restaurants, cafés and lounges', 'Hotels, Restaurants, Cafés und Lounges', 'Otellər, restoranlar, kafelər və lounge məkanları')],
    ['commercial', L('Commercial', 'Gewerbe', 'Kommersiya'), L('Offices, shops and showrooms', 'Büros, Geschäfte und Showrooms', 'Ofislər, mağazalar və şourumlar')],
  ],
  visuals: [
    ['architectural', L('Architectural renders', 'Architektur-Renderings', 'Memarlıq renderləri'), L('Interiors and exteriors, still images and short films', 'Innenräume und Außenansichten, Bilder und kurze Filme', 'İnteryer və eksteryer, şəkillər və qısa filmlər')],
    ['product', L('Product visuals', 'Produktbilder', 'Məhsul vizualları'), L('Furniture, objects and vehicles for catalogue and web', 'Möbel, Objekte und Fahrzeuge für Katalog und Web', 'Kataloq və sayt üçün mebel, əşya və avtomobillər')],
    ['real-time', L('Real-time interactive technology', 'Interaktive Echtzeit-Technologie', 'Real vaxt interaktiv texnologiya'), L('The design as an interactive model in Unreal Engine', 'Der Entwurf als interaktives Modell in Unreal Engine', 'Dizayn Unreal Engine-də interaktiv model kimi')],
    ['virtual-reality', L('360° virtual reality', '360° Virtual Reality', '360° virtual reallıq'), L('A tour from room to room, in the browser or with a VR headset', 'Rundgang von Raum zu Raum, im Browser oder mit VR-Brille', 'Otaqdan otağa tur, brauzerdə və ya VR eynəyi ilə')],
  ],
};

export const RECOGNITION = [
  { y: '2026', who: 'Azad Azerbaijan TV', im: 'press/tv', what: L('Studio interview about 3D technology', 'Studiointerview über 3D-Technologie', '3D texnologiyaları haqqında studiya müsahibəsi'), url: 'https://youtu.be/1BGaoP2Wnj8?t=1868' },
  { y: '2025', who: 'Azerbaijan Design Award', im: 'press/award', what: L('1st place, Visualisation', '1. Platz, Visualisierung', '1-ci yer, Vizualizasiya') },
  { y: '2020', who: 'Renderize', im: 'press/renderize', what: L('Archviz Artist of the Month, November', 'Archviz Artist des Monats, November', 'Noyabr ayının archviz artisti') },
  { y: '2020', who: 'Black Mamba Magazine', im: 'press/mamba', what: L('Tokyo Apartment published', 'Tokyo Apartment veröffentlicht', 'Tokyo Apartment layihəsi dərc olunub') },
];

const K = { apt: L('Apartment', 'Wohnung', 'Mənzil'), house: L('House interior', 'Hausinterieur', 'Ev interyeri'), villa: L('Villa interior', 'Villeninterieur', 'Villa interyeri'), ph: L('House', 'Wohnhaus', 'Fərdi ev'), ext: L('Exterior', 'Außenansicht', 'Eksteryer'), hotel: L('Hotel exterior', 'Hotel, Außenansicht', 'Otel eksteryeri'), concept: L('Concept film', 'Konzeptfilm', 'Konsept film'), app: L('Real-time application', 'Echtzeit-Anwendung', 'Real vaxt tətbiqi'), prod: L('Product images', 'Produktbilder', 'Məhsul vizualları'), study: L('Visualisation study', 'Visualisierungsstudie', 'Vizualizasiya işi'), done: L('Finished', 'Fertiggestellt', 'Hazır'), draw: L('Design', 'Entwurf', 'Dizayn') };
const P = { baku: L('Baku', 'Baku', 'Bakı'), wc: L('White City, Baku', 'White City, Baku', 'Ağ Şəhər, Bakı'), sum: L('Sumgayit', 'Sumgait', 'Sumqayıt') };
const studio = [['design', 'LACHIN INTERIORS'], ['lead', 'Lachin Guluyev']], viz = [['viz', 'Lachin Guluyev']];
const CORONA = '3ds Max, Corona Renderer, Photoshop';

// wall: colour taken from the project's own render; it paints the page behind it.
// cat: keys from CATS. open: photograph that fills the first screen, or null when the page starts on the grid.
// grid: photographs in the order they stand, image:columns(:vertical position in %). The ruler has 12 columns: portrait 4, landscape 8, pair 6, whole row 12. Every row adds up to 12;
// a page without `open` starts with the text in 4 columns, so its first photographs add up to 8. film = the project's short film, plan = the floor plan.
export const PROJECTS = [
  { id: 'mountain-house', wall: '#d1cdca', name: 'Mountain House', cat: 'interiors residential', kind: K.house, year: '2026', open: '1', grid: '4:12 2:4 3:4 5:4',
    meta: [...studio, ['tech', T.meta.cgi], ['soft', CORONA]],
    text: [L('Kitchen, dining and living share one long room that opens to the valley. Natural wood, stone and soft neutral tones keep it warm and calm. The architectural lines stay clean.', 'Küche, Essplatz und Wohnbereich teilen sich einen langen Raum, der sich zum Tal öffnet. Holz, Stein und weiche, neutrale Töne machen ihn warm und ruhig. Die architektonischen Linien bleiben klar.', 'Mətbəx, yemək və qonaq hissəsi vadiyə açılan bir uzun otaqda birləşir. Təbii ağac, daş və yumşaq neytral tonlar məkanı isti və sakit saxlayır. Memarlıq xətləri təmiz qalır.'),
           L('The visualisation shows the concept, the materials and the proportions before the space becomes real.', 'Die Visualisierung zeigt Konzept, Materialien und Proportionen, bevor der Raum Wirklichkeit wird.', 'Vizualizasiya məkan reallaşmazdan əvvəl konsepsiyanı, materialları və proporsiyaları göstərir.')],
    pairs: { h: [L('Scene,', 'Szene,', 'Səhnə,'), L('then render', 'dann Rendering', 'sonra render')], t: L('Every image starts as a scene in 3ds Max: geometry, cameras, materials and light.', 'Jedes Bild beginnt als Szene in 3ds Max: Geometrie, Kameras, Materialien und Licht.', 'Hər şəkil 3ds Max səhnəsi kimi başlayır: həndəsə, kameralar, materiallar və işıq.'), items: [['mountain-living', 'scene', 'render'], ['mountain-table', 'scene', 'render']] } },
  { id: 'armoni-residence', wall: '#d2c9bf', name: 'Armoni Residence', cat: 'interiors residential', kind: K.apt, place: P.baku, year: '2026', open: '1', grid: '2:8 3:4 4:8 5:4 6:4 7:4 8:4 9:8 10:4 11:4 12:4 13:4',
    meta: [...studio, ['place', P.baku], ['area', '110 m²'], ['year', '2026']],
    text: [L('This 110 m² apartment in Armoni Residence in Baku is designed as a dialogue between elegance, modernity and timeless aesthetics.', 'Diese 110 m² große Wohnung in der Armoni Residence in Baku ist als Dialog zwischen Eleganz, Moderne und zeitloser Ästhetik entworfen.', 'Bakıdakı Armoni Residence-də yerləşən bu 110 m² mənzil zəriflik, müasirlik və zamansız estetika arasında dialoq kimi düşünülüb.'),
           L('The design began with a single intention: to create a home that feels both refined and effortless to live in. Warm neutral tones set a calm backdrop. Marble and dark wood are the main materials, and classic architectural details add structure and rhythm to the walls.', 'Der Entwurf begann mit einer einzigen Absicht: ein Zuhause zu schaffen, das edel wirkt und in dem es sich mühelos leben lässt. Warme, neutrale Töne bilden einen ruhigen Hintergrund. Marmor und dunkles Holz sind die Hauptmaterialien, klassische Architekturdetails geben den Wänden Struktur und Rhythmus.', 'Dizayn bir niyyətlə başladı: həm zərif, həm də yaşamaq üçün rahat bir ev yaratmaq. İsti neytral tonlar sakit fon yaradır. Əsas materiallar mərmər və tünd ağacdır, klassik memarlıq detalları divarlara quruluş və ritm verir.'),
           L('The cool, veined surface of the marble balances the warmth of the wood, and soft neutral finishes tie the rooms into one continuous atmosphere.', 'Die kühle, geäderte Oberfläche des Marmors gleicht die Wärme des Holzes aus, und weiche, neutrale Oberflächen verbinden die Räume zu einer durchgehenden Atmosphäre.', 'Mərmərin sərin, damarlı səthi ağacın istiliyini tarazlayır, yumşaq neytral üzlüklər isə otaqları vahid atmosferdə birləşdirir.')],
    link: ['360-virtual-reality', L('Walk through this apartment in 360°', 'Diese Wohnung in 360° begehen', 'Bu mənzili 360° turda gəzin')] },
  { id: 'white-city-apartment', wall: '#463426', name: 'White City Apartment', cat: 'interiors residential', place: P.baku, year: '2026', open: '1', grid: '2:8 3:4 6:4 4:8 5:8 7:4 9:4 8:4 plan:4',
    meta: [...studio, ['place', P.baku], ['year', '2026'], ['status', T.meta.built]],
    text: [L('A contemporary apartment with natural textures, soft neutral tones and layered light. Dark wood and stone are set against bouclé and linen.', 'Eine zeitgenössische Wohnung mit natürlichen Texturen, weichen, neutralen Tönen und geschichtetem Licht. Dunkles Holz und Stein treffen auf Bouclé und Leinen.', 'Təbii teksturalar, yumşaq neytral tonlar və qat-qat işıqla qurulmuş müasir mənzil. Tünd ağac və daş, bukle və kətan parça ilə yanaşı işlənib.'),
           L('Two bedrooms sit on one side of the plan. On the other, kitchen, dining and living form one open space.', 'Zwei Schlafzimmer liegen auf einer Seite des Grundrisses. Auf der anderen bilden Küche, Essplatz und Wohnbereich einen offenen Raum.', 'Planın bir tərəfində iki yataq otağı yerləşir. O biri tərəfdə mətbəx, yemək və qonaq hissəsi bir açıq məkandır.')] },
  { id: 'knightsbridge-residence', wall: '#d3cac0', name: 'Knightsbridge Residence', cat: 'interiors residential', kind: K.apt, place: P.wc, year: '2024', open: '1', grid: '1:4 2:4 9:4 3:4 5:4 4:4 6:4 7:4 8:4', strip: L('From the bare shell to the design', 'Vom Rohbau zum Entwurf', 'Boş karkasdan dizayna qədər'),
    meta: [...studio, ['place', P.wc], ['area', '70 m²'], ['year', '2024']],
    text: [L('The apartment is in the Knightsbridge building in White City. The client asked for a simple, modern design on 70 m². All windows run from floor to ceiling, so daylight and the view lead the interior.', 'Die Wohnung liegt im Knightsbridge-Gebäude in White City. Gewünscht war ein einfaches, modernes Design auf 70 m². Alle Fenster reichen vom Boden bis zur Decke, Tageslicht und Aussicht bestimmen das Interieur.', 'Mənzil Ağ Şəhərdəki Knightsbridge binasındadır. Müştəri 70 m² üçün sadə və müasir dizayn istəyirdi. Bütün pəncərələr döşəmədən tavana qədərdir, ona görə interyeri gün işığı və mənzərə müəyyən edir.'),
           L('Pale oak, beige wall panels and veined stone keep the main rooms light. The bathroom turns dark, in deep blue tile.', 'Helle Eiche, beige Wandpaneele und geäderter Stein halten die Haupträume hell. Das Bad wird dunkel, in tiefblauen Fliesen.', 'Açıq palıd, bej divar panelləri və damarlı daş əsas otaqları işıqlı saxlayır. Hamam isə tünd göy kafel ilə fərqlənir.')] },
  { id: 'sea-breeze-villa', wall: '#5d5358', name: 'Sea Breeze Villa', cat: 'interiors residential', kind: K.villa, year: '2025', open: '1', grid: '2:8 3:4 4:4 5:8',
    meta: [...studio, ['year', '2025']],
    text: [L('A double-height living and dining room with a gallery above. Wood, polished marble and wallpaper bring classic detail to a modern layout.', 'Ein Wohn- und Essraum über zwei Geschosse mit Galerie. Holz, polierter Marmor und Tapeten bringen klassische Details in einen modernen Grundriss.', 'Üstündə qalereyası olan iki işıqlı qonaq və yemək otağı. Ağac, cilalı mərmər və divar kağızı müasir plana klassik detallar gətirir.')] },
  { id: 'dream-land-interior', wall: '#9d9185', name: 'Dream Land', cat: 'interiors residential', kind: K.apt, year: '2024', open: '4', grid: '1:4 4:4 3:4 2:4 5:8:80',
    meta: [...studio, ['year', '2024'], ['feat', 'Corona Renderer']],
    text: [L('A minimal apartment in soft colours and gentle light, designed to the client’s taste.', 'Eine minimalistische Wohnung in weichen Farben und sanftem Licht, gestaltet nach dem Geschmack des Kunden.', 'Müştərinin zövqünə görə hazırlanmış, yumşaq rəngli və mülayim işıqlı minimalist mənzil.'),
           L('The project was shared on the official Instagram page of Corona Renderer.', 'Das Projekt wurde auf der offiziellen Instagram-Seite von Corona Renderer geteilt.', 'Layihə Corona Renderer-in rəsmi Instagram səhifəsində paylaşılıb.')] },
  { id: 'sumgayit-apartment', wall: '#cec9c7', name: 'Sumgayit Apartment', cat: 'interiors residential', kind: K.draw, place: P.sum, year: '2025', open: '1', grid: '1:4 2:4 5:4 3:4 7:4 4:4 8:4 6:4 9:4', strip: L('The site before work started', 'Die Wohnung vor Beginn der Arbeiten', 'İş başlamazdan əvvəl mənzil'),
    meta: [...studio, ['place', P.sum], ['area', '60 m²'], ['year', '2025']],
    text: [L('The brief was a modern home with as much storage as possible in 60 m². Custom cabinets, bright tones and soft light keep the rooms open and practical.', 'Gewünscht war ein modernes Zuhause mit möglichst viel Stauraum auf 60 m². Einbauschränke, helle Töne und weiches Licht halten die Räume offen und praktisch.', 'Tapşırıq 60 m²-də mümkün qədər çox saxlama yeri olan müasir ev idi. Sifarişli şkaflar, açıq tonlar və yumşaq işıq otaqları geniş və rahat saxlayır.')],
    link: ['sumgayit-built', L('See the finished apartment', 'Die fertige Wohnung ansehen', 'Hazır mənzilə bax')] },
  { id: 'sumgayit-built', wall: '#999991', name: 'Sumgayit Apartment', cat: 'interiors residential', kind: K.done, place: P.sum, year: '2025–2026', open: null, grid: '1:4 2:4 4:4 3:4 7:4 5:4 9:4 8:4',
    meta: [...studio, ['place', P.sum], ['area', '60 m²'], ['year', '2025–2026'], ['status', T.meta.built]],
    text: [L('The same 60 m² apartment after completion: one bedroom, a living room and a kitchen in light tones with wood. The photographs were taken before the furniture arrived.', 'Dieselbe 60 m² große Wohnung nach der Fertigstellung: ein Schlafzimmer, ein Wohnzimmer und eine Küche in hellen Tönen mit Holz. Fotografiert, bevor die Möbel kamen.', 'Eyni 60 m² mənzil təmirdən sonra: bir yataq otağı, qonaq otağı və mətbəx, açıq tonlar və ağac. Fotolar mebel gəlməzdən əvvəl çəkilib.')],
    pairs: { h: T.home.pair, t: T.home.pairText, items: [['sumgayit-living', 'render', 'photo'], ['sumgayit-kitchen', 'render', 'photo']] },
    link: ['sumgayit-apartment', L('See the design of this apartment', 'Den Entwurf dieser Wohnung ansehen', 'Bu mənzilin dizaynına bax')] },
  { id: 'villa-143', wall: '#c2a78c', name: 'Villa 143', cat: 'interiors residential', kind: K.ph, place: P.baku, open: null, grid: '1:4 2:4',
    meta: [...studio, ['place', P.baku], ['status', T.meta.constr]],
    text: [L('Design and visualisation of a private house with classic elements on the facade.', 'Entwurf und Visualisierung eines privaten Wohnhauses mit klassischen Elementen an der Fassade.', 'Fasadında klassik elementlər olan fərdi evin dizaynı və vizualizasiyası.'),
           L('The photographs were taken on site during construction, from the same viewpoints as the renders.', 'Die Fotos entstanden während der Bauzeit, aus denselben Blickwinkeln wie die Renderings.', 'Fotolar tikinti zamanı, renderlərlə eyni bucaqlardan çəkilib.')],
    pairs: { h: T.svc.three, t: null, items: [['villa-exterior', 'site', 'render'], ['villa-kitchen', 'site', 'render']] } },
  { id: 'sea-breeze-hotel', wall: '#796c61', name: 'Sea Breeze Hotel', cat: 'visuals architectural', kind: K.hotel, open: null, grid: '1:8:62 2:6 3:6',
    meta: [...viz, ['soft', '3ds Max, Corona Renderer, Nano Banana Pro']],
    text: [L('Building model, environment and renders, made for the real estate sales team.', 'Gebäudemodell, Umgebung und Renderings, erstellt für das Immobilien-Vertriebsteam.', 'Daşınmaz əmlak satış komandası üçün hazırlanmış bina modeli, ətraf mühit və renderlər.')] },
  { id: 'riviera', wall: '#3f3f30', name: 'Riviera', cat: 'visuals architectural', kind: K.ext, open: '1', grid: '2:6 3:6',
    meta: [...viz, ['dteam', 'Sea Breeze'], ['status', T.meta.unbuilt]],
    text: [L('A residential complex of three buildings with two large pools, a planted landscape and a sea view. The facade is travertine. Architectural design and visualisation are by Lachin Guluyev, working with the Sea Breeze design team.', 'Eine Wohnanlage aus drei Gebäuden mit zwei großen Pools, bepflanzter Landschaft und Meerblick. Die Fassade ist aus Travertin. Architekturentwurf und Visualisierung stammen von Lachin Guluyev, in Zusammenarbeit mit dem Entwurfsteam von Sea Breeze.', 'Üç binadan ibarət yaşayış kompleksi: iki böyük hovuz, yaşıl landşaft və dəniz mənzərəsi. Fasad travertindir. Memarlıq dizaynı və vizualizasiya Lachin Guluyevə məxsusdur, layihə Sea Breeze dizayn komandası ilə birgə hazırlanıb.')] },
  { id: 'swiss-archviz', wall: '#535c66', name: 'Swiss Residential', cat: 'visuals architectural', kind: K.ext, year: '2026', open: null, video: 'swiss', grid: 'film:4 1:4 2:6 3:6:75',
    meta: [...viz, ['year', '2026'], ['soft', '3ds Max, Corona Renderer, Photoshop, ComfyUI']],
    text: [L('Exterior visualisation of a residential building concept in Switzerland. Clear geometry and soft tones, set in a calm park. The work covered light, materials, composition and the final images.', 'Außenvisualisierung eines Wohnbaukonzepts in der Schweiz. Klare Geometrie und weiche Töne in einem ruhigen Park. Die Arbeit umfasste Licht, Materialien, Komposition und die finalen Bilder.', 'İsveçrədə yaşayış binası konsepsiyasının eksteryer vizualizasiyası. Aydın həndəsə və yumşaq tonlar, sakit park içində. İşə işıq, materiallar, kompozisiya və son şəkillər daxil olub.')] },
  { id: 'farnsworth-house', wall: '#4f5836', name: 'Farnsworth House', cat: 'visuals architectural', kind: K.study, open: '1', grid: '1:4 2:4 3:4',
    meta: [...viz, ['arch', 'Ludwig Mies van der Rohe, 1951'], ['soft', CORONA], ['feat', 'Behance']],
    text: [L('A study of the Edith Farnsworth House, modelled again from the original design. Behance recognised the work in Architecture and Photoshop.', 'Eine Studie des Edith Farnsworth House, nach dem Originalentwurf neu modelliert. Behance zeichnete die Arbeit in Architektur und Photoshop aus.', 'Edith Farnsworth House orijinal layihə əsasında yenidən modelləşdirilib. Behance bu işi Memarlıq və Photoshop bölmələrində seçib.')] },
  { id: 'philadelphia', wall: '#2b3548', name: 'Philadelphia', cat: 'visuals architectural real-time', kind: K.ext, open: '1', grid: '2:4 3:8',
    meta: [...viz, ['soft', 'Unreal Engine, Nano Banana Pro']],
    text: [L('Two towers on the river, developed from start to finish in Unreal Engine. The images are part of the gallery inside the sales application.', 'Zwei Türme am Fluss, von Anfang bis Ende in Unreal Engine entwickelt. Die Bilder sind Teil der Galerie in der Vertriebsanwendung.', 'Çay kənarında iki qüllə, əvvəldən sona Unreal Engine-də hazırlanıb. Şəkillər satış tətbiqinin daxili qalereyasında istifadə olunur.')] },
  { id: 'miami-towers', wall: '#205764', name: 'Miami Towers', cat: 'visuals architectural', kind: K.concept, open: null, video: 'miami', grid: 'film:4 1:4',
    meta: [...viz, ['drone', 'Irasema McAllister'], ['status', T.meta.unbuilt]],
    text: [L('A hospitality tower concept on the Miami shore. Drone photography, 3D animation and AI are combined in one film.', 'Konzept für einen Hotelturm an der Küste von Miami. Drohnenaufnahmen, 3D-Animation und KI in einem Film.', 'Mayami sahilində otel qülləsi konsepsiyası. Dron çəkilişi, 3D animasiya və süni intellekt bir filmdə birləşib.')] },
  { id: 'interactive-application', wall: '#302a24', name: 'Interactive Application', cat: 'visuals real-time', kind: K.app, year: '2026', open: '1', grid: '2:12 3:12 4:12', film: 'https://youtu.be/pf0lx6K9D1w',
    meta: [...viz, ['year', '2026'], ['soft', 'Unreal Engine, 3ds Max, Corona Renderer, Photoshop']],
    text: [L('A residential complex that can be explored in real time. Viewers switch between drone and walking view, enter the interiors and change season and time of day.', 'Eine Wohnanlage, die in Echtzeit erkundet werden kann. Man wechselt zwischen Drohnen- und Fußgängeransicht, betritt die Innenräume und ändert Jahres- und Tageszeit.', 'Real vaxtda gəzilə bilən yaşayış kompleksi. İstifadəçi dron və piyada görünüşü arasında keçir, interyerlərə daxil olur, fəsli və günün vaxtını dəyişir.'),
           L('Schools, playgrounds, sports areas and EV charging points are marked with their distance. Traffic moves on the streets, and a construction zone is part of the scene.', 'Schulen, Spielplätze, Sportflächen und Ladestationen sind mit Entfernung markiert. Auf den Straßen fließt Verkehr, auch ein Baufeld gehört zur Szene.', 'Məktəblər, uşaq və idman meydançaları, elektromobil şarj nöqtələri məsafəsi ilə göstərilib. Küçələrdə nəqliyyat hərəkət edir, səhnədə tikinti sahəsi də var.')] },
  { id: 'santafe-2025', wall: '#9a9fa6', name: 'Hyundai Santa Fe', cat: 'visuals product', kind: K.prod, year: '2025', open: null, video: 'santafe', grid: 'film:4 1:4 3:12 2:4 4:4 5:4',
    meta: [...viz, ['year', '2025'], ['soft', CORONA], ['award', L('Azerbaijan Design Award, 1st place', 'Azerbaijan Design Award, 1. Platz', 'Azerbaijan Design Award, 1-ci yer')]],
    text: [L('A personal CGI series of the fifth-generation Santa Fe in architectural settings. It won 1st place in Visualisation at the Azerbaijan Design Award.', 'Eine freie CGI-Serie des Santa Fe der fünften Generation in architektonischer Umgebung. 1. Platz in der Kategorie Visualisierung beim Azerbaijan Design Award.', 'Beşinci nəsil Santa Fe-nin memarlıq məkanlarında şəxsi CGI seriyası. Azerbaijan Design Award-da Vizualizasiya üzrə 1-ci yeri qazanıb.')] },
];

// Room names, shown with the enlarged photo.
const RM = { all: L('Living, dining and kitchen', 'Wohnen, Essen und Kochen', 'Qonaq, yemək və mətbəx'), li: L('Living room', 'Wohnzimmer', 'Qonaq otağı'), di: L('Dining area', 'Essbereich', 'Yemək hissəsi'), ki: L('Kitchen', 'Küche', 'Mətbəx'), be: L('Bedroom', 'Schlafzimmer', 'Yataq otağı'), ba: L('Bathroom', 'Badezimmer', 'Hamam'), ha: L('Entrance hall', 'Eingangsbereich', 'Dəhliz'), wa: L('Wardrobe', 'Einbauschrank', 'Qarderob'), re: L('Reading corner', 'Leseecke', 'Oxu guşəsi'), dr: L('Dressing table', 'Frisiertisch', 'Makiyaj masası'), si: L('Sitting area', 'Sitzbereich', 'Oturma guşəsi'), ex: L('Exterior', 'Außenansicht', 'Eksteryer'), pl: T.proj.plan, ta: L('On a tablet', 'Auf dem Tablet', 'Planşetdə'), ri: L('Interior view', 'Innenansicht', 'İnteryer görünüşü'), st: L('Street view', 'Straßenansicht', 'Küçə görünüşü'), dn: L('Drone view', 'Drohnenansicht', 'Dron görünüşü'), sr: L('Living room on site', 'Wohnzimmer im Bau', 'Qonaq otağı, tikintidə') };
const ROOMS = {
  'armoni-residence': { 1: 'li', 2: 'li', 3: 'li', 4: 'ki', 5: 'ki', 6: 'ha', 7: 'ha', 8: 'ha', 9: 'ha', 10: 'ha', 11: 'li', 12: 'be', 13: 'be' },
  'mountain-house': { 1: 'all', 2: 'li', 3: 'li', 4: 'ki', 5: 'di' }, 'white-city-apartment': { 1: 'li', 2: 'di', 3: 'ki', 4: 'be', 5: 'be', 6: 'be', 7: 'wa', 8: 'ba', 9: 'ba', plan: 'pl' },
  'knightsbridge-residence': { 1: 'li', 2: 'li', 3: 'be', 4: 'ki', 5: 'be', 6: 'ha', 7: 'ba', 8: 'ba', 9: 'di' }, 'sea-breeze-villa': { 1: 'di', 2: 'li', 3: 're', 4: 'dr', 5: 'si' },
  'dream-land-interior': { 1: 'li', 2: 'di', 3: 'di', 4: 'li', 5: 'be' }, 'sumgayit-apartment': { 1: 'li', 2: 'li', 3: 'ki', 4: 'be', 5: 'di', 6: 'be', 7: 'ki', 8: 'be', 9: 'ba' },
  'sumgayit-built': { 1: 'li', 2: 'li', 3: 'ki', 4: 'li', 7: 'ha', 8: 'ha', 9: 'ba', 10: 'ha' }, 'villa-143': { 1: 'ex', 2: 'li', 3: 'ki', 5: 'sr' }, 'farnsworth-house': { 1: 'ex', 2: 'di', 3: 'si' },
  'sea-breeze-hotel': { 1: 'ex', 2: 'ex', 3: 'ex' }, riviera: { 1: 'ex', 2: 'ex', 3: 'ex' }, 'swiss-archviz': { 1: 'ex', 2: 'ex', 3: 'ex' }, 'interactive-application': { 1: 'ta', 2: 'ri', 3: 'st', 4: 'dn' },
};
export const room = (id, k) => RM[ROOMS[id]?.[k]];
