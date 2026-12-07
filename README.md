# Fizik Çalışma Defteri (site kaynağı)

Yayın: artifact slug fd5a6b95-20d4-4508-a533-883cdba0af0d (https://claude.ai/artifact/YHYC1rbgUZenSVJ6s1DDoJ), capabilities {db:{}, user:{}}.

- app.js / app.css: çekirdek. Yeni bölüm eklerken DEĞİŞTİRME (gerekmedikçe).
- content/<ders>-<bölüm>.js: konu anlatımı + denklemler (window.__<ders>_<bölüm> = ch). Problemler content/<ders>-<bölüm>-qN.js ile eklenir; son dosya window.SITE.add(ch) çağırır.
- index.html: her yeni içerik dosyası için bir <script> satırı eklenir; eski satırlar aynen kalır.
- figs/<ders>/: soru şekilleri (kitap sayfasından kırpılmış).
- Biçimlendirme etiketleri: @@E:21.2@@ (numaralı denklem), @@e:21.2@@ (tıklanabilir referans), @@k:21.2@@ (Kitap Denk.), @@n:4@@ (Notlarım s.4), @@s:685@@ (Kitap s.685). Başka dersin denklemi: @@e:p221:1.5@@.
- Denklem anahtarları ders başına ayrı (EQ['p201'], EQ['p221']), numaralar çakışmaz.

Kaynak eşleme:
- PHYS 201: Young 15e Bölüm 21–30 (PDF sayfa = kitap sayfa + 20). Sorular Serway 9e Bölüm 23–32 (Bölüm 23 PDF s.726–760). Notlar: "Phys 201 genel not" (Ch21 = s.1–14, Ch22 = s.15–25, Ch23 = s.26–36, Ch24 = s.37–48, Ch25 = s.49–55, Ch26 = s.53–61?; Ch27 manyetik s.62+). Serway soru sayfaları (PDF): 24→776–781, 25→804–812, 26→836–843.
- PHYS 221: Reif Bölüm 1–7, anlatım + sorular.
- MATH 201: Strang, Linear Algebra and Its Applications (4. baskı), Bölüm 1–5. Anlatım sadece soru istenen bölümler (1.3–1.6, 2.1–2.4, 2.6, 3.1–3.4, 4.2–4.4, 5.1–5.6). Sorularda çözüm yok, sadece kitabın cevap anahtarındaki cevap (yoksa 'cevap yok' notu). Soru no = <bölüm>_<no> (örn. #m201-1-q3_10), tekrar alıştırmaları R<no>. Bölüm ayarları: groupBySec (sorular kısım başlıklarıyla gruplu), solWord:'answer'.
Durum (v6, 1795971840-c746): TAMAM. PHYS 201 Bölüm 21–30 (Young; sorular Serway 23–32, her bölümde 6) ve PHYS 221 Reif Bölüm 1–7 (her bölümde 6 soru, cevaplar kitabın cevap anahtarıyla kontrol edildi) yayında.
Reif soruları: 1: 1,6,5,8,10,7 · 2: 1,3,6,9,13,7 · 3: 2,3,4,6,7,5 · 4: 2,3,4,21,9,22 · 5: 3,18,16,12,13,14 · 6: 14,2,7,10,19,21.
Çevrimdışı kullanım: index.html dosyasını tarayıcıda aç. Bulut kaydı yalnızca artifact linkinde çalışır; çizimler cihazda da saklanır.
v4 özellikleri: çizgi silgisi + alan silgisi, tam ekran (body.focus), üst üste geri butonları (#backBox, backStack).
Dikkat: $...$ içinde "<" yazma, \lt kullan (HTML etiketi sanılıyor). meth() içinde ters eğik çizgi varsa R`` kullan.
Kullanıcı kuralları: site dili İngilizce (sohbet Türkçe); bölüm başına ~5-6 soru (örnek → zor, farklı türler, en fazla 10), problem alanlarına level/topic ver;
(Kullanıcı sonradan 'sorma, hepsini bitir' dedi.) Problem dosyası artık tek: content/<ders>-<bölüm>-q.js.

Çevrimdışı/uygulama (PWA): manifest.webmanifest, icon-192/512.png, sw.js. İçerik değişince 'python3 make-sw.py' çalıştır (önbellek listesi ve sürümü yenilenir). Service worker sadece github.io/localhost'ta kaydolur.

Yapay zekâ öğretmen (tutor.js): her soruda "Anlamadığın yeri sor" butonu. Anthropic uyumlu /v1/messages API'sine (varsayılan Evren, model glm-5.3) tarayıcıdan akışlı istek atar; soru metni + çözüm + referanslar system prompt'a konur (app.js: aiText/tutorText). API anahtarı koda girmez, kullanıcının tarayıcısında localStorage 'tutor:key' içinde durur; adres/model/başlık ⚙ → Gelişmiş'ten değişir. API CORS'a izin vermezse API adresine bir proxy (ör. Cloudflare Worker) yazılır.
