package com.viruslab.app

import android.app.Activity
import android.graphics.Color
import android.os.Bundle
import android.view.ViewGroup
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import org.json.JSONObject

/**
 * Virüs Lab Android kabuğu.
 * Arayüz, Windows sürümüyle aynı HTML/CSS/JS dosyalarından gelir (ui/ klasörü
 * APK'nın asset'lerine eklenir). Burada yalnızca WebView barındırılır ve
 * mobil için küçük görsel iyileştirmeler enjekte edilir. Hiçbir zararlı kod yoktur.
 */
class MainActivity : Activity() {
    private lateinit var web: WebView

    private val effects = linkedMapOf(
        "trojan" to "Bedava oyun gibi görünüp arka planda bilgileri saldırgana gönderir",
        "worm" to "Ağdaki bilgisayarlara kendini kopyalayıp tüm ağı yavaşlatır",
        "ransomware" to "Dosyaları şifreleyip açmak için fidye ister",
        "spyware" to "Kamera ve kişisel verileri toplayıp saldırgana iletir",
        "adware" to "Her sayfada reklam açar, bilgisayarı yavaşlatır",
        "rootkit" to "Sistemin derinine yerleşip güvenlik araçlarına görünmez olur",
        "keylogger" to "Yazılan her tuşu kaydedip şifreleri saldırgana gönderir",
        "botnet" to "Bilgisayarı gizlice bir ağa katıp toplu saldırılara sokar",
        "infector" to "Program dosyalarına kendini ekleyip diğer dosyalara bulaşır",
        "wiper" to "Gereksiz işlemler açıp dosyaları bozarak sistemi kullanılamaz yapar",
        "formjack" to "Sahte ödeme sayfasından kart bilgilerini saldırgana gönderir",
        "miner" to "Bilgisayarın işlemcisini kullanıp saldırgana kripto para kazandırır",
        "rat" to "Yardım programı gibi görünüp saldırgana ekranı ve dosyaları izletir",
        "stackworm" to "Aşırı uzun veriyle belleği taşırıp kendi kodunu çalıştırır",
        "usbworm" to "Takılan her USB belleğe kendini yazarak virüsü taşır",
        "logicbomb" to "Belirlenen tarih gelince bir anda çalışıp sisteme zarar verir",
        "phishkit" to "Sahte giriş sayfasıyla kullanıcının şifresini yakalar",
        "stealthad" to "Sayfalara gizli reklam katmanı ekleyip tıklamalardan kazanır",
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.parseColor("#050812")
        window.navigationBarColor = Color.parseColor("#050812")

        val root = FrameLayout(this).apply { setBackgroundColor(Color.parseColor("#050812")) }
        web = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#050812"))
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = true
            settings.allowContentAccess = true
            settings.builtInZoomControls = false
            settings.displayZoomControls = false
            settings.textZoom = 100
            settings.mediaPlaybackRequiresUserGesture = false
            overScrollMode = WebView.OVER_SCROLL_NEVER
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false
            webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView, url: String) {
                    injectMobileUI(view)
                }

                override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean = true
            }
            loadUrl("file:///android_asset/index.html")
        }
        root.addView(web, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        setContentView(root)
    }

    private fun injectMobileUI(view: WebView) {
        val effectsJson = JSONObject(effects).toString()
        val js = """
            (function(){
              var effects = $effectsJson;
              var style = document.createElement('style');
              style.textContent =
                '.card-effect{display:block;margin-top:8px;font-size:12px;font-weight:700;line-height:1.4;color:var(--accent);}' +
                'html,body{overflow-x:hidden;}' +
                '.home-view,.sim-view{max-width:100%;}' +
                '@media (max-width:480px){' +
                  '.brand-mark{width:44px;height:44px;}' +
                  '.brand-text h1{font-size:26px;}' +
                  '.card{padding:16px 15px 14px;}' +
                  '.sim-head{flex-wrap:wrap;gap:8px;}' +
                  '.sim-title-wrap{order:3;flex-basis:100%;}' +
                  '.sim-view{padding:8px 10px 10px;}' +
                  '.control-bar{flex-wrap:wrap;gap:10px;}' +
                  '.controls{width:100%;}' +
                  '.controls .btn{flex:1;}' +
                  '.progress-wrap{flex:1 1 100%;}' +
                  '.stage{min-height:180px;}' +
                  '.now-text{font-size:14px;}' +
                '}' +
                '@media (max-width:360px){.state-pill{display:none!important;}}';
              document.head.appendChild(style);
              var cards = document.querySelectorAll('#cards .card');
              for (var i = 0; i < cards.length; i++) {
                var c = cards[i];
                if (c.querySelector('.card-effect')) continue;
                var e = effects[c.getAttribute('data-id')];
                if (e) {
                  var s = document.createElement('span');
                  s.className = 'card-effect';
                  s.textContent = 'Etki: ' + e;
                  c.appendChild(s);
                }
              }
            })();
        """.trimIndent()
        view.evaluateJavascript(js, null)
    }

    @Suppress("DEPRECATION")
    override fun onBackPressed() {
        web.evaluateJavascript(
            "(function(){var s=document.getElementById('simView');if(s&&!s.hidden){document.getElementById('backBtn').click();return 'sim';}return 'home';})()"
        ) { result ->
            if (result == null || result.contains("home")) finish()
        }
    }

    override fun onDestroy() {
        web.destroy()
        super.onDestroy()
    }
}
