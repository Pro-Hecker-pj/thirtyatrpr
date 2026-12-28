#!/bin/bash
# Put a new version of the app out. First raise versionCode and versionName in app/build.gradle.kts, then:
#   bash android/release.sh "What is new, in one line"
# It publishes the signed APK on GitHub Releases and writes public/app/latest.json; deploy the site after it, and every phone offers the update.
set -e; cd "$(dirname "$0")"; NEWS="$1"; [ -n "$NEWS" ] || { echo "Say what is new"; exit 1; }
[ -f signing/thirty.jks ] || { echo "The signing key is missing: phones would refuse this update"; exit 1; }
gradle -q assembleRelease; M=app/build/outputs/apk/release/output-metadata.json
CODE=$(python3 -c "import json;print(json.load(open('$M'))['elements'][0]['versionCode'])"); NAME=$(python3 -c "import json;print(json.load(open('$M'))['elements'][0]['versionName'])")
APK=app/build/outputs/apk/release/THIRTY-at-RPR-$NAME.apk; cp app/build/outputs/apk/release/app-release.apk "$APK"
gh release create "app-$NAME" "$APK" --title "Android app $NAME" --notes "$NEWS"
mkdir -p ../public/app; CODE=$CODE NAME=$NAME NEWS="$NEWS" SIZE=$(stat -f %z "$APK") python3 -c "import json,os;e=os.environ;json.dump({'code':int(e['CODE']),'name':e['NAME'],'url':'https://github.com/yatharth1011/thirtyatrpr/releases/download/app-%s/THIRTY-at-RPR-%s.apk'%(e['NAME'],e['NAME']),'news':e['NEWS'],'size':int(e['SIZE'])},open('../public/app/latest.json','w'))"
python3 ../build/splice.py > /dev/null   # the download page names the new version
echo "Now deploy the site."
