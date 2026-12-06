/* Texte der Willkommens-Mail (11 Sprachen). Platzhalter: {name}, {pet}. */

export const LANGS = ['de', 'en', 'fr', 'es', 'nl', 'no', 'sv', 'da', 'tr', 'ru', 'ar'] as const;
export type Lang = (typeof LANGS)[number];
export type TipKey = 'pet' | 'vacc' | 'push' | 'practice';

export interface Texts {
  subject: string;
  heading: string;
  hello: string;
  helloNoName: string;
  introPet: string;
  introNoPet: string;
  tips: Record<TipKey, { title: string; body: string; link: string }>;
  play: string;
  playLink: string;
  unsub: string;
  unsubLink: string;
  auto: string;
  rtl?: boolean;
}

export const TEXTS: Record<Lang, Texts> = {
  de: {
    subject: 'Willkommen bei PetConnect24 – Ihre nächsten Schritte',
    heading: 'Schön, dass Sie dabei sind',
    hello: 'Hallo {name},', helloNoName: 'Hallo,',
    introPet: '{pet} ist jetzt bei PetConnect24. Mit diesen Schritten holen Sie am meisten heraus:',
    introNoPet: 'Ihr Konto ist eingerichtet. Mit diesen Schritten holen Sie am meisten heraus:',
    tips: {
      pet: { title: 'Erstes Tier anlegen', body: 'Name und Tierart reichen für den Anfang.', link: 'Tier anlegen' },
      vacc: { title: 'Impfungen eintragen', body: 'Wir erinnern Sie rechtzeitig, bevor eine Impfung fällig wird.', link: 'Impfungen eintragen' },
      push: { title: 'Erinnerungen aufs Handy', body: 'Schalten Sie Benachrichtigungen ein, damit keine Impfung, kein Termin und keine Tablette vergessen wird.', link: 'Benachrichtigungen einschalten' },
      practice: { title: 'Ihre Tierarztpraxis speichern', body: 'Öffnungszeiten, Telefon und Anfahrt immer griffbereit – auch im Notfall.', link: 'Praxis finden' },
    },
    play: 'Auf Android gibt es PetConnect24 auch im Google Play Store.', playLink: 'Zur App',
    unsub: 'Sie möchten solche Tipps nicht mehr erhalten?', unsubLink: 'Abmelden',
    auto: 'Diese Nachricht wurde automatisch gesendet.',
  },
  en: {
    subject: 'Welcome to PetConnect24 – your next steps',
    heading: 'Great to have you here',
    hello: 'Hello {name},', helloNoName: 'Hello,',
    introPet: '{pet} is now on PetConnect24. These steps help you get the most out of it:',
    introNoPet: 'Your account is set up. These steps help you get the most out of it:',
    tips: {
      pet: { title: 'Add your first pet', body: 'A name and species are enough to start.', link: 'Add pet' },
      vacc: { title: 'Add vaccinations', body: 'We remind you in good time before a vaccination is due.', link: 'Add vaccinations' },
      push: { title: 'Reminders on your phone', body: 'Turn on notifications so no vaccination, appointment or tablet is forgotten.', link: 'Turn on notifications' },
      practice: { title: 'Save your vet practice', body: 'Opening hours, phone and directions always at hand – also in an emergency.', link: 'Find a practice' },
    },
    play: 'On Android, PetConnect24 is also available on Google Play.', playLink: 'Get the app',
    unsub: 'Don’t want tips like these anymore?', unsubLink: 'Unsubscribe',
    auto: 'This message was sent automatically.',
  },
  fr: {
    subject: 'Bienvenue sur PetConnect24 – vos prochaines étapes',
    heading: 'Ravis de vous compter parmi nous',
    hello: 'Bonjour {name},', helloNoName: 'Bonjour,',
    introPet: '{pet} est maintenant sur PetConnect24. Ces étapes vous aident à en tirer le meilleur :',
    introNoPet: 'Votre compte est prêt. Ces étapes vous aident à en tirer le meilleur :',
    tips: {
      pet: { title: 'Ajouter votre premier animal', body: 'Un nom et l’espèce suffisent pour commencer.', link: 'Ajouter un animal' },
      vacc: { title: 'Saisir les vaccinations', body: 'Nous vous rappelons à temps avant qu’un vaccin soit dû.', link: 'Saisir les vaccinations' },
      push: { title: 'Rappels sur votre téléphone', body: 'Activez les notifications pour n’oublier aucun vaccin, rendez-vous ni comprimé.', link: 'Activer les notifications' },
      practice: { title: 'Enregistrer votre vétérinaire', body: 'Horaires, téléphone et itinéraire toujours à portée de main – aussi en urgence.', link: 'Trouver un cabinet' },
    },
    play: 'Sur Android, PetConnect24 est aussi disponible sur Google Play.', playLink: 'Obtenir l’app',
    unsub: 'Vous ne souhaitez plus recevoir ces conseils ?', unsubLink: 'Se désabonner',
    auto: 'Ce message a été envoyé automatiquement.',
  },
  es: {
    subject: 'Bienvenido a PetConnect24: sus próximos pasos',
    heading: 'Nos alegra tenerle aquí',
    hello: 'Hola, {name}:', helloNoName: 'Hola:',
    introPet: '{pet} ya está en PetConnect24. Estos pasos le ayudan a sacarle el máximo partido:',
    introNoPet: 'Su cuenta está lista. Estos pasos le ayudan a sacarle el máximo partido:',
    tips: {
      pet: { title: 'Añadir su primer animal', body: 'Con el nombre y la especie basta para empezar.', link: 'Añadir animal' },
      vacc: { title: 'Registrar vacunas', body: 'Le avisamos a tiempo antes de que toque una vacuna.', link: 'Registrar vacunas' },
      push: { title: 'Recordatorios en el móvil', body: 'Active las notificaciones para no olvidar ninguna vacuna, cita ni pastilla.', link: 'Activar notificaciones' },
      practice: { title: 'Guardar su clínica veterinaria', body: 'Horario, teléfono y cómo llegar siempre a mano, también en una urgencia.', link: 'Buscar clínica' },
    },
    play: 'En Android, PetConnect24 también está en Google Play.', playLink: 'Ir a la app',
    unsub: '¿Ya no desea recibir estos consejos?', unsubLink: 'Darse de baja',
    auto: 'Este mensaje se ha enviado automáticamente.',
  },
  nl: {
    subject: 'Welkom bij PetConnect24 – uw volgende stappen',
    heading: 'Fijn dat u er bent',
    hello: 'Hallo {name},', helloNoName: 'Hallo,',
    introPet: '{pet} staat nu in PetConnect24. Met deze stappen haalt u er het meeste uit:',
    introNoPet: 'Uw account is klaar. Met deze stappen haalt u er het meeste uit:',
    tips: {
      pet: { title: 'Uw eerste dier toevoegen', body: 'Een naam en diersoort zijn genoeg om te beginnen.', link: 'Dier toevoegen' },
      vacc: { title: 'Vaccinaties invoeren', body: 'We herinneren u op tijd voordat een vaccinatie nodig is.', link: 'Vaccinaties invoeren' },
      push: { title: 'Herinneringen op uw telefoon', body: 'Zet meldingen aan, zodat u geen vaccinatie, afspraak of tablet vergeet.', link: 'Meldingen aanzetten' },
      practice: { title: 'Uw dierenartspraktijk opslaan', body: 'Openingstijden, telefoon en route altijd bij de hand – ook in een noodgeval.', link: 'Praktijk zoeken' },
    },
    play: 'Op Android staat PetConnect24 ook in Google Play.', playLink: 'Naar de app',
    unsub: 'Wilt u zulke tips niet meer ontvangen?', unsubLink: 'Afmelden',
    auto: 'Dit bericht is automatisch verzonden.',
  },
  no: {
    subject: 'Velkommen til PetConnect24 – neste steg',
    heading: 'Hyggelig at du er her',
    hello: 'Hei {name},', helloNoName: 'Hei,',
    introPet: '{pet} er nå på PetConnect24. Disse stegene hjelper deg å få mest mulig ut av det:',
    introNoPet: 'Kontoen din er klar. Disse stegene hjelper deg å få mest mulig ut av det:',
    tips: {
      pet: { title: 'Legg til ditt første dyr', body: 'Navn og dyreart holder for å begynne.', link: 'Legg til dyr' },
      vacc: { title: 'Registrer vaksiner', body: 'Vi minner deg på det i god tid før en vaksine skal tas.', link: 'Registrer vaksiner' },
      push: { title: 'Påminnelser på mobilen', body: 'Slå på varsler så du ikke glemmer vaksiner, timer eller tabletter.', link: 'Slå på varsler' },
      practice: { title: 'Lagre dyreklinikken din', body: 'Åpningstider, telefon og veibeskrivelse alltid for hånden – også i en nødsituasjon.', link: 'Finn klinikk' },
    },
    play: 'På Android finnes PetConnect24 også i Google Play.', playLink: 'Til appen',
    unsub: 'Vil du ikke lenger motta slike tips?', unsubLink: 'Meld av',
    auto: 'Denne meldingen ble sendt automatisk.',
  },
  sv: {
    subject: 'Välkommen till PetConnect24 – dina nästa steg',
    heading: 'Kul att du är här',
    hello: 'Hej {name},', helloNoName: 'Hej,',
    introPet: '{pet} finns nu på PetConnect24. De här stegen hjälper dig att få ut mest:',
    introNoPet: 'Ditt konto är klart. De här stegen hjälper dig att få ut mest:',
    tips: {
      pet: { title: 'Lägg till ditt första djur', body: 'Namn och djurart räcker för att börja.', link: 'Lägg till djur' },
      vacc: { title: 'Lägg in vaccinationer', body: 'Vi påminner dig i god tid innan en vaccination ska göras.', link: 'Lägg in vaccinationer' },
      push: { title: 'Påminnelser i mobilen', body: 'Slå på aviseringar så att ingen vaccination, tid eller tablett glöms bort.', link: 'Slå på aviseringar' },
      practice: { title: 'Spara din veterinärklinik', body: 'Öppettider, telefon och vägbeskrivning alltid nära till hands – även i en nödsituation.', link: 'Hitta klinik' },
    },
    play: 'På Android finns PetConnect24 även på Google Play.', playLink: 'Till appen',
    unsub: 'Vill du inte längre få sådana tips?', unsubLink: 'Avregistrera',
    auto: 'Det här meddelandet skickades automatiskt.',
  },
  da: {
    subject: 'Velkommen til PetConnect24 – dine næste skridt',
    heading: 'Dejligt, at du er her',
    hello: 'Hej {name},', helloNoName: 'Hej,',
    introPet: '{pet} er nu på PetConnect24. Disse skridt hjælper dig med at få mest ud af det:',
    introNoPet: 'Din konto er klar. Disse skridt hjælper dig med at få mest ud af det:',
    tips: {
      pet: { title: 'Tilføj dit første dyr', body: 'Navn og dyreart er nok til at begynde.', link: 'Tilføj dyr' },
      vacc: { title: 'Registrér vaccinationer', body: 'Vi minder dig i god tid, før en vaccination skal gives.', link: 'Registrér vaccinationer' },
      push: { title: 'Påmindelser på mobilen', body: 'Slå notifikationer til, så ingen vaccination, aftale eller tablet bliver glemt.', link: 'Slå notifikationer til' },
      practice: { title: 'Gem din dyrlægeklinik', body: 'Åbningstider, telefon og rutevejledning altid ved hånden – også i en nødsituation.', link: 'Find klinik' },
    },
    play: 'På Android findes PetConnect24 også i Google Play.', playLink: 'Til appen',
    unsub: 'Vil du ikke længere modtage sådanne tips?', unsubLink: 'Afmeld',
    auto: 'Denne besked er sendt automatisk.',
  },
  tr: {
    subject: 'PetConnect24’e hoş geldiniz – sonraki adımlarınız',
    heading: 'Aramızda olmanıza sevindik',
    hello: 'Merhaba {name},', helloNoName: 'Merhaba,',
    introPet: '{pet} artık PetConnect24’te. Bu adımlar uygulamadan en iyi şekilde yararlanmanıza yardımcı olur:',
    introNoPet: 'Hesabınız hazır. Bu adımlar uygulamadan en iyi şekilde yararlanmanıza yardımcı olur:',
    tips: {
      pet: { title: 'İlk hayvanınızı ekleyin', body: 'Başlamak için ad ve tür yeterli.', link: 'Hayvan ekle' },
      vacc: { title: 'Aşıları girin', body: 'Bir aşının zamanı gelmeden önce size zamanında hatırlatırız.', link: 'Aşıları gir' },
      push: { title: 'Telefonunuzda hatırlatmalar', body: 'Hiçbir aşıyı, randevuyu veya ilacı unutmamak için bildirimleri açın.', link: 'Bildirimleri aç' },
      practice: { title: 'Veteriner kliniğinizi kaydedin', body: 'Çalışma saatleri, telefon ve yol tarifi her zaman elinizin altında – acil durumda da.', link: 'Klinik bul' },
    },
    play: 'Android’de PetConnect24, Google Play’de de mevcut.', playLink: 'Uygulamaya git',
    unsub: 'Bu tür ipuçlarını artık almak istemiyor musunuz?', unsubLink: 'Abonelikten çık',
    auto: 'Bu ileti otomatik olarak gönderildi.',
  },
  ru: {
    subject: 'Добро пожаловать в PetConnect24 – Ваши следующие шаги',
    heading: 'Рады, что Вы с нами',
    hello: 'Здравствуйте, {name}!', helloNoName: 'Здравствуйте!',
    introPet: '{pet} теперь в PetConnect24. Эти шаги помогут Вам получить максимум:',
    introNoPet: 'Ваш аккаунт готов. Эти шаги помогут Вам получить максимум:',
    tips: {
      pet: { title: 'Добавьте первого питомца', body: 'Для начала достаточно имени и вида.', link: 'Добавить питомца' },
      vacc: { title: 'Внесите прививки', body: 'Мы заранее напомним, когда подойдёт срок прививки.', link: 'Внести прививки' },
      push: { title: 'Напоминания на телефоне', body: 'Включите уведомления, чтобы не забыть ни прививку, ни приём, ни таблетку.', link: 'Включить уведомления' },
      practice: { title: 'Сохраните свою ветклинику', body: 'Часы работы, телефон и маршрут всегда под рукой – и в экстренном случае тоже.', link: 'Найти клинику' },
    },
    play: 'На Android PetConnect24 также есть в Google Play.', playLink: 'Перейти к приложению',
    unsub: 'Больше не хотите получать такие советы?', unsubLink: 'Отписаться',
    auto: 'Это сообщение отправлено автоматически.',
  },
  ar: {
    rtl: true,
    subject: 'مرحبًا بكم في PetConnect24 – خطواتكم التالية',
    heading: 'يسعدنا انضمامكم',
    hello: 'مرحبًا {name}،', helloNoName: 'مرحبًا،',
    introPet: '{pet} الآن على PetConnect24. هذه الخطوات تساعدكم على الاستفادة القصوى:',
    introNoPet: 'حسابكم جاهز. هذه الخطوات تساعدكم على الاستفادة القصوى:',
    tips: {
      pet: { title: 'أضيفوا حيوانكم الأول', body: 'يكفي الاسم والنوع للبدء.', link: 'إضافة حيوان' },
      vacc: { title: 'سجّلوا التطعيمات', body: 'نذكّركم في الوقت المناسب قبل موعد أي تطعيم.', link: 'تسجيل التطعيمات' },
      push: { title: 'تذكيرات على الهاتف', body: 'فعّلوا الإشعارات حتى لا يُنسى أي تطعيم أو موعد أو دواء.', link: 'تفعيل الإشعارات' },
      practice: { title: 'احفظوا عيادتكم البيطرية', body: 'مواعيد العمل والهاتف والاتجاهات دائمًا في متناولكم – حتى في الطوارئ.', link: 'البحث عن عيادة' },
    },
    play: 'على أندرويد يتوفر PetConnect24 أيضًا في Google Play.', playLink: 'إلى التطبيق',
    unsub: 'لا ترغبون في تلقي مثل هذه النصائح؟', unsubLink: 'إلغاء الاشتراك',
    auto: 'تم إرسال هذه الرسالة تلقائيًا.',
  },
};

export function pickLang(value: unknown): Lang {
  const v = typeof value === 'string' ? value.slice(0, 2).toLowerCase() : '';
  return (LANGS as readonly string[]).includes(v) ? (v as Lang) : 'de';
}
