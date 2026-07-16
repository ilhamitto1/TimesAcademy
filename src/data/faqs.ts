import type { FAQ } from "@/types";

export const faqs: FAQ[] = [
  {
    id: "attestat",
    question: "Attestatla universitetə qəbul mümkündür?",
    answer:
      "Bir çox Türkiyə və bəzi Avropa universitetlərinə orta məktəb attestatı ilə müraciət etmək mümkündür. Qəbul şərtləri universitetə və proqrama görə dəyişə bilər. Komandamız uyğun seçimlər üzrə məlumat təqdim edir.",
    category: "qebul",
  },
  {
    id: "imtahan",
    question: "Qəbul üçün imtahan tələb olunur?",
    answer:
      "Bəzi universitetlər və proqramlar imtahansız qəbul təklif edir, digərləri isə əlavə test və ya müsahibə tələb edə bilər. Seçdiyiniz istiqamətə görə şərtləri əvvəlcədən aydınlaşdırırıq.",
    category: "qebul",
  },
  {
    id: "senedler",
    question: "Hansı sənədlər lazımdır?",
    answer:
      "Əsasən şəxsiyyət vəsiqəsi, xarici pasport, attestat, qiymət cədvəli, foto, tərcümə və notarial təsdiq tələb olunur. Universitetə xas əlavə sənədlər də ola bilər.",
    category: "senedlesme",
  },
  {
    id: "muddet",
    question: "Qəbul prosesi nə qədər çəkir?",
    answer:
      "Proses universitetə, sənədlərin hazırlıq vəziyyətinə və qəbul dövrünə görə adətən bir neçə həftədən bir neçə aya qədər dəyişə bilər. İlkin konsultasiyada real müddət planı çıxarırıq.",
    category: "qebul",
  },
  {
    id: "haqq",
    question: "Təhsil haqqı nə qədərdir?",
    answer:
      "Təhsil haqqı ölkəyə, universitetə və proqrama görə geniş diapazonda dəyişir. Konsultasiyada büdcənizə uyğun variantları müqayisəli şəkildə təqdim edirik.",
    category: "maliyye",
  },
  {
    id: "yataqxana",
    question: "Yataqxana dəstəyi göstərirsiniz?",
    answer:
      "Qəbuldan sonra yataqxana və yaşayış seçimləri barədə istiqamətləndirmə təqdim edirik. Mövcud yerlər universitet və şəhərə görə dəyişə bilər.",
    category: "heyat",
  },
  {
    id: "diplom",
    question: "Diplom Azərbaycanda tanınır?",
    answer:
      "Diplomun tanınması ölkə, universitet və proqramdan asılıdır. Rəsmi tanınma qaydaları dəyişə bilər; konsultasiyada aktual məlumat istiqamətində dəstək veririk.",
    category: "diplom",
  },
  {
    id: "destek",
    question: "Qeydiyyatdan sonra da dəstək göstərirsiniz?",
    answer:
      "Bəli. Qeydiyyat, yerləşmə və təhsilin ilk mərhələsində yaranan suallar üçün əlaqədə qalırıq. Davamlı dəstək bizim iş prinsipimizdir.",
    category: "destek",
  },
];

export const admissionFaqs: FAQ[] = faqs.filter((f) =>
  ["qebul", "senedlesme", "diplom"].includes(f.category ?? "")
);
