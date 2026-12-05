/* Mail an Mitarbeitende, die schon ein PetConnect24-Konto haben: „Melden Sie sich an und nehmen Sie die Einladung an.“
   (Neue Adressen bekommen weiterhin die Einladungs-Mail von Supabase Auth.) Texte in 11 Sprachen. Reine Funktionen. */

export const LANGS = ['de', 'en', 'fr', 'es', 'nl', 'no', 'sv', 'da', 'tr', 'ru', 'ar'] as const;
export type MailLang = (typeof LANGS)[number];

interface Texts { subject: string; heading: string; hello: string; intro: string; how: string; button: string; fallback: string; ignore: string; auto: string; rtl?: boolean }

export const TEXTS: Record<MailLang, Texts> = {
  de: { subject: '{practice} lädt Sie ins Praxisteam ein', heading: 'Einladung ins Praxisteam', hello: 'Hallo {name},', intro: '{practice} hat Sie eingeladen, dem Praxisteam auf PetConnect24 beizutreten.', how: 'Melden Sie sich mit dieser E-Mail-Adresse wie gewohnt an. Die Einladung erscheint oben in der App; dort können Sie sie annehmen. Ihre eigenen Tiere bleiben unverändert in Ihrem Konto.', button: 'Anmelden und annehmen', fallback: 'Funktioniert der Knopf nicht? Kopieren Sie diesen Link in Ihren Browser:', ignore: 'Wenn Sie diese Praxis nicht kennen, können Sie diese E-Mail ignorieren.', auto: 'Diese Nachricht wurde automatisch gesendet.' },
  en: { subject: '{practice} invites you to join their team', heading: 'Invitation to the practice team', hello: 'Hello {name},', intro: '{practice} has invited you to join their practice team on PetConnect24.', how: 'Sign in with this email address as usual. The invitation appears at the top of the app, where you can accept it. Your own pets stay in your account unchanged.', button: 'Sign in and accept', fallback: 'Button not working? Copy this link into your browser:', ignore: 'If you do not know this practice, you can ignore this email.', auto: 'This message was sent automatically.' },
  fr: { subject: '{practice} vous invite à rejoindre son équipe', heading: 'Invitation à rejoindre l’équipe', hello: 'Bonjour {name},', intro: '{practice} vous invite à rejoindre son équipe sur PetConnect24.', how: 'Connectez-vous comme d’habitude avec cette adresse e-mail. L’invitation apparaît en haut de l’application, où vous pouvez l’accepter. Vos propres animaux restent inchangés dans votre compte.', button: 'Se connecter et accepter', fallback: 'Le bouton ne fonctionne pas ? Copiez ce lien dans votre navigateur :', ignore: 'Si vous ne connaissez pas ce cabinet, vous pouvez ignorer cet e-mail.', auto: 'Ce message a été envoyé automatiquement.' },
  es: { subject: '{practice} le invita a unirse a su equipo', heading: 'Invitación al equipo de la clínica', hello: 'Hola, {name}:', intro: '{practice} le ha invitado a unirse a su equipo en PetConnect24.', how: 'Inicie sesión como siempre con esta dirección de correo. La invitación aparecerá en la parte superior de la app, donde podrá aceptarla. Sus propios animales permanecen sin cambios en su cuenta.', button: 'Iniciar sesión y aceptar', fallback: '¿No funciona el botón? Copie este enlace en su navegador:', ignore: 'Si no conoce esta clínica, puede ignorar este correo.', auto: 'Este mensaje se ha enviado automáticamente.' },
  nl: { subject: '{practice} nodigt u uit voor het praktijkteam', heading: 'Uitnodiging voor het praktijkteam', hello: 'Hallo {name},', intro: '{practice} heeft u uitgenodigd om lid te worden van het praktijkteam op PetConnect24.', how: 'Log zoals gewoonlijk in met dit e-mailadres. De uitnodiging verschijnt bovenaan in de app, waar u haar kunt accepteren. Uw eigen dieren blijven ongewijzigd in uw account.', button: 'Inloggen en accepteren', fallback: 'Werkt de knop niet? Kopieer deze link naar uw browser:', ignore: 'Kent u deze praktijk niet? Dan kunt u deze e-mail negeren.', auto: 'Dit bericht is automatisch verzonden.' },
  no: { subject: '{practice} inviterer deg til klinikkteamet', heading: 'Invitasjon til klinikkteamet', hello: 'Hei {name},', intro: '{practice} har invitert deg til å bli med i klinikkteamet på PetConnect24.', how: 'Logg inn som vanlig med denne e-postadressen. Invitasjonen vises øverst i appen, der du kan godta den. Dine egne dyr forblir uendret i kontoen din.', button: 'Logg inn og godta', fallback: 'Virker ikke knappen? Kopier denne lenken til nettleseren:', ignore: 'Hvis du ikke kjenner denne klinikken, kan du se bort fra denne e-posten.', auto: 'Denne meldingen ble sendt automatisk.' },
  sv: { subject: '{practice} bjuder in dig till klinikteamet', heading: 'Inbjudan till klinikteamet', hello: 'Hej {name},', intro: '{practice} har bjudit in dig att gå med i klinikteamet på PetConnect24.', how: 'Logga in som vanligt med den här e-postadressen. Inbjudan visas högst upp i appen, där du kan godkänna den. Dina egna djur ligger kvar oförändrade i ditt konto.', button: 'Logga in och godkänn', fallback: 'Fungerar inte knappen? Kopiera länken till din webbläsare:', ignore: 'Om du inte känner till den här kliniken kan du bortse från det här mejlet.', auto: 'Det här meddelandet skickades automatiskt.' },
  da: { subject: '{practice} inviterer dig til klinikteamet', heading: 'Invitation til klinikteamet', hello: 'Hej {name},', intro: '{practice} har inviteret dig til at blive en del af klinikteamet på PetConnect24.', how: 'Log ind som normalt med denne e-mailadresse. Invitationen vises øverst i appen, hvor du kan acceptere den. Dine egne dyr forbliver uændrede i din konto.', button: 'Log ind og acceptér', fallback: 'Virker knappen ikke? Kopiér dette link til din browser:', ignore: 'Hvis du ikke kender denne klinik, kan du se bort fra denne e-mail.', auto: 'Denne besked er sendt automatisk.' },
  tr: { subject: '{practice} sizi klinik ekibine davet ediyor', heading: 'Klinik ekibine davet', hello: 'Merhaba {name},', intro: '{practice} sizi PetConnect24’teki klinik ekibine katılmaya davet etti.', how: 'Bu e-posta adresiyle her zamanki gibi giriş yapın. Davet uygulamanın üst kısmında görünür ve orada kabul edebilirsiniz. Kendi hayvanlarınız hesabınızda değişmeden kalır.', button: 'Giriş yap ve kabul et', fallback: 'Düğme çalışmıyor mu? Bu bağlantıyı tarayıcınıza kopyalayın:', ignore: 'Bu kliniği tanımıyorsanız bu e-postayı yok sayabilirsiniz.', auto: 'Bu ileti otomatik olarak gönderildi.' },
  ru: { subject: '{practice} приглашает Вас в команду клиники', heading: 'Приглашение в команду клиники', hello: 'Здравствуйте, {name}!', intro: '{practice} приглашает Вас присоединиться к команде клиники в PetConnect24.', how: 'Войдите как обычно с этим адресом электронной почты. Приглашение появится вверху приложения, там его можно принять. Ваши собственные питомцы останутся в Вашем аккаунте без изменений.', button: 'Войти и принять', fallback: 'Кнопка не работает? Скопируйте эту ссылку в браузер:', ignore: 'Если Вы не знаете эту клинику, просто проигнорируйте это письмо.', auto: 'Это сообщение отправлено автоматически.' },
  ar: { rtl: true, subject: '{practice} تدعوكم للانضمام إلى فريق العيادة', heading: 'دعوة للانضمام إلى فريق العيادة', hello: 'مرحبًا {name}،', intro: 'دعتكم {practice} للانضمام إلى فريق العيادة على PetConnect24.', how: 'سجّلوا الدخول كالمعتاد بهذا البريد الإلكتروني. ستظهر الدعوة أعلى التطبيق ويمكنكم قبولها هناك. تبقى حيواناتكم الخاصة في حسابكم دون تغيير.', button: 'تسجيل الدخول والقبول', fallback: 'الزر لا يعمل؟ انسخوا هذا الرابط إلى المتصفح:', ignore: 'إذا كنتم لا تعرفون هذه العيادة، يمكنكم تجاهل هذه الرسالة.', auto: 'تم إرسال هذه الرسالة تلقائيًا.' },
};

const SITE = 'https://www.petconnect24.com';
const BRAND = '#1f6b52';

export function pickLang(value: unknown): MailLang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value) ? (value as MailLang) : 'de';
}
export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
/** Namen aus der Eingabe: nur Text, ohne Steuerzeichen und spitze Klammern, höchstens 80 Zeichen */
export function cleanName(value: unknown): string {
  if (typeof value !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
}

export interface MailInput { lang: MailLang; practice: string; name: string; link: string }
export interface Mail { subject: string; html: string; text: string }

export function buildExistingMail(i: MailInput): Mail {
  const t = TEXTS[i.lang];
  const practice = cleanName(i.practice) || 'PetConnect24';
  const fill = (s: string) => s.replace('{practice}', practice).replace('{name}', cleanName(i.name));
  const dir = t.rtl ? 'rtl' : 'ltr';
  const align = t.rtl ? 'right' : 'left';
  const font = "-apple-system,'Segoe UI',Roboto,Helvetica,Arial,'Noto Sans',sans-serif";
  const href = esc(i.link);
  const p = (s: string, style = 'margin:0 0 16px;font-size:16px;line-height:1.55;') => `<p style="${style}">${esc(fill(s))}</p>`;
  const subject = fill(t.subject);
  const html = `<!doctype html>
<html lang="${i.lang}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:24px 12px;background:#f4f1ea;font-family:${font};color:#1a2420;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#ffffff;border-radius:16px;">
<tr><td style="padding:28px 32px 8px;text-align:${align};direction:${dir};">
<table role="presentation" cellpadding="0" cellspacing="0" dir="ltr"><tr>
<td style="padding-right:12px;"><img src="${SITE}/icons/icon-192.png" width="44" height="44" alt="" style="display:block;border-radius:10px;"></td>
<td style="font-size:22px;font-weight:700;color:${BRAND};">PetConnect24</td></tr></table></td></tr>
<tr><td style="padding:16px 32px 8px;text-align:${align};direction:${dir};">
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;color:#1a2420;">${esc(t.heading)}</h1>
${p(t.hello, 'margin:0 0 12px;font-size:16px;line-height:1.55;')}
${p(t.intro)}
${p(t.how)}
<p style="margin:0 0 20px;"><a href="${href}" style="display:inline-block;background:${BRAND};color:#ffffff;text-decoration:none;font-weight:700;font-size:16px;padding:14px 28px;border-radius:12px;">${esc(t.button)}</a></p>
${p(t.fallback, 'margin:0 0 6px;font-size:13px;line-height:1.5;color:#5b6b64;')}
<p style="margin:0 0 24px;font-size:12px;line-height:1.5;word-break:break-all;direction:ltr;text-align:${align};"><a href="${href}" style="color:${BRAND};">${href}</a></p>
${p(t.ignore, 'margin:0 0 8px;font-size:14px;line-height:1.5;color:#3b4a43;')}</td></tr>
<tr><td style="padding:16px 32px 28px;text-align:${align};direction:${dir};border-top:1px solid #e6e2d8;">
<p style="margin:0;font-size:12px;line-height:1.5;color:#7a877f;">${esc(t.auto)}<br>PetConnect24 · <a href="${SITE}" style="color:#7a877f;">www.petconnect24.com</a></p></td></tr>
</table></td></tr></table></body></html>`;
  const text = `${fill(t.hello)}\n\n${fill(t.intro)}\n\n${fill(t.how)}\n\n${t.button}: ${i.link}\n\n${t.ignore}\n\n${t.auto}\nPetConnect24 · www.petconnect24.com\n`;
  return { subject, html, text };
}
