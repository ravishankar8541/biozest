// Starter articles. Once seeded they are edited from Admin → Blogs.
const post = (slug: string, category: string, title: string, excerpt: string, body: string) =>
  ({ slug, category, title, excerpt, body: body.trim(), date: "28 December 2026", image: `/blog/${slug}.webp`, published: true });

export const defaultBlogs = [
  post("how-to-check-if-a-medicine-is-genuine", "Medicine Safety",
    "How to Check if Your Medicine Is Genuine",
    "A few minutes of checking the pack, label and bill can protect you from fake or badly handled medicines.",
`
You collect your prescription, glance at the name on the box and put it in your bag. Most people do exactly this. Yet a few extra minutes of checking can help you catch a fake, expired or badly handled medicine before it reaches the patient.

A counterfeit medicine may contain the wrong ingredient, the wrong amount, harmful impurities or nothing useful at all. No single check proves that a pack is genuine, but several checks together catch many problems.

## Why it matters

A medicine that does not work can be as dangerous as one that causes harm. The illness may progress while you believe you are being treated. This is especially serious with:

- Cancer medicines
- Antibiotics
- Insulin and other injections
- Transplant and heart medicines

## Check the outer pack

Start with the box before you open anything.

- The carton should be clean, firm and not re-glued.
- Tamper seals, if present, should be unbroken.
- Printing should be sharp, with no spelling mistakes or faded colours.
- The logo, colours and layout should match your previous packs.

A change in design is not proof of a fake, because manufacturers do update packaging. Ask before you use it.

## Read the label carefully

Check that these details are present and readable:

- Brand name and active ingredient
- Strength and dosage form
- Batch number
- Manufacturing date and expiry date
- Manufacturer's name, address and licence number
- Maximum retail price (MRP)

None of them should be scratched off, overwritten, blacked out or hidden under a sticker. The batch number and expiry date on the carton should match those on the vial, strip or syringe inside.

## Scan the QR code or barcode

Many medicine packs in India carry a QR code or barcode, and it is required for a list of widely sold brands. Scan it with your phone and compare the product name, batch number and expiry date with what is printed.

A successful scan is a helpful sign, not a guarantee. Codes can be copied, and not every genuine pack carries one.

## Inspect the medicine itself

- Tablets and capsules should not be broken, sticky, spotted or unevenly coloured.
- Injectable solutions should not contain particles or look cloudy unless the leaflet says they normally do.
- Vial caps and syringe seals should be intact.
- A freeze-dried powder should look as the leaflet describes it.

Never taste or use a medicine just to test it.

## Buy from a source you can trace

The best protection is to buy from a licensed pharmacy or authorised supplier.

- Ask for a proper bill with the drug licence number and GSTIN.
- Make sure the bill shows the batch number and expiry date.
- Be careful with prices that are far below what everyone else charges.
- Avoid sellers who do not ask for a prescription for prescription medicines.
- For cold-chain medicines, ask how the product is kept cold during delivery.

## If something looks wrong

1. Do not use the medicine.
2. Keep the pack, the remaining medicine and the bill.
3. Speak to your doctor or pharmacist.
4. Inform the manufacturer using the contact details on their official website.
5. Report it to your state drug control department.

If someone has already taken a suspect medicine and feels unwell, get medical help immediately and take the pack along.

## Frequently asked questions

### Can I identify a fake medicine just by looking at it?

Not always. Some counterfeits look very convincing. Visual checks reduce the risk, while laboratory testing is the only way to confirm the contents.

### Does a missing QR code mean the medicine is fake?

No. Not all medicines are required to carry one. Check the other label details and your source.

### Is it safe to order medicines online?

It can be, if the seller is licensed, asks for your prescription, gives a proper bill and tells you how temperature-sensitive products are shipped.
`),
  post("storing-temperature-sensitive-medicines", "Medicine Safety",
    "Storing Temperature-Sensitive Medicines at Home",
    "Injections, insulin and biologics can lose strength if they get too warm or freeze. Here is how to store them.",
`
We carefully choose where to keep food, yet medicines often end up on a windowsill, in a bathroom cabinet or in a hot car. Heat, freezing, moisture and sunlight can all reduce the strength of a medicine, and you usually cannot see the damage.

## What the storage label means

The pack and leaflet tell you what your medicine needs. Common instructions are:

- "Store at 2°C to 8°C": keep in a refrigerator, not in the freezer.
- "Store below 25°C" or "below 30°C": keep in a cool, dry place.
- "Protect from light": keep in the original carton.
- "Do not freeze": discard or ask a pharmacist if it has frozen.

If two instructions seem to differ, follow the leaflet and ask your pharmacist.

## Medicines that often need extra care

- Insulin
- Many biologics and biosimilars
- Several cancer injections
- Some hormone and fertility injections
- Vaccines
- Some eye drops and syrups after mixing

Not every injection needs a fridge. Check each product rather than assuming.

## Using your refrigerator correctly

- Keep medicines on a middle shelf, towards the centre.
- Avoid the door, where the temperature changes every time it opens.
- Keep them away from the back wall and freezer section, where they can freeze.
- Leave them in their carton and place the cartons in a clean, closed box.
- Keep them clearly separate from food and out of children's reach.

A small fridge thermometer is an inexpensive way to confirm that the temperature stays between 2°C and 8°C.

## During a power cut

Keep the refrigerator door closed as much as possible. For a long outage, move medicines to an insulated box with cool packs, with a cloth between the packs and the medicines. Note how long they were out of range and ask your pharmacist whether they can still be used.

## Hot weather

Indian summers often go well above 30°C. Do not leave medicines near a stove, on top of appliances, in direct sun or in a parked vehicle. A cupboard in the coolest room is usually better than the kitchen or bathroom.

## Travelling with medicines

- Carry them in your hand luggage, not in checked baggage.
- Use an insulated bag with cool packs for cold-chain medicines.
- Stop the medicine from touching frozen packs directly.
- Carry your prescription and the original packaging.
- Plan for delays by taking enough cooling for longer than the journey.

## Receiving a delivery

When a cold-chain medicine arrives, check that it is packed in an insulated container with cooling material. Move it to the fridge straight away. If the cool packs are warm or the product feels hot or frozen, contact the supplier before using it.

## Warning signs

Ask a pharmacist before using a medicine if:

- A clear solution has turned cloudy or discoloured.
- You see particles or clumps.
- Tablets have become soft, sticky or crumbly.
- The product was frozen or left out for many hours.
- The expiry date has passed.

A medicine can be damaged even when it looks normal, so report any storage accident honestly.

## Frequently asked questions

### Can I use a medicine that was left out overnight?

It depends on the product. Some have a permitted time at room temperature written in the leaflet. Check it or ask your pharmacist before using it.

### Should an injection be warmed before use?

Some leaflets advise letting it reach room temperature for a short time. Never heat it with hot water, a microwave or sunlight.

### How should I throw away old medicines and needles?

Keep used needles in a hard, closed container and ask your clinic or pharmacy how to hand them over. Do not leave them loose in household waste.
`),
  post("generic-vs-branded-medicines", "Affordability",
    "Generic vs Branded Medicines: What Is the Difference?",
    "Why two medicines with the same salt can have very different prices, and what to ask before switching.",
`
You see two medicines with the same salt and the same strength, but one costs far more than the other. It is natural to ask whether the expensive one works better. The answer is that price alone does not tell you about quality.

## The molecule and the brand

The active ingredient, also called the salt or molecule, is the part of the medicine that treats the condition. A brand name is the name a company gives to its own product. Many companies can make the same molecule under different names.

A generic medicine is commonly sold under the name of the molecule or at a lower price. In India, many low-cost medicines also carry brand names, and these are often called branded generics.

## What should match

Two products are comparable only if these are the same:

- Active ingredient or combination of ingredients
- Strength
- Dosage form, such as tablet, capsule, gel or injection
- Release type, such as regular or sustained release
- Route of administration

A tablet marked SR or XR releases the medicine slowly. It is not interchangeable with a regular tablet unless your doctor says so.

## Why prices differ

Several things affect what you pay:

- Research and development costs
- Clinical studies
- Marketing and brand reputation
- Packaging and delivery devices
- Cold-chain storage and transport
- Number of companies selling the molecule
- Distributor and retailer margins

When several companies sell the same molecule, competition usually brings prices down.

## Price control in India

The National Pharmaceutical Pricing Authority sets ceiling prices for medicines on the essential list. Many medicines are outside price control, so their MRP can vary widely between companies. Pharmacies must not charge more than the printed MRP, but they may offer a discount.

Government Jan Aushadhi stores also sell many generic medicines at lower prices.

## Biologics and biosimilars

Biologics are complex medicines made using living cells. A biosimilar is highly similar to an existing biologic, but it is not an exact copy in the way a simple chemical generic is. Switching between them should be decided by your treating doctor.

## When to be extra careful before switching

Ask your doctor first for medicines where small differences can matter:

- Epilepsy medicines
- Thyroid hormone
- Blood thinners
- Transplant medicines
- Some heart rhythm medicines
- Cancer treatments and biologics

## Checklist before you compare

1. Is the salt exactly the same?
2. Is the strength the same?
3. Is the form and release type the same?
4. Is the number of units in the pack the same?
5. Is the maker and supplier licensed?
6. Has your doctor or pharmacist agreed to the change?

Compare the price per tablet or per vial, not just the price of the box.

## How to talk to your doctor

It is completely reasonable to say that cost is a problem. Ask whether a lower-priced option is suitable for you. Do not stop a medicine or reduce the dose on your own to save money.

## Frequently asked questions

### Are cheaper medicines of poor quality?

Not necessarily. Approved medicines from licensed manufacturers must meet the required standards. Buy from a trustworthy, licensed source.

### Why does my medicine look different after switching?

Colour, shape and packaging can differ between companies even when the active ingredient is the same.

### Can a pharmacist change my brand?

Discuss any substitution with your doctor, and confirm that the salt, strength and form are the same.
`),
  post("patient-assistance-programmes", "Affordability",
    "Patient Assistance Programmes: Lowering the Cost of Long Treatment",
    "Some manufacturers offer schemes that reduce the cost of costly therapies. Learn what to ask and keep ready.",
`
Treatment for cancer, autoimmune disease and other long-term conditions can continue for months or years. The cost of each dose adds up quickly. Patient assistance programmes are one way some manufacturers and organisations try to reduce that burden.

## What is a patient assistance programme?

It is a scheme that lowers what an eligible patient pays for a particular medicine. Common types include:

- Free doses after a set number of purchased doses
- A discounted price for enrolled patients
- A fixed number of cycles at reduced overall cost
- Support with tests or counselling linked to the treatment

A programme usually applies to one brand. It does not automatically cover other brands of the same molecule.

## Who may qualify

Each programme sets its own rules. These may depend on:

- The medicine and dose
- Your diagnosis
- A valid prescription from a specialist
- Where the earlier doses were bought
- Household income, in some schemes

Availability is not guaranteed, and terms can change or a programme can close.

## Documents to keep ready

- Current prescription with the dose and schedule
- Diagnosis reports, such as biopsy or blood test results
- Photo identity and address proof
- Original purchase bills
- Empty vials or packs, if the programme asks for them
- Income proof, where required

Keep copies of everything you submit, along with the date you submitted it.

## How enrolment usually works

1. Ask your doctor or supplier whether a scheme exists for your medicine.
2. Read the current terms before buying the first dose.
3. Fill in the form and attach your documents.
4. Wait for approval and note your enrolment number.
5. Submit bills for each dose as instructed.
6. Claim the free or discounted dose within the allowed time.

Missing a deadline or buying from a non-approved source can make a claim ineligible, so ask about this at the start.

## Questions to ask before you start

- Which doses are free or discounted?
- What happens if the doctor changes the dose or stops the medicine?
- How long does approval take?
- How will the free dose be delivered and kept cold?
- Is there any enrolment fee?

## Other sources of help

Depending on your situation, you may also find support through health insurance, Ayushman Bharat PM-JAY or state health schemes, your employer, the hospital's social worker and registered charitable trusts. Ask the hospital help desk which of these apply to you.

## Stay safe from fraud

Be careful with anyone who asks for an advance payment to guarantee enrolment, or asks for your bank password or OTP. Confirm the scheme with the manufacturer, your doctor or a supplier you trust.

## Next step

Before buying your first dose, ask our team whether a programme is available for your medicine and which documents you will need.

## Frequently asked questions

### Is every medicine covered?

No. Only some medicines have a programme, and terms differ between companies.

### Can I join after I have already started treatment?

Some programmes allow it and some do not. Keep all your bills and ask as early as possible.

### Should I change medicines just to get a scheme?

Only your doctor should decide which medicine is right for you. A scheme should support the treatment, not choose it.
`),
  post("preparing-for-chemotherapy", "Cancer Care",
    "Preparing for Chemotherapy: A Simple Checklist",
    "What to ask your oncologist, what to arrange at home, and which symptoms need urgent attention.",
`
Hearing that you need chemotherapy can feel overwhelming. Knowing what happens, what to ask and what to arrange can make the first cycle much less stressful.

Chemotherapy uses medicines to destroy or slow fast-growing cancer cells. Because some healthy cells also grow quickly, it can cause side effects. Your plan depends on the type and stage of cancer and your general health, so your experience may differ from someone else's.

## How treatment is given

- Through a drip into a vein
- As tablets or capsules taken at home
- As an injection under the skin or into a muscle
- Directly into a particular part of the body in some cases

It is usually given in cycles, with a treatment period followed by a rest period so that the body can recover.

## Questions to ask your oncologist

- What is the goal of this treatment?
- Which medicines will I receive and how often?
- How long will each visit take?
- Which side effects are likely and which are urgent?
- Which current medicines, supplements or herbal products should I stop?
- Will treatment affect fertility?
- Whom do I call at night or on holidays?

Write the answers down, or take a family member who can.

## Before your first cycle

- Complete the blood tests and scans you were advised.
- Ask about a dental check-up.
- Tell your doctor about any infection, pregnancy or other illness.
- Discuss vaccinations.
- Arrange transport and help at home.
- Check costs, insurance approval and assistance programmes.

Keep all reports, prescriptions and a medicine list in one folder.

## What to carry on treatment day

- Your folder and identity proof
- Comfortable, loose clothing
- Water and light snacks, if your centre allows them
- A shawl or light blanket
- A phone charger and something to read

## Eating and drinking

Eat small, frequent meals if you feel sick. Choose freshly cooked food, wash fruit well and avoid raw or undercooked items. Drink fluids as advised. Protein from dal, curd, paneer, eggs or lean meat can help recovery, but ask your doctor or dietitian about any restrictions.

## Preventing infection

Chemotherapy can lower white blood cells.

- Wash your hands often.
- Stay away from people with fever or cough.
- Use a soft toothbrush.
- Care for cuts promptly.

## Common side effects

Tiredness, nausea, hair loss, mouth sores, constipation or diarrhoea, and changes in taste are common. Many can be prevented or treated, so tell your care team early instead of waiting for the next visit.

## Get help immediately if you have

- Fever or chills
- Breathlessness or chest pain
- Unusual bleeding or bruising
- Vomiting or diarrhoea that does not stop
- Swelling, pain or redness where the drip was given
- Confusion, fainting or severe weakness

Do not take a fever medicine and wait without speaking to your care team, because fever can be a sign of serious infection.

## Looking after your mind

Feeling worried, angry or low is common. Talk to your family, ask about counselling and consider a patient support group. Caregivers need rest and support too.

## Frequently asked questions

### Will I definitely lose my hair?

No. It depends on the medicines used. Ask your oncologist what to expect.

### Can I keep working?

Many people continue with adjustments. It depends on the treatment, your energy and your infection risk.

### Can I take home remedies or supplements?

Ask first. Some can interfere with treatment or affect the liver and blood clotting.
`),
  post("understanding-osteoporosis", "Bone Health",
    "Osteoporosis: Protecting Your Bones as You Age",
    "Osteoporosis often has no symptoms until a bone breaks. Know the risks, the test and the treatment options.",
`
Bones are living tissue that is constantly broken down and rebuilt. In osteoporosis, more bone is lost than replaced, so bones become thin and fragile. It often causes no symptoms until a minor fall, a sudden bend or even a cough leads to a fracture.

The hip, spine and wrist are most often affected. A hip fracture in particular can take away a person's independence, which is why early attention matters.

## Who is at higher risk

- Women after menopause
- Men and women over 65
- People with a parent who broke a hip
- People with a low body weight
- People on long-term steroid medicines
- Smokers and heavy drinkers
- People who are inactive
- People with thyroid, kidney, liver or digestive conditions or rheumatoid arthritis

Some hormone treatments for breast and prostate cancer also reduce bone density.

## Possible warning signs

- A fracture from a minor fall
- Loss of height over the years
- A stooped posture
- Sudden or lasting back pain

These can have other causes, so see a doctor rather than guessing.

## How it is diagnosed

A DEXA scan measures bone mineral density. It is quick and painless. The result is given as a T-score:

- -1 or higher is considered normal.
- Between -1 and -2.5 suggests low bone mass, also called osteopenia.
- -2.5 or lower indicates osteoporosis.

Your doctor may also check calcium, vitamin D, kidney function and thyroid levels.

## Food for stronger bones

- Milk, curd and paneer
- Ragi and sesame seeds
- Green leafy vegetables
- Dals, beans and soya
- Eggs and fish

Sunlight helps the body make vitamin D. Many people still need a supplement, but take the dose your doctor advises rather than more.

## Exercise

Walking, climbing stairs and light strength training help maintain bone and muscle. Balance exercises reduce the chance of falling. If you already have a fracture or severe osteoporosis, ask a physiotherapist which movements are safe.

## Preventing falls at home

- Keep floors dry and clear of loose wires.
- Use non-slip mats and grab bars in the bathroom.
- Light the path to the toilet at night.
- Wear well-fitting footwear.
- Get your eyesight checked.

## Treatment options

Depending on your risk, your doctor may prescribe:

- Bisphosphonate tablets or injections
- Denosumab injection, usually once every six months
- Teriparatide, which helps build new bone

Each has its own precautions. Do not stop or delay denosumab without medical advice, because bone loss can return quickly and spine fractures can occur. Follow-up treatment is usually planned before stopping it.

## When to see a doctor

Speak to a doctor if you have broken a bone after a minor fall, are on long-term steroids, have gone through early menopause or have several of the risk factors above.

## Frequently asked questions

### Is osteoporosis only a women's problem?

No. It is more common in women, but men get it too, especially with age or certain medicines.

### Can it be reversed?

Treatment can improve bone density and lower fracture risk. Long-term follow-up is usually needed.

### Are calcium tablets enough on their own?

Often not for diagnosed osteoporosis. Calcium and vitamin D support treatment but may not replace it.
`),
];
