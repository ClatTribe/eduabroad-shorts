"""Writes the MBBS (Thu), Scholarship (Sat) and Parents' MBBS (Sun) posts for 10 Dec 2026 to 31 Jan 2027,
moves the posts they replace, and updates calendar/posts. Run from the repo root."""
import json, os, shutil, sys

REPO = sys.argv[1]
os.chdir(REPO)

SRC = "NMC (Foreign Medical Graduate Licentiate) Regulations 2021, nmc.org.in, checked 2 Dec 2026"
FAQ = "NMC FAQ on FMGL, 08 June 2026 (Q12), nmc.org.in, checked 2 Dec 2026"
DRAFT = "NMC Draft FMGL (Amendment) Regulations 2026, Gazette 17 Nov 2026, nmc.org.in, checked 2 Dec 2026"
ADV = "NMC Advisory dated 05 Nov 2026 on verifying medical colleges, nmc.org.in, checked 2 Dec 2026"
EXAM = "NMC FMGL Regulations 2021 clause 4(d); NMC notice 13 July 2023 deferring NExT; checked 2 Dec 2026"
OWNER = "Owner, 2 Dec 2026"

def F(fact, text, source):
    return {"fact": fact, "text": text, "source": source}

C54 = F("course-54-months", "The foreign MBBS course must be at least 54 months long (NMC FMGL 2021, 4(a)(i)).", SRC)
I12 = F("internship-12-months-abroad", "A 12-month internship at the same foreign university is required (NMC FMGL 2021, 4(a)(ii)).", SRC)
ENG = F("english-medium", "The degree must be taught in English (NMC FMGL 2021, 4(a)(iii)).", SRC)
SUBJ = F("mandatory-subjects", "The course must cover the mandatory subjects in Schedule I of NMC FMGL 2021.", SRC)
REG = F("registration-in-country", "Registration with the regulator in the country of study is required; NMC published a draft amendment to this rule in November 2026 (proposed change).", DRAFT)
Y10 = F("ten-years", "The foreign medical course must be completed within 10 years from joining.", FAQ)
IN12 = F("internship-12-months-india", "A supervised internship in India of at least 12 months is required after applying to NMC (NMC FMGL 2021, 4(c)).", SRC)
EXM = F("licensing-exam", "A foreign medical graduate must clear the licensing exam NMC mandates (NExT or other mandated test).", EXAM)
ADVF = F("nmc-advisory-verify", "NMC advisory, November 2026: verify approval before admission or payment, do not rely only on ads, do not pay agents or personal accounts, beware extraordinary claims, report fakes.", ADV)
COUNTRIES = {"text": "EduAbroad offers MBBS in 6 countries: Kyrgyzstan, Georgia, Italy, Uzbekistan, Germany and Kazakhstan.", "source": OWNER}
CHECKED = "Based on NMC rules at nmc.org.in"

def pt(title, detail, tip=None):
    d = {"title": title, "detail": detail}
    if tip: d["tip"] = tip
    return d

def mbbs(date, variant, kicker, title, subtitle, points, closing, caption, claims):
    return {"date": date, "content": {"type": "mbbs", "variant": variant, "kicker": kicker, "title": title, "subtitle": subtitle,
            "points": points, "closing": closing, "checkedLine": CHECKED}, "caption": caption, "claims": claims}

TAGS_S = "#MBBSAbroad #MedicalStudents #NEETAspirants #StudyAbroad #EduAbroad"
TAGS_P = "#MBBSAbroad #IndianParents #FutureDoctor #StudyAbroad #EduAbroad"
CTA = "\n\nQuestions about MBBS abroad? DM us or tap the link in bio.\n👉 app.goeduabroad.com\n\n"
NOTE = "Source: NMC rules at nmc.org.in. Rules can change, so always check the latest NMC notice before you apply."

posts = {}

# ---------------- Thursdays: MBBS Abroad (students)
posts["2026-12-10"] = mbbs("2026-12-10", "students", "Before you choose", "5 rules to check\nbefore MBBS abroad",
    "Want to practise in India later? Your foreign degree must meet these NMC conditions.",
    [pt("At least 54 months", "The MBBS course itself must run for at least 54 months. Ask for the official course plan."),
     pt("12-month internship there", "You must do at least 12 months of internship at the same foreign university."),
     pt("Taught in English", "NMC needs the medium of instruction to be English. Get it confirmed in writing."),
     pt("All NMC subjects", "The course must cover the subjects NMC lists as mandatory. Match the syllabus first."),
     pt("Registration there", "You must be able to register as a doctor in that country.", "NMC has proposed a change to this rule. Check the latest.")],
    "Check first, then apply.",
    "MBBS abroad? Check these 5 rules before you pick a university 🩺\n\nIf you want to practise in India after an MBBS abroad, the course has to meet NMC's conditions:\n\n1. Course of at least 54 months\n2. 12-month internship at the same university\n3. Taught in English\n4. All NMC mandatory subjects\n5. Registration as a doctor in that country (NMC has proposed a change to this rule, we'll keep you posted)\n\nSave this and share it with a friend who is planning MBBS abroad." + CTA + NOTE + "\n\n" + TAGS_S,
    [C54, I12, ENG, SUBJ, REG])

posts["2026-12-17"] = mbbs("2026-12-17", "students", "Plan your timeline", "Finish MBBS abroad\nwithin 10 years",
    "NMC says the foreign medical course must be completed within 10 years of joining.",
    [pt("Counted from joining", "The 10 years are counted from the date you join the course, not from your final year."),
     pt("Repeats use up time", "Repeating a year eats into the same 10 years. Aim to clear every exam on time."),
     pt("Know your buffer", "Ask how long the course and internship take, so you know how much spare time you have.")],
    "Plan your years early.",
    "The 10-year rule every MBBS abroad student should know ⏳\n\nNMC says the foreign medical course must be completed within 10 years from the date of joining.\n\nSo plan your timeline from day one, and treat every exam as important.\n\nShare this with someone starting MBBS abroad this year." + CTA + NOTE + "\n\n" + TAGS_S,
    [Y10])

posts["2026-12-24"] = mbbs("2026-12-24", "students", "The road home", "From MBBS abroad\nto practising in India",
    "The NMC path every foreign medical graduate follows, step by step.",
    [pt("Degree and internship", "Finish the course and the 12-month internship at your university abroad."),
     pt("Register there", "Register as a doctor in that country.", "NMC has a draft change to this rule. Check the latest."),
     pt("12 months in India", "Apply to NMC and do a supervised internship in India for at least 12 months."),
     pt("Clear the licensing exam", "Pass the licensing exam NMC requires. Then you can apply for permanent registration.")],
    "Know the full road first.",
    "From MBBS abroad to practising in India: the 4 steps 🇮🇳\n\n1. Finish the degree and the 12-month internship abroad\n2. Register as a doctor in that country (NMC has proposed a change to this rule)\n3. Do a supervised internship in India of at least 12 months\n4. Clear the licensing exam NMC requires\n\nKnow the whole road before you start the journey." + CTA + NOTE + "\n\n" + TAGS_S,
    [I12, REG, IN12, EXM])

posts["2026-12-31"] = mbbs("2026-12-31", "students", "Before you pay", "5 checks before\nyou pay any fee",
    "From NMC's November 2026 advisory to students and parents.",
    [pt("Verify the college", "Check the college's approval with the official regulator, not just its brochure."),
     pt("Ads are not proof", "Websites, social media posts and glossy brochures do not prove approval."),
     pt("Pay the right account", "Never pay admission fees into an agent's or anyone's personal bank account."),
     pt("Too good to be true?", "Be careful with extraordinary promises about seats, hospitals or training."),
     pt("Report fakes", "Report a suspected fake college or offer to NMC, and keep every receipt.")],
    "Verify first, pay later.",
    "5 checks before you pay any MBBS admission fee 🔍\n\nNMC's November 2026 advisory asks students and parents to verify a college before admission or payment:\n\n1. Check approval with the official regulator\n2. Ads and brochures are not proof\n3. Never pay into personal bank accounts\n4. Be careful of promises that sound too good\n5. Report suspected fakes to NMC\n\nWe'll always show you official documents. Ask for them from anyone you deal with." + CTA + NOTE + "\n\n" + TAGS_S,
    [ADVF, {"text": "NMC advisory dated November 2026 (05 Nov 2026)", "source": ADV}])

posts["2027-01-07"] = mbbs("2027-01-07", "students", "Our MBBS countries", "6 countries,\none checklist",
    "We help with MBBS in Kyrgyzstan, Georgia, Italy, Uzbekistan, Germany and Kazakhstan.",
    [pt("NMC rules come first", "Whatever the country, check the course meets NMC's conditions before you compare fees."),
     pt("Compare the full cost", "Add tuition, hostel, food, travel and insurance for every year, not just year one."),
     pt("Check the language", "NMC needs teaching in English. Patients may speak the local language, so ask about support."),
     pt("Talk to students there", "Ask Indian students already there about classes, hostel life and safety.")],
    "Ask us about any of the 6.",
    "Thinking about MBBS abroad? We help students with MBBS in 6 countries 🌍\n\nKyrgyzstan, Georgia, Italy, Uzbekistan, Germany and Kazakhstan.\n\nBefore you compare countries, use one checklist:\n1. Does the course meet NMC's rules?\n2. What is the full cost for every year?\n3. Is it taught in English, and is there local language support?\n4. What do Indian students there say?" + CTA + NOTE + "\n\n" + TAGS_S,
    [COUNTRIES, ENG])

posts["2027-01-14"] = mbbs("2027-01-14", "students", "Myth vs fact", "4 MBBS abroad myths\nto stop believing",
    "What NMC's rules actually say, in plain words.",
    [pt("Myth: any degree works", "Fact: only a degree that meets NMC's rules, plus internship and the licensing exam."),
     pt("Myth: intern anywhere", "Fact: NMC needs 12 months of internship at the same university abroad."),
     pt("Myth: language is minor", "Fact: NMC needs the medical degree to be taught in English."),
     pt("Myth: no time limit", "Fact: NMC says finish the course within 10 years of joining.")],
    "Know the rules, not rumours.",
    "4 MBBS abroad myths, busted 🚫\n\n❌ Any foreign MBBS degree works in India\n✅ Only one that meets NMC's rules, then internship in India and the licensing exam\n\n❌ You can do the internship anywhere\n✅ 12 months at the same university abroad\n\n❌ The course language doesn't matter\n✅ It must be taught in English\n\n❌ There's no time limit\n✅ Finish within 10 years of joining" + CTA + NOTE + "\n\n" + TAGS_S,
    [I12, ENG, Y10, IN12, EXM])

posts["2027-01-21"] = mbbs("2027-01-21", "students", "Ask before you pay", "5 questions for any\nMBBS university",
    "Ask these in writing and compare the answers side by side.",
    [pt("How long is the course?", "It must be at least 54 months, plus the internship. Ask for the official plan."),
     pt("Where is the internship?", "NMC needs 12 months of internship at the same university."),
     pt("Is it all in English?", "Ask if every year of teaching is in English, not just the first years."),
     pt("Can graduates register?", "Ask how graduates register as doctors there.", "NMC has proposed a change to this rule. Check the latest."),
     pt("What does each year cost?", "Ask for tuition, hostel and other fees for every year, in writing.")],
    "Ask, note, compare.",
    "5 questions to ask any MBBS university before you pay ✍️\n\n1. How long is the course?\n2. Where is the internship done?\n3. Is every year taught in English?\n4. How do graduates register as doctors there?\n5. What does each year cost, in total?\n\nGet the answers in writing and compare them side by side." + CTA + NOTE + "\n\n" + TAGS_S,
    [C54, I12, ENG, REG])

posts["2027-01-28"] = mbbs("2027-01-28", "students", "Your first month", "Flying out for MBBS?\nPack these first",
    "A simple list for your first month abroad.",
    [pt("Document copies", "Carry printed and digital copies of your passport, visa, admission letter and marksheets."),
     pt("Warm clothes", "Winters can be very cold in many of these countries. Pack a proper jacket and layers."),
     pt("Medicines", "Carry your regular medicines with the prescriptions. Check the rules for carrying them."),
     pt("Money and SIM plan", "Plan how you will pay fees and daily costs, and how you will get a local SIM."),
     pt("Embassy contacts", "Save the Indian embassy's address and phone number before you land.")],
    "Pack smart, land calm.",
    "Flying out for MBBS abroad? Pack these first 🧳\n\n1. Copies of all your documents\n2. Warm clothes and layers\n3. Regular medicines with prescriptions\n4. A plan for money and a local SIM\n5. The Indian embassy's contact details\n\nShare this with someone flying out this year." + CTA + TAGS_S,
    [])

# ---------------- Sundays: Parents' Corner MBBS
posts["2026-12-13"] = mbbs("2026-12-13", "parents", "Parents ask", "\"Will this degree\nwork in India?\"",
    "Yes, if the course meets NMC's rules. Here is what to check, in plain words.",
    [pt("The course meets NMC rules", "At least 54 months, taught in English, with a 12-month internship at the same university."),
     pt("An internship in India", "After returning, your child does a supervised internship in India for at least 12 months."),
     pt("The licensing exam", "Your child must clear the licensing exam NMC requires to practise in India.")],
    "Ask us to check a university.",
    "\"Will a foreign MBBS degree work in India?\" 💛\n\nThe honest answer: yes, if the course meets NMC's rules.\n\n1. At least 54 months, taught in English, with a 12-month internship at the same university\n2. A supervised internship in India for at least 12 months\n3. The licensing exam NMC requires\n\nSend this to a parent who is worried." + CTA + NOTE + "\n\n" + TAGS_P,
    [C54, ENG, I12, IN12, EXM])

posts["2026-12-20"] = mbbs("2026-12-20", "parents", "Parents ask", "\"Will my child manage\nthe language?\"",
    "Classes and daily life are two different things. Here is how to think about both.",
    [pt("Classes in English", "NMC needs the MBBS to be taught in English. Ask the university to confirm it in writing."),
     pt("Patients speak locally", "Learning some of the local language helps with patients. Ask what the university offers."),
     pt("Friends from India", "Talk to Indian students already there about classes and daily life.")],
    "Ask before you decide.",
    "\"Will my child manage the language?\" 💛\n\nClasses must be in English for NMC, so check that in writing.\nFor patients and daily life, some local language helps. Ask the university what support it gives.\nAnd talk to Indian students who are already there.\n\nSend this to a parent who is worried." + CTA + NOTE + "\n\n" + TAGS_P,
    [ENG])

posts["2026-12-27"] = mbbs("2026-12-27", "parents", "Parents ask", "\"How do we know the\nuniversity is genuine?\"",
    "NMC's November 2026 advisory gives clear steps. Here are three to start with.",
    [pt("Check official approval", "Verify approval with the official regulator, not only the brochure or website."),
     pt("Pay only official accounts", "Never pay admission fees into an agent's or anyone's personal account."),
     pt("Doubt? Verify directly", "If a letter or certificate looks doubtful, check it with the regulator officially.")],
    "Check, then trust.",
    "\"How do we know the university is genuine?\" 💛\n\nNMC's November 2026 advisory says:\n1. Verify approval with the official regulator\n2. Never pay into personal bank accounts\n3. Check doubtful documents directly with the regulator\n\nAsk us for official documents for any university we suggest." + CTA + NOTE + "\n\n" + TAGS_P,
    [ADVF, {"text": "NMC advisory dated November 2026 (05 Nov 2026)", "source": ADV}])

posts["2027-01-03"] = mbbs("2027-01-03", "parents", "Parents ask", "\"When will my child\nbe a doctor in India?\"",
    "The full timeline under NMC's rules, so you can plan with your child.",
    [pt("Study abroad", "At least 54 months of study, then a 12-month internship at the same university."),
     pt("Internship in India", "Then a supervised internship in India for at least 12 months."),
     pt("The licensing exam", "Then the licensing exam NMC requires, before permanent registration.", "All within 10 years of joining the course.")],
    "Plan the full timeline.",
    "\"How long until my child is a doctor in India?\" 💛\n\n1. At least 54 months of study abroad, plus a 12-month internship there\n2. A 12-month supervised internship in India\n3. The licensing exam NMC requires\n\nAnd the course must be finished within 10 years of joining.\n\nPlan it together, step by step." + CTA + NOTE + "\n\n" + TAGS_P,
    [C54, I12, IN12, EXM, Y10])

posts["2027-01-10"] = mbbs("2027-01-10", "parents", "Parents ask", "\"Will my child be\nsafe and well?\"",
    "Three things to sort out before the flight, so everyone sleeps better.",
    [pt("Hostel and food", "Ask about hostel rooms, security and whether Indian food is available nearby."),
     pt("Health cover", "Get health insurance and pack regular medicines with their prescriptions."),
     pt("Stay connected", "Save the Indian embassy's contacts and agree on a fixed weekly call time.")],
    "Small plans, big peace.",
    "\"Will my child be safe and well there?\" 💛\n\n1. Ask about the hostel, security and food nearby\n2. Get health insurance and pack regular medicines\n3. Save the Indian embassy's contacts and fix a weekly call\n\nSend this to a parent who is worried." + CTA + TAGS_P,
    [])

posts["2027-01-17"] = mbbs("2027-01-17", "parents", "Parents ask", "\"What if the rules\nchange midway?\"",
    "NMC rules do change. Here is how changes happen and how to stay updated.",
    [pt("NMC posts every change", "Rules and notices are published on nmc.org.in. Check before every big step."),
     pt("Drafts come first", "NMC publishes draft changes for comments first, like its November 2026 draft."),
     pt("We track it for you", "Our team checks new NMC notices every week and updates our advice.")],
    "Stay updated, stay calm.",
    "\"What if the rules change midway?\" 💛\n\nNMC publishes its rules and notices on nmc.org.in. Changes usually come as a draft first, open for comments. For example, NMC published a draft change in November 2026 on registration in the country of study.\n\nWe check new NMC notices every week and update our advice." + CTA + NOTE + "\n\n" + TAGS_P,
    [REG, {"text": "EduAbroad checks new NMC notices every week (automatic NMC watch in our weekly content check).", "source": "tools/nmc-watch.mjs, weekly check"}])

posts["2027-01-24"] = mbbs("2027-01-24", "parents", "Parents ask", "\"How much will it\ncost, honestly?\"",
    "Ask for the full picture, not just the first year's tuition.",
    [pt("Ask for the full list", "Tuition, hostel, food, insurance, visa and flights, for every single year."),
     pt("Ask what can increase", "Find out if fees or hostel charges can change in later years."),
     pt("Plan for the return", "Keep a budget for the internship period in India and exam preparation.")],
    "No surprises later.",
    "\"How much will MBBS abroad cost, honestly?\" 💛\n\n1. Ask for every cost, for every year\n2. Ask what can increase later\n3. Budget for the internship and exam preparation in India too\n\nWe'll give you the full picture for any university." + CTA + TAGS_P,
    [IN12, EXM])

posts["2027-01-31"] = mbbs("2027-01-31", "parents", "Parents ask", "\"Good colleges are here\ntoo. Why go abroad?\"",
    "A fair question. Here is how to think about it calmly.",
    [pt("More choice", "Many students look abroad when they don't get the seat they want in India."),
     pt("Same final step", "Graduates of courses that meet NMC rules then do the Indian internship and licensing exam."),
     pt("Choose carefully", "Pick the university by NMC rules, teaching and support, not by price alone.")],
    "Decide with facts.",
    "\"Good colleges are here too. Why go abroad?\" 💛\n\nA fair question.\n1. Abroad gives more choice of seats\n2. If the course meets NMC's rules, the final steps are the internship in India and the licensing exam\n3. Choose by rules, teaching and support, not price alone\n\nTalk to us, and decide with facts." + CTA + NOTE + "\n\n" + TAGS_P,
    [IN12, EXM, C54])

# ---------------- Saturdays: Scholarship of the Week (real Scholarship Finder listings, recorded 2 Dec 2026)
SF = "Scholarship Finder listing #{id}, recorded 2026-12-02 (app.goeduabroad.com/scholarship-finder)"
def sch(date, pid, name, provider, country, value, deadline, open_to, field, level, about, tags, url):
    claim = {"text": f"{name}: {provider}, {country}, value {value}, deadline {deadline}, open to {open_to}, field {field}, {level}.", "source": SF.format(id=pid)}
    cap = (f"Scholarship of the Week 🎓\n\n{name}\n{provider}, {country}\n\n💰 Worth: {value}\n📅 Deadline: {deadline}\n🌍 Open to: {open_to}\n📚 Field: {field}\n🎯 For: {level}\n\n{about}\n\n"
           f"Details as listed on EduAbroad Scholarship Finder. Always confirm on the official page before you apply: {url}\n\n"
           f"Find 11,000+ more on Scholarship Finder 👉 app.goeduabroad.com\n\n{tags}")
    return {"date": date, "content": {"type": "scholarship", "portalId": pid, "name": name, "provider": provider, "country": country,
            "value": value, "deadline": deadline, "openTo": open_to, "field": field, "level": level},
            "caption": cap, "claims": [claim, {"text": "Scholarship Finder shows 11,495 scholarships (11,000+).", "source": "Scholarship Finder page, recorded 2026-12-02"}]}

T = "#Scholarships #StudyAbroad #IndianStudents #EduAbroad"
posts["2026-12-12"] = sch("2026-12-12", 5823, "Robert Young Scholarship", "Durham University", "United Kingdom", "10,000 GBP", "25 Jan 2027", "All nationalities", "Any", "Bachelor's study",
    "An undergraduate scholarship at Durham, open to students of any nationality and any subject.", T + " #StudyInUK",
    "https://www.dur.ac.uk/study/scholarships/undergraduate/robert-young-scholarship/")
posts["2026-12-19"] = sch("2026-12-19", 10337, "Talents 4 UniTo Scholarships", "University of Turin", "Italy", "20,000 EUR", "29 Jan 2027", "All nationalities", "Any", "Master's study",
    "A scholarship for international students at the University of Turin, open to any subject.", T + " #StudyInItaly",
    "https://en.unito.it/studying-unito/scholarships-international-students")
posts["2026-12-26"] = sch("2026-12-26", 603, "Global Leadership Award", "Ontario Tech University", "Canada", "120,000 CAD", "13 Feb 2027", "All nationalities", "Any", "Bachelor's study",
    "An application-based undergraduate award at Ontario Tech, open to any nationality and any subject.", T + " #StudyInCanada",
    "the Ontario Tech University website")
posts["2027-01-02"] = sch("2027-01-02", 6507, "Ingvar Kamprad Scholarship", "Lund University", "Sweden", "245,000 SEK", "2 Feb 2027", "All nationalities", "Industrial Design", "Master's study",
    "For industrial design students heading to Lund University. Share it with a designer friend.", T + " #StudyInSweden",
    "https://www.lunduniversity.lu.se/lubas/i-uoh-lu-TAIDE/ingvar-kamprad-scholarship")
posts["2027-01-09"] = sch("2027-01-09", 11496, "RWTH Women in Engineering Scholarship", "RWTH International Academy", "Germany", "Full funding", "1 Mar 2027", "Women engineers", "Engineering", "Master's study",
    "For highly qualified women engineers who have completed their Bachelor's degree. Open to Indian students.", T + " #StudyInGermany",
    "https://www.academy.rwth-aachen.de/en/education-formats/msc-degree-programmes/general-information/scholarships")
posts["2027-01-16"] = sch("2027-01-16", 2959, "International Merit Awards", "Ontario Tech University", "Canada", "20,000 CAD", "13 Feb 2027", "All nationalities", "Any", "Bachelor's study",
    "Undergraduate merit awards for international students at Ontario Tech.", T + " #StudyInCanada",
    "https://safa.ontariotechu.ca/awards-bursaries-and-scholarships/undergraduate-student-finances/scholarships/scholarships-and-awards-for-international-students.php")
posts["2027-01-23"] = sch("2027-01-23", 1622, "Harvard University MBA Scholarships", "Boustany Foundation", "United States", "75% of tuition fees", "31 May 2027", "All nationalities", "MBA", "MBA study",
    "Planning an MBA at Harvard? The Boustany Foundation lists this scholarship for MBA students.", T + " #MBA",
    "the Boustany Foundation website")
posts["2027-01-30"] = sch("2027-01-30", 6726, "Sussex Bursary", "University of Sussex", "United Kingdom", "1,000 GBP", "1 Aug 2027", "All nationalities", "Any", "Bachelor's study",
    "An undergraduate bursary at Sussex, open to any nationality and any subject.", T + " #StudyInUK",
    "https://www.sussex.ac.uk/study/fees-funding/undergraduate-scholarships/view/1504-Sussex-Bursary")

# ---------------- move what these replace
os.makedirs("posts/held", exist_ok=True)
def held(date, why):
    src = f"posts/{date}.json"
    if os.path.exists(src):
        p = json.load(open(src)); p["_held"] = why
        json.dump(p, open(f"posts/held/{date}-{p['content']['type']}.json", "w"), indent=2, ensure_ascii=False)
        os.remove(src)

# Fridays alternate myth / versus: the Thursday versus posts of 10, 17, 24, 31 Dec move to Fri 18 Dec, 1, 15, 29 Jan
VS_MOVE = {"2026-12-10": "2026-12-18", "2026-12-17": "2027-01-01", "2026-12-24": "2027-01-15", "2026-12-31": "2027-01-29"}
moved = {}
for old, new in VS_MOVE.items():
    p = json.load(open(f"posts/{old}.json")); assert p["content"]["type"] == "versus"
    moved[new] = p
for new in VS_MOVE.values():
    held(new, "Friday myth replaced by a This vs That (Fridays alternate since Dec 2026); reuse later")
for old in VS_MOVE:
    os.remove(f"posts/{old}.json")
for new, p in moved.items():
    p["date"] = new
    json.dump(p, open(f"posts/{new}.json", "w"), indent=2, ensure_ascii=False)
# Remaining Thursday versus, Saturday words and Sunday parents are replaced
for d in ["2027-01-07", "2027-01-14", "2027-01-21", "2027-01-28"]:
    held(d, "Thursdays are MBBS Abroad since Dec 2026; reuse on a Friday later")
for d in ["2026-12-12", "2026-12-19", "2026-12-26", "2027-01-02", "2027-01-09", "2027-01-16", "2027-01-23", "2027-01-30"]:
    held(d, "Saturdays are Scholarship of the Week since Dec 2026 (IELTS Word stays as the Friday Story)")
for d in ["2026-12-13", "2026-12-20", "2026-12-27", "2027-01-03", "2027-01-10", "2027-01-17", "2027-01-24", "2027-01-31"]:
    held(d, "Sundays are Parents' Corner MBBS since Dec 2026; reuse later")

for d, p in posts.items():
    json.dump(p, open(f"posts/{d}.json", "w"), indent=2, ensure_ascii=False)

# ---------------- calendars
def topic(p):
    c = p["content"]
    if c["type"] == "mbbs": return c["title"].replace("\n", " ")
    if c["type"] == "scholarship": return f"{c['name']} ({c['provider']}, {c['country']})"
    if c["type"] == "versus": return f"{c['title']} {c['highlight']}".strip()
    return c.get("myth") or c.get("title") or ""
for m in ["2026-12", "2027-01"]:
    path = f"calendar/posts/{m}.json"; cal = json.load(open(path))
    for it in cal["items"]:
        d = it["date"]
        if d < "2026-12-10": continue
        if d in posts:
            c = posts[d]["content"]
            if c["type"] == "mbbs":
                it.update(format="mbbs", series="Parents' Corner MBBS" if c["variant"] == "parents" else "MBBS Abroad", kind="carousel")
            else:
                it.update(format="scholarship", series="Scholarship of the Week", kind="single")
            it["topic"] = topic(posts[d]); it["post"] = f"posts/{d}.json"
        elif d in moved:
            it.update(format="versus", series="This vs That", kind="single", post=f"posts/{d}.json")
            vs = moved[d]["content"]; it["topic"] = f"{vs['left']} vs {vs['right']}"
    json.dump(cal, open(path, "w"), indent=2, ensure_ascii=False)
print("wrote", len(posts), "posts; moved", len(moved), "versus posts")
