#!/bin/sh
# Builds dist/ChalkGP-host.apk. Needs (Ubuntu): aapt apksigner zipalign dalvik-exchange libandroid-23-java and a JDK.
set -e
cd "$(dirname "$0")"; J=/usr/lib/android-sdk/platforms/android-23/android.jar; rm -rf out; mkdir -p out/classes out/assets ../dist
cp -r ../public out/assets/public
javac -nowarn --release 8 -cp $J -d out/classes src/com/chalkgp/host/*.java
dalvik-exchange --dex --min-sdk-version=24 --output=out/classes.dex out/classes
aapt package -f -M AndroidManifest.xml -S res -A out/assets -I $J -0 woff2 -F out/raw.apk
(cd out && aapt add raw.apk classes.dex >/dev/null)
zipalign -f 4 out/raw.apk out/aligned.apk
# The key identifies the app for updates. Keep it private: it is not in git.
[ -f key.jks ] || keytool -genkeypair -keystore key.jks -storepass chalkgp -keypass chalkgp -alias chalk -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Chalk GP" 2>/dev/null
apksigner sign --ks key.jks --ks-pass pass:chalkgp --min-sdk-version 24 --out ../dist/ChalkGP-host.apk out/aligned.apk
apksigner verify --min-sdk-version 24 --verbose ../dist/ChalkGP-host.apk | head -4
rm -f ../dist/*.idsig
