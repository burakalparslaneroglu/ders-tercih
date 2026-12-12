/* ══════════════════════════════════════════════════════════════
   DÖNEM AYARLARI
   Her dönem yalnızca bu dosyayı düzenleyin. index.html'e dokunmayın.
   GitHub'da: config.js → kalem ikonu → düzenle → Commit changes.
   Virgül, tırnak ve parantezleri silmeyin. Hata olursa sayfa
   kırmızı bir uyarı gösterir ve hatayı söyler.
   ══════════════════════════════════════════════════════════════ */
window.CONFIG = {

  /* Dönem. Sayfa başlığı, tarayıcı kaydı ve Sheet sekme adı bundan türer.
     Yeni dönemde ikisini de değiştirin. Örnek: "2027-2028" ve "Güz". */
  academicYear: "2026-2027",
  term: "Bahar",

  /* Gönder düğmesi kaç ders seçilince açılsın. */
  minSelections: 3,

  /* Google Apps Script adresi (… /exec ile biter).
     Boşsa Gönder düğmesi çalışmaz. */
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbyzF6EETyi-EhOVMw24fBuj7a7lcb4ZgzcsRvW3oVqKcxLsbE7t7u7X1KIq60CJbfAf/exec",

  /* Öğretim üyeleri. Açılır listede bu adlar çıkar.
     Sheet sütun başlığı olarak da bu adlar yazılır. */
  instructors: [
    "Burak Alparslan Eroğlu",
    "Anıl Bölükoğlu",
    "Özgür Kızılyurt",
    "Öznur Özdamar",
    "Hasan Karaboğa",
    "Ramazan Ekinci",
    "Sacit Hadi Akdede",
    "Müge Karacal",
    "Aslı Dolu",
  ],

  /* Dersler.
     group   : sol panelde başlık olarak görünür.
     code    : ders kodu.
     name    : ders adı.
     tag     : isteğe bağlı etiket ("YL", "Servis"). Sheet'e de yazılır.
     fixedTo : isteğe bağlı. Bu ders sıralamaya girmez. Verilen kişiye önceden atanmıştır. */
  courses: [
    { group: "1. Sınıf", code: "IKT104", name: "GENEL MATEMATİK II" },
    { group: "1. Sınıf", code: "IKT112", name: "İKTİSADA GİRİŞ II" },

    { group: "2. Sınıf", code: "IKT206", name: "MATEMATİKSEL İKTİSAT II" },
    { group: "2. Sınıf", code: "IKT212", name: "MİKRO İKTİSAT II" },
    { group: "2. Sınıf", code: "IKT214", name: "MAKRO İKTİSAT II" },
    { group: "2. Sınıf", code: "IKT218", name: "İSTATİSTİK II" },
    { group: "2. Sınıf", code: "AİS/3-4", name: "2. Sınıf Seçmeli I (Seçmeli Ders Grubu 3-4)" },

    { group: "3. Sınıf", code: "IKT304", name: "KAMU EKONOMİSİ" },
    { group: "3. Sınıf", code: "IKT306", name: "EKONOMETRİ II" },
    { group: "3. Sınıf", code: "IKT308", name: "ULUSLARARASI İKTİSAT II" },
    { group: "3. Sınıf", code: "AİS/5-6", name: "3. Sınıf Seçmeli I (Seçmeli Ders Grubu 5-6)" },
    { group: "3. Sınıf", code: "AİS/5-6", name: "3. Sınıf Seçmeli II (Seçmeli Ders Grubu 5-6)" },
    { group: "3. Sınıf", code: "AİS/5-6", name: "3. Sınıf Seçmeli III (Seçmeli Ders Grubu 5-6)" },

    { group: "4. Sınıf", code: "AİS/7-8", name: "4. Sınıf Seçmeli I (Seçmeli Ders Grubu 7-8)" },
    { group: "4. Sınıf", code: "AİS/7-8", name: "4. Sınıf Seçmeli II (Seçmeli Ders Grubu 7-8)" },
    { group: "4. Sınıf", code: "AİS/7-8", name: "4. Sınıf Seçmeli III (Seçmeli Ders Grubu 7-8)" },
    { group: "4. Sınıf", code: "AİS/7-8", name: "4. Sınıf Seçmeli IV (Seçmeli Ders Grubu 7-8)" },
    { group: "4. Sınıf", code: "AİS/7-8", name: "4. Sınıf Seçmeli V (Seçmeli Ders Grubu 7-8)" },

    { group: "Yüksek Lisans", code: "IKTT804", name: "MİKROEKONOMİ-2", tag: "YL" },
    { group: "Yüksek Lisans", code: "IKTT806", name: "MAKROEKONOMİ-2", tag: "YL" },
    { group: "Yüksek Lisans", code: "IKTT/TEZLİ/2", name: "YL 2. Yarıyıl Seçmeli", tag: "YL" },

    { group: "Servis dersleri", code: "IKT292", name: "MAKRO İKTİSAT (İŞLETME)", tag: "Servis" },
    { group: "Servis dersleri", code: "M2-IKT196", name: "İKTİSAT II (HUKUK)", tag: "Servis" },
    { group: "Servis dersleri", code: "IKT140", name: "EKONOMİNİN TEMELLERİ (ENDÜSTRİ MÜH.)", tag: "Servis" },
    { group: "Servis dersleri", code: "ODK102", name: "EKONOMİNİN TEMELLERİ (SAĞLIK FAKÜLTESİ)", tag: "Servis", fixedTo: "Özgür Kızılyurt" },
  ],
};
