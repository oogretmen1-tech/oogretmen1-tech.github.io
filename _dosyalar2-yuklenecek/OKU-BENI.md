# D sesi · dosyalar2 deposuna yüklenecek dosyalar (21 Aralık 2026)

Bu klasör yalnızca aktarma içindir; site yayını (main) bunu kullanmaz.
21 Aralık zamanlanmış görevinde dosyalar2 deposuna yazma izni yoktu.

Yapılacak (dosyalar2 ve ana depoya erişimi olan oturumda):
1. Bu klasörün içeriğini (OKU-BENI.md hariç) dosyalar2 deposunun köküne aynı yollarla kopyala, commit, push:
   fasikul/d-sesi-fasikul.pdf|docx, harf-atolyesi/1-sinif-d-harfi-el-isi.pdf|docx,
   gorseller/sayfalar/d-sesi-fasikul/s-01..25.jpg, gorseller/sayfalar/1-sinif-d-harfi-el-isi/s-01..17.jpg,
   gorseller/d/ (6 görsel + OKU-BENI.md)
2. Sonra ana depoda bu daldaki İLK commit'i (sayfalar, kartlar, arama, sitemap, istatistik) main'e cherry-pick et ve push et.
   Bu klasörü main'e alma.
3. Her push'tan önce: git diff --stat --diff-filter=D origin/main HEAD boş olmalı.
