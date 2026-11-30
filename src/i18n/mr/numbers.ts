import type { numbers as EN } from "../en/numbers";

export const numbers: typeof EN = {
  ariaLabel: "आकड्यांत",
  eyebrow: "आकड्यांत",
  headingLine1: "असे आकडे, ज्यांचा पुरावा",
  headingLine2: "आपण आमच्याकडे मागू शकता.",
  stats: {
    /* `hi` stays undefined: the small Devanagari gloss is only for a Hindi reader on the English page. */
    matched: {
      label: "dealer च्या स्वतःच्या वहीशी जुळलेले आकडे",
      hi: undefined,
      note: "dealer च्या स्वतःच्या नोंदींशी आम्ही ताडून पाहिलेल्या 557 पैकी. जे वेगळे निघाले, तेही आम्ही आपल्याला दाखवतो.",
    },
    items: {
      label: "शेवटच्या तारखेवर लक्ष असलेली compliance कामे",
      hi: undefined,
      note: "प्रत्येक outlet साठी, 9 वेगवेगळ्या चक्रांत, रोजच्या कामापासून दोन वर्षांतून एकदा येणाऱ्या कामापर्यंत",
    },
    cycles: {
      label: "लक्ष ठेवलेली चक्रे",
      hi: undefined,
      note: "रोजच्या एका तपासणीपासून दोन वर्षांतून एकदा येणाऱ्या licence पर्यंत",
    },
    languages: {
      label: "भाषा, सर्वत्र",
      hi: undefined,
      note: "प्रत्येक स्क्रीन, प्रत्येक report आणि प्रत्येक प्रशिक्षण व्हिडिओ, हिंदी आणि इंग्रजीत",
    },
  },
};
