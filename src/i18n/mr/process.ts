import type { process as EN } from "../en/process";

export const process: typeof EN = {
  eyebrow: "हे कसे चालते",
  /** The two keys are joined by a literal space in the JSX, so neither carries one of its own. */
  headingLead: "पहिल्या कॉलपासून पहिले चक्र नीट पूर्ण होईपर्यंत,",
  headingAccent: "दोन आठवड्यांच्या आत.",
  intro:
    "तीन पायऱ्या, अवघड शब्द नाहीत. काय घ्यायचे आणि काय नाही, हे आपल्या हातात राहते, आणि किंमत आम्ही सुरू करण्याआधीच लेखी ठरते.",
  steps: {
    call: {
      when: "दिवस 1",
      title: "एक कॉल, सरळ बोलणे",
      body: "फोनवर आपल्या pump बद्दल सांगा, हिंदीत किंवा इंग्रजीत. फॉर्म नाहीत, अवघड शब्द नाहीत.",
    },
    pick: {
      when: "दिवस 2 ते 3",
      title: "आपल्याला जे हवे, ते आपण निवडा",
      body: "आपल्या dealership ला जे module हवेत, तेच सुरू करा. काय समाविष्ट असेल, ते आपण ठरवता. किंमत लेखी ठरते.",
    },
    live: {
      when: "दिवस 4 ते 7",
      title: "त्याच आठवड्यात सुरू",
      body: "सात दिवसांच्या आत onboarding पूर्ण. आपले outlet app मध्ये सुरू होते आणि त्याच आठवड्यात चालू लागते.",
    },
  },
};
