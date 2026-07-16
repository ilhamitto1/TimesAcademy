import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `Məxfilik siyasəti | ${siteConfig.name}`,
  description: "Times Academy məxfilik siyasəti — şəxsi məlumatların toplanması və istifadəsi.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Məxfilik siyasəti"
        description="Son yenilənmə: 2026"
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Məxfilik siyasəti" },
        ]}
      />

      <section className="bg-brand-black py-16">
        <div className="prose prose-invert mx-auto max-w-3xl px-4 sm:px-6">
          <h2>Ümumi müddəalar</h2>
          <p>
            Times Academy (&ldquo;biz&rdquo;, &ldquo;komanda&rdquo;) istifadəçilərin şəxsi
            məlumatlarının qorunmasına hörmətlə yanaşır. Bu sənəd veb saytımız və xidmətlərimiz
            vasitəsilə toplanan məlumatların necə emal olunduğunu izah edir.
          </p>

          <h2>Toplanan məlumatlar</h2>
          <p>
            Konsultasiya və müraciət formaları vasitəsilə ad, telefon, e-poçt və mesaj
            məlumatları toplana bilər. Bu məlumatlar yalnız əlaqə və xidmət göstərmə məqsədilə
            istifadə olunur.
          </p>

          <h2>Məlumatların istifadəsi</h2>
          <ul>
            <li>Konsultasiya və müraciət prosesində əlaqə saxlamaq</li>
            <li>Universitet seçimi və sənədləşmə dəstəyi göstərmək</li>
            <li>Xidmət keyfiyyətini yaxşılaşdırmaq</li>
          </ul>

          <h2>Məlumatların paylaşılması</h2>
          <p>
            Şəxsi məlumatlarınız razılığınız olmadan üçüncü tərəflərə satılmır. Qəbul prosesi
            çərçivəsində lazım olduqda əməkdaş universitetlərə yalnız müraciət məqsədilə
            məlumat ötürülə bilər.
          </p>

          <h2>Məlumatların saxlanması</h2>
          <p>
            Məlumatlar xidmət göstərilməsi üçün zəruri müddət ərzində saxlanılır. Silinməsini
            istəyirsinizsə, bizimlə əlaqə saxlayın.
          </p>

          <h2>Hüquqlarınız</h2>
          <p>
            Şəxsi məlumatlarınıza çıxış, düzəliş və silinmə tələb etmək hüququnuz var. Sorğu
            üçün info@timesacademy.az ünvanına yazın.
          </p>

          <h2>Əlaqə</h2>
          <p>
            Məxfiliklə bağlı suallar üçün: info@timesacademy.az
          </p>

          <p className="text-sm text-brand-gray">
            Bu sənəd ilkin versiyadır və yenilənə bilər. Aktual versiya həmişə bu səhifədə
            dərc olunur.
          </p>
        </div>
      </section>
    </>
  );
}
