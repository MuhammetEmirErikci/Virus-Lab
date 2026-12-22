# Virüs Lab

**Muhammet Emir Erikci tarafından üretilen zararsız virüs simülasyonu ve eğitim programı.**

Virüs Lab, 10 farklı zararlı yazılım türünü koyu neon temalı bir arayüzde kartlar halinde tanıtır.
Bir karta tıklandığında o türün ne yaptığını anlatan canlı bir animasyon (canvas) açılır.
Animasyonun altında adım adım anlatım metni ve **Başlat / Durdur** düğmeleri bulunur.

## Bu bir simülasyondur

- Uygulama **hiçbir** zararlı kod içermez.
- Hiçbir dosyaya, sisteme, ağa veya kayıt defterine dokunmaz.
- Hiçbir veri toplamaz, hiçbir dış bağlantı açmaz, hiçbir şey indirmez.
- Ekrandaki her şey görsel animasyondan ibarettir.
- Uygulamanın içinde dış bağlantı yoktur ve tüm veriler programın içinde gömülüdür.

## Virüs türleri

| # | Tür | Ne anlatır? |
|---|-----|-------------|
| 1 | Truva Atı | Zararsız görünen paketin içinden çıkan gizli kod |
| 2 | Solucan | Ağda kendini kopyalayarak yayılan zararlı |
| 3 | Fidye Yazılımı | Dosyaları kilitleyip fidye isteyen zararlı |
| 4 | Casus Yazılım | Kamera, mikrofon ve kişisel verileri toplayan zararlı |
| 5 | Reklam Yazılımı | Ekranı reklam pencereleriyle dolduran zararlı |
| 6 | Kök Kiti | Çekirdeğe yerleşip kendini gizleyen zararlı |
| 7 | Tuş Kaydedici | Yazılan tuşları gizli günlüğe kaydeden zararlı |
| 8 | Botnet Ajanı | Uzaktan komutla toplu saldırıya katılan cihaz |
| 9 | Dosya Bulaştırıcı | Program dosyalarına kendini ekleyen zararlı |
| 10 | Yıkıcı / Yavaşlatıcı | Sistemi yavaşlatıp verileri bozan zararlı |

Her kartta kısa bilgiler bulunur: **tür**, **ne yapar**, **nasıl bulaşır**, **nasıl korunulur**.

## EXE'yi indirme

En son sürüm: **GitHub deposunun Releases (Sürümler) bölümü** → `VirusLab.exe`.

- Kurulum gerekmez; `VirusLab.exe` dosyasını çift tıklamak yeterlidir.
- Windows 10 / 11 (64 bit) üzerinde çalışır.
- Microsoft Edge WebView2 Runtime gerekir (Windows 11'de hazır gelir, Windows 10'da genellikle kuruludur).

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

## Proje yapısı

```
app.py                        # pywebview penceresi (giriş noktası)
ui/index.html                 # Arayüz iskeleti
ui/style.css                  # Koyu neon tema stilleri
ui/data.js                    # 10 virüs türü, bilgileri ve adım metinleri
ui/sims.js                    # Çizim yardımcıları, Truva Atı ve Solucan (tamamen görsel)
ui/sims2.js                   # Fidye, Casus ve Reklam animasyonları
ui/sims3.js                   # Kök Kiti, Tuş Kaydedici ve Botnet animasyonları
ui/sims4.js                   # Dosya Bulaştırıcı, Yıkıcı ve animasyon kayıt tablosu
ui/app.js                     # Kartlar, ekran geçişleri, zamanlama, Başlat/Durdur
assets/icon.ico               # Uygulama simgesi
requirements.txt              # Python bağımlılıkları
.github/workflows/build.yml   # Windows EXE derleme ve Release akışı
```
