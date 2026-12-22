plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.viruslab.app"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.viruslab.app"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    // Windows arayüzü ile aynı HTML/CSS/JS dosyalarını APK'ya ekle.
    sourceSets["main"].assets.srcDirs("src/main/assets", "../../ui")
}

dependencies {
    // This app has no third-party dependencies.
}
