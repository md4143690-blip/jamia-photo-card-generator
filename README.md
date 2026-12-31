# জামি'আ দারুল হাদীস আল-আরাবিয়া — Photo Card Generator

## চালানো
1. পুরো ফোল্ডারটি GitHub repository-তে আপলোড করুন।
2. Vercel-এ repository import করে Deploy করুন। Build command লাগবে না; Output directory `.` রাখুন।
3. `index.html` খুললেই ওয়েবসাইট চলবে।

## ফন্ট
`assets/fonts/` ফোল্ডারে নিচের ফন্ট ফাইল দুটি রাখুন:
- `Nill-Jannati-Matra-Bold.ttf`
- `SutonnyMJ.ttf`

ফন্ট ফাইল না থাকলে ব্রাউজারের fallback font ব্যবহৃত হবে। ফন্ট ফাইল যোগ করার পর hard refresh করুন।

**গুরুত্বপূর্ণ:** SutonnyMJ অনেক ক্ষেত্রে পুরোনো Bijoy/ANSI encoding-ভিত্তিক ফন্ট। Unicode বাংলা লেখা সরাসরি দিলে অক্ষর ভুল দেখাতে পারে। আপনার দেওয়া SutonnyMJ ফন্টটি Unicode-compatible কি না পরীক্ষা করতে হবে। যদি এটি Bijoy encoding-এর হয়, তাহলে টাইটেল লেখার আগে Unicode-to-Bijoy conversion যোগ করতে হবে।

## ছবি ও গোপনীয়তা
ব্যবহারকারীর ছবি ব্রাউজারের মধ্যেই Canvas-এ প্রসেস হয়; এই প্রাথমিক সংস্করণে কোনো সার্ভারে ছবি বা ব্যক্তিগত তথ্য পাঠানো হয় না।

## টেমপ্লেট
`assets/template.png` হলো মূল ফাঁকা ফটোকার্ড। `assets/sample-reference.jpg` শুধু উদাহরণ হিসেবে রাখা হয়েছে।
