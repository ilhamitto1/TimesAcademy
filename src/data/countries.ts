import type { Country } from "@/types";

export const countries: Country[] = [
  {
    slug: "turkiye",
    name: "Türkiyə",
    nameEn: "Turkey",
    flag: "🇹🇷",
    advantage: "Attestatla qəbul imkanı və yaxın mədəni mühit",
    tuitionRange: "0 – 14.000 USD / il",
    livingCost: "350 – 700 USD / ay",
    applicationPeriod: "Mart – Avqust",
    partnerUniversities: 28,
    overview:
      "Türkiyə Times Academy-nin əsas istiqamətidir. Bir çox universitetə məktəb attestatı ilə müraciət mümkündür. Yaxın məsafə, oxşar mədəniyyət və geniş ixtisas seçimi tələbələr üçün əlverişli şərait yaradır.",
    educationSystem:
      "Dövlət və özəl universitetlər, türkcə və ingiliscə proqramlar, bakalavr və magistratura səviyyələri mövcuddur. Qəbul şərtləri universitetə görə dəyişə bilər.",
    popularCities: ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya"],
    popularUniversities: [
      "istanbul-universitesi",
      "ankara-universitesi",
      "ege-universitesi",
      "bahcesehir-universitesi",
      "hacettepe-universitesi",
    ],
    visaDisclaimer:
      "Viza və qeydiyyat tələbləri dəyişə bilər. Komandamız aktual məlumatları konsultasiya zamanı izah edir.",
    featured: true,
  },
  {
    slug: "polsa",
    name: "Polşa",
    nameEn: "Poland",
    flag: "🇵🇱",
    advantage: "Əlverişli təhsil haqqı və İngilis dilli proqramlar",
    tuitionRange: "2.000 – 6.000 EUR / il",
    livingCost: "400 – 700 EUR / ay",
    applicationPeriod: "May – Sentyabr",
    partnerUniversities: 8,
    overview:
      "Polşa Avropada əlverişli təhsil xərcləri və keyfiyyətli universitetləri ilə seçilir. Bir çox proqram İngilis dilində tədris olunur.",
    educationSystem:
      "Bologna sistemi. Bakalavr, magistratura və doktorantura pillələri. Dövlət və özəl universitetlər.",
    popularCities: ["Varşava", "Krakov", "Vrotslav", "Qdansk"],
    popularUniversities: ["warsaw-university"],
    visaDisclaimer:
      "Schengen/viza qaydaları dəyişə bilər. Rəsmi mənbələrdən yoxlama tövsiyə olunur.",
  },
  {
    slug: "macaristan",
    name: "Macarıstan",
    nameEn: "Hungary",
    flag: "🇭🇺",
    advantage: "Yaradıcı ixtisaslar və mərkəzi Avropa mövqeyi",
    tuitionRange: "4.000 – 8.000 EUR / il",
    livingCost: "450 – 750 EUR / ay",
    applicationPeriod: "Feural – Avqust",
    partnerUniversities: 5,
    overview:
      "Macarıstan dizayn, biznes və tibb sahələrində populyar istiqamətdir. Budapeşt tələbə şəhəri kimi tanınır.",
    educationSystem:
      "EU uyğun diplom sistemi. İngilis dilli proqramlar geniş yayılıb.",
    popularCities: ["Budapeşt", "Debreçen", "Peç"],
    popularUniversities: ["budapest-metropolitan"],
    visaDisclaimer:
      "Qəbul və viza prosesləri ayrıdır; hər biri üçün fərqli sənədlər tələb oluna bilər.",
  },
  {
    slug: "latviya",
    name: "Latviya",
    nameEn: "Latvia",
    flag: "🇱🇻",
    advantage: "Texniki ixtisaslar və Baltikyanı təhsil mühiti",
    tuitionRange: "2.500 – 5.000 EUR / il",
    livingCost: "400 – 650 EUR / ay",
    applicationPeriod: "Aprel – Avqust",
    partnerUniversities: 4,
    overview:
      "Latviya mühəndislik və İT sahələrində əlverişli seçimlər təqdim edir.",
    educationSystem: "EU Bologna sistemi, İngilis dilli bakalavr proqramları.",
    popularCities: ["Riqa", "Dauqavpils"],
    popularUniversities: ["risto-university"],
    visaDisclaimer: "Tələbə vizası tələbləri ölkə qaydalarına əsasən müəyyən olunur.",
  },
  {
    slug: "litva",
    name: "Litva",
    nameEn: "Lithuania",
    flag: "🇱🇹",
    advantage: "Keyfiyyətli dövlət universitetləri və sakit tələbə mühiti",
    tuitionRange: "2.500 – 12.000 EUR / il",
    livingCost: "400 – 650 EUR / ay",
    applicationPeriod: "May – İyul",
    partnerUniversities: 4,
    overview:
      "Litva kiçik, amma güclü akademik ənənəyə malik ölkədir. Tibb və sosial elmlər diqqət çəkir.",
    educationSystem: "EU uyğun sistem, İngilis və litva dillərində tədris.",
    popularCities: ["Vilnüs", "Kaunas"],
    popularUniversities: ["vilnius-university"],
    visaDisclaimer: "Diplomun tanınması ölkə və proqramdan asılıdır.",
  },
  {
    slug: "cexiya",
    name: "Çexiya",
    nameEn: "Czech Republic",
    flag: "🇨🇿",
    advantage: "Tarixi universitetlər və Praqanın tələbə atmosferi",
    tuitionRange: "0 – 15.000 EUR / il",
    livingCost: "500 – 800 EUR / ay",
    applicationPeriod: "Fevral – İyun",
    partnerUniversities: 3,
    overview:
      "Çexiya Avropanın mərkəzində nüfuzlu universitetləri ilə tanınır. Çex dilində təhsil daha əlverişli ola bilər.",
    educationSystem:
      "Dövlət universitetlərində çex dilində təhsil çox vaxt pulsuz və ya aşağı haqlıdır; İngilis proqramları pulludur.",
    popularCities: ["Praqa", "Brno"],
    popularUniversities: ["charles-university"],
    visaDisclaimer: "Qəbul şərtləri universitetə görə dəyişə bilər.",
  },
  {
    slug: "italiya",
    name: "İtaliya",
    nameEn: "Italy",
    flag: "🇮🇹",
    advantage: "Dizayn, biznes və mədəniyyət sahəsində güclü seçimlər",
    tuitionRange: "1.000 – 16.000 EUR / il",
    livingCost: "700 – 1.200 EUR / ay",
    applicationPeriod: "Mart – İyul",
    partnerUniversities: 3,
    overview:
      "İtaliya moda, dizayn, memarlıq və biznes sahələrində cəlbedicidir. Dövlət universitetlərində təhsil haqqı gəlirə görə dəyişə bilər.",
    educationSystem: "EU sistemi, dövlət və özəl universitetlər.",
    popularCities: ["Milan", "Roma", "Bolonya", "Florensiya"],
    popularUniversities: ["bocconi"],
    visaDisclaimer: "Schengen tələbə vizası ayrıca prosesdir.",
  },
  {
    slug: "almaniya",
    name: "Almaniya",
    nameEn: "Germany",
    flag: "🇩🇪",
    advantage: "Aşağı və ya sıfır təhsil haqqı, yüksək akademik səviyyə",
    tuitionRange: "0 – 3.000 EUR / il",
    livingCost: "800 – 1.200 EUR / ay",
    applicationPeriod: "May – İyul",
    partnerUniversities: 3,
    overview:
      "Almaniya keyfiyyətli və əlverişli təhsil imkanları ilə tanınır. Dil tələbləri və tanıma prosesi diqqət tələb edir.",
    educationSystem:
      "Dövlət universitetlərində təhsil haqqı çox vaxt aşağıdır. Alman dili əksər bakalavr proqramlarında tələb olunur.",
    popularCities: ["Berlin", "Münxen", "Hamburq", "Frankfurt"],
    popularUniversities: ["tum"],
    visaDisclaimer:
      "Attestatın tanınması və dil səviyyəsi qəbul üçün kritik ola bilər.",
  },
];

export function getCountryBySlug(slug: string) {
  return countries.find((c) => c.slug === slug);
}

export function getFeaturedCountry() {
  return countries.find((c) => c.featured) ?? countries[0];
}
