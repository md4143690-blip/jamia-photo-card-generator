# Premium Photo Card Studio

জামি'আ দারুল হাদীস আল-আরাবিয়ার জন্য browser-based photo card generator.

## GitHub / Vercel deployment
- Repository root-এ `index.html`, `style.css`, `script.js` এবং `assets/` রাখুন।
- Vercel Framework Preset: Other
- Build Command: ফাঁকা
- Output Directory: `.`
- Deploy করুন।

## প্রয়োজনীয় ফন্ট
নিচের ফন্ট ফাইল দুটি `assets/fonts/` ফোল্ডারে রাখুন:
- `Nill-Jannati-Matra-Bold.ttf`
- `SutonnyMJ.ttf`

ফন্ট ফাইল দুটি এই সোর্স ZIP-এ অন্তর্ভুক্ত ছিল না। ফন্ট অনুপস্থিত থাকলে ব্রাউজার fallback font দেখাবে এবং পেজে সতর্কতা দেখাবে। SutonnyMJ যদি Bijoy/ANSI encoding-ভিত্তিক হয়, Unicode বাংলা লেখার জন্য Unicode-to-Bijoy conversion প্রয়োজন হবে।

## Template geometry
বর্তমান `assets/template.png`-এর জন্য ছবির ফ্রেম, নাম ও টাইটেলের অবস্থান `script.js`-এর `layout` অবজেক্টে ক্যালিব্রেট করা আছে। Template-এর ডিজাইন বা রেজোলিউশন/ফ্রেমের অবস্থান পাল্টালে এই coordinates আবার মিলিয়ে নিতে হবে। শুধু template একই geometry-তে বদলালে আলাদা পরিবর্তন লাগবে না।

## Privacy
ছবি ও তথ্য ব্রাউজারের Canvas-এ প্রসেস হয়। এই প্রজেক্টে ছবি সার্ভারে পাঠানো বা সংরক্ষণ করা হয় না।

## Alignment correction
- Name and title now share the exact same x-coordinate as the photo frame's left edge (`x: 99` in the 1370px template coordinate system).
- Vertical positions and photo crop geometry are unchanged.


## Added font files
- `assets/fonts/Nill-Jannati-Matra-Unicode.ttf` — name font (Unicode Bengali).
- `assets/fonts/SutonnyMJ-Regular.ttf` — title font (legacy Bijoy/ANSI encoding).

**Important:** SutonnyMJ is a legacy Bijoy/ANSI font, not a Unicode Bengali font. The current form accepts Unicode Bengali text, so the title requires Unicode-to-Bijoy conversion before it can render correctly in SutonnyMJ. The font file is included and registered, but conversion must be added/tested before relying on SutonnyMJ for Unicode input.


## Font setup (final)
- Name: `Nill Jannati Matra Unicode.ttf` (Unicode Bengali).
- Title: `SutonnyMJ Regular.ttf` (legacy Bijoy/ANSI encoding).
- The title field accepts normal Unicode Bengali. The browser converts it to Bijoy before drawing with SutonnyMJ.
- The Unicode-to-Bijoy converter is loaded from jsDelivr (`bijoy-unicode-converter`). An internet connection is required for the converter script. If it cannot load, the title remains readable using the Unicode name font as a fallback, and a status warning is shown.
- The converter package is MIT-licensed: https://github.com/typeconvertpro/bijoy-unicode-converter

## GitHub update
Replace `index.html`, `script.js`, and `style.css` in the repository, and upload the complete `assets/fonts/` folder. Keep your existing `assets/template.png` if the template artwork has not changed.
