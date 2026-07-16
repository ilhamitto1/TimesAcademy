import type { Program } from "@/types";

export const programs: Program[] = [
  {
    slug: "tibb",
    name: "Tibb",
    description:
      "Həkimlik yoluna hazırlaşanlar üçün universitet seçimi, qəbul şərtləri və sənəd hazırlığı üzrə fərdi dəstək.",
    duration: "6 il",
    suggestedUniversities: ["hacettepe-universitesi", "ankara-universitesi", "charles-university"],
  },
  {
    slug: "stomatologiya",
    name: "Stomatologiya",
    description:
      "Diş həkimliyi proqramları üzrə uyğun universitetlər, təhsil haqqı və qəbul müddətləri barədə konsultasiya.",
    duration: "5 il",
    suggestedUniversities: ["hacettepe-universitesi", "ankara-universitesi"],
  },
  {
    slug: "muhendislik",
    name: "Mühəndislik",
    description:
      "Müxtəlif mühəndislik istiqamətləri — inşaat, elektrik, mexanika və digər sahələr üzrə seçim dəstəyi.",
    duration: "4 il",
    suggestedUniversities: ["ege-universitesi", "risto-university", "tum"],
  },
  {
    slug: "biznes",
    name: "Biznes və maliyyə",
    description:
      "Biznesin idarə edilməsi, maliyyə və iqtisadiyyat proqramları üzrə universitet müqayisəsi.",
    duration: "4 il",
    suggestedUniversities: ["bahcesehir-universitesi", "bocconi", "warsaw-university"],
  },
  {
    slug: "komputer",
    name: "Kompüter elmləri",
    description:
      "Proqramlaşdırma, İT və kompüter mühəndisliyi istiqamətləri üzrə müasir universitet seçimləri.",
    duration: "4 il",
    suggestedUniversities: ["bahcesehir-universitesi", "warsaw-university", "risto-university"],
  },
  {
    slug: "huquq",
    name: "Hüquq",
    description:
      "Hüquq fakültələri üzrə qəbul şərtləri və ölkəyə görə fərqlər barədə peşəkar istiqamətləndirmə.",
    duration: "4 il",
    suggestedUniversities: ["istanbul-universitesi", "ankara-universitesi", "vilnius-university"],
  },
  {
    slug: "psixologiya",
    name: "Psixologiya",
    description:
      "Psixologiya və davranış elmləri proqramları üzrə uyğun universitet və ölkə seçimi.",
    duration: "4 il",
    suggestedUniversities: ["ege-universitesi", "istanbul-universitesi"],
  },
  {
    slug: "memarliq",
    name: "Memarlıq",
    description:
      "Memarlıq proqramları üçün portfolio, qəbul şərtləri və universitet müqayisəsi.",
    duration: "4–5 il",
    suggestedUniversities: ["bahcesehir-universitesi", "risto-university"],
  },
  {
    slug: "dizayn",
    name: "Dizayn",
    description:
      "Qrafik, məhsul və digər dizayn istiqamətləri üzrə yaradıcı universitet seçimləri.",
    duration: "3–4 il",
    suggestedUniversities: ["budapest-metropolitan", "bahcesehir-universitesi"],
  },
  {
    slug: "beynelxalq",
    name: "Beynəlxalq münasibətlər",
    description:
      "Diplomatiya, beynəlxalq münasibətlər və siyasi elmlər üzrə proqram seçimi.",
    duration: "4 il",
    suggestedUniversities: ["ankara-universitesi", "warsaw-university"],
  },
];

export function getProgramBySlug(slug: string) {
  return programs.find((p) => p.slug === slug);
}
