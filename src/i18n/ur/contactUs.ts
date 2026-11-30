import { cards, facts, p } from "../doc";
import type { contactUs as EN } from "../en/contactUs";

/* /ur/contact. Every way to reach the company. The phone number, the hours and
   the email are the ones every other page prints. */
export const contactUs: typeof EN = {
  pageTitle: "ہم سے رابطہ · MDG Services",
  metaDescription:
    "toll-free فون کیجیے، ہمیں لکھیے، یا اپنا نمبر چھوڑ دیجیے اور ہم آپ کو واپس فون کریں گے۔ MDG Services، VRUOOM PRIVATE LIMITED، گروگرام، ہریانہ کا برانڈ ہے۔",
  eyebrow: "ہم سے رابطہ",
  eyebrowDeva: undefined,
  heading: "کسی شخص سے بات کیجیے۔",
  intro:
    "ہمیں فون کیجیے، ہمیں لکھیے، یا اپنا نمبر چھوڑ دیجیے اور ہم آپ کو واپس فون کریں گے۔ فون پر ایک انسان ہی جواب دیتا ہے، ہندی یا انگریزی میں۔",
  updated: "23 اکتوبر 2026",
  legal: false,
  sections: [
    {
      id: "ways",
      heading: "ہم سے رابطے کے طریقے",
      blocks: [
        cards([
          {
            kicker: "فون کیجیے، toll-free",
            title: "{tollFree}",
            body: "ہماری لائن {hours} کھلی ہے۔ فون مفت ہے۔",
            link: { label: "ابھی فون کیجیے", href: "{tollFreeHref}" },
          },
          {
            kicker: "ہمیں لکھیے",
            title: "{email}",
            body: "سوالوں، بل اور ادائیگیوں کے لیے، اور ہر اس بات کے لیے جو آپ لکھ کر رکھنا چاہیں۔ ادائیگی کے بارے میں لکھیں تو اپنی رسید کا حوالہ نمبر ساتھ دیجیے۔",
            link: { label: "email بھیجیے", href: "mailto:{email}" },
          },
          {
            kicker: "واپس فون پسند ہے؟",
            title: "اپنا نمبر چھوڑیے",
            body: "اپنا نام اور موبائل نمبر دیجیے اور ہماری ٹیم کا کوئی فرد ایک گھنٹے کے اندر واپس فون کرتا ہے، {hours}۔",
            link: { label: "واپس فون کی درخواست کیجیے", href: "home:contact" },
          },
        ]),
      ],
    },
    {
      id: "office",
      heading: "رجسٹرڈ آفس",
      blocks: [
        facts([
          ["کمپنی", "{legalName}"],
          ["CIN", "{cin}"],
          ["برانڈ", "MDG Services، {site} پر"],
          ["پتہ", "{office}"],
          ["فون", "[{tollFree}]({tollFreeHref})، toll-free"],
          ["اوقات", "{hours}"],
          ["email", "[{email}](mailto:{email})"],
        ]),
        p(
          "ہماری خدمت آن لائن اور فون پر دی جاتی ہے۔ جو کچھ اوقات کے بعد آتا ہے، اسے اگلی صبح سب سے پہلے دیکھا جاتا ہے۔",
        ),
      ],
    },
    {
      id: "grievance",
      heading: "کچھ گڑبڑ ہو گئی؟",
      blocks: [
        p(
          "اگر آپ ہماری خدمت، app، ہمارے بل، ہمارے عملے یا آپ کے ڈیٹا کو ہمارے سنبھالنے کے طریقے سے مطمئن نہیں ہیں، تو [شکایت کے صفحے](route:/grievance) پر درج کیجیے۔ آپ کو فوراً شکایت کا نمبر دیا جاتا ہے، اور ہماری ٹیم کا کوئی فرد اسے دیکھ کر جواب دیتا ہے۔",
        ),
      ],
    },
  ],
};
