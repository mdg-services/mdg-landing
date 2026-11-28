---json
{
  "title": "ڈیزل اور پیٹرول کی density کا جدول درجہ حرارت کے حساب سے: 15°C، 30°C، 35°C اور 40°C",
  "metaTitle": "ڈیزل کی density کا جدول: 15–45°C",
  "description": "15°C پر density لکھیں اور دیکھیں کہ 10 سے 45°C پر ڈیزل یا پیٹرول میں hydrometer کیا پڑھے گا، ASTM Table 53B سے نکالا ہوا۔ یہ مددگار ہے، چھپا ہوا جدول نہیں۔",
  "answer": "15°C پر density لکھیں تو یہ صفحہ دکھاتا ہے کہ 10 سے 45°C کے sample میں hydrometer کیا پڑھے گا۔ یہ ASTM Table 53B کی تبدیلی کو الٹی طرف چلا کر نکالا جاتا ہے۔ گرم ہونے پر ایندھن ہلکا ہو جاتا ہے: مثال کے طور پر 15°C پر 830.0 kg/m³ والا ڈیزل 30°C پر 819.5 پڑھتا ہے۔ Marketing Discipline Guidelines 2024 (MDG 2024) تیل کمپنیوں کے وہ قاعدے ہیں جو وہ اپنے dealer کے لیے بناتی ہیں۔ یہ 15°C پر density کا موازنہ کرتے ہیں {{1.2(iv)}}، اس لیے گرم یا ٹھنڈی reading کو پہلے تبدیل کیا جاتا ہے، پھر موازنہ ہوتا ہے۔",
  "faq": [
    { "q": "30°C پر ڈیزل کی density: hydrometer کیا پڑھے گا؟", "a": "یہ 15°C پر آپ کی density پر منحصر ہے۔ مثال کے طور پر 15°C پر 830.0 kg/m³ والا ڈیزل 30°C پر تقریباً 819.5 اور 40°C پر 812.5 پڑھتا ہے۔ اپنی density نیچے کے خانے میں لکھیں۔" },
    { "q": "40°C پر پیٹرول کی density کتنی ہوتی ہے؟", "a": "مثال کے طور پر 15°C پر 747.5 kg/m³ والا پیٹرول 40°C پر تقریباً 725.2 پڑھتا ہے۔ ان مثالوں میں پیٹرول ہر °C پر ڈیزل سے زیادہ گھٹتا ہے۔" },
    { "q": "کیا درجہ حرارت کے ساتھ ڈیزل density کا PDF جدول ملتا ہے؟", "a": "MDG میں ایسا کوئی جدول چھپا ہوا نہیں ہے۔ ہر dealer کے پاس ASTM density conversion table ہونا ضروری ہے {{1.5(vi)}} اور tanker کی جانچ کے لیے Table 53B کا نام لیا گیا ہے {{1.2(iv)}}۔ یہ صفحہ کسی جدول کی نقل نہیں کرتا، آپ کی density کے لیے قدریں خود نکالتا ہے۔" },
    { "q": "گرمی میں hydrometer کم کیوں پڑھتا ہے؟", "a": "گرم ہونے پر ایندھن پھیلتا ہے، اس لیے اسی ایندھن کا ایک litre ہلکا ہوتا ہے۔ MDG 15°C پر density کا موازنہ کرتی ہیں {{1.2(iv)}}، اس لیے گرمی میں لی گئی reading کو پہلے تبدیل کیا جاتا ہے، پھر موازنہ ہوتا ہے۔" },
    { "q": "register میں density کس درجہ حرارت پر لکھی جاتی ہے؟", "a": "15°C پر۔ صبح nozzle سے لی گئی density {{1.4.1(c)}} اور ہر tanker کے بعد کی density {{1.2(xiv)}} دونوں 15°C پر لکھی جاتی ہیں۔" },
    { "q": "کیا یہ جدول آخری جواب ہے؟", "a": "نہیں۔ اگر یہ چھپے ہوئے ASTM جدول سے الگ ہو تو جدول ہی فیصلہ کرتا ہے {{1.2(iv)}} {{1.5(vi)}}۔ اگر آپ کی تیل کمپنی کوئی اور قدر بتائے تو پوچھ لیں کہ کون سی استعمال کرنی ہے۔" }
  ],
  "related": ["tools-density-check", "tools-density-at-15", "density-temperature", "density-range", "density-register"],
  "updated": "2026-10-31"
}
---
یہ [15°C پر density نکالنے کا calculator](@tools-density-at-15) الٹی طرف سے چلتا ہے: 15°C کی density سے یہ بتاتا ہے کہ hydrometer کیا پڑھے گا۔

## ہر درجہ حرارت پر hydrometer کیا پڑھتا ہے

<div class="tool" id="dh">
<p style="margin:0 0 4px"><b>صرف مددگار۔</b> فیصلہ چھپا ہوا ASTM Table 53B کرتا ہے، یا وہ قدر جو آپ کی تیل کمپنی نکالے۔</p>
<label for="dh-f">ایندھن</label>
<select id="dh-f"><option value="d">ڈیزل (HSD)</option><option value="p">پیٹرول (MS)</option></select>
<label for="dh-d">15°C پر density (kg/m³)</label>
<input id="dh-d" type="text" inputmode="decimal" autocomplete="off" placeholder="مثال کے طور پر 830">
<label for="dh-t">کوئی اور درجہ حرارت (°C)، اختیاری</label>
<input id="dh-t" type="text" inputmode="decimal" autocomplete="off" placeholder="مثال کے طور پر 32">
<button type="button" id="dh-go">جدول دکھائیں</button>
<div class="out" id="dh-out" role="status" aria-live="polite">15°C پر density لکھیں اور button دبائیں۔</div>
<noscript><p>اس کے لیے JavaScript چاہیے۔ اس کی جگہ چھپا ہوا ASTM Table 53B استعمال کریں۔</p></noscript>
</div>

## اسے کیسے پڑھیں

Hydrometer sample کی density اسی درجہ حرارت پر دکھاتا ہے جو sample کا اپنا ہو۔ MDG 15°C پر density کا موازنہ کرتی ہیں {{1.2(iv)}}، اور صبح جو density آپ لکھتے ہیں وہ بھی 15°C کی قدر ہوتی ہے {{1.4.1(c)}}۔ اس لیے گرم sample کی reading کو ASTM جدول سے تبدیل کیا جاتا ہے، اور یہ جدول ہر dealer کے پاس ہونا ضروری ہے {{1.5(vi)}}۔

یہاں کا جدول دوسری طرف چلتا ہے۔ اگر invoice میں 15°C پر 830.0 لکھا ہو اور آپ کا sample 30°C پر ہو تو hydrometer کو 819.5 کے آس پاس پڑھنا چاہیے۔ reading اس سے بہت دور ہو تو hydrometer اور thermometer دوبارہ دیکھیں۔

مثال کے طور پر، فرضی density کے ساتھ جو 15°C پر ہیں:

| sample کا درجہ حرارت | ڈیزل 830.0 | پیٹرول 747.5 |
|---|---|---|
| 10 °C | 833.5 | 751.9 |
| 15 °C | 830.0 | 747.5 |
| 20 °C | 826.5 | 743.1 |
| 25 °C | 823.0 | 738.6 |
| 30 °C | 819.5 | 734.2 |
| 35 °C | 816.0 | 729.7 |
| 40 °C | 812.5 | 725.2 |
| 45 °C | 808.9 | 720.7 |

> **نوٹ:** یہ قدریں اس صفحے نے نکالی ہیں، ASTM جدول سے نقل نہیں کی گئیں۔ آخری ہندسہ چھپے ہوئے جدول سے الگ ہو سکتا ہے، اور فیصلہ جدول کا ہوتا ہے۔

Tanker کی جانچ کی حدیں [invoice کی density کی جانچ](@density-invoice-check) کے صفحے پر ہیں، اور ایک ہی ایندھن دن کے وقت کے مطابق الگ کیوں پڑھتا ہے، یہ [density اور درجہ حرارت](@density-temperature) پر ہے۔
