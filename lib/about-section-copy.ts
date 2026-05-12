export type AboutSectionLang = "az" | "en" | "ru";

type TabId = "history" | "mission" | "vision";

export type AboutSectionCopy = {
  eyebrow: string;
  titleBefore: string;
  titleAccent: string;
  intro: string;
  tablistAria: string;
  tabs: Array<{ id: TabId; label: string; content: string }>;
  features: Array<{ id: string; text: string }>;
};

export const ABOUT_SECTION_COPY: Record<AboutSectionLang, AboutSectionCopy> = {
  az: {
    eyebrow: "Haqqımızda",
    titleBefore: "Orijinal sürtkü yağları ilə",
    titleAccent: "sənayeyə güvən",
    intro:
      "Azərbaycanda mühərrik və sənaye yağları üzrə etibarlı təchizat — brendlər, logistika və texniki dəstək bir yerdə.",
    tablistAria: "Haqqımızda bölmələri",
    tabs: [
      {
        id: "history",
        label: "Tarix",
        content:
          "Biz 2000-ci ildən sürtkü yağları tədarük edirik. 2018-ci ildə AZLUBRITECH MMC şirkətinin yaradılması qərara alındı və bu gün Azərbaycanda müxtəlif sənaye sahələri və layihələr üçün orijinal motor yağları, sürtkü yağları, soyuducu yağlar və sənaye yağlarının ən böyük təchizatçılarından biriyik.",
      },
      {
        id: "mission",
        label: "Missiya",
        content:
          "Şirkətin uğurunun açarı eksklüziv orijinal sürtkü yağlarının tədarükü, hər bir müştəriyə fərdi yanaşma, ölkənin istənilən bölgəsinə vaxtında çatdırılma, sərfəli və rəqabətədavamlı qiymətlərdir.",
      },
      {
        id: "vision",
        label: "Vizyon",
        content:
          "Avropa brendlərini — Profi-Car, Kluber Lubrication, Prista Oil, EuroLub, Eurochem S.A, GAT, Monbat — eksklüziv distribyutor kimi təmsil etməklə avtomobil, sement, mədənçıxarma, qida, kənd təsərrüfatı, enerji, metallurgiya və digər sənaye sahələri üçün davamlı təchizat tərəfdaşı olmaq.",
      },
    ],
    features: [
      { id: "onlineDelivery", text: "Onlayn sifarişlər, həmçinin istənilən bölgəyə çatdırılma" },
      { id: "competitivePricing", text: "Sərfəli və rəqabətədavamlı qiymətlər" },
      {
        id: "qualityCert",
        text: "Məhsullarımızın keyfiyyətinə Keyfiyyət Sertifikatı ilə təsdiq edilmiş zəmanət",
      },
      { id: "personalApproach", text: "Hər bir müştəriyə fərdi yanaşma" },
    ],
  },
  en: {
    eyebrow: "About us",
    titleBefore: "Genuine lubricants for",
    titleAccent: "industry you can trust",
    intro:
      "Reliable supply of engine and industrial oils in Azerbaijan — brands, logistics and technical support in one place.",
    tablistAria: "About us sections",
    tabs: [
      {
        id: "history",
        label: "History",
        content:
          "We have supplied lubricants since 2000. In 2018 AZLUBRITECH LLC was founded; today we are among Azerbaijan’s largest suppliers of original engine oils, lubricants, coolant fluids and industrial oils for diverse industrial sectors and projects.",
      },
      {
        id: "mission",
        label: "Mission",
        content:
          "Our success is built on supplying exclusive original lubricants, a personal approach to every customer, on-time delivery nationwide, and fair, competitive pricing.",
      },
      {
        id: "vision",
        label: "Vision",
        content:
          "By representing European brands — Profi-Car, Kluber Lubrication, Prista Oil, EuroLub, Eurochem S.A, GAT, Monbat — as exclusive distributors, we aim to be a long-term supply partner for automotive, cement, mining, food, agriculture, energy, metallurgy and other industries.",
      },
    ],
    features: [
      { id: "onlineDelivery", text: "Online orders and delivery to any region" },
      { id: "competitivePricing", text: "Attractive, competitive prices" },
      {
        id: "qualityCert",
        text: "Product quality backed by certification and our quality guarantee",
      },
      { id: "personalApproach", text: "A tailored approach to every customer" },
    ],
  },
  ru: {
    eyebrow: "О нас",
    titleBefore: "Оригинальные смазочные материалы —",
    titleAccent: "опора промышленности",
    intro:
      "Надёжные поставки моторных и промышленных масел в Азербайджане — бренды, логистика и техническая поддержка в одном месте.",
    tablistAria: "Разделы «О нас»",
    tabs: [
      {
        id: "history",
        label: "История",
        content:
          "Мы поставляем смазочные материалы с 2000 года. В 2018 году было принято решение о создании AZLUBRITECH MMC; сегодня мы среди крупнейших поставщиков в Азербайджане оригинальных моторных и смазочных масел, охлаждающих жидкостей и промышленных масел для различных отраслей и проектов.",
      },
      {
        id: "mission",
        label: "Миссия",
        content:
          "Ключ к успеху — поставки эксклюзивных оригинальных смазочных материалов, индивидуальный подход к каждому клиенту, своевременная доставка в любой регион страны и выгодные конкурентные цены.",
      },
      {
        id: "vision",
        label: "Видение",
        content:
          "Представляя европейские бренды — Profi-Car, Kluber Lubrication, Prista Oil, EuroLub, Eurochem S.A, GAT, Monbat — как эксклюзивный дистрибьютор, мы стремимся быть надёжным партнёром по поставкам для автомобилестроения, цементной отрасли, горнодобычи, пищевой промышленности, сельского хозяйства, энергетики, металлургии и других отраслей.",
      },
    ],
    features: [
      { id: "onlineDelivery", text: "Онлайн-заказы и доставка в любой регион" },
      { id: "competitivePricing", text: "Выгодные и конкурентные цены" },
      {
        id: "qualityCert",
        text: "Гарантия качества продукции, подтверждённая сертификатом качества",
      },
      { id: "personalApproach", text: "Индивидуальный подход к каждому клиенту" },
    ],
  },
};
