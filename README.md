# আমার হিসাব খাতা

দৈনিক, মাসিক ও বার্ষিক আয়-ব্যয় আর পাওনা-দেনার হিসাব রাখার অ্যাপ।

- Created by **NAIEM**
- Version 1

## অ্যাপ (APK) নামান

ফোন থেকে এই লিংক খুলুন: **https://github.com/naiemrahat/naiemrahat.github.io/releases/latest/download/HisabKhata.apk**

ওয়েবে চালাতে: https://naiemrahat.github.io

## ফাইলগুলো কী

| ফাইল | কাজ |
|---|---|
| `index.html` | পুরো অ্যাপ |
| `config.js` | Google Drive-এর Client ID (চাইলে এখানে বসান, নয়তো অ্যাপের "ব্যাকআপ" ঘরে) |
| `manifest.webmanifest` | অ্যাপের নাম, লোগো, রং — ফোনে ইনস্টলের জন্য |
| `sw.js` | ইন্টারনেট ছাড়াও অ্যাপ চালানোর জন্য |
| `icons/` | লোগো |
| `.well-known/assetlinks.json` | APK-কে এই ওয়েবসাইটের মালিক হিসেবে চেনায় (ওপরের ঠিকানা-বার লুকায়) — মুছবেন না |
| `android/` | APK-র Android প্রজেক্ট (GitHub নিজে বানায়) |
| `.nojekyll` | GitHub Pages-এ `.well-known` ফোল্ডার চালু রাখার জন্য — মুছবেন না |

APK বানানোর পুরো ধাপগুলো আলাদা গাইডে লেখা আছে।

## পরে কিছু বদলাতে চাইলে

GitHub-এ ফাইল বদলে দিলেই হবে; ফোনের অ্যাপ পরের বার খোলার সময় নতুন ভার্সন নিয়ে নেবে। নতুন APK বানাতে হবে না।
বড় বদলের পর `sw.js`-এর `hisab-khata-v2` লেখাটা `hisab-khata-v3` (পরের বার v4…) করে দিন, তাহলে পুরনো ক্যাশ মুছে যাবে।
