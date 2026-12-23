# Virüs Lab

**Muhammet Emir Erikci tarafından üretilen zararsız virüs simülasyonu ve eğitim programı.**

Uygulama açılınca önce animasyonlu bir neon virüs ve **Giriş** düğmesi görünür; düğmeye basınca 18 virüsün listesi açılır.
Virüs Lab, 18 farklı zararlı yazılım türünü koyu neon temalı bir arayüzde kartlar halinde tanıtır.
Her kartta yalnızca virüsün adı ve ne yaptığını anlatan tek cümlelik kısa bir açıklama bulunur.
Bir karta tıklandığında o türün ne yaptığını gösteren canlı bir animasyon (canvas) açılır.
Animasyonun altında o an olanı anlatan kısa metin ve **Başlat / Durdur** düğmeleri bulunur.

## Bu bir simülasyondur

- Uygulama **hiçbir** zararlı kod içermez.
- Hiçbir dosyaya, sisteme, ağa veya kayıt defterine dokunmaz.
- Hiçbir veri toplamaz, hiçbir dış bağlantı açmaz, hiçbir şey indirmez.
- Ekrandaki her şey görsel animasyondan ibarettir.
- Uygulamanın içinde dış bağlantı yoktur ve tüm veriler programın içinde gömülüdür.

## Virüs türleri (18)

| # | Tür | Ne yapar? (tek cümle) |
|---|-----|------------------------|
| 1 | Truva Atı | Bedava oyun gibi görünüp arka planda bilgileri saldırgana gönderir |
| 2 | Solucan | Ağdaki bilgisayarlara kendini kopyalayıp tüm ağı yavaşlatır |
| 3 | Fidye Yazılımı | Dosyaları şifreleyip açmak için fidye ister |
| 4 | Casus Yazılım | Kamera ve kişisel verileri toplayıp saldırgana iletir |
| 5 | Reklam Yazılımı | Her sayfada reklam açar, bilgisayarı yavaşlatır |
| 6 | Kök Kiti | Sistemin derinine yerleşip güvenlik araçlarına görünmez olur |
| 7 | Tuş Kaydedici | Yazılan her tuşu kaydedip şifreleri saldırgana gönderir |
| 8 | Botnet Ajanı | Bilgisayarı gizlice bir ağa katıp toplu saldırılara sokar |
| 9 | Dosya Bulaştırıcı | Program dosyalarına kendini ekleyip diğer dosyalara bulaşır |
| 10 | Yıkıcı Yazılım | Gereksiz işlemler açıp dosyaları bozarak sistemi kullanılamaz yapar |
| 11 | Form Hırsızı | Sahte ödeme sayfasından kart bilgilerini saldırgana gönderir |
| 12 | Kripto Madenci | Bilgisayarın işlemcisini kullanıp saldırgana kripto para kazandırır |
| 13 | Uzaktan Erişim Truvası | Yardım programı gibi görünüp saldırgana ekranı ve dosyaları izletir |
| 14 | Yığın Taşması Solucanı | Aşırı uzun veriyle belleği taşırıp kendi kodunu çalıştırır |
| 15 | USB Yayılmacı | Takılan her USB belleğe kendini yazarak virüsü taşır |
| 16 | Mantık Bombası | Belirlenen tarih gelince bir anda çalışıp sisteme zarar verir |
| 17 | Kimlik Avı Kiti | Sahte giriş sayfasıyla kullanıcının şifresini yakalar |
| 18 | Gizli Reklam Yazılımı | Sayfalara gizli reklam katmanı ekleyip tıklamalardan kazanır |

## EXE'yi indirme

En son sürüm: **v1.2.0** — **GitHub deposunun Releases (Sürümler) bölümü** → `VirusLab.exe`.

- Kurulum gerekmez; `VirusLab.exe` dosyasını çift tıklamak yeterlidir.
- Windows 10 / 11 (64 bit) üzerinde çalışır.
- Microsoft Edge WebView2 Runtime gerekir (Windows 11'de hazır gelir, Windows 10'da genellikle kuruludur).

## Android (APK)

Android sürümü **android-v1.1.0** etiketiyle yayınlanır:
[app-debug.apk](https://github.com/MuhammetEmirErikci/Virus-Lab/releases/download/android-v1.1.0/app-debug.apk)

- APK dosyasını indir, telefonda "bilinmeyen uygulamalara izin ver" seçeneğini açıp kur.
- Android 7.0 ve üzeri.
- **Sadece simülasyon:** Uygulama gerçek zararlı kod içermez; hiçbir dosyaya, sisteme veya ağa dokunmaz. Ekrandaki efektler görsel animasyondur.
- Animasyonlu açılış ekranı (neon virüs) ve **Giriş** düğmesi; basınca virüs listesi açılır.
- Koyu neon arayüz, 18 virüs kartı, tek cümlelik açıklama ve etki satırı; karta dokununca animasyon başlar, **Başlat / Durdur** düğmeleri vardır.
- Kaynak: `android/` (Kotlin). Arayüz, Windows sürümüyle aynı `ui/` dosyalarından gelir.

## Kaynaktan çalıştırma

```bash
pip install -r requirements.txt
python app.py
```

Arayüz saf HTML/CSS/JavaScript olduğu için `ui/index.html` dosyası tarayıcıda da açılabilir.

## EXE derleme (Windows)

```powershell
pip install -r requirements.txt pyinstaller
pyinstaller --noconfirm --clean --onefile --windowed --name VirusLab --icon assets/icon.ico --add-data "ui;ui" --collect-all webview app.py
```

Çıktı: `dist\VirusLab.exe`

## GitHub Actions ile otomatik derleme

`.github/workflows/build.yml` dosyası her `main` push'unda EXE'yi derler ve artifact olarak yükler.
Etiket push'unda (`v*`) veya **Actions → Windows EXE Derle → Run workflow** ile EXE'yi GitHub Release'e ekler.

`.github/workflows/build-apk.yml` dosyası `android/` değişince Android APK'yı derler, artifact olarak yükler
ve `android-v1.1.0` Release'ine ekler. Bu Release en son sürüm olarak işaretlenmez; en son sürüm Windows v1.2.0 olarak kalır.

## Proje yapısı

```
app.py                        # pywebview penceresi (giriş noktası)
ui/index.html                 # Arayüz iskeleti
ui/style.css                  # Koyu neon tema stilleri
ui/intro.css                  # Animasyonlu açılış ekranı stilleri
ui/data.js                    # 18 virüs türü, tek cümlelik açıklama ve adım metinleri
ui/sims.js                    # Çizim yardımcıları, Truva Atı ve Solucan (tamamen görsel)
ui/sims2.js                   # Fidye, Casus ve Reklam animasyonları
ui/sims3.js                   # Kök Kiti, Tuş Kaydedici ve Botnet animasyonları
ui/sims4.js                   # Dosya Bulaştırıcı ve Yıkıcı animasyonları
ui/sims5.js                   # Form Hırsızı, Kripto Madenci, Uzaktan Erişim, Yığın Taşması
ui/sims6.js                   # USB Yayılmacı
ui/sims7.js                   # Mantık Bombası ve Kimlik Avı Kiti
ui/sims8.js                   # Gizli Reklam Yazılımı ve simülasyon kayıtları
ui/app.js                     # Açılış ekranı, kartlar, ekran geçişleri, zamanlama, Başlat/Durdur
assets/icon.ico               # Uygulama simgesi
requirements.txt              # Python bağımlılıkları
android/                      # Android (Kotlin) uygulaması; arayüz ui/ klasöründen gelir
.github/workflows/build.yml   # Windows EXE derleme ve Release akışı
.github/workflows/build-apk.yml # Android APK derleme ve Release akışı
```
