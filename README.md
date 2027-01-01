# Premium Photo Card Studio

## ফাইল
- `index.html`
- `style.css`
- `script.js`
- `assets/template.png` (মূল ফটোকার্ড টেমপ্লেট)
- `assets/fonts/Nill-Jannati-Matra-Bold.ttf`
- `assets/fonts/SutonnyMJ.ttf`

## পরিবর্তন
- নাম ও পদবির ডেমো লেখা সরানো হয়েছে।
- Reset করলে সব ইনপুট ফাঁকা হবে।
- ডেস্কটপে প্রিভিউ sticky থাকবে।
- মোবাইলে প্রিভিউ উপরে sticky থাকবে এবং ফর্মে টাইপ করার সময়ও দৃশ্যমান থাকবে।
- মূল canvas geometry এবং ছবির crop coordinates অপরিবর্তিত রাখা হয়েছে।

## গুরুত্বপূর্ণ
আপলোড করা ফাইলগুলোর সঙ্গে `assets/template.png` এবং দুইটি TTF ফন্ট পাওয়া যায়নি। আগের প্রজেক্টের একই path-এ এগুলো যোগ করুন:
- `assets/template.png`
- `assets/fonts/Nill-Jannati-Matra-Bold.ttf`
- `assets/fonts/SutonnyMJ.ttf`

ফন্ট অনুপস্থিত থাকলে ব্রাউজার fallback font ব্যবহার করবে। ছবি ও তথ্য browser canvas-এ প্রসেস হয়; সার্ভারে আপলোড হয় না।

## Deploy
GitHub/Vercel-এ ফাইলগুলো একই folder structure-এ রাখুন। Vercel Framework Preset: Other, Build Command ফাঁকা, Output Directory `.`।
