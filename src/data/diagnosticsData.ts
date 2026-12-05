import heroImg from '../assets/images/hero_diagnostic_imaging_1795599803486.jpg';
import bloodLabImg from '../assets/images/blood_lab_precision_1795599807579.jpg';
import ultrasoundImg from '../assets/images/ultrasound_suite_1795599805099.jpg';
import xrayImg from '../assets/images/xray_imaging_room_1795599805058.jpg';
import ecgImg from '../assets/images/cardiac_ecg_testing_1795599806131.jpg';
import tmtImg from '../assets/images/tmt_treadmill_suite_1795599822141.jpg';
import consultationImg from '../assets/images/doctor_consultation_1795599806851.jpg';
import receptionImg from '../assets/images/diagnostic_centre_reception_1795599809325.jpg';

export const IMAGES = {
  hero: heroImg,
  bloodLab: bloodLabImg,
  ultrasound: ultrasoundImg,
  xray: xrayImg,
  ecg: ecgImg,
  tmt: tmtImg,
  consultation: consultationImg,
  reception: receptionImg,
} as const;

export const CENTRE_INFO = {
  name: 'Sutra Diagnostics',
  tagline: 'Precision That Helps You Understand Your Health.',
  addressLine1: 'No. 428, 100 Feet Road, Indiranagar',
  addressLine2: 'Bengaluru, Karnataka 560038, India',
  phoneDisplay: '+91 80 4128 7400',
  phoneHref: 'tel:+918041287400',
  whatsappHref: 'https://wa.me/918041287400?text=Hello%20Sutra%20Diagnostics%2C%20I%20would%20like%20to%20enquire%20about%20a%20diagnostic%20appointment.',
  email: 'care@sutradiagnostics.in',
  hoursWeekday: 'Mon – Sat: 6:30 AM – 8:30 PM',
  hoursSunday: 'Sunday: 7:00 AM – 2:00 PM',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=100+Feet+Road+Indiranagar+Bengaluru+560038',
} as const;

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export type ServiceSlug =
  | 'blood-labs'
  | 'ultrasound'
  | 'x-ray'
  | 'ecg'
  | 'tmt'
  | 'health-packages'
  | 'departments';

export interface TariffItem {
  name: string;
  sampleOrMethod: string;
  indicativeInr: number;
  note?: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface DiagnosticService {
  slug: ServiceSlug;
  route: string;
  index: string;
  name: string;
  shortName: string;
  categoryLabel: string;
  headline: string;
  summary: string;
  overview: string;
  startingInr: number;
  image: string;
  imageAlt: string;
  accent: 'yellow' | 'crimson';
  whatItInvolves: string[];
  whenRecommended: string[];
  preparationNotes: string[];
  patientGuidance: string;
  tariffs: TariffItem[];
  faqs: ServiceFAQ[];
  relatedSlugs: ServiceSlug[];
}

export const DIAGNOSTIC_SERVICES: DiagnosticService[] = [
  {
    slug: 'blood-labs',
    route: '/services/blood-labs',
    index: '01',
    name: 'Blood Labs',
    shortName: 'Blood Labs',
    categoryLabel: 'Clinical Pathology & Biochemistry',
    headline: 'Cellular clarity for routine monitoring and focused clinical investigation.',
    summary:
      'Hematology, clinical biochemistry, endocrine assays, and preventive biomarker panels performed in a calm, hygienic sample collection environment.',
    overview:
      'Our clinical laboratory supports both everyday preventive wellness evaluations and physician-ordered investigations. Every sample is barcoded at the phlebotomy chair and processed under structured internal quality checks before review.',
    startingInr: 450,
    image: IMAGES.bloodLab,
    imageAlt: 'Modern clinical blood testing laboratory with automated analyzer and sealed sample tubes',
    accent: 'crimson',
    whatItInvolves: [
      'Calm, single-use sterile venous sample collection by trained phlebotomy staff.',
      'Immediate sample barcoding linked directly to your patient registration ID.',
      'Automated hematology, clinical chemistry, and immunoassay processing.',
      'Structured laboratory review before report release.',
    ],
    whenRecommended: [
      'Annual preventive screening or baseline health tracking advised by your physician.',
      'Monitoring metabolic markers such as glucose, HbA1c, lipid balance, or thyroid function.',
      'Evaluating symptoms such as persistent fatigue, nutritional deficiencies, or unexplained fever.',
      'Pre-operative or pre-employment clinical fitness assessments.',
    ],
    preparationNotes: [
      'Some biochemical profiles (such as fasting glucose or fasting lipid panels) require an 8 to 12 hour overnight fast; please confirm your specific test list with our care desk.',
      'Plain drinking water is generally permitted during fasting unless specifically advised otherwise by your doctor.',
      'Do not discontinue prescribed regular medications unless your treating physician explicitly advises you to do so.',
      'Bring your doctor’s requisition slip and any previous laboratory reports for comparison.',
    ],
    patientGuidance:
      'Wear loose-fitting sleeves for comfortable venous access. If you experience lightheadedness during blood draws, let our phlebotomy team know beforehand so we can assist you in a reclined chair.',
    tariffs: [
      { name: 'Complete Blood Count (CBC) with ESR', sampleOrMethod: 'Whole Blood (EDTA)', indicativeInr: 450 },
      { name: 'HbA1c (Glycated Haemoglobin)', sampleOrMethod: 'Whole Blood (EDTA)', indicativeInr: 550 },
      { name: 'Comprehensive Lipid Profile', sampleOrMethod: 'Serum (Fasting advised)', indicativeInr: 650 },
      { name: 'Thyroid Profile (T3, T4, TSH)', sampleOrMethod: 'Serum', indicativeInr: 750 },
      { name: 'Liver & Kidney Function Panel (LFT + KFT)', sampleOrMethod: 'Serum', indicativeInr: 1250 },
      { name: 'Vitamin D (25-OH) & Vitamin B12 Duo', sampleOrMethod: 'Serum', indicativeInr: 1850 },
    ],
    faqs: [
      {
        question: 'Do all blood tests require fasting?',
        answer:
          'No. Many tests such as CBC, HbA1c, and Thyroid panels do not always require fasting. Fasting is typically requested for tests like fasting blood glucose or specific lipid measurements. Confirm your exact list when enquiring.',
      },
      {
        question: 'Can I take my morning medicines before a blood test?',
        answer:
          'Never stop prescribed medication on your own. Please ask your prescribing doctor or inform our registration desk before sample collection so timing can be planned appropriately.',
      },
      {
        question: 'How will I receive my blood test reports?',
        answer:
          'Reports are shared according to the centre’s verified digital and printed collection process. Our reception team confirms expected readiness at registration.',
      },
    ],
    relatedSlugs: ['health-packages', 'ultrasound', 'departments'],
  },
  {
    slug: 'ultrasound',
    route: '/services/ultrasound',
    index: '02',
    name: 'Ultrasound',
    shortName: 'Ultrasound',
    categoryLabel: 'Sonography & Colour Doppler',
    headline: 'Radiation-free acoustic imaging performed in quiet, private suites.',
    summary:
      'High-resolution abdominal, pelvic, obstetric, small-parts, and vascular Doppler ultrasound examinations conducted with attentive patient comfort.',
    overview:
      'Ultrasound uses gentle high-frequency sound waves rather than ionising radiation to visualise soft tissues, internal organs, and blood flow in real time. Each scan is carried out in a temperature-controlled private room.',
    startingInr: 1200,
    image: IMAGES.ultrasound,
    imageAlt: 'Quiet contemporary ultrasound diagnostic room with transducer console and padded exam couch',
    accent: 'yellow',
    whatItInvolves: [
      'You rest comfortably on a cushioned clinical table in a softly lit examination suite.',
      'A warm, water-based acoustic gel is applied over the target region to ensure clear signal transmission.',
      'The specialist gently moves a handheld transducer across the skin to capture live cross-sectional images.',
      'The gel wipes away cleanly after the scan; you may resume normal daily activities immediately.',
    ],
    whenRecommended: [
      'Evaluating abdominal organs including liver, gallbladder, kidneys, pancreas, and spleen.',
      'Pelvic, gynaecological, or thyroid and soft-tissue diagnostic assessment.',
      'Obstetric monitoring as advised by an obstetrician (performed strictly in compliance with statutory guidelines).',
      'Vascular Colour Doppler studies to assess arterial or venous circulation.',
    ],
    preparationNotes: [
      'Upper abdominal scans often require fasting for 6 to 8 hours to reduce bowel gas and allow clear gallbladder visualisation.',
      'Pelvic or KUB scans may require a comfortably full bladder; our team will advise exact water-intake timing when scheduling.',
      'For obstetric scans, please carry your doctor’s referral prescription and valid government-issued photo identification as required under Indian statutory regulations.',
      'Wear comfortable two-piece clothing for easy access to the scan region.',
    ],
    patientGuidance:
      'Ultrasound examinations are painless and typically take between 15 and 30 minutes depending on the study. Please bring previous ultrasound reports or clinical notes to assist comparative review.',
    tariffs: [
      { name: 'Ultrasound Whole Abdomen', sampleOrMethod: 'Abdominal Sonography', indicativeInr: 1200 },
      { name: 'Ultrasound KUB (Kidney, Ureter, Bladder)', sampleOrMethod: 'Renal Sonography', indicativeInr: 1100 },
      { name: 'Ultrasound Neck / Thyroid', sampleOrMethod: 'High-Frequency Probe', indicativeInr: 1400 },
      { name: 'Pelvic Ultrasound', sampleOrMethod: 'Pelvic Sonography', indicativeInr: 1300 },
      { name: 'Carotid or Peripheral Colour Doppler', sampleOrMethod: 'Vascular Doppler', indicativeInr: 2400 },
    ],
    faqs: [
      {
        question: 'Is an ultrasound scan painful or unsafe?',
        answer:
          'Ultrasound uses sound waves and involves no ionising radiation. It is generally painless, though mild pressure from the probe may be felt over tender areas.',
      },
      {
        question: 'Why do I sometimes need a full bladder before an ultrasound?',
        answer:
          'A comfortably full bladder acts as an acoustic window for pelvic and lower urinary tract scans, helping visualise adjacent structures more clearly.',
      },
      {
        question: 'Do I need a doctor’s prescription for an ultrasound?',
        answer:
          'Yes, carrying a valid physician referral helps ensure the exact scan region and clinical question are addressed, and is mandatory for obstetric examinations under Indian guidelines.',
      },
    ],
    relatedSlugs: ['x-ray', 'blood-labs', 'health-packages'],
  },
  {
    slug: 'x-ray',
    route: '/services/x-ray',
    index: '03',
    name: 'X-Ray',
    shortName: 'X-Ray',
    categoryLabel: 'Digital Radiography',
    headline: 'Crisp digital radiographic imaging with attentive positioning and safety.',
    summary:
      'Digital chest, musculoskeletal, spine, and joint radiography designed for rapid capture, structured review, and thoughtful radiation protection.',
    overview:
      'Digital X-Ray imaging produces clear anatomical views of skeletal structures, joints, and chest anatomy within moments. Our radiography team follows strict ALARA (As Low As Reasonably Achievable) positioning and shielding protocols.',
    startingInr: 650,
    image: IMAGES.xray,
    imageAlt: 'Bright digital X-Ray radiography suite with ceiling-mounted imaging gantry and control station',
    accent: 'crimson',
    whatItInvolves: [
      'Brief check-in where the radiographer reviews your referral and asks you to remove metallic items near the scan area.',
      'Careful positioning standing, seated, or lying comfortably on the imaging table.',
      'A brief stillness cue (or short breath-hold for chest views) while the digital detector captures the image.',
      'Immediate verification of image clarity before you leave the imaging suite.',
    ],
    whenRecommended: [
      'Evaluating chest symptoms such as persistent cough, breathlessness, or routine health screening.',
      'Assessing bone injuries, joint discomfort, spinal alignment, or orthopaedic follow-up.',
      'Pre-operative evaluation or annual medical fitness clearances.',
    ],
    preparationNotes: [
      'Most routine X-Ray studies require no fasting or special dietary preparation.',
      'Remove jewellery, watches, belts, metallic buttons, or hairpins near the region being imaged.',
      'Please inform the radiographer immediately if you are pregnant or suspect you may be pregnant before entering the X-Ray room.',
      'Carry your doctor’s requisition and any prior X-Ray films for side-by-side reference.',
    ],
    patientGuidance:
      'A standard digital X-Ray session is quick and non-invasive. Protective shielding is used whenever clinically appropriate, and our staff guide you step by step throughout positioning.',
    tariffs: [
      { name: 'Digital Chest X-Ray (PA View)', sampleOrMethod: 'Single View', indicativeInr: 650 },
      { name: 'Digital X-Ray Knee / Joint (AP & Lateral)', sampleOrMethod: 'Two Views', indicativeInr: 850 },
      { name: 'Digital X-Ray Cervical / Lumbar Spine', sampleOrMethod: 'Two Views', indicativeInr: 950 },
      { name: 'Digital X-Ray PNS (Paranasal Sinuses)', sampleOrMethod: 'Waters View', indicativeInr: 750 },
      { name: 'Digital X-Ray KUB (Plain)', sampleOrMethod: 'Single View', indicativeInr: 800 },
    ],
    faqs: [
      {
        question: 'Do I need to fast before an X-Ray?',
        answer:
          'No. Standard chest, bone, and joint X-Rays do not require fasting. Only specialised contrast studies (if ever ordered) carry separate instructions.',
      },
      {
        question: 'What if I might be pregnant?',
        answer:
          'Always notify our reception desk and radiographer before the scan if there is any possibility of pregnancy, so your physician can advise on safer alternatives or shielding.',
      },
      {
        question: 'How long does a digital X-Ray take?',
        answer:
          'Positioning and capture typically take only a few minutes, followed by formal reporting by the diagnostic team.',
      },
    ],
    relatedSlugs: ['ultrasound', 'ecg', 'departments'],
  },
  {
    slug: 'ecg',
    route: '/services/ecg',
    index: '04',
    name: 'ECG',
    shortName: 'ECG',
    categoryLabel: 'Resting Cardiac Diagnostics',
    headline: 'Calm, structured 12-lead cardiac rhythm recording.',
    summary:
      'Non-invasive resting Electrocardiogram (ECG) assessments that capture your heart’s electrical rhythm cleanly and comfortably.',
    overview:
      'A resting 12-lead ECG records the electrical signals travelling through your heart muscle at rest. It is one of the most foundational, comfortable, and informative screening tools in preventive and clinical cardiology.',
    startingInr: 400,
    image: IMAGES.ecg,
    imageAlt: 'Modern cardiac ECG diagnostic suite with 12-lead workstation and comfortable clinical bed',
    accent: 'yellow',
    whatItInvolves: [
      'You rest calmly on a comfortable examination couch in a private cardiac testing room.',
      'Small soft adhesive surface electrodes are placed on the chest, wrists, and ankles.',
      'While you lie still and breathe naturally for a few moments, the 12-lead trace is recorded.',
      'Electrodes are gently removed right away with no recovery period required.',
    ],
    whenRecommended: [
      'Routine preventive cardiac baseline check-ups, especially for adults over 35 or with family history.',
      'Investigating symptoms such as palpitations, dizziness, or chest discomfort (for emergency chest pain, seek urgent emergency hospital care immediately).',
      'Baseline cardiac evaluation prior to surgical procedures or starting structured exercise programmes.',
    ],
    preparationNotes: [
      'Avoid applying oily skin lotions, creams, or talcum powder on the chest, arms, or legs on the day of your test so electrodes adhere cleanly.',
      'Wear a comfortable two-piece outfit that allows easy chest and ankle access.',
      'Avoid heavy caffeine or vigorous exercise immediately before a resting ECG so your baseline rhythm is calm.',
      'Continue your regular prescribed medications unless your doctor advises otherwise.',
    ],
    patientGuidance:
      'An ECG does not send electricity into your body—it only listens to your heart’s natural electrical activity. Female technicians or chaperones are available upon request for patient comfort.',
    tariffs: [
      { name: 'Resting 12-Lead Digital ECG', sampleOrMethod: 'Surface Electrodes', indicativeInr: 400 },
      { name: 'ECG with Cardiologist / Physician Review', sampleOrMethod: '12-Lead + Clinical Note', indicativeInr: 850 },
    ],
    faqs: [
      {
        question: 'Does an ECG involve any electrical shock or discomfort?',
        answer:
          'No. The electrodes passively record the heart’s own tiny electrical impulses. The procedure is completely painless and takes only a few minutes.',
      },
      {
        question: 'Should I fast before a resting ECG?',
        answer:
          'Fasting is not needed for a standalone resting ECG, unless you are combining it with fasting blood tests during the same visit.',
      },
      {
        question: 'Can I book an ECG for urgent severe chest pain?',
        answer:
          'If you are experiencing acute severe chest pain, sudden shortness of breath, or fainting, please proceed immediately to the nearest hospital emergency department.',
      },
    ],
    relatedSlugs: ['tmt', 'health-packages', 'departments'],
  },
  {
    slug: 'tmt',
    route: '/services/tmt',
    index: '05',
    name: 'TMT',
    shortName: 'TMT',
    categoryLabel: 'Exercise Stress Testing',
    headline: 'Monitored treadmill stress testing to evaluate cardiac response under exertion.',
    summary:
      'Supervised Treadmill Test (TMT) assessing heart rhythm, blood pressure response, and exercise tolerance in a dedicated stress-testing suite.',
    overview:
      'A Treadmill Test (Exercise Stress Test) observes how your heart performs during graded physical exertion. Conducted under clinical supervision, it tracks continuous ECG rhythm and periodic blood pressure readings as walking speed and incline gradually increase.',
    startingInr: 1800,
    image: IMAGES.tmt,
    imageAlt: 'Sunlit cardiac Treadmill Stress Test room with clinical treadmill and telemetry monitoring station',
    accent: 'crimson',
    whatItInvolves: [
      'Baseline resting ECG and blood pressure check before starting the treadmill.',
      'Continuous 12-lead ECG electrodes are secured comfortably to your chest.',
      'You begin walking at a gentle pace on the clinical treadmill; speed and gradient increase incrementally in structured stages.',
      'Continuous clinical observation throughout exertion and a supervised cool-down recovery phase.',
    ],
    whenRecommended: [
      'Evaluating exertional symptoms or assessing coronary blood-flow response as advised by a physician.',
      'Preventive cardiac screening in higher-risk profiles or executive health check-ups.',
      'Assessing functional exercise capacity under medical supervision.',
    ],
    preparationNotes: [
      'Avoid heavy meals, tea, coffee, or smoking for 2 to 3 hours before the test; a light meal well beforehand is generally preferred unless your physician instructs otherwise.',
      'Wear comfortable athletic or walking shoes with rubber soles and loose, breathable workout clothing.',
      'Discuss all current cardiac or blood pressure medications (such as beta-blockers) with your prescribing doctor beforehand—never stop medications without explicit physician instruction.',
      'Bring your physician referral, recent resting ECG (if available), and list of regular medicines.',
    ],
    patientGuidance:
      'Communicate immediately with the supervising team during the test if you feel unusual fatigue, breathlessness, leg discomfort, or dizziness—the test can be slowed or stopped at any moment.',
    tariffs: [
      { name: 'Supervised Treadmill Stress Test (TMT)', sampleOrMethod: 'Bruce Protocol Stress ECG', indicativeInr: 1800 },
      { name: 'Cardiac Screening Duo (Resting ECG + TMT)', sampleOrMethod: 'Baseline + Exercise ECG', indicativeInr: 2050 },
    ],
    faqs: [
      {
        question: 'What footwear should I wear for a TMT?',
        answer:
          'Wear secure, non-slip sports or walking shoes. Sandals, heels, or loose slip-ons are not suitable for safe treadmill walking.',
      },
      {
        question: 'Should I stop my blood pressure or heart tablets before TMT?',
        answer:
          'Never stop prescribed medicines on your own. Always check with your prescribing physician before the appointment to see if any medication adjustment is clinically required.',
      },
      {
        question: 'How long should I plan for the TMT appointment?',
        answer:
          'Plan for roughly 35 to 45 minutes total, including preparation, baseline ECG, graded treadmill stages, and monitored recovery.',
      },
    ],
    relatedSlugs: ['ecg', 'blood-labs', 'health-packages'],
  },
  {
    slug: 'health-packages',
    route: '/health-packages',
    index: '06',
    name: 'Health Packages',
    shortName: 'Health Packages',
    categoryLabel: 'Preventive Wellness Panels',
    headline: 'Curated preventive check-ups structured for clarity, not unnecessary clutter.',
    summary:
      'Thoughtfully grouped blood panels, imaging studies, and cardiac checks priced transparently in Indian Rupees (₹) for every stage of adult life.',
    overview:
      'Preventive diagnostics work best when tests complement one another. Our health packages combine foundational laboratory biomarkers with relevant cardiac and imaging assessments so you and your physician gain a unified picture.',
    startingInr: 1499,
    image: IMAGES.reception,
    imageAlt: 'Calm sunlit reception and preventive check-up waiting lounge at Sutra Diagnostics',
    accent: 'yellow',
    whatItInvolves: [
      'Single-visit coordinated scheduling for fasting blood collection, imaging, and cardiac tests.',
      'Dedicated care coordinator guidance between suites to minimise waiting.',
      'Structured consolidated report packet formatted for straightforward physician review.',
      'Optional physician consultation to walk through your findings.',
    ],
    whenRecommended: [
      'Annual preventive wellness reviews for working professionals and families.',
      'Age-specific or life-stage health tracking (Women’s Wellness, Senior Citizen Care).',
      'Baseline screening prior to major lifestyle or fitness changes.',
    ],
    preparationNotes: [
      'Most comprehensive health packages include fasting blood profiles; an overnight fast of 10 to 12 hours is typically advised (plain water allowed).',
      'Confirm whether your chosen package includes an abdominal ultrasound or TMT so we can sequence your fasting and snack break comfortably.',
      'Bring prior health check-up reports to observe year-on-year trends.',
    ],
    patientGuidance:
      'Early morning slots starting from 6:30 AM make fasting blood draws convenient before your workday begins. Our care desk helps you pick the right package without pushing redundant tests.',
    tariffs: [
      { name: 'Basic Health Check-up', sampleOrMethod: 'Foundational Blood & Urine Panel', indicativeInr: 1499 },
      { name: 'Pre-Employment & Annual Screening', sampleOrMethod: 'Lab + Chest X-Ray + ECG', indicativeInr: 1899 },
      { name: 'Women’s Wellness Panel', sampleOrMethod: 'Blood + Thyroid + Iron/Vitamins + USG', indicativeInr: 2799 },
      { name: 'Preventive Metabolic & Cardiac Panel', sampleOrMethod: 'Metabolic Lab + ECG + TMT', indicativeInr: 2999 },
      { name: 'Comprehensive Executive Check-up', sampleOrMethod: 'Full Lab + USG + X-Ray + ECG + Review', indicativeInr: 3999 },
      { name: 'Senior Citizen Comprehensive Care', sampleOrMethod: 'Extended Geriatric Lab + USG + ECG + Consult', indicativeInr: 4499 },
    ],
    faqs: [
      {
        question: 'Can I customise or add a test to an existing Health Package?',
        answer:
          'Yes. When you submit an enquiry, our care desk can advise on adding physician-recommended biomarkers or imaging studies to any base package.',
      },
      {
        question: 'Are the package tariffs inclusive of all listed tests?',
        answer:
          'Indicative tariffs in Indian Rupees (₹) cover the specific tests listed inside each package. Final tariff confirmation is provided at appointment booking.',
      },
    ],
    relatedSlugs: ['blood-labs', 'ecg', 'departments'],
  },
  {
    slug: 'departments',
    route: '/departments',
    index: '07',
    name: 'Departments & Doctor Consultation',
    shortName: 'Departments & Consults',
    categoryLabel: 'Clinical Guidance & Review',
    headline: 'Diagnostic reports paired with attentive, human-centred clinical interpretation.',
    summary:
      'Connect with clinical departments for pre-test guidance, structured report walkthroughs, and coordinated follow-up consultations.',
    overview:
      'Numbers and scan images are only truly valuable when translated into clear health understanding. Our consultation wing bridges diagnostic testing with attentive physician dialogue so you leave knowing what your results mean and what next steps matter.',
    startingInr: 700,
    image: IMAGES.consultation,
    imageAlt: 'Specialist physician discussing diagnostic report visuals on a tablet with a patient in a sunlit room',
    accent: 'crimson',
    whatItInvolves: [
      'One-on-one consultation in calm, private sunlit examination rooms.',
      'Thorough walkthrough of your blood, ultrasound, X-Ray, ECG, or TMT findings.',
      'Guidance on relevant follow-up investigations or preventive lifestyle care.',
      'Clear written clinical summary to share with your family physician if needed.',
    ],
    whenRecommended: [
      'When you want help interpreting preventive health package or laboratory results.',
      'When you are unsure which diagnostic tests are clinically appropriate for your symptoms.',
      'For routine adult general medicine, preventive cardiac review, or women’s health consultations.',
    ],
    preparationNotes: [
      'Bring all recent diagnostic reports, discharge summaries, and a written list of current medications.',
      'Note down specific health questions beforehand so every concern is addressed during your visit.',
      'Consultation timings are scheduled by appointment; our care desk confirms specialist availability upon enquiry.',
    ],
    patientGuidance:
      'We keep consultation slots unhurried. You are welcome to bring a family member along to take notes or discuss preventive care plans together.',
    tariffs: [
      { name: 'General Medicine & Report Review Consultation', sampleOrMethod: 'In-Centre Appointment', indicativeInr: 700 },
      { name: 'Preventive Cardiology Consultation', sampleOrMethod: 'In-Centre Appointment', indicativeInr: 1000 },
      { name: 'Women’s Health & Preventive Consultation', sampleOrMethod: 'In-Centre Appointment', indicativeInr: 900 },
      { name: 'Radiology / Imaging Pre-Review Guidance', sampleOrMethod: 'Coordinated Desk Review', indicativeInr: 600 },
    ],
    faqs: [
      {
        question: 'Can I book a doctor consultation without doing tests at the centre?',
        answer:
          'Yes. You may book an in-centre consultation to discuss existing reports from another facility or to get clinical advice on which tests may be relevant.',
      },
      {
        question: 'How do I check consultation slot availability?',
        answer:
          'Submit an appointment enquiry with your preferred department and date, or call our front desk on +91 80 4128 7400 to confirm current specialist schedules.',
      },
    ],
    relatedSlugs: ['health-packages', 'blood-labs', 'ecg'],
  },
];

export interface HealthPackage {
  id: string;
  name: string;
  category: 'Essential' | 'Comprehensive' | 'Cardiac' | 'Women' | 'Senior' | 'Screening';
  tagline: string;
  indicativeInr: number;
  fastingNote: string;
  idealFor: string;
  highlights: string[];
  comparison: {
    cbcEsr: boolean;
    glucoseHba1c: boolean;
    lipidProfile: boolean;
    liverKidney: boolean;
    thyroidPanel: boolean;
    vitamins: boolean;
    restingEcg: boolean;
    ultrasoundAbdomen: boolean;
    chestXray: boolean;
    tmtStress: boolean;
    doctorReview: boolean;
  };
}

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'basic-checkup',
    name: 'Basic Health Check-up',
    category: 'Essential',
    tagline: 'Foundational baseline screening for everyday metabolic and blood health.',
    indicativeInr: 1499,
    fastingNote: '10–12 hr fasting advised',
    idealFor: 'Adults seeking an annual foundational blood & urine overview.',
    highlights: [
      'Complete Blood Count (CBC) & ESR',
      'Fasting Blood Glucose & HbA1c',
      'Lipid Profile (Cholesterol & Triglycerides)',
      'Basic Liver & Kidney Function Markers',
      'Routine Urine Examination',
    ],
    comparison: {
      cbcEsr: true,
      glucoseHba1c: true,
      lipidProfile: true,
      liverKidney: true,
      thyroidPanel: false,
      vitamins: false,
      restingEcg: false,
      ultrasoundAbdomen: false,
      chestXray: false,
      tmtStress: false,
      doctorReview: false,
    },
  },
  {
    id: 'comprehensive-executive',
    name: 'Comprehensive Executive Check-up',
    category: 'Comprehensive',
    tagline: 'Full-spectrum laboratory, abdominal imaging, chest X-Ray, cardiac ECG, and physician review.',
    indicativeInr: 3999,
    fastingNote: '10–12 hr fasting advised',
    idealFor: 'Working adults seeking a thorough annual multi-organ assessment in one visit.',
    highlights: [
      'Full Hematology, Metabolic, Liver, Kidney & Thyroid Panels',
      'Vitamin D (25-OH) & Vitamin B12 Assessment',
      'Ultrasound Whole Abdomen',
      'Digital Chest X-Ray & Resting 12-Lead ECG',
      'In-Centre Physician Report Review Consultation',
    ],
    comparison: {
      cbcEsr: true,
      glucoseHba1c: true,
      lipidProfile: true,
      liverKidney: true,
      thyroidPanel: true,
      vitamins: true,
      restingEcg: true,
      ultrasoundAbdomen: true,
      chestXray: true,
      tmtStress: false,
      doctorReview: true,
    },
  },
  {
    id: 'preventive-cardiac',
    name: 'Preventive Metabolic & Cardiac Panel',
    category: 'Cardiac',
    tagline: 'Focused cardiovascular risk screening pairing metabolic bloodwork with ECG and TMT.',
    indicativeInr: 2999,
    fastingNote: 'Fasting for bloodwork; light snack before TMT',
    idealFor: 'Adults 35+ or individuals with family history of hypertension, diabetes, or cardiac concerns.',
    highlights: [
      'Complete Lipid Profile, Fasting Glucose & HbA1c',
      'CBC, Kidney Electrolytes & Thyroid TSH',
      'Resting 12-Lead Digital ECG',
      'Supervised Treadmill Stress Test (TMT)',
      'Preventive Physician Report Walkthrough',
    ],
    comparison: {
      cbcEsr: true,
      glucoseHba1c: true,
      lipidProfile: true,
      liverKidney: true,
      thyroidPanel: true,
      vitamins: false,
      restingEcg: true,
      ultrasoundAbdomen: false,
      chestXray: false,
      tmtStress: true,
      doctorReview: true,
    },
  },
  {
    id: 'womens-wellness',
    name: 'Women’s Wellness Panel',
    category: 'Women',
    tagline: 'Tailored endocrine, nutritional, and pelvic/abdominal diagnostic care for women.',
    indicativeInr: 2799,
    fastingNote: '10–12 hr fasting advised',
    idealFor: 'Women seeking preventive tracking across thyroid, iron, vitamin, and abdominal/pelvic wellness.',
    highlights: [
      'CBC, Iron Studies, Calcium, Vitamin D & B12',
      'Complete Thyroid Profile (T3, T4, TSH)',
      'Fasting Glucose, HbA1c & Lipid Profile',
      'Ultrasound Abdomen & Pelvis',
      'Physician Consultation & Report Discussion',
    ],
    comparison: {
      cbcEsr: true,
      glucoseHba1c: true,
      lipidProfile: true,
      liverKidney: true,
      thyroidPanel: true,
      vitamins: true,
      restingEcg: false,
      ultrasoundAbdomen: true,
      chestXray: false,
      tmtStress: false,
      doctorReview: true,
    },
  },
  {
    id: 'senior-citizen-care',
    name: 'Senior Citizen Comprehensive Care',
    category: 'Senior',
    tagline: 'Gentle, thorough preventive screening structured for adults aged 60 and above.',
    indicativeInr: 4499,
    fastingNote: '10–12 hr fasting; priority morning slots available',
    idealFor: 'Older adults requiring multi-system organ, bone-nutrition, imaging, and cardiac monitoring.',
    highlights: [
      'Extended Hematology, LFT, KFT, Electrolytes & Thyroid Panel',
      'HbA1c, Fasting Glucose, Lipid Profile, Vitamin D & B12',
      'Ultrasound Whole Abdomen & Digital Chest X-Ray',
      'Resting 12-Lead Digital ECG',
      'Unhurried Senior Care Physician Report Review',
    ],
    comparison: {
      cbcEsr: true,
      glucoseHba1c: true,
      lipidProfile: true,
      liverKidney: true,
      thyroidPanel: true,
      vitamins: true,
      restingEcg: true,
      ultrasoundAbdomen: true,
      chestXray: true,
      tmtStress: false,
      doctorReview: true,
    },
  },
  {
    id: 'annual-screening',
    name: 'Pre-Employment & Annual Screening',
    category: 'Screening',
    tagline: 'Streamlined essential clinical clearance covering bloodwork, chest imaging, and resting ECG.',
    indicativeInr: 1899,
    fastingNote: 'Fasting advised if glucose/lipid included',
    idealFor: 'Corporate onboarding, university admissions, or crisp yearly baseline checks.',
    highlights: [
      'Complete Blood Count (CBC), Fasting Glucose & Urine Routine',
      'Basic Liver & Kidney Screening',
      'Digital Chest X-Ray (PA View)',
      'Resting 12-Lead Digital ECG',
    ],
    comparison: {
      cbcEsr: true,
      glucoseHba1c: true,
      lipidProfile: false,
      liverKidney: true,
      thyroidPanel: false,
      vitamins: false,
      restingEcg: true,
      ultrasoundAbdomen: false,
      chestXray: true,
      tmtStress: false,
      doctorReview: false,
    },
  },
];

export const PACKAGE_COMPARISON_ROWS: { key: keyof HealthPackage['comparison']; label: string }[] = [
  { key: 'cbcEsr', label: 'Complete Blood Count (CBC) & ESR' },
  { key: 'glucoseHba1c', label: 'Fasting Glucose & HbA1c' },
  { key: 'lipidProfile', label: 'Comprehensive Lipid Profile' },
  { key: 'liverKidney', label: 'Liver & Kidney Function Panel' },
  { key: 'thyroidPanel', label: 'Thyroid Profile (T3, T4, TSH)' },
  { key: 'vitamins', label: 'Vitamin D & Vitamin B12' },
  { key: 'restingEcg', label: 'Resting 12-Lead ECG' },
  { key: 'ultrasoundAbdomen', label: 'Ultrasound Abdomen / Pelvis' },
  { key: 'chestXray', label: 'Digital Chest X-Ray' },
  { key: 'tmtStress', label: 'Treadmill Stress Test (TMT)' },
  { key: 'doctorReview', label: 'Physician Report Review' },
];

export interface DepartmentItem {
  id: string;
  name: string;
  focus: string;
  description: string;
  linkedServices: string[];
  indicativeConsultInr: number;
  image: string;
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'internal-medicine',
    name: 'Internal Medicine & General Consultation',
    focus: 'Adult preventive care, metabolic monitoring, and diagnostic report interpretation.',
    description:
      'Provides structured clinical evaluation of bloodwork, chronic lifestyle markers, and multi-system symptoms, guiding patients cleanly toward relevant investigations or care plans.',
    linkedServices: ['Blood Labs', 'Health Packages', 'Resting ECG'],
    indicativeConsultInr: 700,
    image: IMAGES.consultation,
  },
  {
    id: 'clinical-pathology',
    name: 'Clinical Pathology & Laboratory Medicine',
    focus: 'Hematology, clinical biochemistry, endocrine assays, and sample quality governance.',
    description:
      'Oversees analytical protocols, internal quality controls, and structured reporting for routine blood tests, diabetes tracking, thyroid function, and micronutrient profiles.',
    linkedServices: ['Blood Labs', 'Health Packages'],
    indicativeConsultInr: 600,
    image: IMAGES.bloodLab,
  },
  {
    id: 'diagnostic-radiology',
    name: 'Diagnostic Radiology & Ultrasound',
    focus: 'Abdominal, pelvic, small-parts sonography, Colour Doppler, and Digital Radiography.',
    description:
      'Conducts radiation-free ultrasound studies and digital X-Ray examinations with careful anatomical correlation and comparative review against previous studies.',
    linkedServices: ['Ultrasound', 'X-Ray'],
    indicativeConsultInr: 800,
    image: IMAGES.ultrasound,
  },
  {
    id: 'non-invasive-cardiology',
    name: 'Non-Invasive Cardiac Diagnostics',
    focus: 'Resting 12-lead ECG interpretation and supervised Treadmill Stress Testing (TMT).',
    description:
      'Supports baseline heart rhythm evaluation, exertional stress testing, and preventive cardiac risk counselling prior to fitness programmes or surgical clearances.',
    linkedServices: ['ECG', 'TMT', 'Preventive Cardiac Panel'],
    indicativeConsultInr: 1000,
    image: IMAGES.ecg,
  },
  {
    id: 'womens-diagnostics',
    name: 'Women’s Preventive & Diagnostic Care',
    focus: 'Thyroid, iron, micronutrient, pelvic/abdominal sonography, and life-stage health reviews.',
    description:
      'Combines comfortable, private imaging suites with targeted blood biomarker testing and attentive clinical consultation tailored to women’s health milestones.',
    linkedServices: ['Ultrasound', 'Blood Labs', 'Women’s Wellness Panel'],
    indicativeConsultInr: 900,
    image: IMAGES.consultation,
  },
  {
    id: 'preventive-health',
    name: 'Preventive Health & Executive Check-ups',
    focus: 'Coordinated single-visit multi-modality wellness assessments and longitudinal tracking.',
    description:
      'Guides individuals, families, and senior citizens through coordinated morning testing itineraries followed by clear, practical discussion of preventive priorities.',
    linkedServices: ['Health Packages', 'Blood Labs', 'ECG', 'Ultrasound'],
    indicativeConsultInr: 750,
    image: IMAGES.reception,
  },
];

export const PATIENT_JOURNEY_STAGES = [
  {
    step: '01',
    title: 'Book',
    subtitle: 'Enquiry & Preparation Guidance',
    description:
      'Submit an online enquiry or speak with our care desk. We help confirm suitable time slots, indicative INR tariffs, and exact test preparation instructions.',
    accent: 'yellow' as const,
  },
  {
    step: '02',
    title: 'Visit',
    subtitle: 'Calm Arrival & Registration',
    description:
      'Check in at our Indiranagar reception lounge. Your requisition and patient ID are verified cleanly so you move directly to the relevant diagnostic suite.',
    accent: 'crimson' as const,
  },
  {
    step: '03',
    title: 'Test',
    subtitle: 'Attentive Diagnostic Procedure',
    description:
      'Whether a sterile blood draw, private ultrasound, digital X-Ray, ECG, or supervised TMT, each step is explained clearly before we begin.',
    accent: 'yellow' as const,
  },
  {
    step: '04',
    title: 'Report',
    subtitle: 'Structured Delivery & Review',
    description:
      'Collect printed reports at the centre or receive digital copies as confirmed at registration, with optional doctor consultation to discuss your results.',
    accent: 'crimson' as const,
  },
];

export const TRUST_PILLARS = [
  {
    index: '01',
    title: 'Integrated Testing Under One Roof',
    description:
      'Blood Labs, Ultrasound, Digital X-Ray, ECG, TMT, and Specialist Consultations coordinated in one calm facility—eliminating fragmented multi-centre travel.',
  },
  {
    index: '02',
    title: 'Qualified Clinical & Technical Care',
    description:
      'Every phlebotomy draw, imaging scan, and cardiac stress test is performed by trained clinical staff who prioritise safety, dignity, and clear communication.',
  },
  {
    index: '03',
    title: 'Transparent Indian Rupee (₹) Guidance',
    description:
      'Clear indicative tariffs in INR across single investigations and preventive packages, confirmed transparently before any test is initiated.',
  },
  {
    index: '04',
    title: 'Thoughtful Preparation Before You Arrive',
    description:
      'Service-specific guidance on fasting, hydration, footwear, and referrals shared upfront so you never face an avoidable reschedule.',
  },
  {
    index: '05',
    title: 'Calm, Hygienic Architectural Spaces',
    description:
      'Private sonography suites, sunlit waiting areas, and meticulous sanitisation designed to replace clinical anxiety with quiet confidence.',
  },
  {
    index: '06',
    title: 'Human-Centred Report Walkthroughs',
    description:
      'Diagnostic data becomes actionable when explained clearly. Optional physician consultations bridge your test findings with sensible next steps.',
  },
];

export interface FacilityPhoto {
  id: string;
  title: string;
  zone: string;
  caption: string;
  image: string;
  spanClass: string;
}

export const FACILITY_GALLERY: FacilityPhoto[] = [
  {
    id: 'reception',
    title: 'Reception & Waiting Lounge',
    zone: 'Ground Level Arrival',
    caption: 'Sunlit limestone reception desk and calm seating designed to welcome patients without clinical rush.',
    image: IMAGES.reception,
    spanClass: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'blood-lab',
    title: 'Clinical Pathology Laboratory',
    zone: 'Zone A — Blood Labs',
    caption: 'Barcoded sample processing and automated hematology analysis bench in controlled daylight.',
    image: IMAGES.bloodLab,
    spanClass: 'md:col-span-5 md:row-span-1',
  },
  {
    id: 'ultrasound',
    title: 'Private Ultrasound Suite',
    zone: 'Zone B — Sonography',
    caption: 'Softly lit dark-slate imaging suite engineered for optimal monitor contrast and patient privacy.',
    image: IMAGES.ultrasound,
    spanClass: 'md:col-span-5 md:row-span-1',
  },
  {
    id: 'xray',
    title: 'Digital Radiography Room',
    zone: 'Zone B — Digital X-Ray',
    caption: 'Ceiling-mounted digital X-Ray gantry with shielded operator console and bright open positioning area.',
    image: IMAGES.xray,
    spanClass: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'ecg',
    title: 'Resting 12-Lead ECG Suite',
    zone: 'Zone C — Cardiac Diagnostics',
    caption: 'Quiet cardiac rhythm room equipped for unhurried baseline 12-lead ECG recordings.',
    image: IMAGES.ecg,
    spanClass: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'tmt',
    title: 'Treadmill Stress Test (TMT) Room',
    zone: 'Zone C — Cardiac Diagnostics',
    caption: 'Airy supervised exercise stress testing room pairing clinical treadmill and continuous telemetry.',
    image: IMAGES.tmt,
    spanClass: 'md:col-span-4 md:row-span-1',
  },
  {
    id: 'consultation',
    title: 'Doctor Consultation Room',
    zone: 'Zone D — Clinical Guidance',
    caption: 'Warm, sunlit consultation spaces dedicated to clear one-on-one diagnostic report discussions.',
    image: IMAGES.consultation,
    spanClass: 'md:col-span-5 md:row-span-1',
  },
  {
    id: 'workstation',
    title: 'Diagnostic Imaging Reporting Bay',
    zone: 'Zone B — Clinical Review',
    caption: 'Calibrated dark-room reporting station supporting careful radiographic and sonographic review.',
    image: IMAGES.hero,
    spanClass: 'md:col-span-7 md:row-span-1',
  },
];

export interface PreparationTopic {
  id: string;
  category: string;
  title: string;
  shortDesc: string;
  checklist: string[];
  importantNote: string;
}

export const PREPARATION_TOPICS: PreparationTopic[] = [
  {
    id: 'blood-prep',
    category: 'Blood Labs',
    title: 'Blood Test Preparation',
    shortDesc: 'Clarifying when fasting applies, hydration habits, and medication timing.',
    checklist: [
      'Confirm whether your requested panel needs fasting (typically 8–12 hours for fasting glucose or fasting lipid studies).',
      'Drink plain water to stay comfortably hydrated—avoid tea, coffee, milk, or juices during a fasting window.',
      'Continue regular prescribed medicines unless your prescribing doctor specifically advises pausing them.',
      'Avoid alcohol and unusually heavy meals the evening prior to metabolic blood testing.',
    ],
    importantNote: 'Fasting requirements vary by test. Always verify with your doctor or our care desk before fasting.',
  },
  {
    id: 'ultrasound-prep',
    category: 'Ultrasound',
    title: 'Ultrasound Preparation',
    shortDesc: 'How fasting or bladder fullness helps acoustic clarity for specific scan types.',
    checklist: [
      'Whole Abdomen scans generally require 6–8 hours of fasting to reduce abdominal gas.',
      'Pelvic and KUB scans often require drinking 3–4 glasses of water 45–60 minutes beforehand so the bladder is comfortably full.',
      'Neck, thyroid, and peripheral Doppler scans typically require no fasting.',
      'For obstetric scans, carry your doctor’s referral and valid government photo ID.',
    ],
    importantNote: 'If you have diabetes or fluid restrictions, inform our desk so your scan is prioritised early.',
  },
  {
    id: 'xray-prep',
    category: 'X-Ray',
    title: 'X-Ray Information',
    shortDesc: 'Simple clothing and radiation-safety reminders for digital radiography.',
    checklist: [
      'No fasting is required for standard chest, joint, or spine X-Ray views.',
      'Remove chains, earrings, watches, belts, or metallic clothing fasteners near the area being imaged.',
      'Inform the radiographer immediately if you are pregnant or think you could be pregnant.',
      'Bring prior X-Ray reports or films if your doctor requested a comparison.',
    ],
    importantNote: 'Our radiography staff apply clinical positioning and shielding safeguards for every study.',
  },
  {
    id: 'ecg-prep',
    category: 'ECG',
    title: 'ECG Preparation',
    shortDesc: 'Preparing skin and clothing for crisp 12-lead surface electrode contact.',
    checklist: [
      'Avoid applying skin oils, moisturisers, or talcum powder on your chest, wrists, and ankles on test day.',
      'Wear loose two-piece attire that allows effortless electrode placement.',
      'Rest quietly for 5–10 minutes upon arrival before the tracing begins.',
      'Avoid caffeinated beverages or vigorous exertion immediately before a resting ECG.',
    ],
    importantNote: 'Resting ECG is completely non-invasive and painless.',
  },
  {
    id: 'tmt-prep',
    category: 'TMT',
    title: 'TMT Preparation',
    shortDesc: 'Footwear, meal timing, and physician medication review before treadmill testing.',
    checklist: [
      'Wear comfortable rubber-soled walking or running shoes and breathable exercise attire.',
      'Avoid heavy meals, coffee, tea, or tobacco for 2–3 hours prior to your TMT slot.',
      'Review all heart or blood pressure medicines with your prescribing physician ahead of the appointment.',
      'Carry your referral note and any recent resting ECG report.',
    ],
    importantNote: 'Never stop cardiac or blood pressure medications without explicit advice from your treating doctor.',
  },
  {
    id: 'appointment-info',
    category: 'Scheduling',
    title: 'Appointment Information',
    shortDesc: 'How enquiries work, what to bring, and how slots are confirmed.',
    checklist: [
      'Online forms submit an appointment enquiry; our care desk calls or messages you to confirm your exact time slot.',
      'Morning slots from 6:30 AM are ideal for fasting blood tests and preventive health packages.',
      'Carry a valid photo ID, doctor’s prescription (if applicable), and previous test reports.',
      'Let us know if you need wheelchair assistance or senior priority seating.',
    ],
    importantNote: 'Indicative tariffs are shown in Indian Rupees (₹) and confirmed prior to registration.',
  },
  {
    id: 'report-guidance',
    category: 'Reports',
    title: 'Report Collection Guidance',
    shortDesc: 'Receiving digital or printed copies and scheduling a clinical walkthrough.',
    checklist: [
      'Expected report readiness for each modality is communicated clearly at your registration check-in.',
      'Digital copies and printed folders are released strictly to the patient or an authorised representative with the receipt.',
      'Compare new findings alongside your doctor—reference ranges alone do not replace clinical diagnosis.',
      'Optional in-centre physician report review appointments can be requested at the desk.',
    ],
    importantNote: 'Diagnostic reports should always be interpreted by a qualified medical practitioner.',
  },
];

export interface HealthArticle {
  slug: string;
  category: 'Blood Labs' | 'Imaging' | 'Cardiac Care' | 'Preventive Health';
  title: string;
  excerpt: string;
  readTime: string;
  publishedDate: string;
  image: string;
  sections: { heading: string; body: string }[];
}

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    slug: 'understanding-fasting-blood-tests',
    category: 'Blood Labs',
    title: 'Which Blood Tests Actually Require Fasting—and Why Water Still Matters',
    excerpt:
      'A practical patient guide to why certain lipid and glucose panels need an overnight pause from food while routine markers often do not.',
    readTime: '4 min read',
    publishedDate: 'October 2026',
    image: IMAGES.bloodLab,
    sections: [
      {
        heading: 'Why fasting affects specific readings',
        body: 'When you eat or drink caloric beverages, nutrients enter the bloodstream temporarily. For measurements like fasting blood glucose and triglycerides, a recent meal can elevate values and obscure your true baseline.',
      },
      {
        heading: 'Why plain water helps your blood draw',
        body: 'Staying mildly hydrated with plain water keeps veins fuller and makes venous sample collection smoother and more comfortable. Avoid black coffee, tea with milk, or flavoured drinks during a fasting window unless cleared by your doctor.',
      },
      {
        heading: 'Always confirm your exact test list',
        body: 'Tests such as Complete Blood Count (CBC), HbA1c, and many thyroid assays do not always require fasting. Confirming your requisition slip beforehand prevents unnecessary discomfort—especially for senior citizens or people managing diabetes.',
      },
    ],
  },
  {
    slug: 'ultrasound-vs-xray-differences',
    category: 'Imaging',
    title: 'Ultrasound vs. Digital X-Ray: How Doctors Decide Which Scan Fits Your Question',
    excerpt:
      'Both imaging suites sit side by side, yet sound waves and digital radiography look at very different tissues inside the body.',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    image: IMAGES.ultrasound,
    sections: [
      {
        heading: 'Sound waves for soft tissues and fluid',
        body: 'Ultrasound uses high-frequency acoustic waves with zero ionising radiation. It excels at visualising soft abdominal organs like the liver, gallbladder, kidneys, pelvic structures, thyroid tissue, and live blood flow via Colour Doppler.',
      },
      {
        heading: 'Digital radiography for bones and chest anatomy',
        body: 'Digital X-Ray provides crisp contrast between dense structures like bones and air-filled spaces like the lungs. It is widely used for chest evaluations, joint pain, spine alignment, and orthopaedic assessments.',
      },
      {
        heading: 'Complementary rather than competing tools',
        body: 'Physicians often combine targeted blood tests with either ultrasound or X-Ray—or both—depending on your symptoms and clinical examination.',
      },
    ],
  },
  {
    slug: 'preparing-for-first-tmt-stress-test',
    category: 'Cardiac Care',
    title: 'What to Expect During Your First Treadmill Stress Test (TMT)',
    excerpt:
      'Walking on a monitored clinical treadmill is straightforward once you know the footwear, meal timing, and stage-by-stage rhythm.',
    readTime: '4 min read',
    publishedDate: 'September 2026',
    image: IMAGES.tmt,
    sections: [
      {
        heading: 'Starting from a calm baseline',
        body: 'Before you take a single step, the cardiac team records your resting blood pressure and a baseline 12-lead ECG. This establishes your normal resting electrical pattern.',
      },
      {
        heading: 'Graded walking stages',
        body: 'The treadmill starts gently and increases speed and gentle incline every few minutes according to standard clinical protocols. Your heart rhythm and blood pressure are observed continuously throughout.',
      },
      {
        heading: 'Communication comes first',
        body: 'A TMT is never an endurance race. You are encouraged to tell the supervising clinician immediately if you feel breathless, fatigued, or uncomfortable, and the cool-down phase begins safely right away.',
      },
    ],
  },
  {
    slug: 'choosing-preventive-health-package-india',
    category: 'Preventive Health',
    title: 'How to Choose a Preventive Health Check-up Without Over-Testing',
    excerpt:
      'Matching your age, family history, and lifestyle to purposeful diagnostic packages in Indian Rupees rather than chasing the longest test count.',
    readTime: '5 min read',
    publishedDate: 'September 2026',
    image: IMAGES.reception,
    sections: [
      {
        heading: 'More tests do not automatically mean better insight',
        body: 'A strong preventive check-up focuses on clinically meaningful biomarkers—blood counts, glycaemic control, lipid balance, liver and kidney markers, thyroid health, and age-relevant cardiac or abdominal imaging.',
      },
      {
        heading: 'Aligning with your life stage',
        body: 'Younger adults may start with a crisp Basic Health Check-up, while adults over 35 or with family metabolic risk benefit from adding resting ECG, Ultrasound, or a Preventive Cardiac Panel.',
      },
      {
        heading: 'Closing the loop with physician review',
        body: 'Always pair your annual panel with a calm report discussion so borderline values translate into sustainable nutrition, sleep, or medical follow-up.',
      },
    ],
  },
];

export const GENERAL_FAQS: ServiceFAQ[] = [
  {
    question: 'Does submitting the online appointment form immediately confirm my time slot?',
    answer:
      'No. Submitting the form sends an appointment enquiry to our patient care desk. Our team contacts you by phone or message to confirm exact slot availability, preparation instructions, and tariff details.',
  },
  {
    question: 'Are all prices displayed in Indian Rupees (₹)?',
    answer:
      'Yes. All indicative tariffs across Blood Labs, Imaging, Cardiac Diagnostics, Health Packages, and Doctor Consultations are listed in Indian Rupees (INR / ₹). Final applicable charges are confirmed before testing begins.',
  },
  {
    question: 'Can I complete multiple tests like Blood Labs, Ultrasound, and ECG in a single visit?',
    answer:
      'Yes. Because all seven diagnostic categories operate under one roof at our Indiranagar centre, our desk sequences fasting blood draws, imaging, and cardiac tests smoothly in one coordinated visit.',
  },
  {
    question: 'Do I need a doctor’s prescription for diagnostic tests?',
    answer:
      'For preventive health packages and many routine blood tests, you may enquire directly. For diagnostic X-Rays, TMT stress tests, and all obstetric ultrasound scans, a valid physician referral is required.',
  },
  {
    question: 'What are the centre’s operating hours?',
    answer:
      'We are open Monday through Saturday from 6:30 AM to 8:30 PM, and on Sundays from 7:00 AM to 2:00 PM. Early morning slots are particularly convenient for fasting blood tests.',
  },
];
