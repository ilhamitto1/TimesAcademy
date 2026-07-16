import type { Stat } from "@/types";

export const statistics: Stat[] = [
  { id: "students", value: 1000, suffix: "+", label: "tələbəyə dəstək" },
  { id: "universities", value: 50, suffix: "+", label: "əməkdaş universitet" },
  { id: "cities", value: 20, suffix: "+", label: "şəhər" },
  { id: "success", value: 95, suffix: "%", label: "uğurlu müraciət" },
  { id: "support", value: 7, suffix: "/7", label: "konsultasiya dəstəyi" },
];

export const whySteps = [
  {
    id: "1",
    title: "Fərdi ixtisas analizi",
    description:
      "Maraqların, güclü tərəflərin və gələcək planların əsasında sənə uyğun ixtisas istiqamətlərini birlikdə müəyyən edirik.",
  },
  {
    id: "2",
    title: "Universitet seçimi",
    description:
      "Büdcə, ölkə, dil və qəbul şərtlərinə uyğun universitetləri müqayisəli şəkildə təqdim edirik.",
  },
  {
    id: "3",
    title: "Sənədlərin hazırlanması",
    description:
      "Attestat, tərcümə, notarial təsdiq və digər sənədlərin düzgün hazırlanmasında addım-addım dəstək veririk.",
  },
  {
    id: "4",
    title: "Qəbul prosesinin izlənməsi",
    description:
      "Müraciətin statusunu izləyir, universitetlərdən gələn cavabları səninlə birlikdə qiymətləndiririk.",
  },
  {
    id: "5",
    title: "Qeydiyyat və yerləşmə dəstəyi",
    description:
      "Qəbuldan sonra qeydiyyat, yataqxana və ilk günlər üçün praktiki istiqamətləndirmə təqdim edirik.",
  },
  {
    id: "6",
    title: "Təhsil boyunca məsləhət",
    description:
      "Təhsil müddətində yaranan suallar üçün əlaqədə qalırıq — tək buraxmırıq.",
  },
];

export const processSteps = [
  {
    id: "01",
    title: "Pulsuz konsultasiya",
    description:
      "Məqsədlərini, maraqlı olduğun ölkə və ixtisasları müzakirə edirik. İlkin yol xəritəsi çıxarırıq.",
    duration: "30–45 dəqiqə",
    action: "Görüş təyin et",
  },
  {
    id: "02",
    title: "Universitet və ixtisas seçimi",
    description:
      "Sənə uyğun variantları müqayisə edir, qəbul şərtləri və təhsil haqqını aydınlaşdırırıq.",
    duration: "1–3 gün",
    action: "Seçimləri təsdiqlə",
  },
  {
    id: "03",
    title: "Sənədlərin hazırlanması",
    description:
      "Lazımi sənəd siyahısını hazırlayır, tərcümə və təsdiq prosesində dəstək göstəririk.",
    duration: "5–14 gün",
    action: "Sənədləri topla",
  },
  {
    id: "04",
    title: "Qəbul və qeydiyyat",
    description:
      "Müraciəti göndərir, cavabı izləyir və qəbuldan sonra qeydiyyat addımlarında yanında oluruq.",
    duration: "2–8 həftə",
    action: "Müraciət et",
  },
];

export const marqueeItems = [
  "Attestatla qəbul",
  "Fərdi konsultasiya",
  "Rəsmi sənədləşmə dəstəyi",
  "Universitet seçimi",
  "İxtisas seçimi",
  "Türkiyədə təhsil",
  "Qəbuldan qeydiyyata qədər dəstək",
];

export const documentsChecklist = [
  { id: "id", label: "Şəxsiyyət vəsiqəsi" },
  { id: "passport", label: "Xarici pasport" },
  { id: "attestat", label: "Attestat" },
  { id: "transcript", label: "Qiymət cədvəli" },
  { id: "photo", label: "Foto" },
  { id: "translation", label: "Tərcümə və notarial təsdiq" },
  { id: "additional", label: "Universitetə xas əlavə sənədlər" },
];

export const aboutValues = [
  {
    title: "Şəffaflıq",
    description: "Qəbul şərtləri, müddətlər və xərclər barədə aydın məlumat veririk.",
  },
  {
    title: "Fərdi yanaşma",
    description: "Hər tələbənin məqsədi fərqlidir — plan da fərdi olmalıdır.",
  },
  {
    title: "Məsuliyyət",
    description: "Verdiyimiz tövsiyələrin arxasında dayanır, prosesi diqqətlə izləyirik.",
  },
  {
    title: "Davamlı dəstək",
    description: "Yalnız qəbulla bitmirik — qeydiyyat və uyğunlaşma mərhələsində də yanındayıq.",
  },
  {
    title: "Düzgün yönləndirmə",
    description: "Uyğun olmayan variantları vəd etmirik; real imkanlara fokuslanırıq.",
  },
];

export const aboutTimeline = [
  { year: "2018", title: "Başlanğıc", text: "Times Academy tələbələrə xarici təhsil dəstəyi ilə fəaliyyətə başladı." },
  { year: "2020", title: "Genişlənmə", text: "Türkiyə ilə yanaşı Avropa ölkələrinə yönələn proqramlar əlavə olundu." },
  { year: "2022", title: "Şəbəkə", text: "Əməkdaş universitet şəbəkəsi və tələbə dəstək sistemi gücləndirildi." },
  { year: "2024", title: "Yeni mərhələ", text: "Rəqəmsal konsultasiya və fərdi izləmə prosesləri təkmilləşdirildi." },
  { year: "2026", title: "Bu gün", text: "Minlərlə tələbəyə yol göstərməyə davam edirik." },
];
