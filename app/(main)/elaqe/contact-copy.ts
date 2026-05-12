export type ContactLang = "az" | "en" | "ru";

/** Telefon və e-poçt dilindən asılı deyil; ünvan mətni `CONTACT_PAGE_COPY`-də tərcüməlidir */
export const CONTACT_FACTS = {
  phone: "+994 12 526-18-18",
  phone2: "+994 50 999-47-00",
  email: "info@azlubritech.com",
} as const;

const MAP_BASE =
  "https://www.google.com/maps?q=40.38033676670262,49.88853828290251&z=15&output=embed";

export type ContactFormCopy = {
  title: string;
  intro: string;
  labelName: string;
  placeholderName: string;
  labelEmail: string;
  placeholderEmail: string;
  labelPhone: string;
  phoneOptional: string;
  placeholderPhone: string;
  labelSubject: string;
  placeholderSubject: string;
  labelMessage: string;
  placeholderMessage: string;
  errorFill: string;
  errorApi: string;
  successThanks: string;
  sending: string;
  submit: string;
};

export type ContactPageCopy = {
  heroEyebrow: string;
  heroTitle: string;
  infoTitle: string;
  infoIntro: string;
  /** Tam ünvan sətri — seçilmiş dilə uyğun */
  addressLine: string;
  labelAddress: string;
  labelPhone: string;
  labelEmail: string;
  labelHours: string;
  hoursLine: string;
  mapTitle: string;
  mapIframeTitle: string;
  mapEmbedSrc: string;
  form: ContactFormCopy;
};

export const CONTACT_PAGE_COPY: Record<ContactLang, ContactPageCopy> = {
  az: {
    heroEyebrow: "Bizimlə əlaqə",
    heroTitle: "Əlaqə",
    infoTitle: "Əlaqə məlumatları",
    infoIntro: "Sorğularınız üçün bizə yazın və ya zəng edin.",
    addressLine: "Ağ şəhər, 2-ci Fəvvarələr küç., 3, blok 6, mən. 59.",
    labelAddress: "Ünvan",
    labelPhone: "Telefon",
    labelEmail: "E-poçt",
    labelHours: "İş saatları",
    hoursLine: "Bazar ertəsi – Cümə: 09:00 – 18:00",
    mapTitle: "Xəritə",
    mapIframeTitle: "AzLubriTech ünvanı — Google Xəritələr",
    mapEmbedSrc: `${MAP_BASE}&hl=az`,
    form: {
      title: "Mesaj göndərin",
      intro: "Formu doldurun — tezliklə sizinlə əlaqə saxlayacağıq.",
      labelName: "Ad, soyad",
      placeholderName: "Adınız",
      labelEmail: "E-poçt",
      placeholderEmail: "email@nümunə.az",
      labelPhone: "Telefon",
      phoneOptional: "(istəyə bağlı)",
      placeholderPhone: "+994 XX XXX XX XX",
      labelSubject: "Mövzu",
      placeholderSubject: "Məsələn: Tərəfdaşlıq, məhsul sorğusu",
      labelMessage: "Mesaj",
      placeholderMessage: "Sualınız və ya təklifiniz...",
      errorFill: "Zəhmət olmasa ad, e-poçt, mövzu və mesaj sahələrini doldurun.",
      errorApi: "Mesaj göndərilmədi. Bir az sonra yenidən cəhd edin.",
      successThanks: "Təşəkkür edirik — mesajınız qeydə alındı.",
      sending: "Göndərilir…",
      submit: "Göndər",
    },
  },
  en: {
    heroEyebrow: "Get in touch",
    heroTitle: "Contact",
    infoTitle: "Contact details",
    infoIntro: "Write to us or call for any enquiries.",
    addressLine:
      "White City, 2nd Fountains Street, 3, block 6, apt. 59.",
    labelAddress: "Address",
    labelPhone: "Phone",
    labelEmail: "Email",
    labelHours: "Business hours",
    hoursLine: "Monday – Friday: 09:00 – 18:00",
    mapTitle: "Map",
    mapIframeTitle: "AzLubriTech location — Google Maps",
    mapEmbedSrc: `${MAP_BASE}&hl=en`,
    form: {
      title: "Send a message",
      intro: "Fill in the form — we’ll get back to you shortly.",
      labelName: "Full name",
      placeholderName: "Your name",
      labelEmail: "Email",
      placeholderEmail: "you@example.com",
      labelPhone: "Phone",
      phoneOptional: "(optional)",
      placeholderPhone: "+994 XX XXX XX XX",
      labelSubject: "Subject",
      placeholderSubject: "e.g. Partnership, product enquiry",
      labelMessage: "Message",
      placeholderMessage: "Your question or feedback…",
      errorFill: "Please fill in name, email, subject, and message.",
      errorApi: "Could not send your message. Please try again later.",
      successThanks: "Thank you — your message has been received.",
      sending: "Sending…",
      submit: "Send",
    },
  },
  ru: {
    heroEyebrow: "Свяжитесь с нами",
    heroTitle: "Контакты",
    infoTitle: "Контактная информация",
    infoIntro: "Напишите нам или позвоните по любым вопросам.",
    addressLine:
      "Аг-шехер, ул. 2-я Фонтанная, 3, блок 6, кв. 59.",
    labelAddress: "Адрес",
    labelPhone: "Телефон",
    labelEmail: "Эл. почта",
    labelHours: "Часы работы",
    hoursLine: "Понедельник – пятница: 09:00 – 18:00",
    mapTitle: "Карта",
    mapIframeTitle: "Адрес AzLubriTech — Google Карты",
    mapEmbedSrc: `${MAP_BASE}&hl=ru`,
    form: {
      title: "Отправить сообщение",
      intro: "Заполните форму — мы свяжемся с вами в ближайшее время.",
      labelName: "Имя и фамилия",
      placeholderName: "Ваше имя",
      labelEmail: "Эл. почта",
      placeholderEmail: "email@example.com",
      labelPhone: "Телефон",
      phoneOptional: "(необязательно)",
      placeholderPhone: "+994 XX XXX XX XX",
      labelSubject: "Тема",
      placeholderSubject: "Например: сотрудничество, запрос по продукту",
      labelMessage: "Сообщение",
      placeholderMessage: "Ваш вопрос или предложение…",
      errorFill: "Пожалуйста, укажите имя, эл. почту, тему и сообщение.",
      errorApi: "Не удалось отправить сообщение. Попробуйте позже.",
      successThanks: "Спасибо — ваше сообщение получено.",
      sending: "Отправка…",
      submit: "Отправить",
    },
  },
};
