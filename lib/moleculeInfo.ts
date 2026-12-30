// Built-in general information for the molecules in the catalogue, keyed by slugify(molecule name).
// Anything written in the admin (Molecules) replaces the text here, field by field.
export type MoleculeText = {
  overview: string; uses: string; administration: string;
  sideEffects: string; warnings: string; precautions: string;
};

const info = (overview: string, uses: string, administration: string, sideEffects: string, warnings: string, precautions: string): MoleculeText =>
  ({ overview, uses, administration, sideEffects, warnings, precautions });

const carbapenemNote = "Carbapenems can sharply lower valproate levels and raise the risk of seizures. Tell your doctor if you take valproic acid or have a history of seizures.";
const antibioticCare = "Share any allergy to penicillins, cephalosporins or carbapenems and any kidney disease. Complete the prescribed course; antibiotics do not treat viral infections.";

export const moleculeInfo: Record<string, MoleculeText> = {
  "ferric-carboxymaltose": info(
    "Ferric carboxymaltose is an intravenous iron preparation that replaces iron stores quickly.",
    "Iron deficiency and iron deficiency anaemia when oral iron does not work, cannot be tolerated or a faster correction is needed.",
    "Given as an intravenous injection or infusion by a healthcare professional. The dose depends on body weight and haemoglobin.",
    "Nausea, headache, dizziness, flushing, injection site reactions and low blood phosphate.",
    "Serious allergic reactions can occur, so patients are observed for at least 30 minutes after the dose. Leakage outside the vein can stain the skin.",
    "Not for anaemia that is not caused by iron deficiency. Phosphate levels should be checked if repeated doses are given."),
  "glutathione-vitamin-c": info(
    "Glutathione is an antioxidant made naturally by the body. Vitamin C is also an antioxidant.",
    "Used as antioxidant support. Injectable glutathione is not an approved treatment for skin lightening, and evidence for that use is limited.",
    "Only under medical supervision, after the doctor has decided it is appropriate.",
    "Injection site pain, rash, stomach upset and, rarely, serious allergic reactions.",
    "Injectable use for cosmetic skin whitening has been linked with safety concerns, including effects on the liver, kidneys and skin.",
    "Tell your doctor about asthma, kidney stones, G6PD deficiency, liver or kidney disease, pregnancy or breastfeeding."),
  "chorionic-gonadotrophin": info(
    "Human chorionic gonadotrophin (hCG) is a hormone that acts like luteinising hormone on the ovaries and testes.",
    "Triggering ovulation and IVF support in women; hypogonadotropic hypogonadism in men; undescended testes in selected boys.",
    "Given as a subcutaneous or intramuscular injection on the schedule set by a fertility specialist or endocrinologist.",
    "Injection site pain, headache, tiredness, mood changes, breast tenderness and fluid retention.",
    "Can cause ovarian hyperstimulation syndrome and multiple pregnancy. Seek care for abdominal swelling, severe pain or breathlessness. It is not a weight loss medicine.",
    "Not for people with hormone dependent tumours, early puberty or active blood clots."),
  "ertapenem": info(
    "Ertapenem is a carbapenem antibiotic usually given once a day.",
    "Complicated abdominal, skin, urinary and pelvic infections, community acquired pneumonia and prevention of infection after colorectal surgery.",
    "Intravenous infusion or intramuscular injection, prepared and given by a healthcare professional.",
    "Diarrhoea, nausea, headache and vein irritation.",
    carbapenemNote, antibioticCare),
  "meropenem": info(
    "Meropenem is a broad spectrum carbapenem antibiotic.",
    "Severe bacterial infections such as meningitis, hospital pneumonia, complicated abdominal, urinary and skin infections.",
    "Intravenous injection or infusion in a hospital or under medical supervision.",
    "Diarrhoea, nausea, rash, headache and injection site inflammation.",
    carbapenemNote, antibioticCare),
  "doripenem": info(
    "Doripenem is a carbapenem antibiotic.",
    "Complicated abdominal infections and complicated urinary tract infections, including kidney infection.",
    "Intravenous infusion by a healthcare professional.",
    "Headache, nausea, diarrhoea, rash and vein irritation.",
    "Not approved for ventilator associated pneumonia. " + carbapenemNote, antibioticCare),
  "ceftazidime-avibactam": info(
    "A cephalosporin antibiotic (ceftazidime) combined with a beta-lactamase inhibitor (avibactam) that protects it from many resistant bacteria.",
    "Complicated abdominal and urinary tract infections and hospital acquired or ventilator associated pneumonia caused by susceptible bacteria.",
    "Intravenous infusion in hospital. The dose is adjusted to kidney function.",
    "Nausea, diarrhoea, fever, headache and changes in liver tests.",
    "Confusion or seizures can occur if the dose is not reduced in kidney impairment.", antibioticCare),
  "colistimethate-sodium": info(
    "Colistimethate sodium is converted in the body to colistin, a polymyxin antibiotic.",
    "Serious infections caused by multidrug resistant Gram negative bacteria when other options are limited.",
    "Intravenous, or inhaled where the product allows, strictly under specialist supervision.",
    "Kidney injury, tingling, numbness, dizziness and muscle weakness.",
    "Can damage the kidneys and nerves and may cause breathing difficulty. Kidney function must be monitored.",
    "Tell your doctor about kidney disease, myasthenia gravis, porphyria and all other medicines."),
  "tigecycline": info(
    "Tigecycline is a glycylcycline antibiotic related to tetracyclines.",
    "Complicated skin and abdominal infections when other antibiotics are not suitable.",
    "Intravenous infusion, usually twice a day, in hospital.",
    "Nausea, vomiting, diarrhoea, raised liver enzymes and pancreatitis.",
    "A higher risk of death has been seen compared with other antibiotics, so it is reserved for situations where alternatives are not suitable.",
    "Generally avoided in pregnancy and in children under 8 years. Liver function and clotting should be monitored."),
  "tenofovir-alafenamide": info(
    "Tenofovir alafenamide is an antiviral medicine that stops the hepatitis B virus from multiplying.",
    "Chronic hepatitis B, and HIV infection as part of a combination regimen.",
    "Taken by mouth once a day with food, at the same time each day.",
    "Headache, nausea, tiredness, abdominal pain and cough.",
    "Stopping it can cause a severe flare of hepatitis B. Do not stop without your doctor's advice.",
    "An HIV test is needed before starting, as this medicine alone must not be used to treat HIV. Kidney function should be checked."),
  "artesunate": info(
    "Artesunate is a fast acting artemisinin medicine for malaria.",
    "Initial treatment of severe malaria in adults and children.",
    "Intravenous or intramuscular injection in hospital, followed by a full course of oral combination therapy.",
    "Dizziness, nausea, low blood counts and changes in liver tests.",
    "Delayed breakdown of red cells can occur weeks after treatment, so blood counts need follow up.",
    "Report any previous allergy to artemisinin medicines and any new tiredness, dark urine or yellow eyes."),
  "ibrutinib": info(
    "Ibrutinib is a targeted cancer medicine that blocks Bruton's tyrosine kinase (BTK).",
    "Chronic lymphocytic leukaemia, Waldenström's macroglobulinaemia, certain B-cell lymphomas and chronic graft versus host disease.",
    "Swallowed whole with water once a day, as prescribed by an oncologist.",
    "Diarrhoea, bruising, muscle pain, tiredness, rash and infections.",
    "Risk of bleeding, serious infection, irregular heartbeat and high blood pressure.",
    "Avoid grapefruit and Seville oranges. Tell your doctor about blood thinners, heart or liver disease and planned surgery."),
  "acalabrutinib": info(
    "Acalabrutinib is a second generation BTK inhibitor, a targeted cancer medicine.",
    "Chronic lymphocytic leukaemia, small lymphocytic lymphoma and mantle cell lymphoma.",
    "Taken by mouth, usually twice a day, as prescribed by an oncologist.",
    "Headache, diarrhoea, muscle pain, bruising and tiredness.",
    "Risk of bleeding, serious infection, low blood counts and irregular heartbeat.",
    "Check all other medicines with your doctor, including antacids and acid reducers, which can affect some forms."),
  "azacitidine": info(
    "Azacitidine is a hypomethylating anticancer medicine.",
    "Myelodysplastic syndromes and acute myeloid leukaemia. Oral tablets are used mainly as maintenance therapy in AML.",
    "Injection or tablets on a cycle set by a haematologist. Oral and injectable forms are not interchangeable.",
    "Nausea, vomiting, diarrhoea, constipation, tiredness and low blood counts.",
    "Low blood counts raise the risk of infection and bleeding.",
    "Regular blood tests are needed. Not for use in pregnancy; effective contraception is required."),
  "sunitinib": info(
    "Sunitinib blocks signals that help tumour cells grow and form new blood vessels. This can slow tumour growth.",
    "Doctors may prescribe sunitinib for certain kidney cancers, pancreatic neuroendocrine tumours and gastrointestinal stromal tumours (GIST). For GIST, it is an option when imatinib has stopped working or cannot be tolerated.",
    "Swallow the capsule whole, with or without food. Some treatment plans include breaks and others are continuous. Follow the calendar your oncology team gives you.",
    "Diarrhoea, changes in taste, tiredness and sore hands or feet can occur. Tell your care team if symptoms interfere with eating, walking or daily activities.",
    "Sunitinib can cause severe liver injury. Contact your doctor immediately for yellowing of the skin or eyes, dark urine or pain in the upper right abdomen.",
    "Your team will monitor liver function and blood pressure. Tell them about planned surgery or dental procedures and review your medicines with them before starting treatment."),
  "palbociclib": info(
    "Cells use proteins called CDK4 and CDK6 to move through the stages of cell division. Palbociclib blocks these proteins, which can slow the growth of breast cancer cells.",
    "Palbociclib is used with hormone therapy for certain advanced or metastatic breast cancers that are hormone receptor positive and HER2 negative. Your oncology team uses tumour test results to decide whether it is suitable.",
    "Follow the treatment calendar from your oncology team, including planned breaks. Take capsules with food. Tablets may be taken with or without food. Swallow the medicine whole. If you miss a dose or vomit after taking it, skip that dose and resume at the next scheduled time.",
    "Palbociclib can lower white blood cell counts, making infections more likely. Other possible effects include tiredness, nausea, mouth sores and thinning hair.",
    "Contact your oncology team immediately for fever, chills, a new or worsening cough or difficulty breathing. These symptoms can indicate infection or inflammation in the lungs.",
    "Blood tests help your team check whether your blood cell counts have recovered before continuing treatment. Avoid grapefruit and grapefruit juice. Review all medicines and supplements with your pharmacist for interactions."),

  "olaparib": info(
    "Olaparib is a PARP inhibitor that stops some cancer cells from repairing their DNA.",
    "Certain ovarian, breast, pancreatic and prostate cancers, often where a BRCA or related gene change is present.",
    "Tablets swallowed whole, usually twice a day, under an oncologist.",
    "Nausea, tiredness, anaemia, vomiting, diarrhoea and loss of appetite.",
    "Rare but serious bone marrow disorders and lung inflammation have been reported.",
    "Blood counts must be monitored. Avoid grapefruit, and use effective contraception."),
  "rucaparib": info(
    "Rucaparib is a PARP inhibitor, a targeted anticancer medicine.",
    "Certain ovarian cancers and BRCA mutated prostate cancer.",
    "Taken by mouth, usually twice a day, as prescribed by an oncologist.",
    "Nausea, tiredness, anaemia, raised liver enzymes and taste changes.",
    "Rare but serious bone marrow disorders have been reported.",
    "Regular blood tests are needed. Protect the skin from sunlight and use effective contraception."),
  "carboplatin": info(
    "Carboplatin is a platinum based chemotherapy medicine.",
    "Ovarian and lung cancer, and other solid tumours as part of combination regimens.",
    "Intravenous infusion in an oncology setting. The dose is calculated from kidney function.",
    "Low blood counts, nausea, vomiting, tiredness and changes in kidney function or hearing.",
    "Bone marrow suppression and allergic reactions, including anaphylaxis, can occur.",
    "Blood counts and kidney function are checked before each cycle. Not for use in pregnancy."),
  "paclitaxel": info(
    "Paclitaxel is a taxane chemotherapy medicine that stops cancer cells from dividing.",
    "Breast, ovarian and lung cancer and Kaposi's sarcoma.",
    "Intravenous infusion in hospital, after medicines to prevent allergic reactions.",
    "Hair loss, numbness or tingling, muscle and joint pain, nausea and low blood counts.",
    "Severe allergic reactions and serious low white cell counts can occur.",
    "Tell your doctor about liver disease, existing nerve damage and all other medicines."),
  "gemcitabine": info(
    "Gemcitabine is an antimetabolite chemotherapy medicine.",
    "Pancreatic, lung, breast, ovarian and bladder cancer.",
    "Intravenous infusion on a cycle set by an oncologist.",
    "Nausea, fever, rash, swelling, low blood counts and raised liver enzymes.",
    "Lung, liver or kidney toxicity can occur and needs prompt attention.",
    "Blood counts are checked before each dose. Not for use in pregnancy."),
  "denosumab": info(
    "Denosumab is a monoclonal antibody that slows bone breakdown.",
    "The 60 mg strength is used for osteoporosis and bone loss. A different 120 mg strength is used for bone complications of cancer.",
    "Injection under the skin by a healthcare professional. For osteoporosis, usually once every 6 months.",
    "Back and limb pain, skin infections and low blood calcium.",
    "Do not stop or delay doses without medical advice, as spinal fractures can follow. Jaw bone damage is a rare risk.",
    "Calcium and vitamin D levels must be adequate. Extra care in kidney disease. Not for use in pregnancy."),
  "adalimumab": info(
    "Adalimumab is a monoclonal antibody that blocks tumour necrosis factor (TNF), a driver of inflammation.",
    "Rheumatoid and psoriatic arthritis, ankylosing spondylitis, psoriasis, Crohn's disease, ulcerative colitis and uveitis.",
    "Injection under the skin, commonly every other week, as directed by a specialist.",
    "Injection site reactions, respiratory infections, headache and rash.",
    "Raises the risk of serious infections, including tuberculosis, and of some cancers.",
    "Tuberculosis and hepatitis B screening is needed first. Avoid live vaccines."),
  "teriparatide": info(
    "Teriparatide is a form of parathyroid hormone that builds new bone.",
    "Severe osteoporosis in people at high risk of fracture.",
    "Once daily injection under the skin. The total duration of treatment is usually limited to 2 years.",
    "Leg cramps, nausea, headache and dizziness.",
    "Dizziness can occur after the first few doses, so inject where you can sit or lie down.",
    "Not for people with high blood calcium, bone cancer, Paget's disease or previous radiation to bone."),
  "plerixafor": info(
    "Plerixafor releases blood stem cells from the bone marrow into the bloodstream.",
    "Collecting stem cells for autologous transplant in lymphoma and multiple myeloma, together with G-CSF.",
    "Injection under the skin in a transplant centre, timed before stem cell collection.",
    "Diarrhoea, nausea, injection site reactions, tiredness and headache.",
    "Spleen rupture is a rare risk; report pain in the upper left abdomen or shoulder.",
    "Tell your doctor about kidney disease. Not for use in pregnancy."),
  "dydrogesterone": info(
    "Dydrogesterone is an oral progestogen similar to the natural hormone progesterone.",
    "Luteal phase support in fertility treatment, threatened or recurrent miscarriage, irregular periods and endometriosis.",
    "Taken by mouth on the days and dose set by your gynaecologist.",
    "Headache, nausea, breast tenderness and irregular bleeding.",
    "Report unusual vaginal bleeding, severe headache, yellow eyes or signs of a blood clot.",
    "Tell your doctor about liver disease, progestogen sensitive tumours and all other medicines."),
  "diclofenac-diethylamine": info(
    "Diclofenac diethylamine is a non steroidal anti-inflammatory medicine (NSAID) applied to the skin.",
    "Local pain and swelling from sprains, strains, sports injuries and joint conditions.",
    "Apply a thin layer to the affected area and rub in gently, as often as your prescriber advises. Wash your hands afterwards.",
    "Redness, itching, dryness or rash where applied.",
    "Do not apply to broken skin, eyes or mouth. Avoid in the last three months of pregnancy.",
    "Ask your doctor first if you are allergic to aspirin or NSAIDs, or have stomach ulcer or kidney disease."),
};
