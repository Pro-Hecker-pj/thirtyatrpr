import java.util.Properties

plugins { id("com.android.application"); id("org.jetbrains.kotlin.android") }
// The key that signs every version. It never leaves this computer (android/signing/ is not in git); without it nobody can update the app.
val key = Properties().apply { val f = rootProject.file("signing/signing.properties"); if (f.exists()) f.inputStream().use { load(it) } }
android {
    namespace = "com.thirtyatrpr.app"
    compileSdk = 34
    defaultConfig { applicationId = "com.thirtyatrpr.app" + (if (hasProperty("beside")) ".test" else "");   // -Pbeside: a copy that installs next to the real one
        minSdk = 26; targetSdk = 34; versionCode = (findProperty("code") as String?)?.toInt() ?: 1; versionName = "0.1" }
    // -Ptest makes a finished build that can still be pointed at a local page, to time it; release.sh never does
    buildTypes.all { buildConfigField("boolean", "TEST", "${name == "debug" || hasProperty("test")}") }
    signingConfigs { if (key.isNotEmpty()) create("ours") { storeFile = rootProject.file("signing/thirty.jks"); storePassword = key.getProperty("password"); keyAlias = "thirty"; keyPassword = key.getProperty("password") } }
    buildTypes {
        debug { signingConfigs.findByName("ours")?.let { signingConfig = it } }
        release { isMinifyEnabled = true; isShrinkResources = true; proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro"); signingConfig = signingConfigs.findByName("ours") } }
    buildFeatures { compose = true; buildConfig = true }
    composeOptions { kotlinCompilerExtensionVersion = "1.5.14" }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    kotlinOptions { jvmTarget = "17" }
}
dependencies {
    implementation(platform("androidx.compose:compose-bom:2024.06.00"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.activity:activity-compose:1.9.0")
}
