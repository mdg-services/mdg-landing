/**
 * Every fixed word on a guide page, in Odia: the chrome around the content,
 * the notice, the disclaimer, the topic cards and the Dealer Kavach box.
 *
 * It says exactly what the English and Hindi say (see copy.ts); the legal
 * points are not softened or added to. The Dealer Kavach app works in Hindi
 * and English only today, so the box says that and does not claim Odia.
 */
import { CIN, COMPANY, EMAIL, TOLL_FREE } from "./copy.js";

export const UI_OR: Record<string, string> = {
  locale: "or_IN",
  brand: "MDG Services",
  guide: "ଗାଇଡ",
  home: "ହୋମ",
  register: "ଡିଲର କବଚ ଆପ ନିଅନ୍ତୁ",
  call: `କଲ କରନ୍ତୁ ${TOLL_FREE.display}`,
  other: "ଇଂରାଜୀରେ ପଢ଼ନ୍ତୁ",
  shortAnswer: "ସଂକ୍ଷେପରେ",
  inSection: "ଏହି ଭାଗର ପେଜ",
  related: "ଏଥିସହ ଜଡ଼ିତ ପେଜ",
  faq: "ଡିଲରଙ୍କ ପ୍ରଶ୍ନ",
  watch: "ଏକ ମିନିଟର ଭିଡିଓ ଦେଖନ୍ତୁ",
  video: "ଭିଡିଓ",
  topics: "ବିଷୟ",
  tools: "ଟୁଲ",
  toolsAndReference: "ଟୁଲ ଓ ସନ୍ଦର୍ଭ",
  pages: "ପେଜ",
  page: "ପେଜ",
  checked: "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 ରୁ ଲାଗୁ) ସହ ମିଳାଇ ଯାଞ୍ଚ ହୋଇଛି:",
  published: "ପ୍ରକାଶକ: MDG Services। ପ୍ରକାଶନ ତାରିଖ:",
  officialTitle: "ସରକାରୀ ଡକ୍ୟୁମେଣ୍ଟ ପଢ଼ନ୍ତୁ",
  officialBpcl: "Marketing Discipline Guidelines 2024 (Bharat Petroleum ର ୱେବସାଇଟରେ PDF)",
  officialAlso: "ଏହା iocl.com ରେ ମଧ୍ୟ ପ୍ରକାଶିତ",
  ctaTitle: "ଡିଲର କବଚ ବିଷୟରେ (ବିଜ୍ଞାପନ)",
  cta: "ଡିଲର କବଚ, MDG Services ର ଏକ ଆପ, ଯାହା ଆପଣଙ୍କ ଆଉଟଲେଟର ଫାଇଲିଂ, ରିନ୍ୟୁଆଲ, ଇନ୍ସପେକ୍ସନ ଓ ଦୈନିକ ରିପୋର୍ଟର ହିସାବ ରଖେ ଏବଂ ଡେଡଲାଇନ ପୂର୍ବରୁ ମନେ ପକାଇଦିଏ — ହିନ୍ଦୀ ଓ ଇଂରାଜୀରେ।",
  disclaimerLink: "ସମ୍ପୂର୍ଣ୍ଣ ଡିସ୍କ୍ଲେମର",
  privacy: "ଗୋପନୀୟତା (ଇଂରାଜୀରେ)",
  updates: "ଅପଡେଟ ଓ ସରକାରୀ PDF",
  company: `MDG Services, ${COMPANY} ର ଏକ ବ୍ରାଣ୍ଡ, ଯାହା ଭାରତରେ ରେଜିଷ୍ଟର୍ଡ କମ୍ପାନୀ (CIN ${CIN})।`,
  report: "ଭୁଲ ଜଣାନ୍ତୁ ବା ଆଇନି ନୋଟିସ ପଠାନ୍ତୁ",
  english: "ଇଂରାଜୀରେ",
};

/** The notice at the top of every page. */
export const NOTICE_OR =
  "Marketing Discipline Guidelines 2024 (MDG 2024) ହେଉଛି ତେଲ କମ୍ପାନୀମାନଙ୍କ ନିଜ ଡିଲରଙ୍କ ପାଇଁ ନିୟମ, ଯାହା ଡିଲରସିପ ଏଗ୍ରିମେଣ୍ଟ ମାଧ୍ୟମରେ ଡିଲରଙ୍କ ଉପରେ ଲାଗୁ ହୁଏ। ଏହି ପେଜ MDG Services (VRUOOM Private Limited ର ବ୍ରାଣ୍ଡ) ପକ୍ଷରୁ ସରଳ ଭାଷାରେ ଦିଆଯାଇଥିବା ସୂଚନା। ଏହା ସରକାରୀ ପାଠ ନୁହେଁ, ଏବଂ IndianOil, BPCL, HPCL ବା କୌଣସି ସରକାରୀ ସଂସ୍ଥା ସହ ଏହାର କୌଣସି ସମ୍ପର୍କ ବା ଅନୁମୋଦନ ନାହିଁ; ତେଣୁ କୌଣସି ପଦକ୍ଷେପ ନେବା ପୂର୍ବରୁ ତେଲ କମ୍ପାନୀମାନଙ୍କ ନିଜ ୱେବସାଇଟରେ ସର୍ବଶେଷ ଗାଇଡଲାଇନ ଓ ସର୍କୁଲର ଦେଖନ୍ତୁ ଏବଂ ନିଜ ତେଲ କମ୍ପାନୀର ଅଧିକାରୀଙ୍କୁ ପଚାରିନିଅନ୍ତୁ।";

/** The full disclaimer. [heading, text] pairs, in the same order as the English. */
export const DISCLAIMER_OR: [string, string][] = [
  ["ଏହି ପେଜ ବିଷୟରେ", `ଏହି ପେଜ MDG Services (${COMPANY} ର ଏକ ବ୍ରାଣ୍ଡ; CIN: ${CIN}) ପକ୍ଷରୁ ସରଳ ଭାଷାରେ ଦିଆଯାଇଥିବା ସାଧାରଣ ସୂଚନା। ଆମେ ଏହାକୁ ମାଗଣାରେ ଉପଲବ୍ଧ କରାଉଛୁ। ଏହା କୌଣସି ନିୟମର ସରକାରୀ ପାଠ ନୁହେଁ।`],
  ["ତେଲ କମ୍ପାନୀ ବା ସରକାରଙ୍କ ସହ କୌଣସି ସମ୍ପର୍କ ନାହିଁ", `MDG Services ଏକ ଘରୋଇ କମ୍ପାନୀ। Indian Oil Corporation Limited (IndianOil), Bharat Petroleum Corporation Limited (BPCL), Hindustan Petroleum Corporation Limited (HPCL) ବା କୌଣସି ସରକାରୀ ସଂସ୍ଥା ସହ ଏହାର କୌଣସି ସମ୍ପର୍କ ନାହିଁ। ସେମାନଙ୍କ ପକ୍ଷରୁ ଏହାକୁ ଅନୁମୋଦନ ବା ସମର୍ଥନ ମଧ୍ୟ ମିଳିନାହିଁ, ଏବଂ ଆମେ ସେମାନଙ୍କ ପକ୍ଷରୁ କାମ କରୁନାହୁଁ। ଆମ ନାମର ଅକ୍ଷର "MDG" ସେହି ଅକ୍ଷର, ଯାହା ତେଲ କମ୍ପାନୀମାନେ ନିଜ Marketing Discipline Guidelines ପାଇଁ ବ୍ୟବହାର କରନ୍ତି, କିନ୍ତୁ ଏହାର ଅର୍ଥ କୌଣସି ପ୍ରକାର ସମ୍ପର୍କ ନୁହେଁ।`],
  ["ନାମ ଓ ଚିହ୍ନ", "IndianOil, BPCL, HPCL ଏବଂ ସେମାନଙ୍କ ଡକ୍ୟୁମେଣ୍ଟର ନାମ ସେମାନଙ୍କ ନିଜ ନିଜ ମାଲିକଙ୍କର। ଆମେ କାହାର ନିୟମ ବୁଝାଉଛୁ କେବଳ ତାହା କହିବା ପାଇଁ ହିଁ ଏହି ନାମ ଲେଖୁ।"],
  ["ସଠିକ୍ ସୂଚନା ପାଇଁ ମୂଳ ଡକ୍ୟୁମେଣ୍ଟ ଦେଖନ୍ତୁ", "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 ରୁ ଲାଗୁ) ଓ ଏହା ସହ ଜଡ଼ିତ ସର୍କୁଲର ତେଲ କମ୍ପାନୀମାନେ ଜାରି କରନ୍ତି। ନିୟମ, ଟଙ୍କା ପରିମାଣ ଓ ତାରିଖ ବଦଳିପାରେ, ଏବଂ ସଂଶୋଧନ ଅନେକ ସମୟରେ ସିଧାସଳଖ ଡିଲରଙ୍କୁ ପଠାଯାଏ, ସାର୍ବଜନୀନ ହୁଏ ନାହିଁ। କୌଣସି ପଦକ୍ଷେପ ନେବା ପୂର୍ବରୁ ତେଲ କମ୍ପାନୀମାନଙ୍କ ନିଜ ୱେବସାଇଟ (iocl.com, bharatpetroleum.in, hindustanpetroleum.com) ରେ ସର୍ବଶେଷ ମୂଳ ଡକ୍ୟୁମେଣ୍ଟ ପଢ଼ନ୍ତୁ ଏବଂ ନିଜ ତେଲ କମ୍ପାନୀର ଅଧିକାରୀଙ୍କୁ ପଚାରିନିଅନ୍ତୁ। ଏହି ପେଜ ଓ ମୂଳ ଡକ୍ୟୁମେଣ୍ଟରେ ଫରକ ଥିଲେ, ମୂଳ ଡକ୍ୟୁମେଣ୍ଟର କଥା ହିଁ ମାନନ୍ତୁ।"],
  ["ଟଙ୍କା ପରିମାଣର ଅର୍ଥ", "ଗାଇଡଲାଇନରେ ଦିଆଯାଇଥିବା ଟଙ୍କା ପରିମାଣ ହେଉଛି ଅତି କମରେ ନିଆଯିବାକୁ ଥିବା କାର୍ଯ୍ୟାନୁଷ୍ଠାନ। ତେଲ କମ୍ପାନୀ ଏଥିରୁ ଅଧିକ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ ମଧ୍ୟ ନେଇପାରେ, ଏପରିକି ଡିଲରସିପ ସମାପ୍ତ କରିପାରେ। ତେଣୁ ଏଠାରେ ଦେଖାଯାଇଥିବା କୌଣସି ଟଙ୍କା ପରିମାଣକୁ ନିଜର ପୂରା ଝୁଙ୍କି ମନେ କରନ୍ତୁ ନାହିଁ।"],
  ["କୋର୍ଟ ଓ ସଂସଦର କଥା", "ଯେଉଁଠି ଆମେ କୌଣସି କୋର୍ଟ ଆଦେଶ ବା ସଂସଦରେ କୁହାଯାଇଥିବା କଥାର ଉଲ୍ଲେଖ କରିଛୁ, ସେଠାରେ ଦିଆଯାଇଥିବା ତାରିଖରେ କ'ଣ କୁହାଯାଇଥିଲା କେବଳ ତାହା କହୁଛୁ। ତାହା ଆପଣଙ୍କ ଆଉଟଲେଟର ନିୟମ ନୁହେଁ, ଏବଂ ସେବେଠାରୁ ସ୍ଥିତି ବଦଳିଥାଇପାରେ। ଆପଣଙ୍କ ଡିଲରସିପ ଏଗ୍ରିମେଣ୍ଟ ଓ ତେଲ କମ୍ପାନୀର ସର୍ବଶେଷ ଗାଇଡଲାଇନ ହିଁ ନିଷ୍ପତ୍ତି ନିଏ।"],
  ["ଆଇନି ପରାମର୍ଶ ନୁହେଁ", "ଏହା ସାଧାରଣ ସୂଚନା, ଆଇନି ପରାମର୍ଶ ନୁହେଁ। ନିଜ ନୋଟିସ, ଉତ୍ତର ବା ଆପିଲ ପାଇଁ କୌଣସି ଆଡଭୋକେଟ ବା ନିଜ ତେଲ କମ୍ପାନୀ ସହ କଥା ହୁଅନ୍ତୁ। ଉଦାହରଣରେ ଥିବା ଆଉଟଲେଟଗୁଡ଼ିକ କାଳ୍ପନିକ।"],
  ["ଯାଞ୍ଚର ତାରିଖ", `ପେଜରେ ଲେଖାଥିବା "ଯାଞ୍ଚର ତାରିଖ" ସେହି ଦିନ, ଯେଉଁ ଦିନ ଆମେ ଏହାକୁ ମୂଳ ଡକ୍ୟୁମେଣ୍ଟ ସହ ମିଳାଇଥିଲୁ। ଏହାର ଅର୍ଥ ଏପରି ନୁହେଁ ଯେ ତା'ପରେ କିଛି ବଦଳିନାହିଁ।`],
  ["ଭୁଲ ଜଣାନ୍ତୁ ବା ଆଇନି ନୋଟିସ ପଠାନ୍ତୁ", `କୌଣସି ଭୁଲ ଦେଖିଲେ, ବା ଆମକୁ କୌଣସି ନୋଟିସ ପଠାଇବାକୁ ଥିଲେ, ${EMAIL} ଠିକଣାକୁ ଲେଖନ୍ତୁ। ଆମେ ପ୍ରତ୍ୟେକ ମେସେଜ ପଢ଼ୁ, ଯାଞ୍ଚ କରୁ, ଏବଂ ପେଜକୁ ସଂଶୋଧନ କରୁ ବା ହଟାଇଦେଉ।`],
  ["ଆମ ଦାୟିତ୍ୱର ସୀମା", `ପେଜକୁ ସଠିକ୍ ରଖିବା ପାଇଁ ଆମେ ଉଚିତ ସମସ୍ତ ଯତ୍ନ ନେଉ। ଆଇନ ଯେତିକି ଛାଡ଼ ଦିଏ, ସେତିକି ପର୍ଯ୍ୟନ୍ତ MDG Services ଓ ${COMPANY} ମୂଳ ଡକ୍ୟୁମେଣ୍ଟ ନ ଦେଖି କେବଳ ଏହି ପେଜ ଉପରେ ଭରସା କରିବା ଫଳରେ ହୋଇଥିବା କ୍ଷତି ପାଇଁ ଦାୟୀ ନୁହଁନ୍ତି। ଯେଉଁ କଥାକୁ ସୀମିତ କରିବାକୁ ଆଇନ ଅନୁମତି ଦିଏ ନାହିଁ, ଏହା ତାହାକୁ ସୀମିତ କରେ ନାହିଁ, ଯେପରି ପ୍ରତାରଣା, ବା ଏପରି ଭୁଲ ଯାହା ବିଷୟରେ ଆମେ ଜାଣିଥିଲୁ ଏବଂ ସଂଶୋଧନ କରିନଥିଲୁ। ଆପଣଙ୍କ ଆଇନି ଅଧିକାର ଯେପରି ଅଛି ସେପରି ହିଁ ରହେ।`],
  ["ବିଜ୍ଞାପନ", `"ଡିଲର କବଚ ବିଷୟରେ" ବୋଲି ଲେଖାଥିବା ବାକ୍ସ ଏବଂ କବଚ ଶୁରୁଆତ ବିଷୟରେ "ବିଜ୍ଞାପନ" ଲେଖାଥିବା ଅଂଶ MDG Services ର ଦେୟଯୁକ୍ତ ସେବାର ବିଜ୍ଞାପନ। ଏହି ସୂଚନା ମାଗଣା, ଏହାକୁ ପଢ଼ିବା ପାଇଁ ସାଇନ-ଅପ ବା କିଛି କିଣିବାର ଦରକାର ନାହିଁ।`],
  ["ଓଡ଼ିଆ ପେଜ", "ଓଡ଼ିଆ ପେଜଗୁଡ଼ିକ ସହଜରେ ପଢ଼ିବା ପାଇଁ ଲେଖାଯାଇଛି। ଓଡ଼ିଆ ପେଜ ଓ ମୂଳ ଇଂରାଜୀ ଡକ୍ୟୁମେଣ୍ଟରେ ଫରକ ଥିଲେ, ମୂଳ ଇଂରାଜୀ ଡକ୍ୟୁମେଣ୍ଟର କଥା ହିଁ ମାନନ୍ତୁ।"],
];

/** One short line for each topic's card on the guides hub. */
export const TOPIC_BLURB_OR: Record<string, string> = {
  penalties: "କ୍ରିଟିକାଲ, ମେଜର ଓ ମାଇନର ଅନିୟମିତତା ଉପରେ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ, ଏବଂ ବିକ୍ରି ବନ୍ଦ ହେବାର ମୁଖ୍ୟ ଉପାୟ।",
  inspection: "ପମ୍ପର ଯାଞ୍ଚ କିଏ କରିପାରେ, ଭିଜିଟରେ କ'ଣ ଦେଖାଯାଏ, ଏବଂ ତା'ପରେ କ'ଣ ହୁଏ।",
  density: "15°C ରେ ଡେନସିଟି: କେବେ ମାପିବେ, ଡେନସିଟି ରେଜିଷ୍ଟର ଓ ଡେନସିଟି ବୋର୍ଡ।",
  stock: "ଟ୍ୟାଙ୍କ ଷ୍ଟକର 4% ସୀମା, ଅନ୍ୟ ଅଲାଉନ୍ସ ଏବଂ ସୀମା ଉପରେ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ।",
  quantity: "ସିଲ, ନୋଜଲ ଯାଞ୍ଚ, 5 ଲିଟରର ମେଜର ଓ ଡେଲିଭରି ପୂର୍ବରୁ ଜିରୋ।",
  tanker: "ଇନଭଏସ ମିଳାଇବାଠାରୁ ଡେନସିଟି ଲେଖିବା ପର୍ଯ୍ୟନ୍ତ 14 ଟି ପଦକ୍ଷେପ।",
  sampling: "ତିନିଟି ସାମ୍ପଲ, ପ୍ରତ୍ୟେକଟି କିଏ ନିଏ ଓ ରଖେ, ଏବଂ କେତେ ଦିନ।",
  service: "ପବନ, ଶୌଚାଳୟ, ଫୋନ, ଫର୍ଷ୍ଟ ଏଡ ବକ୍ସ, ପିଇବା ପାଣି ଓ କମ୍ପ୍ଲେଣ୍ଟ ବୁକ।",
  automation: "ଅଟୋମେଟେଡ ପମ୍ପରେ ଖରାପି ରିପୋର୍ଟ ଓ ମ୍ୟାନୁଆଲ ମୋଡର ଲିଖିତ ଅନୁମତି।",
  company: "MDG 2024 ତେଲ କମ୍ପାନୀଠାରୁ କ'ଣ ଦାବି କରେ: ଡିପୋ ଯାଞ୍ଚରୁ ଟ୍ରେନିଂ ପର୍ଯ୍ୟନ୍ତ।",
  sko: "PDS କେରୋସିନ (SKO) ପାଇକାରୀ ଡିଲରଙ୍କ ଦାୟିତ୍ୱ, ଅନିୟମିତତା ଓ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ।",
};

/** The name of each topic (pillar of guide/inventory.ts) in Odia. */
export const PILLAR_NAMES_OR: Record<string, string> = {
  hub: "ଗାଇଡ",
  penalties: "ଜରିମାନା ଓ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ",
  inspection: "ଇନ୍ସପେକ୍ସନ ଓ ନୋଟିସ",
  density: "ଡେନସିଟି ଓ କ୍ୱାଲିଟି",
  stock: "ଷ୍ଟକ ଭେରିଏସନ",
  quantity: "ମିଟର ଓ ସିଲ",
  tanker: "ଟ୍ୟାଙ୍କର ଖାଲି କରିବା",
  sampling: "ସାମ୍ପଲ ଓ ଲ୍ୟାବ",
  service: "ଗ୍ରାହକ ସୁବିଧା",
  automation: "ଅଟୋମେଟେଡ ଆଉଟଲେଟ",
  company: "ତେଲ କମ୍ପାନୀର ଦାୟିତ୍ୱ",
  sko: "କେରୋସିନ ଡିଲର",
  tools: "ଟୁଲ",
};

/** The block of links to the petrol pump guide, in Odia (same four paths as PUMP_CROSS). */
export const PUMP_CROSS_OR: { heading: string; cards: { path: string; title: string; description: string }[] } = {
  heading: "MDG Services ଠାରୁ ଆହୁରି: ପେଟ୍ରୋଲ ପମ୍ପ ଗାଇଡ",
  cards: [
    { path: "/petrol-pump/", title: "ପେଟ୍ରୋଲ ପମ୍ପ ଗାଇଡ", description: "ପମ୍ପ ଖୋଲିବା, ଲାଇସେନ୍ସ ଓ ଚଳାଇବା: ନଅଟି ବିଷୟ, ପ୍ରତ୍ୟେକ ତଥ୍ୟ ସହ ସରକାରୀ ଉତ୍ସ ଓ ତାରିଖ।" },
    { path: "/petrol-pump/dealership/", title: "ଭାରତରେ ପେଟ୍ରୋଲ ପମ୍ପ କିପରି ଖୋଲିବେ", description: "ତେଲ କମ୍ପାନୀମାନଙ୍କ ମାଧ୍ୟମରେ ବାଟ: କିଏ ଆବେଦନ କରିପାରେ ଏବଂ ଡିଲର କିପରି ବଛାଯାଏ।" },
    { path: "/petrol-pump/licences/", title: "ପେଟ୍ରୋଲ ପମ୍ପକୁ ଦରକାର ଲାଇସେନ୍ସ ଓ NOC", description: "PESO, ପ୍ରଦୂଷଣ ଅନୁମତି, ଫାୟାର ଓ ଅନ୍ୟାନ୍ୟ, ଏବଂ ପ୍ରତ୍ୟେକଟି କିଏ ଦିଏ।" },
    { path: "/petrol-pump/equipment/", title: "ପେଟ୍ରୋଲ ପମ୍ପ କିପରି କାମ କରେ: ଟ୍ୟାଙ୍କ ଓ ଡିସ୍ପେନ୍ସର", description: "ଟ୍ୟାଙ୍କ, ଡିସ୍ପେନ୍ସର, ନୋଜଲ ଓ ଭେପର ରିକଭରି, ଏବଂ ପ୍ରତ୍ୟେକର ଯାଞ୍ଚ କିପରି ହୁଏ।" },
  ],
};

/** The title of each explainer video card (VIDEOS in guide/inventory.ts), in Odia. */
export const COPY_VIDEOS_OR: Record<string, string> = {
  "gen-daily-books": "10 AM ସୁଦ୍ଧା ତିନୋଟି ବହି",
  "gen-density-15": "invoice-ରେ ଲେଖାଥିବା density",
  "gen-stock-variation": "ଛାଡ଼ ଗୋଟିଏ ନୁହେଁ, ଦୁଇଟି",
  "gen-plus-vs-minus": "ବଢ଼ତି ଓ ଘାଟିତି",
  "gen-inspection-window": "ଗଣତି ପୁଣି ଆରମ୍ଭ ହୁଏ",
  "gen-cumulative-column": "ଏହି ମାସର ବିକ୍ରି",
  "gen-tanker-day": "tanker କେଉଁ ଦିନର ଗଣାଯିବ?",
  "gen-testing-litres": "ପରୀକ୍ଷାର litre",
  "gen-du-seals": "seal ଓ ପ୍ରମାଣପତ୍ର",
  "gen-prove-the-meter": "ରସିଦ ଦେଖାଇ ପ୍ରମାଣ କରନ୍ତୁ",
  "gen-decantation": "tanker ଠିକ ଭାବେ ଖାଲି କରନ୍ତୁ",
  "gen-dip-settle": "tank-କୁ ସ୍ଥିର ହେବାକୁ ଦିଅନ୍ତୁ",
  "gen-invoice-vs-decant": "invoice-ର litre, dip-ର litre",
  "gen-water-dip": "ପାଣିର dip",
  "gen-wall-papers": "ବହି ପୂର୍ବରୁ କାନ୍ଥ",
};
