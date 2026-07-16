import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `İstifadə şərtləri | ${siteConfig.name}`,
  description: "Times Academy veb saytının istifadə şərtləri və məsuliyyət məhdudiyyətləri.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="İstifadə şərtləri"
        description="Son yenilənmə: 2026"
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "İstifadə şərtləri" },
        ]}
      />

      <section className="bg-brand-black py-16">
        <div className="prose prose-invert mx-auto max-w-3xl px-4 sm:px-6">
          <h2>Xidmətin təsviri</h2>
          <p>
            Times Academy xaricdə təhsil üzrə konsultasiya, universitet seçimi, sənədləşmə və
            müraciət prosesi dəstəyi göstərir. Veb saytdakı məlumatlar ümumi məlumatlandırma
            xarakteri daşıyır.
          </p>

          <h2>Qəbul və nəticələr</h2>
          <p>
            Heç bir halda qarantiyə alınmış universitet qəbulu, təqaüd və ya viza nəticəsi vəd
            edilmir. Qəbul qərarı yalnız müvafiq universitet və rəsmi qurumların səlahiyyətindədir.
          </p>

          <h2>Məlumatların dəqiqliyi</h2>
          <p>
            Təhsil haqqı, qəbul şərtləri və müddətlər universitet və ölkə qaydalarına görə
            dəyişə bilər. Saytdakı məlumatlar aktual olmaya bilər — rəsmi qərarlar üçün
            konsultasiya tövsiyə olunur.
          </p>

          <h2>İstifadəçi öhdəlikləri</h2>
          <ul>
            <li>Formlarda düzgün və aktual məlumat təqdim etmək</li>
            <li>Saytdan qanunsuz və ya zərərli məqsədlərlə istifadə etməmək</li>
            <li>Məzmunu icazəsiz surət çıxarmamaq və paylaşmamaq</li>
          </ul>

          <h2>Məsuliyyətin məhdudlaşdırılması</h2>
          <p>
            Times Academy veb saytının istifadəsindən yaranan birbaşa və ya dolayı zərərlərə görə
            məsuliyyət daşımır. Xidmət &ldquo;olduğu kimi&rdquo; təqdim olunur.
          </p>

          <h2>Dəyişikliklər</h2>
          <p>
            Bu şərtlər əvvəlcədən xəbər verilmədən yenilənə bilər. Saytdan istifadəni davam
            etdirməklə yenilənmiş şərtləri qəbul etmiş sayılırsınız.
          </p>

          <h2>Əlaqə</h2>
          <p>
            Suallar üçün: info@timesacademy.az
          </p>
        </div>
      </section>
    </>
  );
}
