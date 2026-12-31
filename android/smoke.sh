#!/usr/bin/env bash
# Installs the app on the test phone with no internet, checks it opens, and keeps a picture.
set -e
mkdir -p screens
adb install phepo-link.apk
adb shell svc wifi disable; adb shell svc data disable
adb logcat -c
adb shell am start -W -n org.phepolink.app/.MainActivity
sleep 20
adb exec-out screencap -p > screens/home.png
adb shell pidof org.phepolink.app
adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 || true
adb shell cat /sdcard/ui.xml > ui.xml || true
if adb logcat -d | grep -E "FATAL EXCEPTION|chromium.*(Uncaught|ERR_)"; then echo "The app reported an error"; exit 1; fi
# A small copy of the picture goes in the log, so the result can be checked there
convert screens/home.png -resize 400x -quality 60 small.jpg
echo "PICTURE-START"; base64 -w 180 small.jpg; echo "PICTURE-END"
