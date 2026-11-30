import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart3: ExamQuestion[] = [
  {
    id: 'nsp-q221',
    number: 221,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Roskies’ Incidental Findings Ethics Problem',
    sourceAnchor: 'Adina Roskies, Neuron (2002); Illes et al., Science (2006)',
    stem: 'Inside Roskies’ **Ethics of Neuroscience**, what ethical obligation arises when a routine cognitive-science fMRI experiment on a healthy volunteer unexpectedly reveals an **asymptomatic brain aneurysm or tumor**?',
    options: [
      'The **incidental findings duty**: researchers must maintain clear pre-scan consent protocols, neuroradiological review pathways, and responsible disclosure plans balancing clinical benefit against false-alarm anxiety.',
      'Incidental findings belong strictly to Roskies’ *Neuroscience of Ethics* branch.',
      'Researchers must hide all brain anomalies from volunteers forever.',
      'Researchers must publish the volunteer’s name and MRI publicly on social media.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Incidental findings (~2–4% of research brain MRIs) represent a paradigm *Ethics of Neuroscience* dilemma: research scans aren’t clinical diagnostics, yet failing to disclose serious treatable findings breaches non-maleficence and reciprocity.',
    teachingTakeaway:
      'Incidental MRI findings = flagship practical test of Roskies’ *Ethics of Neuroscience* consent and duty-of-care.',
    distractorAnalysis: {
      1: { trapName: 'Branch Swap', whyTempting: 'Crosses Roskies’ bifurcation.', refutation: 'Scanner ethics belongs to *Ethics of Neuroscience*, not Neuroscience of Ethics.' },
      2: { trapName: 'Negligence Error', whyTempting: 'Research isn’t clinical care.', refutation: 'Modern bioethics mandates explicit incidental-finding disclosure pathways.' },
      3: { trapName: 'Privacy Violation', whyTempting: 'None.', refutation: 'Violates medical confidentiality and mental privacy.' },
    },
  },
  {
    id: 'nsp-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Damasio’s Somatic Marker Hypothesis & Neuroscience of Ethics',
    sourceAnchor: 'Antonio Damasio, Descartes’ Error (1994); Roskies (2002)',
    stem: 'In Roskies’ **Neuroscience of Ethics**, how did Antonio Damasio’s studies of **vmPFC lesion patients** (like "Elliot") challenge purely rationalist Kantian pictures of moral judgment?',
    options: [
      'Damasio showed vmPFC patients forget all arithmetic tables.',
      'vmPFC patients become hyper-emotional crybabies over every trivial choice.',
      'Damasio proved rational deliberation alone suffices for practical moral agency.',
      'Despite preserving high abstract IQ and explicit knowledge of moral rules, vmPFC damage flattened **visceral somatic markers**—crippling real-world prudent and moral decision-making ("knowing without feeling").',
    ],
    correctIndex: 3,
    correctExplanation:
      'Damasio’s *Descartes’ Error* revealed that patients with vmPFC lesions could state moral principles verbally yet made catastrophic real-life social/financial choices because anticipatory affective somatic markers failed to bias decision options.',
    teachingTakeaway:
      'Pure cold rule-knowledge minus visceral somatic guidance (vmPFC) leaves practical moral agency adrift.',
    distractorAnalysis: {
      0: { trapName: 'Cognitive Deficit Error', whyTempting: 'None.', refutation: 'IQ, working memory, and declarative knowledge stayed intact.' },
      1: { trapName: 'Valence Reversal', whyTempting: 'None.', refutation: 'vmPFC lesions produced *emotional flattening* (low anticipatory SCR), not hyper-emotionality.' },
      2: { trapName: 'Thesis Inversion', whyTempting: 'Describes Kantian rationalism.', refutation: 'Damasio argued *against* disembodied pure-reason models.' },
    },
  },
  {
    id: 'nsp-q223',
    number: 223,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Roskies on Internalism vs. Externalism in Moral Motivation (vmPFC)',
    sourceAnchor: 'Adina Roskies, "Are Ethical Judgments Intrinsically Motivational?" (Philosophical Psychology, 2003)',
    stem: 'In a landmark **Neuroscience of Ethics** paper (2003), how did Adina Roskies use **vmPFC ("acquired sociopathy") patients** to test philosophical **motivational internalism**?',
    options: [
      'She confirmed moral judgments physically move muscles without motor cortex.',
      'Because vmPFC patients sincerely form explicit **moral judgments** ("stealing is wrong") yet lack corresponding **visceral motivation** to act accordingly, they serve as an empirical counterexample to strict *motivational judgment internalism*.',
      'She argued motivational internalism applies exclusively to rodents.',
      'She proved no human ever makes moral judgments.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Motivational internalism claims judging "X is morally required" *necessarily* motivates acting on X. Roskies showed vmPFC patients retain declarative moral judgment while losing affective motivation (SCR), favoring *externalism* (or a nuanced *defeasible* internalism).',
    teachingTakeaway:
      'Roskies 2003: vmPFC patients *know* right from wrong yet fail to *feel/act* on it—a neurophilosophical hit on strict motivational internalism!',
    distractorAnalysis: {
      0: { trapName: 'Motor Nonsense', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Species Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Nihilist Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q224',
    number: 224,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Sandel’s "Giftedness" Critique of Enhancement',
    sourceAnchor: 'Michael J. Sandel, The Case Against Perfection (Harvard UP, 2007)',
    stem: 'What does Michael Sandel mean by warning that cognitive and genetic enhancement threatens an ethic of **"giftedness"**?',
    options: [
      'Treating every talent purely as an engineered achievement fuels **hyper-agency and mastery**—eroding humility toward unchosen contingency and weakening social **solidarity** with the disadvantaged.',
      'Enhancement makes humans naturally immortal.',
      'Enhancement forces people to stop buying birthday presents.',
      'Enhancement violates international tax treaties.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sandel argues that acknowledging human talents as partly unchosen "gifts" sustains moral humility and mutual insurance/solidarity: if everything becomes chosen optimization, misfortune looks like personal failure.',
    teachingTakeaway:
      'Sandel’s chain: Lost sense of *giftedness* → unchecked mastery → weaker social solidarity.',
    distractorAnalysis: {
      1: { trapName: 'Sci-Fi Overclaim', whyTempting: 'None.', refutation: 'Sandel critiques perfectionist attitudes, not immortality.' },
      2: { trapName: 'Literal Wordplay', whyTempting: 'Word "gift."', refutation: '"Giftedness" means unchosen natural contingency, not holiday presents.' },
      3: { trapName: 'Fiscal Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q225',
    number: 225,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Erik Parens on Authenticity & Complicity in Enhancement',
    sourceAnchor: 'Erik Parens, Hastings Center Report (2005); Carl Elliott (2003)',
    stem: 'How does **Erik Parens (2005)** characterize the clash between **"Gratitude"** and **"Creativity"** frameworks in debates over psychiatric/cognitive enhancement?',
    options: [
      'Gratitude forbids all antibiotics and insulin.',
      'A **Gratitude** framework stresses accepting human vulnerability and fixing coercive social norms, whereas a **Creativity** framework celebrates self-fashioning and transforming baseline limits—requiring honest negotiation rather than mocking either side.',
      'Creativity insists humans must never use language or books.',
      'Parens proves only gratitude matters and creativity is immoral.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Rather than crude caricature, Parens diagnoses two deep moral lenses: Gratitude (protecting authenticity against hyper-competitive social complicity) vs. Creativity (self-creation via technology), urging vigilance against coercive market pressures.',
    teachingTakeaway:
      'Parens’ lens: *Gratitude* (respect limits, resist toxic work norms) vs. *Creativity* (embrace self-transformation).',
    distractorAnalysis: {
      0: { trapName: 'Anti-Medicine Strawman', whyTempting: 'None.', refutation: 'Parens strongly endorses medical therapy.' },
      2: { trapName: 'Luddite Distortion', whyTempting: 'None.', refutation: 'Creativity favors constructive tool-use.' },
      3: { trapName: 'One-Sided Distortion', whyTempting: 'Parens leans cautious.', refutation: 'Parens deliberately models empathetic dialogue between both stances.' },
    },
  },
  {
    id: 'nsp-q226',
    number: 226,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Levy’s Parity Principle & Authenticity Rebuttal',
    sourceAnchor: 'Neil Levy, Neuroethics (2007), Ch. 2–3',
    stem: 'How does **Neil Levy** respond to critics who claim SSRIs or stimulants make users **"inauthentic"** compared to traditional talk therapy or rigorous study?',
    options: [
      'By banning psychotherapy as unscientific.',
      'By claiming SSRIs instantly erase all personality traits.',
      'By conceding pills completely destroy personal identity.',
      'By applying the **Parity Principle**: both psychotherapy/study and medication alter brain chemistry and self-narratives; whether an intervention enhances or threatens *authenticity* depends on whether it aligns with the agent’s **reflectively endorsed values**, not whether molecules entered via pill or conversation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Levy distinguishes essentialist authenticity ("frozen natural baseline") from self-creationist authenticity: if therapy or medication removes paralyzing anxiety so an agent can pursue deeply endorsed goals, *both* promote authentic self-realization symmetrically.',
    teachingTakeaway:
      'Levy: Talk therapy rewires synapses too! Judge authenticity by *reflective endorsement*, not molecule vs. metaphor.',
    distractorAnalysis: {
      0: { trapName: 'Therapy Denial', whyTempting: 'None.', refutation: 'Levy treats therapy and pharmacology as functionally parallel tools.' },
      1: { trapName: 'Personality Erasure Myth', whyTempting: 'None.', refutation: 'SSRIs typically attenuate disabling negative affect rather than erasing traits.' },
      2: { trapName: 'Bioconservative Flip', whyTempting: 'Elliott/Kass worry about authenticity.', refutation: 'Levy explicitly refutes that internal pills are uniquely inauthentic.' },
    },
  },
  {
    id: 'nsp-q227',
    number: 227,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Bostrom & Sandberg: Baseline Cognitive Trade-Offs',
    sourceAnchor: 'Nick Bostrom & Anders Sandberg, Science and Engineering Ethics (2009)',
    stem: 'What empirical caution do Bostrom and Sandberg (2009) emphasize regarding current pharmacological "smart drugs" (modafinil, methylphenidate)?',
    options: [
      'Cognitive enhancement often faces **inverted-U dose-response curves and functional trade-offs** (e.g., boosting convergent focus/working memory in low-baseline users while risking over-focus, impaired divergent creativity, or zero gain in already-optimal performers).',
      'They have zero pharmacological side effects on sleep or heart rate.',
      'They boost every cognitive function across all baseline IQs simultaneously.',
      'They work strictly by telepathic transmission.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Far from naive hype, Bostrom & Sandberg document catecholamine inverted-U dynamics (Yerkes–Dodson/Cools): raising prefrontal dopamine/norepinephrine helps under-aroused baselines yet can degrade cognitive flexibility or elevate cardiovascular/sleep costs.',
    teachingTakeaway:
      'Smart drugs aren’t magic all-up sliders—they obey inverted-U curves and focus-vs.-flexibility trade-offs.',
    distractorAnalysis: {
      1: { trapName: 'Safety Denial', whyTempting: 'None.', refutation: 'Stimulants carry cardiovascular, sleep, and dependency risks.' },
      2: { trapName: 'Magic-Pill Hype', whyTempting: 'Pop sci framing.', refutation: 'Baseline-dependent inverted-U effects mean high-baseline performers often show flat or negative shifts.' },
      3: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Thomas Douglas’s "Counter-Moral Emotion Attenuation"',
    sourceAnchor: 'Thomas Douglas, Journal of Applied Philosophy (2008)',
    stem: 'How does **Thomas Douglas (2008)** sidestep many autonomy objections to **moral bioenhancement**?',
    options: [
      'By proposing mandatory brain chips for newborns.',
      'By defining modest moral enhancement not as installing specific political dogmas, but simply as **attenuating clear counter-moral emotions** (such as racial bias or violent impulse-aggression) so rational moral deliberation works cleaner.',
      'By equating morality strictly with mathematical speed.',
      'By forbidding all emotional feelings.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Douglas argues reducing uncontroversial obstacles to moral behavior (e.g., racist amygdala bias or explosive rage) expands rather than replaces moral reasoning—avoiding authoritarian ideological programming.',
    teachingTakeaway:
      'Douglas’s clever move: don’t bio-program specific moral rules—just dial down *counter-moral* bias and rage.',
    distractorAnalysis: {
      0: { trapName: 'Coercion Strawman', whyTempting: 'Critics worry about mandates.', refutation: 'Douglas defends voluntary, targeted counter-moral attenuation.' },
      2: { trapName: 'Cognitive Confusion', whyTempting: 'None.', refutation: 'Targets affective/motivational obstacles.' },
      3: { trapName: 'Stoic Extremism', whyTempting: 'None.', refutation: 'Positive moral emotions (empathy, care) remain vital.' },
    },
  },
  {
    id: 'nsp-q229',
    number: 229,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Psychological Continuity Neuroright (Ienca & Andorno)',
    sourceAnchor: 'Ienca & Andorno, Life Sciences, Society and Policy (2017)',
    stem: 'What threat does the neuroright to **Psychological Continuity** (Ienca & Andorno, 2017) protect against?',
    options: [
      'Unauthorized or unconsented neurotechnological **alteration of personal identity, autobiographical coherence, and behavioral personality traits** across time (e.g., covert mood/personality steering via neurostimulation).',
      'Changing one’s hairstyle without municipal permits.',
      'Reading novels written in different centuries.',
      'Forgetting the exact price of groceries.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Extending Parfitian/narrative identity concerns into human rights, Psychological Continuity safeguards individuals against unconsented neural disruptions that fracture personal identity, memories, or core values.',
    teachingTakeaway:
      'Psychological Continuity = protecting who you are across time from unconsented neural rewriting.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Cultural Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Trivial Forgetting', whyTempting: 'None.', refutation: 'Targets identity-constituting neural alterations.' },
    },
  },
  {
    id: 'nsp-q230',
    number: 230,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Chile’s Constitutional Neurorights & Girardi v. Emotiv (2023)',
    sourceAnchor: 'Chile Constitution Art. 19(1) (2021); Girardi v. Emotiv, Chilean Supreme Court (2023)',
    stem: 'What legal precedent did the **Chilean Supreme Court’s 2023 *Girardi v. Emotiv* ruling** establish—the world’s first high-court enforcement of constitutional neurorights?',
    options: [
      'It ruled brain activity belongs exclusively to the state.',
      'It ordered a commercial EEG headset company to **delete a user’s collected brain data**, holding that even non-invasive consumer neurodata warrants constitutional mental-privacy and cerebral-activity protection beyond ordinary click-wrap consent.',
      'It legalized selling raw EEG brain data to ad brokers without consent.',
      'It banned all hospital EEG machines for epilepsy diagnosis.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following Chile’s 2021 constitutional amendment protecting cerebral integrity and brain activity, Senator Guido Girardi sued Emotiv over commercial Insight headset data retention; Chile’s Supreme Court ordered data deletion and regulatory scrutiny.',
    teachingTakeaway:
      '2023 *Girardi v. Emotiv*: First Supreme Court ruling protecting consumer EEG brain data under constitutional neurorights!',
    distractorAnalysis: {
      0: { trapName: 'Statist Inversion', whyTempting: 'None.', refutation: 'The ruling protected *individual* neural sovereignty.' },
      2: { trapName: 'Outcome Reversal', whyTempting: 'None.', refutation: 'The court ruled *against* unregulated commercial retention.' },
      3: { trapName: 'Clinical Ban Fiction', whyTempting: 'None.', refutation: 'Clinical medical EEGs remain fully permitted.' },
    },
  },
  {
    id: 'nsp-q231',
    number: 231,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Yuste’s Organ-Donation Analogy for Neural Data',
    sourceAnchor: 'Rafael Yuste et al., Nature (2017); Neurorights Foundation (2022)',
    stem: 'Why do Rafael Yuste and the Morningside Group compare commercial **raw neural data** to **human organs** rather than ordinary internet click-histories?',
    options: [
      'Because neural recordings encode intimate pre-reflective health, affective, and mental traits so deeply tied to personhood that they should be governed by **strict medical non-commodification** (cannot simply be bought/sold via fine-print TOS).',
      'Because neural signals weigh several kilograms.',
      'Because organ transplants require EEG headsets.',
      'Because Yuste wants hospitals to sell patient memories on auctions.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Just as human kidneys cannot be legally sold via software click-wrap agreements, Yuste argues neural data intimacy demands strict fiduciary/medical protections rather than commercial surveillance-capitalism consent models.',
    teachingTakeaway:
      'Organ-donation analogy: your raw brainwaves shouldn’t be monetizable ad-tech property via a "Click I Agree" box.',
    distractorAnalysis: {
      1: { trapName: 'Physical Pun', whyTempting: 'None.', refutation: 'Data has zero mass.' },
      2: { trapName: 'Medical Confusion', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Total Reversal', whyTempting: 'None.', refutation: 'Non-commodification specifically *prohibits* commercial brain-data markets.' },
    },
  },
  {
    id: 'nsp-q232',
    number: 232,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Bublitz’s "Rights Inflation" Critique of New Neurorights',
    sourceAnchor: 'Jan Christoph Bublitz, Neuroethics (2022); Ienca (2021)',
    stem: 'What is Jan Christoph Bublitz’s (2022) main **jurisprudential caution** against proliferating brand-new "neurorights" treaties?',
    options: [
      'Multiplying vaguely worded new rights risks **rights inflation**—obscuring and weakening existing robust protections like **Freedom of Thought (ICCPR Art. 18)** and bodily/mental integrity unless lawmakers specify precise actionable duties.',
      'Bublitz thinks neurotechnology cannot record any brain signals.',
      'Bublitz wants employers to coerce brain implants.',
      'Bublitz claims brains have no need for legal protection.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even as a pioneer of *cognitive liberty*, Bublitz warns against symbolic "neurorights" vagueness that duplicates or muddies existing international human-rights law, urging targeted updates (e.g., expanding *forum internum* freedom of thought to cover neural decoding/manipulation).',
    teachingTakeaway:
      'Bublitz’s subtle twist: fierce defender of mental sovereignty, yet skeptical of vague new buzzword-rights without crisp legal teeth.',
    distractorAnalysis: {
      1: { trapName: 'Tech Denial', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Coercion Flip', whyTempting: 'None.', refutation: 'Bublitz opposes coerced neural interventions.' },
      3: { trapName: 'Position Reversal', whyTempting: 'Critiques neurorights branding.', refutation: 'Bublitz *co-founded* modern cognitive-liberty jurisprudence!' },
    },
  },
  {
    id: 'nsp-q233',
    number: 233,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Open-Loop vs. Closed-Loop Deep Brain Stimulation',
    sourceAnchor: 'Eran Klein et al. (2016); Kellmeyer et al. (2016)',
    stem: 'What technical feature separates a **closed-loop (adaptive) BCI/DBS** system from traditional **open-loop DBS**?',
    options: [
      'Open-loop DBS constantly rewrites memories automatically.',
      'Open-loop DBS uses wireless Wi-Fi while closed-loop uses copper wires outside the skin.',
      'Closed-loop systems continuously **sense neural biomarkers** (e.g., beta oscillations or mood/seizure signatures) and **automatically adjust stimulation parameters in real time** via feedback algorithms without manual clinician visits.',
      'Closed-loop systems never touch brain tissue or record any signals.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Open-loop DBS fires continuously at clinician-programmed settings regardless of brain state; closed-loop adaptive systems sense real-time electrophysiological biomarkers and modulate stimulation dynamically—maximizing efficacy and battery life while complicating agency.',
    teachingTakeaway:
      'Open-loop = constant fixed pulse; Closed-loop = sense biomarker → algorithm decides pulse in real time.',
    distractorAnalysis: {
      0: { trapName: 'Sci-Fi Distortion', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Hardware Error', whyTempting: 'None.', refutation: 'Both typically use implanted leads and pulse generators.' },
      3: { trapName: 'Definition Inversion', whyTempting: 'None.', refutation: 'Sensing real-time neural biomarkers *is* what closes the loop.' },
    },
  },
  {
    id: 'nsp-q234',
    number: 234,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Post-Trial BCI Device Abandonment & Neural Explantation Harm',
    sourceAnchor: 'Lázaro-Muñoz et al. (2018); Sankary et al. (2020); Klein (2020)',
    stem: 'What acute clinical-neuroethical crisis emerged between 2020 and 2025 when **neurotechnology startups went bankrupt** or ended clinical trials for patients with implanted **therapeutic BCIs / DBS**?',
    options: [
      'Patients immediately gained telekinetic superpowers.',
      '**Forced device abandonment / explantation trauma**: patients whose seizures, depression, or paralysis were stabilized by an implant faced battery depletion, proprietary software lockouts, or surgical removal without guaranteed post-trial manufacturer maintenance.',
      'Implanted electrodes dissolved painlessly into harmless vitamins.',
      'Insurance companies paid patients millions to keep expired batteries.',
    ],
    correctIndex: 1,
    correctExplanation:
      'High-profile cases (e.g., NeuroVista epilepsy predictors, Second Sight retinal implants, and bankrupt startup hardware) exposed a glaring ethical vacuum: unlike finishing a drug pill trial, removing or bricking an integrated neural device violates mental integrity and causes devastating regression.',
    teachingTakeaway:
      '2020–2026 BCI crisis: What happens to your mind when the startup running your implanted brain-chip goes out of business?',
    distractorAnalysis: {
      0: { trapName: 'Sci-Fi Foil', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Materials Fiction', whyTempting: 'None.', refutation: 'Chronic intracranial leads remain permanently encapsulated in tissue.' },
      3: { trapName: 'Economic Fantasy', whyTempting: 'None.', refutation: 'Insurance coverage for proprietary post-trial maintenance remains fiercely contested.' },
    },
  },
  {
    id: 'nsp-q235',
    number: 235,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Françoise Baylis’s Relational Identity Critique of DBS',
    sourceAnchor: 'Françoise Baylis, AJOB Neuroscience (2013)',
    stem: 'Why does bioethicist **Françoise Baylis (2013)** reject asking whether DBS alters a patient’s fixed "authentic true self"?',
    options: [
      'Because Baylis believes DBS electrodes exist only in rodents.',
      'Because Baylis denies Parkinson’s disease affects motor movement.',
      'Because **personal identity is relational and dynamic**—continually co-authored over time through choices, values, embodied changes, and interpersonal relationships—so DBS is better judged by whether it empowers **co-authored relational agency** rather than matching a static pre-surgery snapshot.',
      'Because Baylis thinks human identity is completely unchanging from birth.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Baylis undermines naive essentialism: every major life event (parenthood, illness, medication, marriage) transforms us; the ethical benchmark for DBS is relational narrative integration and autonomous participation, not preserving pre-DBS stasis.',
    teachingTakeaway:
      'Baylis: Stop hunting for a frozen "true self" behind the DBS battery—identity is a living, relational story.',
    distractorAnalysis: {
      0: { trapName: 'Species Error', whyTempting: 'None.', refutation: 'DBS is widely used in human clinical care.' },
      1: { trapName: 'Clinical Denial', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Essentialism Reversal', whyTempting: 'None.', refutation: 'Baylis explicitly critiques static essentialism.' },
    },
  },
  {
    id: 'nsp-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Pugh, Maslen & Savulescu: Hyper-Agency vs. Hypomania under DBS',
    sourceAnchor: 'Pugh, Maslen & Savulescu, Neuroethics (2017); Leentjens et al. (2004)',
    stem: 'Consider the classic clinical dilemma of a Parkinson’s DBS patient who regains full mobility *only* at stimulation voltages that induce reckless **mania/gambling**, while lower voltages restore clear rational judgment at the cost of bedridden immobility. How do **Maslen, Pugh, and Savulescu** analyze consent and competence here?',
    options: [
      'They deny stimulation voltage affects limbic circuits.',
      'They force mania permanently without asking the patient.',
      'They claim Parkinson’s tremor is more authentic than mobility.',
      'The patient’s **lucid off-stimulation advance directive / reflective endorsement** governs—recognizing that *unendorsed manic impulsivity* compromises decision-making competence, whereas carefully titrated autonomy balances symptom relief with rational self-governance.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In Leentjens et al.’s famous Dutch case, the patient had to be switched off temporarily to regain legal capacity to choose between nursing-home immobility vs. psychiatric commitment for mania—illustrating Pugh et al.’s reflective-endorsement framework for DBS autonomy.',
    teachingTakeaway:
      'Can a manic patient validly consent to stay manic? Pugh/Maslen say check **lucid reflective endorsement**!',
    distractorAnalysis: {
      0: { trapName: 'Anatomical Denial', whyTempting: 'STN is motor.', refutation: 'Current spread from subthalamic nucleus (STN) regularly hits adjacent associative/limbic sub-territories.' },
      1: { trapName: 'Paternalistic Violation', whyTempting: 'None.', refutation: 'Violates patient consent and legal guardianship norms.' },
      2: { trapName: 'Illness Romanticism', whyTempting: 'None.', refutation: 'Pugh et al. reject romanticizing illness.' },
    },
  },
  {
    id: 'nsp-q237',
    number: 237,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Morse: Causation vs. Compulsion in Criminal Law',
    sourceAnchor: 'Stephen J. Morse (2006, 2008)',
    stem: 'Why does **Stephen Morse** insist that even an intense neural "craving" or dopamine spike (e.g., in addiction or impulse disorders) does *not automatically* equal **literal physical compulsion** excusing crime?',
    options: [
      'Because legal **compulsion** requires either physical forcing (someone pushes your hand) or a severe internal **rationality/control incapacity** making it extraordinarily hard to conform to law ("policeman at the elbow" test)—whereas many neural urges remain **reasons-responsive**.',
      'Because Morse thinks human brains contain zero dopamine.',
      'Because criminal law never allows any insanity or duress excuses.',
      'Because all addicts love being incarcerated.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Morse applies the classic "policeman at the elbow" diagnostic: if an agent with a strong craving refrains from acting when a police officer stands right beside them, their conduct remains *reasons-responsive*—proving neural desire ≠ irresistible mechanical compulsion.',
    teachingTakeaway:
      'Morse’s "Policeman at the Elbow" test: Strong urge ≠ zero control if the agent modulates behavior when stakes shift!',
    distractorAnalysis: {
      1: { trapName: 'Biology Denial', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Doctrine Error', whyTempting: 'None.', refutation: 'Morse defends legitimate insanity and duress defenses when rationality/control genuinely fail.' },
      3: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q238',
    number: 238,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'M’Naghten Rule vs. ALI Model Penal Code Insanity',
    sourceAnchor: 'M’Naghten’s Case (1843); ALI Model Penal Code § 4.01; Morse (2006)',
    stem: 'How does the **ALI Model Penal Code** insanity standard differ from the classical **M’Naghten Rule**?',
    options: [
      'ALI abolishes insanity defenses completely.',
      'M’Naghten excuses every minor traffic infraction.',
      'M’Naghten requires an fMRI scan while ALI uses only astrology.',
      'M’Naghten restricts insanity solely to **cognitive incapacity** (failing to know the nature/quality or wrongfulness of the act), whereas the ALI test adds a **volitional prong** (lacking substantial capacity to *conform conduct* to law).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Following the 1982 Hinckley verdict, many US jurisdictions dropped the ALI volitional ("irresistible impulse") prong and reverted toward strict M’Naghten cognitive tests—making neuroimaging claims of "poor impulse control" legally powerless in strict M’Naghten states.',
    teachingTakeaway:
      'M’Naghten = *Cognitive* ("didn’t know it was wrong"); ALI = Cognitive OR *Volitional* ("couldn’t stop myself").',
    distractorAnalysis: {
      0: { trapName: 'Reversal', whyTempting: 'None.', refutation: 'ALI *broadened* insanity beyond M’Naghten.' },
      1: { trapName: 'Threshold Error', whyTempting: 'None.', refutation: 'Strict mental-disease thresholds apply.' },
      2: { trapName: 'Anachronism', whyTempting: 'None.', refutation: 'M’Naghten dates to 1843!' },
    },
  },
  {
    id: 'nsp-q239',
    number: 239,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Adolescent Brain Neuroscience & Roper v. Simmons / Miller v. Alabama',
    sourceAnchor: 'Roper v. Simmons (2005); Miller v. Alabama (2012); Casey, Jones & Hare (2008)',
    stem: 'How did developmental neuroimaging (showing **earlier subcortical limbic/reward maturation** outpacing **slower prefrontal cognitive-control myelination**) legitimately inform US Supreme Court juvenile culpability rulings without committing Brain Overclaim Syndrome?',
    options: [
      'By replacing all juvenile judges with MRI technicians.',
      'By **corroborating** well-established behavioral patterns of transient adolescent impulsivity, peer susceptibility, and high capacity for reform—supporting **diminished sentencing culpability** against death/mandatory-life-without-parole rather than claiming juveniles lack all responsibility.',
      'By proving teenagers have zero brains until age 25.',
      'By winning total acquittal for all crimes committed under age 30.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *Roper* (2005), *Graham* (2010), and *Miller* (2012), the Court cited developmental neuroscience strictly as *corroborative* support alongside behavioral psychology for *mitigation* (barring execution and mandatory LWOP), never claiming total non-responsibility—precisely matching Morse’s safe evidentiary boundary.',
    teachingTakeaway:
      '*Roper*/*Miller* = model safe neurolaw: neurodevelopment *corroborates* diminished culpability & reform potential without excusing guilt.',
    distractorAnalysis: {
      0: { trapName: 'Procedural Nonsense', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Anatomical Caricature', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Exoneration Overclaim', whyTempting: 'Confuses mitigation with acquittal.', refutation: 'Juveniles remain criminally accountable, just ineligible for ultimate adult penalties.' },
    },
  },
  {
    id: 'nsp-q240',
    number: 240,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Fifth Amendment Self-Incrimination & Brain-Based Lie Detection (P300 / fMRI)',
    sourceAnchor: 'Nita Farahany, Harvard Law Review (2012) & The Battle for Your Brain (2023); Schmerber v. California (1966)',
    stem: 'What constitutional dilemma arises under the US **Fifth Amendment** (*Schmerber v. California* physical-vs.-testimonial split) if prosecutors seek to compel a suspect to undergo **P300 concealed-information EEG** or **semantic fMRI decoding**?',
    options: [
      'Police can compel DNA swabs and blood draws because they are **non-testimonial physical evidence**, whereas compelling decoded neural memories/intentions probes communicative cognitive contents—forcing courts to decide whether brain telemetry is "physical wave" or protected **"testimonial mental interiority."**',
      'The Fifth Amendment applies strictly to written snail-mail.',
      'P300 EEG waves are 100% immune to countermeasures and false positives.',
      'The Supreme Court already mandated compulsory brain scans for all traffic stops.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Farahany highlights this sharp doctrinal crack: physical bodily samples (fingerprints, blood) get zero 5th Amendment privilege, while spoken testimony is protected. Concealed-information EEG/fMRI blurs both—extracting *mental contents* directly from physical voltage/BOLD.',
    teachingTakeaway:
      'Is your brainwave a physical fingerprint (compellable) or unspoken testimony (protected)? That’s Farahany’s core 5th Amendment puzzle.',
    distractorAnalysis: {
      1: { trapName: 'Medium Restriction', whyTempting: 'None.', refutation: 'Covers compelled communicative/testimonial acts broadly.' },
      2: { trapName: 'Reliability Overclaim', whyTempting: 'Tech hype.', refutation: 'P300/fMRI lie detection remains vulnerable to mental countermeasures and failed *Daubert* reliability.' },
      3: { trapName: 'Policy Fabrication', whyTempting: 'None.', refutation: 'Completely false.' },
    },
  },
  {
    id: 'nsp-q241',
    number: 241,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Moral Dumbfounding & Haidt’s Social Intuitionism',
    sourceAnchor: 'Jonathan Haidt, Psychological Review (2001); Roskies (2002)',
    stem: 'In the **Neuroscience of Ethics**, what phenomenon did Jonathan Haidt term **"moral dumbfounding"**?',
    options: [
      'People instantly adopting pure utilitarian calculus in every dilemma.',
      'Complete paralysis of all emotional amygdala circuits.',
      'People insisting a harmless taboo act (e.g., consensual protected sibling incest or cleaning a toilet with a torn national flag) is morally wrong **even after every rational harm-based reason they cite is refuted**, revealing post-hoc rationalization of fast affective intuitions.',
      'Forgetting how to speak after an MRI scan.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Haidt’s moral dumbfounding experiments supported social intuitionism: rapid emotional disgust/intuition fires first ("that’s wrong!"), and conscious reasoning acts largely as an after-the-fact "press secretary" inventing justifications.',
    teachingTakeaway:
      'Moral dumbfounding = "I can’t explain *why* it’s wrong anymore, I just *know* it’s wrong!" (affective intuition driving reason).',
    distractorAnalysis: {
      0: { trapName: 'Rationalist Reversal', whyTempting: 'None.', refutation: 'Opposite of Haidt’s finding.' },
      1: { trapName: 'Lesion Error', whyTempting: 'None.', refutation: 'Dumbfounding occurs in healthy undergraduate controls.' },
      3: { trapName: 'Aphasia Pun', whyTempting: 'Word "dumbfounding."', refutation: 'Means stubborn moral conviction stripped of coherent justifying reasons.' },
    },
  },
  {
    id: 'nsp-q242',
    number: 242,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Cognitive Enhancement Fairness: Rich vs. Equalizer Debate',
    sourceAnchor: 'Bostrom & Sandberg (2009); Levy (2007); Greely et al., Nature (2008)',
    stem: 'Why do pro-enhancement ethicists argue that safe cognitive enhancers could actually **narrow** rather than widen social inequality—if equitably subsidized?',
    options: [
      'Because banning enhancers eliminates wealth inequality worldwide.',
      'Because stimulants often yield their **largest relative cognitive gains in lower-baseline performers** (whereas high-baseline individuals sit near the inverted-U peak)—and unlike $50,000/yr elite tutoring, generic pills are cheap to distribute publicly.',
      'Because only billionaires have serotonin or dopamine receptors.',
      'Because cognitive enhancement deletes all academic degrees.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Drawing on baseline-dependent inverted-U pharmacology and Levy’s parity comparison with expensive elite education, Greely et al. (2008) and Bostrom–Sandberg argue publicly accessible enhancers could act as cognitive equalizers rather than oligarchic perks.',
    teachingTakeaway:
      'Inequality isn’t inherent in the molecule—it depends on *pricing and public access* vs. elite private tutoring!',
    distractorAnalysis: {
      0: { trapName: 'Tutor Blindness', whyTempting: 'Assumes baseline is fair.', refutation: 'Wealthy families already buy massive external environmental advantages.' },
      2: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Policy Nonsense', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q243',
    number: 243,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Extended Moral Agency & Subpersonal BCI Decoding',
    sourceAnchor: 'Goering, Klein, Dougherty & Widge (2017); Rainey et al. (2020)',
    stem: 'In **speech-decoding BCIs** (translating motor/speech-cortex activity into synthesized words for paralyzed patients), what unique agency hazard emerges if the embedded **AI language model** auto-completes ambiguous neural phonemes into fluent sentences?',
    options: [
      'Probabilistic LLM priors can silently **steer or alter the speaker’s intended meaning** ("speaking *for* the patient" rather than merely *translating* them), creating authorship ambiguity in high-stakes medical or legal speech.',
      'The AI cannot affect grammar at all.',
      'Auto-completion guarantees 100% verbatim telepathy.',
      'Speech BCIs make patients permanently lose inner speech.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Modern 2023–2026 speech neuroprostheses (e.g., Willett et al., Metzger et al., *Nature* 2023) pair cortical decoders with language models for speed/accuracy—raising Rainey & Klein’s warning: when a decoder’s linguistic prior guesses an unendorsed word, does the user own that utterance?',
    teachingTakeaway:
      'When your speech BCI uses an LLM autocomplete, beware the line between *neural translation* and *algorithmic ventriloquism*!',
    distractorAnalysis: {
      1: { trapName: 'Neutrality Myth', whyTempting: 'Treats decoder as passive pipe.', refutation: 'Language models actively re-weight word probabilities.' },
      2: { trapName: 'Perfection Myth', whyTempting: 'None.', refutation: 'Phoneme error rates and LLM hallucinations remain nonzero.' },
      3: { trapName: 'Lesion Fiction', whyTempting: 'None.', refutation: 'Decoding reads cortical signals non-destructively.' },
    },
  },
  {
    id: 'nsp-q244',
    number: 244,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: '2024–2026 Frontier: Invasive vs. Non-Invasive Consumer Neurotech Regulation',
    sourceAnchor: 'UNESCO Ethics of Neurotechnology (2025); OECD Neurotech Recommendation; Farahany (2023)',
    stem: 'Why do contemporary neurorights policymakers (UNESCO, Ienca, Farahany) warn that **existing medical-device regulators (like FDA/EMA)** leave a massive blind spot around **direct-to-consumer (DTC) neuro-wearables**?',
    options: [
      'Because non-invasive headsets cannot record any EEG alpha or attention rhythms.',
      'Because consumer wellness/gaming EEG headbands avoid "medical device" classification by making non-diagnostic wellness claims—falling outside HIPAA and clinical-trial oversight while still harvesting sensitive neural biomarkers for commercial profiling.',
      'Because DTC neuro-wearables are already constitutionally banned worldwide.',
      'Because FDA only regulates metallic implants.',
    ],
    correctIndex: 1,
    correctExplanation:
      'If a wearable markets "focus tracking" or "meditation coaching" instead of "diagnosing epilepsy," it bypasses strict medical-device and HIPAA protections—leaving consumers’ neurodata exposed to commercial brokers until explicit neurorights/data-protection laws intervene.',
    teachingTakeaway:
      'The Regulatory Loophole: Call a brain-reading wearable "wellness/gaming" instead of "medical," and HIPAA/FDA shields vanish!',
    distractorAnalysis: {
      0: { trapName: 'Capability Denial', whyTempting: 'Consumer EEG has lower SNR than fMRI.', refutation: 'Consumer dry-electrode EEG reliably captures arousal, sleep, attention, and fatigue signatures.' },
      2: { trapName: 'Ban Fiction', whyTempting: 'None.', refutation: 'Consumer neuro-wearables are widely sold globally.' },
      3: { trapName: 'Hardware Error', whyTempting: 'None.', refutation: 'FDA regulates non-invasive medical EEGs too—if marketed for medical diagnosis.' },
    },
  },
  {
    id: 'nsp-q245',
    number: 245,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Psychopathy, Emotional Empathy vs. Cognitive Theory of Mind in Neurolaw',
    sourceAnchor: 'James Blair (2005); Kiehl (2006); Morse (2008); Glenn & Raine (2014)',
    stem: 'Why do criminal courts and Stephen Morse overwhelmingly **reject** treating **psychopathy** (characterized by amygdala/paralimbic emotional-empathy blunting) as a full **legal insanity excuse**?',
    options: [
      'Because criminal law only cares about emotional empathy, never rule-knowledge.',
      'Because psychopaths lack any cerebral cortex.',
      'Because psychopaths retain intact **cognitive knowledge of legal rules and instrumental rationality** (they know murder/fraud is illegal and hide crimes to avoid police)—so emotional coldness alone doesn’t negate *mens rea* or M’Naghten comprehension, though its sentencing mitigation remains debated.',
      'Because psychopathy cures itself instantly upon arrest.',
    ],
    correctIndex: 2,
    correctExplanation:
      'James Blair showed psychopaths pass cognitive Theory of Mind while showing blunted amygdala distress-response; Morse argues knowing moral/legal rules ("no policeman at elbow" vs. "policeman present") leaves reasons-responsiveness intact enough for legal accountability.',
    teachingTakeaway:
      'Cold heart (blunted amygdala empathy) ≠ blind mind (intact knowledge of rules and consequences) in criminal law.',
    distractorAnalysis: {
      0: { trapName: 'Doctrine Inversion', whyTempting: 'Empathy drives moral development.', refutation: 'Criminal culpability turns on knowing rules and capacity to obey them—even out of self-interest.' },
      1: { trapName: 'Anatomical Nonsense', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Clinical Error', whyTempting: 'None.', refutation: 'Psychopathic traits are notoriously chronic.' },
    },
  },
  {
    id: 'nsp-q246',
    number: 246,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'TMS / tDCS Non-Invasive Neuromodulation Ethics',
    sourceAnchor: 'Fitz & Reiner (2015); Wurzman et al. (2016)',
    stem: 'What primary neuroethical worry prompted neuroscientists (e.g., Wurzman et al., 2016) to issue an open warning against **DIY home tDCS (transcranial direct-current stimulation)** for gaming or studying?',
    options: [
      'tDCS headsets immediately melt human hair instantaneously.',
      'tDCS requires open-heart surgery.',
      'Electrode montage errors, unpredictable **trade-offs** (enhancing one cognitive skill while covertly impairing another), individual skull/anatomy variance, and lack of long-term developmental safety data in healthy adolescents.',
      'Electricity has zero effect on neuronal membrane potentials.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Low-cost DIY tDCS kits spread rapidly online; neuroscientists warned that weak cortical polarization can produce unintended inhibitory shifts in neighboring circuits, skin burns, mood swings, and zero-sum cognitive trade-offs.',
    teachingTakeaway:
      'Non-invasive ≠ zero-risk: DIY brain zapping faces anatomical drift and hidden zero-sum trade-offs.',
    distractorAnalysis: {
      0: { trapName: 'Sensational Exaggeration', whyTempting: 'None.', refutation: 'Main skin risk is mild electrode-burn irritation, not instant melting.' },
      1: { trapName: 'Invasiveness Confusion', whyTempting: 'Confuses tDCS with DBS.', refutation: 'tDCS uses external scalp sponges.' },
      3: { trapName: 'Physics Denial', whyTempting: 'None.', refutation: 'Weak DC fields measurably bias resting membrane polarization.' },
    },
  },
  {
    id: 'nsp-q247',
    number: 247,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Kraemer on "Felt Authenticity" vs. Objective Normative Authenticity',
    sourceAnchor: 'Felicitas Kraemer, "Authenticity Anyone?" (Neuroethics, 2013)',
    stem: 'In evaluating DBS patients who say either "With stimulation on, I finally feel like *my real self*" OR "I feel strangely alien," what crucial distinction does **Felicitas Kraemer (2013)** introduce?',
    options: [
      'Equating authenticity with owning the newest DBS hardware.',
      'Claiming only healthy athletes can feel authentic.',
      'Distinguishing **felt-authenticity** (a first-person experiential sense of self-endorsement/alienation that clinicians must take seriously) from purely external third-person behavioral metrics—while noting felt authenticity alone isn’t infallible if stimulation induces manic self-deception.',
      'A strict refusal to listen to patient self-reports.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kraemer bridges phenomenology and neuroethics: *felt authenticity* ("this feels genuinely me") is a vital clinical barometer of DBS well-being, yet must be triangulated with *normative/rational competence* when hypomanic patients feel euphorically "authentic" while ruining their lives.',
    teachingTakeaway:
      'Listen to patients’ *felt authenticity*, yet verify against hypomanic blind spots!',
    distractorAnalysis: {
      0: { trapName: 'Consumerism Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Exclusivity Error', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Position Inversion', whyTempting: 'None.', refutation: 'Kraemer specifically elevates first-person phenomenological testimony.' },
    },
  },
  {
    id: 'nsp-q248',
    number: 248,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: '2024–2026 Frontier: Neural Foundation Models & "Brain Fingerprinting" Risks',
    sourceAnchor: 'Ienca (2021); Tang et al. (2023); Contemporary Neuro-AI Privacy (2024–2026)',
    stem: 'Why do **multimodal neural foundation models** (pre-trained across thousands of public EEG/MEG/fMRI datasets) intensify **mental-privacy** risks compared to the older single-subject decoders of 2023?',
    options: [
      'Because cross-subject alignment works solely on dead brains.',
      'Because foundation models erase all GDPR regulations automatically.',
      'Because foundation models can transfer **cross-subject latent neural representations**, steadily reducing how much individualized training data an institution needs before inferring health conditions, attention lapses, or affective valence from brief recordings.',
      'Because public neuroimaging datasets are written only in Morse code.',
    ],
    correctIndex: 2,
    correctExplanation:
      'While Tang et al. (2023) required ~16 hours of single-subject fMRI calibration, 2024–2026 cross-subject neural foundation models leverage shared cortical representational spaces to shrink calibration requirements—steadily eroding the "needs huge personal cooperation" privacy buffer.',
    teachingTakeaway:
      'Cross-subject brain foundation models shrink the training-time shield that once protected neural privacy.',
    distractorAnalysis: {
      0: { trapName: 'Physiological Nonsense', whyTempting: 'None.', refutation: 'BOLD/EEG decode live dynamics.' },
      1: { trapName: 'Legal Fiction', whyTempting: 'None.', refutation: 'Legal rules remain binding.' },
      3: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q249',
    number: 249,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Memory Modification Ethics (Propranolol / Reconsolidation Blunting)',
    sourceAnchor: 'President’s Council on Bioethics (2003); Erler (2011); Kolber (2006)',
    stem: 'What neuroethical tension surrounds pharmacological **emotional memory dampening** (e.g., administering propranolol after trauma to blunt noradrenergic amygdala consolidation while leaving factual recall intact)?',
    options: [
      'It erases all knowledge of one’s name and language.',
      'Propranolol causes permanent visual blindness.',
      'Propranolol forces people to love their attackers.',
      'It balances **therapeutic PTSD prevention** (relieving disabling intrusive terror) against worries about **moral witness, emotional authenticity, and forensic reliability** (e.g., if a trauma victim’s blunted emotional affect makes juries doubt their courtroom testimony).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Unlike sci-fi memory erasure (*Eternal Sunshine*), beta-blockers like propranolol selectively weaken emotional arousal tied to trauma recall—raising Adam Kolber’s forensic worry ("will a calm victim seem less credible?") and Leon Kass’s authenticity worry alongside huge therapeutic promise.',
    teachingTakeaway:
      'Propranolol blunts *terror*, not *facts*—a blessing for PTSD, yet a subtle puzzle for moral memory and courtroom credibility.',
    distractorAnalysis: {
      0: { trapName: 'Total Amnesia Myth', whyTempting: 'Sci-fi memory erasing.', refutation: 'Propranolol preserves declarative facts while reducing sympathetic emotional arousal.' },
      1: { trapName: 'Side-Effect Fabrication', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Valence Fabrication', whyTempting: 'None.', refutation: 'Dampening fear does not flip hate into affection.' },
    },
  },
  {
    id: 'nsp-q250',
    number: 250,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Brain Death & Neuroethics Clinical Consensus',
    sourceAnchor: 'Ad Hoc Committee of Harvard Medical School (1968); Roskies (2002); Bernat (2006)',
    stem: 'Why was the **whole-brain death** criterion (irreversible cessation of all functions of the entire brain, including the brainstem) historically one of the earliest pillars of **Ethics of Neuroscience**?',
    options: [
      'Because mechanical ventilators could sustain heartbeat and lung oxygenation after irreversible cerebral/brainstem destruction—requiring a principled neuro-clinical boundary for declaring death, stopping futile ICU support, and ethically permitting **organ transplantation**.',
      'Because MRI scanners existed in 1920.',
      'Because brain death refers to forgetting where you parked your car.',
      'Because human hearts never beat independently of conscious thought.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Before ICU ventilators, cardiopulmonary arrest rapidly meant whole-body death. Modern life support decoupled heartbeat from irreversible brainstem/cortical death, making neuro-criteria central to clinical bioethics and organ donation.',
    teachingTakeaway:
      'Ventilators decoupled *heartbeat* from *living brain*—launching modern clinical neuroethics around brain-death standards.',
    distractorAnalysis: {
      1: { trapName: 'Anachronism', whyTempting: 'None.', refutation: 'Clinical MRI arrived in the 1970s–1980s.' },
      2: { trapName: 'Trivialization', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Cardiomyocyte Error', whyTempting: 'None.', refutation: 'Intrinsic cardiac pacemaker cells beat autonomously on ventilated oxygenation.' },
    },
  },
  {
    id: 'nsp-q251',
    number: 251,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Greene’s "Secret Joke of Kant’s Soul" Debunking Argument',
    sourceAnchor: 'Joshua D. Greene, "The Secret Joke of Kant’s Soul" (2008); Berker (2009)',
    stem: 'In *"The Secret Joke of Kant’s Soul"* (2008), what debunking hypothesis does Joshua Greene propose about **deontological moral theories**?',
    options: [
      'Deontology requires zero prefrontal cortex activity.',
      'Deontological principles are largely **post-hoc rationalizations** dressed up to defend fast, evolutionarily ancient **emotional alarms** (triggered by physically up-close personal harm) rather than tracking morally relevant principles.',
      'Kant secretly wrote his books using fMRI machines.',
      'Utilitarians never experience human emotions.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Extending his trolley fMRI findings (switch vs. footbridge), Greene argues deontological rationalists rationalize gut revulsion to personal physical force ("don’t push"), whereas consequentialist reasoning engages cool domain-general cost-benefit control—though Selim Berker (2009) challenges whether fMRI alone can validate that debunking.',
    teachingTakeaway:
      'Greene (2008): Kantian rules = fancy philosophical lawyers defending Stone-Age gut alarms (contested by Berker 2009!).',
    distractorAnalysis: {
      0: { trapName: 'Anatomical Error', whyTempting: 'None.', refutation: 'vmPFC *is* part of prefrontal cortex!' },
      2: { trapName: 'Anachronism Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Caricature Error', whyTempting: 'Greene associates dlPFC with utilitarianism.', refutation: 'Utilitarians still care about suffering; they engage cognitive override over immediate proximity-alarm heuristics.' },
    },
  },
  {
    id: 'nsp-q252',
    number: 252,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Savulescu’s "Procreative Beneficence" vs. Disability Critique',
    sourceAnchor: 'Julian Savulescu (2001); Michael Sandel (2007); Adrienne Asch',
    stem: 'How does Julian Savulescu’s controversial principle of **Procreative Beneficence** collide with **disability-rights and Sandelian critiques** in genetic/neuro-enhancement?',
    options: [
      'Savulescu bans all genetic screening worldwide.',
      'Savulescu argues parents have a moral reason to select embryos expected to have the **best life chances** (including higher cognitive/mood traits), whereas disability scholars and Sandel warn this treats disability as inferior, shrinks parental **unconditional love**, and enforces narrow conformity.',
      'Disability advocates demand banning wheelchairs.',
      'Both camps reject human reproduction entirely.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Savulescu applies consequentialist welfare maximization to reproductive selection; Sandel ("openness to the unbidden") and expressivist disability critics object that selecting away cognitive variation reinforces social stigma and consumerist parenting.',
    teachingTakeaway:
      'Savulescu = optimize child’s expected prospects; Sandel/Disability critique = unconditional acceptance over designer optimization.',
    distractorAnalysis: {
      0: { trapName: 'Position Reversal', whyTempting: 'None.', refutation: 'Savulescu advocates broad parental selection access.' },
      2: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Anti-Natalist Distortion', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q253',
    number: 253,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Brainjacking & Cybersecurity of Bidirectional Neural Implants',
    sourceAnchor: 'Pycroft, Boccard, Owen & Aziz, World Neurosurgery (2016); Ienca & Haselager (2016)',
    stem: 'Why did **Pycroft et al. (2016)** and **Ienca & Haselager (2016)** introduce the threat category of **"brainjacking"** in neurosecurity?',
    options: [
      'Because hackers can read thoughts through solid concrete without any implant or sensors.',
      'Because encryption algorithms violate human neural plasticity.',
      'Because wireless telemetry in implanted DBS/BCIs creates cybersecurity surfaces where malicious attackers could execute **targeted stimulation hijacking** (inducing acute motor paralysis, panic, mania, or impulse changes)—merging cybersecurity directly with **Mental Integrity**.',
      'Because brain implants run on coal steam engines.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Modern wireless rechargeable DBS and BCI implants rely on Bluetooth/RF programming interfaces; Pycroft et al. mapped attack vectors (drainage, cessation of therapy, targeted stimulation modification) demanding cryptographic neurosecurity by design.',
    teachingTakeaway:
      'Wireless neural implants turn cybersecurity vulnerabilities straight into **Mental Integrity** threats ("brainjacking").',
    distractorAnalysis: {
      0: { trapName: 'Telepathy Myth', whyTempting: 'None.', refutation: 'Brainjacking specifically exploits *implanted wireless device telemetry*.' },
      1: { trapName: 'Tech Nonsense', whyTempting: 'None.', refutation: 'Lightweight cryptography protects implants without harming tissue.' },
      3: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q254',
    number: 254,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Pardo & Patterson: Neuroscience Cannot Solve Legal Concept Questions',
    sourceAnchor: 'Pardo & Patterson, Minds, Brains, and Law (2013), Ch. 1–4',
    stem: 'According to **Michael Pardo and Dennis Patterson (2013)**, why can neuroimaging never by itself answer legal questions like "Did the defendant act *voluntarily* or *knowingly*?"',
    options: [
      'Because criminal law prohibits witnesses from speaking.',
      'Because legal criteria (*knowledge, intent, voluntariness*) are **normative, person-level behavioral concepts**, and trying to locate them strictly inside subpersonal neural voxels commits both the **mereological fallacy** and a category mistake conflating physical correlates with constitutive criteria.',
      'Because MRI magnets erase jury memories.',
      'Because Pardo and Patterson believe human brains contain zero neurons.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Following Wittgenstein and Hacker, Pardo & Patterson distinguish *inductive neural evidence* (which can correlate usefully with behavioral capacities) from *constitutive criteria* of psychological concepts—insisting brains don’t "know" or "intend"; persons do.',
    teachingTakeaway:
      'Neural states can serve as *corroborating evidence* for person-level legal criteria, never as *replacements* for them.',
    distractorAnalysis: {
      0: { trapName: 'Legal Absurdity', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Physics Nonsense', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Biology Denial', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q255',
    number: 255,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Sandel vs. Levy on "Natural" vs. "Artificial" Means',
    sourceAnchor: 'Michael Sandel (2007); Neil Levy (2007)',
    stem: 'How do **Michael Sandel** and **Neil Levy** disagree over the moral importance of the means used to achieve high performance (e.g., marathon training vs. Erythropoietin/stimulants)?',
    options: [
      'Sandel cares only about financial profits; Levy opposes all sports.',
      'Both agree pills are strictly superior to sleep.',
      'Sandel holds that **how** excellence is achieved matters morally (preserving earned natural human effort and limits), whereas Levy’s **Parity Principle** insists internal chemistry vs. external training carries no intrinsic moral divide absent unfairness or harm.',
      'Neither philosopher has ever discussed cognitive or physical enhancement.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Sandel defends the constitutive meaning of *natural human exertion* inside practices (athletes running on training, not biotech labs); Levy challenges why high-altitude tents or hyper-engineered shoes count as fair external tools while biochemical tweaks trigger taboo.',
    teachingTakeaway:
      'Sandel = protect the *virtue of natural exertion*; Levy = altitude tents and blood-doping share functional parity—pick coherent safety/fairness rules!',
    distractorAnalysis: {
      0: { trapName: 'Caricature Foil', whyTempting: 'None.', refutation: 'Both debate deep normative ethics.' },
      1: { trapName: 'Distortion', whyTempting: 'None.', refutation: 'Levy explicitly stresses sleep and safety trade-offs.' },
      3: { trapName: 'Historical Ignorance', whyTempting: 'None.', refutation: 'Both authored foundational enhancement monographs.' },
    },
  },
  {
    id: 'nsp-q256',
    number: 256,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Coerced Neuro-Rehabilitation & Cognitive Liberty',
    sourceAnchor: 'Bublitz & Merkel (2014); Douglas (2014); Shaw (2014)',
    stem: 'Suppose a court offers a convicted violent offender a choice: **10 years in prison OR mandatory chemical/neural impulse-suppression treatment for early parole**. Why does **Jan Christoph Bublitz** argue this threatens **Cognitive Liberty**?',
    options: [
      'Because parole never exists in criminal justice.',
      'Because neurostimulation works only on consenting saints.',
      'Because confronting prisoners with coercive "prison vs. brain-intervention" offers undermines genuine free consent—compromising **mental self-determination and bodily/mental integrity** by bypassing rational persuasion.',
      'Because prisons cannot hold offenders for 10 years.',
    ],
    correctIndex: 2,
    correctExplanation:
      'In the *neuro-corrections* debate (Douglas 2014 vs. Bublitz/Shaw), critics argue prison-or-brain-alteration bargains exploit desperate confinement to pressure invasive mental modification—violating negative cognitive liberty and treating citizens as mere objects of behavioral engineering.',
    teachingTakeaway:
      '"Brain-alteration or stay locked in a cage" isn’t genuine free consent—it’s the core battlefield of forensic **Cognitive Liberty**.',
    distractorAnalysis: {
      0: { trapName: 'Procedural Fiction', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Efficacy Nonsense', whyTempting: 'None.', refutation: 'Pharmacology/stimulation alter neural states regardless of consent.' },
      3: { trapName: 'Legal Error', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q257',
    number: 257,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Gilbert’s Burden of Normality: Pre-Operative Counseling',
    sourceAnchor: 'Frederic Gilbert, Neuroethics (2012); Gilbert et al. (2018)',
    stem: 'Why does Frederic Gilbert recommend **structured psychosocial expectation management** *before* implanting DBS even in patients with 100% technically successful surgery?',
    options: [
      'Because psychosocial counseling replaces battery charging.',
      'Because surgeons forget where they put the electrodes.',
      'Because rapid relief of severe tremor or depression can still precipitate **Burden of Normality** crises (identity disorientation, marital role strain, unrealistic expectation of instant total happiness, or post-relief risk-taking) that require psychological preparation.',
      'Because DBS always fails to improve motor tremors.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Gilbert’s qualitative interviews revealed patients expecting a "miracle reset" sometimes experienced profound grief, divorce, or hypomanic estrangement *specifically when DBS succeeded clinically*—making pre-operative identity counseling vital.',
    teachingTakeaway:
      'Even surgical triumph needs psychological onboarding: prepare patients for the *Burden of Normality* before flipping the switch.',
    distractorAnalysis: {
      0: { trapName: 'Hardware Pun', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Surgical Nonsense', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Efficacy Denial', whyTempting: 'None.', refutation: 'STN/GPi DBS is dramatically effective for Parkinson’s motor symptoms.' },
    },
  },
  {
    id: 'nsp-q258',
    number: 258,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: '2024–2026 Frontier: AI Co-Pilot + BCI Symbiosis & Levy Parity',
    sourceAnchor: 'Levy (2007); Klein (2020); Contemporary Neuro-AI Ethics (2024–2026)',
    stem: 'How do contemporary neuroethicists synthesize **Levy’s Parity Principle** with **Neurorights** when evaluating **non-invasive EEG–LLM "cognitive co-pilots"** vs. **intracranial speech BCIs**?',
    options: [
      'Both systems should be banned until 2100.',
      'Wearable EEG headsets need zero privacy rules because they sit outside skin.',
      'Under Parity, legal protections shouldn’t protect *only* silicon inside the skull while ignoring cloud-connected wearable decoders—both require strict **mental privacy, non-manipulative transparency, and preserved user veto**, differing primarily in physical surgical risk.',
      'Invasive BCIs never require informed consent.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Combining Levy (location neutrality) with Ienca/Farahany (neurorights): whether a neural decoder connects via subcutaneous leads or dry scalp electrodes + cloud LLM, the *functional mental-privacy and cognitive-liberty stakes* demand symmetric data-sovereignty protections.',
    teachingTakeaway:
      'Parity + Neurorights = don’t let non-invasive consumer brain-AI wearables escape the privacy protections applied to implants!',
    distractorAnalysis: {
      0: { trapName: 'Blanket Moratorium', whyTempting: 'None.', refutation: 'Assistive BCIs restore speech and mobility for paralyzed patients.' },
      1: { trapName: 'Skull-Boundary Fallacy', whyTempting: 'Current HIPAA loophole.', refutation: 'Parity + *Girardi v. Emotiv* explicitly reject leaving consumer EEG unprotected.' },
      3: { trapName: 'Bioethics Violation', whyTempting: 'None.', refutation: 'Neurosurgery requires the highest informed-consent standards.' },
    },
  },
  {
    id: 'nsp-q259',
    number: 259,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Morse’s "Fundamental Psycholegal Error" Slogan',
    sourceAnchor: 'Stephen J. Morse (2006)',
    stem: 'What concise rule summarizes Stephen Morse’s diagnostic cure for **Brain Overclaim Syndrome** in courtroom arguments?',
    options: [
      '"Libertarian magic is required for every verdict."',
      '"**Causation is not an excuse**: showing a neural cause explains *how* behavior arose, never *that* the agent lacked practical rationality or capacity for control."',
      '"Brains have nothing to do with behavior."',
      '"If the scan is colorful, acquit immediately."',
    ],
    correctIndex: 1,
    correctExplanation:
      'In a deterministic or physicalist world, *every* action—heroic or heinous—has neural causes. Only genuine incapacity of rationality or control (assessed behaviorally and corroborated clinically) legally excuses.',
    teachingTakeaway:
      'Causation ≠ Excuse: keep Morse’s Fundamental Psycholegal Error front-and-center whenever neuro-scans enter court.',
    distractorAnalysis: {
      0: { trapName: 'Incompatibilist Trap', whyTempting: 'None.', refutation: 'Morse defends *compatibilist* legal responsibility.' },
      2: { trapName: 'Dualist Denial', whyTempting: 'None.', refutation: 'Morse accepts physicalism completely.' },
      3: { trapName: 'Visual Seduction Trap', whyTempting: 'McCabe & Castel (2008) studied brain-image seduction.', refutation: 'Pretty fMRI blobs prove nothing legally by themselves.' },
    },
  },
  {
    id: 'nsp-q260',
    number: 260,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'McCabe & Castel / Weisberg "Seductive Allure of Neuroscience Explanations"',
    sourceAnchor: 'Weisberg et al., Journal of Cognitive Neuroscience (2008); McCabe & Castel (2008)',
    stem: 'What cognitive bias discovered by Weisberg et al. (2008) helps explain why juries and the public fall prey to **Brain Overclaim Syndrome**?',
    options: [
      'Adding **logically irrelevant neuroscientific jargon** ("because of frontal lobe activation") makes weak or circular psychological explanations appear far more credible to laypeople—the **"Seductive Allure of Neuroscience Explanations."**',
      'Adding irrelevant neurobiology makes good arguments look weaker.',
      'People reject any scientific claim that mentions neurons.',
      'Laypeople automatically ignore brain images in favor of poetry.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Weisberg et al. (2008) showed non-experts rated bad circular explanations as significantly more satisfying simply when irrelevant fMRI/brain terminology was tacked on—empirically grounding Morse’s courtroom warning against neuro-hype.',
    teachingTakeaway:
      'Seductive Allure = slap "frontal cortex scan" onto a bad circular argument and non-experts suddenly find it persuasive!',
    distractorAnalysis: {
      1: { trapName: 'Direction Error', whyTempting: 'Experts *did* see through bad logic.', refutation: 'Irrelevant neuro-jargon boosted lay ratings specifically for *bad* explanations.' },
      2: { trapName: 'Effect Reversal', whyTempting: 'None.', refutation: 'Neuroscience terms *inflated* credibility.' },
      3: { trapName: 'Preference Myth', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q261',
    number: 261,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Greene–Cohen vs. Preventive Detention Hazards',
    sourceAnchor: 'Morse (2006); Greene & Cohen (2004)',
    stem: 'Why does Stephen Morse warn that abandoning **retributive proportionality** in favor of **Greene & Cohen’s pure consequentialist neurolaw** threatens civil liberties?',
    options: [
      'Because consequentialism requires releasing every violent offender immediately.',
      'Because retributivism always demands the death penalty for parking tickets.',
      'Because consequentialists forbid rehabilitation programs.',
      'Because if punishment drops moral desert completely and cares only about predicting future risk, the state gains grounds to detain high-risk individuals **indefinitely or pre-emptively before any crime**—and lose desert-based upper caps on punishment.',
    ],
    correctIndex: 3,
    correctExplanation:
      'In classical jurisprudence, backward-looking retributive desert acts as a protective *ceiling* ("don’t punish a petty theft by life in prison even if the thief has high risk"). Pure forward-looking risk management removes that desert ceiling unless constrained by rule-consequentialist rights.',
    teachingTakeaway:
      'Morse’s warning: retributive desert isn’t just about payback—it also serves as a vital **ceiling** against endless "preventive brain-risk detention."',
    distractorAnalysis: {
      0: { trapName: 'Incapacitation Blindness', whyTempting: 'None.', refutation: 'Consequentialism uses incapacitation when risk is high.' },
      1: { trapName: 'Proportionality Caricature', whyTempting: 'None.', refutation: 'Retributive proportionality explicitly prohibits excessive penalties.' },
      2: { trapName: 'Method Reversal', whyTempting: 'None.', refutation: 'Consequentialism strongly supports effective rehabilitation.' },
    },
  },
  {
    id: 'nsp-q262',
    number: 262,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Group-to-Individual (G2i) Inference in Forensic Neuroimaging',
    sourceAnchor: 'Faigman, Monahan & Slobogin, University of Chicago Law Review (2014)',
    stem: 'What core evidentiary problem does **Faigman, Monahan, and Slobogin’s "G2i" (Group-to-Individual)** framework expose when forensic experts present group fMRI studies in court?',
    options: [
      'Courts refuse to hear individual witnesses.',
      'Statistical variance never exists inside group studies.',
      'Group MRI averages cannot display brain folds.',
      'Neuroscience establishes probabilistic differences across **groups** ("patients with trait X show lower mean PFC activity"), whereas trials demand determining whether **this specific individual lacked capacity at the exact moment of the offense**.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Even a statistically significant group difference (`p < 0.001`) frequently exhibits massive individual overlap between patients and controls—meaning group scan data alone cannot reliably diagnose an individual’s functional mental state at crime time.',
    teachingTakeaway:
      'G2i Gap: Significant group MRI difference ≠ deterministic individual proof of legal incapacity.',
    distractorAnalysis: {
      0: { trapName: 'Legal Fiction', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Uniformity Myth', whyTempting: 'None.', refutation: 'Inter-individual overlap is precisely why G2i is risky.' },
      2: { trapName: 'Technical Foil', whyTempting: 'None.', refutation: 'Structural/averaged templates map anatomy clearly.' },
    },
  },
  {
    id: 'nsp-q263',
    number: 263,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Therapy vs. Enhancement: Daniels’ Fair Equality of Opportunity',
    sourceAnchor: 'Norman Daniels, Just Health (2008); Parens (1998)',
    stem: 'How does **Norman Daniels** traditionally anchor the **Therapy vs. Enhancement** boundary within healthcare justice?',
    options: [
      'Species-typical functioning applies only to plants.',
      'Therapy means paying out of pocket while enhancement means free care.',
      'Medicine’s justice mandate is restoring or maintaining **species-typical normal functioning** (protecting fair equality of opportunity), whereas boosting traits *above* normal baseline falls outside obligatory healthcare coverage.',
      'Daniels demands banning eyeglasses and vaccines as unnatural.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Daniels extends Rawlsian Fair Equality of Opportunity to medicine: disease impairs normal species functioning, narrowing opportunity ranges; public healthcare aims to restore species-typical baselines rather than subsidize above-average optimization.',
    teachingTakeaway:
      'Daniels = Healthcare justice covers restoring *species-typical normal functioning* (Therapy), not pushing beyond baseline (Enhancement).',
    distractorAnalysis: {
      0: { trapName: 'Domain Nonsense', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Economic Reversal', whyTempting: 'None.', refutation: 'Therapy receives public/insurance obligation.' },
      3: { trapName: 'Vaccine Error', whyTempting: 'Vaccines test the edge of therapy/enhancement.', refutation: 'Daniels supports preventive medicine protecting normal health.' },
    },
  },
  {
    id: 'nsp-q264',
    number: 264,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Algorithmic Bias in Neurotechnology (Yuste / Morningside Group)',
    sourceAnchor: 'Rafael Yuste et al., Nature (2017); Kellmeyer (2021)',
    stem: 'Why did **Yuste and the Morningside Group (2017)** specifically include **protection against algorithmic bias** inside their five core **Neurorights**?',
    options: [
      'Because machine-learning classifiers embedded inside closed-loop BCIs, neuro-diagnostics, and workplace attention trackers can inherit **training-data biases** (skull/hair conductivity exclusion in EEG, skewed socioeconomic cohorts) and covertly amplify discrimination at the neural level.',
      'Because neural decoders only run on abacuses.',
      'Because brainwaves have zero demographic differences.',
      'Because Yuste sought to outlaw all machine learning inside hospitals.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Both hardware (e.g., dry-EEG headsets failing reliably on dense/curly hair textures—Choy et al. 2022) and ML decoder priors risk systematic exclusion or biased affective/intent classification unless governed explicitly by neuroethical fairness standards.',
    teachingTakeaway:
      'Neurotech bias starts from electrode physics (hair/skull exclusion) straight through ML decoder priors—hence Yuste’s anti-bias neuroright.',
    distractorAnalysis: {
      1: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Homogeneity Myth', whyTempting: 'None.', refutation: 'Training cohorts shape decoder calibration strongly.' },
      3: { trapName: 'Luddite Distortion', whyTempting: 'None.', refutation: 'Yuste champions *equitable, debiased* neurotech.' },
    },
  },
  {
    id: 'nsp-q265',
    number: 265,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: '2024–2026 Frontier: Neuralink / Synchron / Blackrock Human BCI Trials & Consent',
    sourceAnchor: 'Klein (2020); Goering et al. (2021); Contemporary Implantable BCI Trials (2024–2026)',
    stem: 'As commercial high-channel **motor and speech BCIs** scale into multi-year human clinical trials (2024–2026), what structural conflict of interest do neuroethicists warn threatens **informed consent**?',
    options: [
      'Because FDA bans all clinical trials of assistive BCIs.',
      'Because commercial trials guarantee lifetime free upgrades by federal law.',
      'Because paralysis patients cannot communicate preferences at all.',
      'Patients with severe tetraplegia/ALS face **"therapeutic misconception"** and extreme hope asymmetry—potentially overlooking irreversible surgical risks, proprietary cloud dependencies, and long-term firmware/maintenance vulnerability when corporate hype outpaces peer-reviewed longitudinal safety data.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Severe motor/speech disability creates immense vulnerability to optimism bias and corporate PR; neuroethicists demand independent patient-advocate oversight, transparent peer-reviewed reporting, and escrowed funds for chronic explantation/maintenance.',
    teachingTakeaway:
      'High-hope paralyzed volunteers + venture-backed proprietary brain hardware = urgent need for independent consent advocacy & maintenance escrow.',
    distractorAnalysis: {
      0: { trapName: 'Regulatory Error', whyTempting: 'None.', refutation: 'FDA IDE approvals actively authorize Synchron, Neuralink, and academic BCI trials.' },
      1: { trapName: 'Legal Fantasy', whyTempting: 'None.', refutation: 'Long-term post-trial upgrade/maintenance guarantees remain an unresolved policy gap.' },
      2: { trapName: 'Autonomy Denial', whyTempting: 'None.', refutation: 'Patients with ALS/tetraplegia retain full decision-making capacity via eye-gaze/assistive communication.' },
    },
  },
  {
    id: 'nsp-q266',
    number: 266,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Persson & Savulescu vs. Sparrow on Liberal Neutrality & Moral Enhancement',
    sourceAnchor: 'Robert Sparrow, "Better Living Through Chemistry?" (JME, 2014); Persson & Savulescu (2012)',
    stem: 'What political-liberal objection does **Robert Sparrow (2014)** press against Persson & Savulescu’s advocacy of **moral bioenhancement**?',
    options: [
      'Even if we wanted to enhance "morality," pluralistic democracies deeply disagree over substantive moral values—so state-backed bioenhancement risks **imposing one partisan moral ideology biologically** rather than respecting liberal neutrality.',
      'Persson & Savulescu advocate banning all public elections.',
      'Sparrow argues democratic societies never disagree on any moral issues.',
      'Sparrow thinks pills can only enhance running speed.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Sparrow presses the *Who Decides What Counts as Moral?* problem: enhancing empathy might conflict with strict justice/impartiality, and empowering governments to tweak citizens’ moral dispositions threatens pluralistic democratic freedom.',
    teachingTakeaway:
      'Sparrow’s political question: Who gets to program the "moral" settings in moral bioenhancement?',
    distractorAnalysis: {
      1: { trapName: 'Political Caricature', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Consensus Myth', whyTempting: 'None.', refutation: 'Moral pluralism is the premise of Sparrow’s critique.' },
      3: { trapName: 'Scope Error', whyTempting: 'None.', refutation: 'Oxytocin/serotonin/propranolol studies show affective modulation.' },
    },
  },
  {
    id: 'nsp-q267',
    number: 267,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Roskies: Descriptive vs. Prescriptive Claims in Moral Neuroscience',
    sourceAnchor: 'Adina Roskies (2002); David Hume, Treatise (1739)',
    stem: 'Why does **Adina Roskies** stress Hume’s **Is–Ought Guillotine** when evaluating studies in the **Neuroscience of Ethics**?',
    options: [
      'Because showing how the brain *in fact* produces moral judgments ("is") never by itself logically entails how humans *morally ought* to act without supplying an independent normative standard.',
      'Because David Hume invented fMRI scanners in 1739.',
      'Because ethics requires ignoring all empirical facts about human psychology.',
      'Because "ought" statements can be measured directly in microvolts.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Empirical brain maps describe causal mechanisms ("is"); moving from neural mechanism to moral justification or refutation ("ought") always requires explicit normative bridging premises.',
    teachingTakeaway:
      'Never leap from "fMRI shows X" straight to "therefore X is right/wrong" without naming your normative premise!',
    distractorAnalysis: {
      1: { trapName: 'Anachronism', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Fact-Free Extremism', whyTempting: 'None.', refutation: 'Moral psychology informs feasibility and biases ("ought implies can").' },
      3: { trapName: 'Category Error', whyTempting: 'None.', refutation: 'Microvolts measure voltage, not normativity.' },
    },
  },
  {
    id: 'nsp-q268',
    number: 268,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Closed-Loop BCI Veto & "Automated Moral Responsibility" Risks',
    sourceAnchor: 'Kellmeyer et al., AJOB Neuroscience (2016); Bublitz et al. (2019)',
    stem: 'What design principle do **Kellmeyer et al. (2016)** propose as essential for preserving **moral agency and accountability** in high-speed **closed-loop neural prostheses**?',
    options: [
      'Replacing continuous neural control with paper questionnaires.',
      'Hiding all stimulation events from the patient’s awareness.',
      'Removing all human users from decision loops permanently.',
      'Building **human-in-the-loop veto windows, graded transparency alerts, and user-adjustable autonomy thresholds** ("meaningful human control" over neural actuators) rather than opaque black-box autonomous actuation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Because sub-second closed-loop control outpaces conscious reflection, Kellmeyer et al. advocate *semi-autonomous shared control*—giving users explicit notification, customizable confidence thresholds, and real-time abort/veto powers for consequential actions.',
    teachingTakeaway:
      'Closed-loop ethics = **Shared Control + Veto Architecture** (parallel to Meaningful Human Control in Suite 15!).',
    distractorAnalysis: {
      0: { trapName: 'Practical Absurdity', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Opacity Trap', whyTempting: 'Subpersonal modulation.', refutation: 'Hidden actuation undermines informed endorsement and self-knowledge.' },
      2: { trapName: 'Autonomy Erasure', whyTempting: 'Speed argument.', refutation: 'Removing user oversight maximizes responsibility gaps.' },
    },
  },
  {
    id: 'nsp-q269',
    number: 269,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Neuroenhancement Coercion in Workplaces & Military',
    sourceAnchor: 'Farah et al., Nature Reviews Neuroscience (2004); Bostrom & Sandberg (2009)',
    stem: 'Even if cognitive enhancers are **voluntary on paper**, why do **Martha Farah et al. (2004)** warn about **indirect social coercion**?',
    options: [
      'Because once peers, surgeons, or military pilots gain stamina/focus from enhancers, competitive norms or employer metrics shift upward—forcing holdouts either to medicate or lose jobs/grades.',
      'Because enhancers reduce workplace productivity by 90%.',
      'Because employers literally inject coffee into workers’ veins during sleep.',
      'Because voluntary choice can never face social pressure.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Positional competition creates collective-action traps: "voluntary" enhancement quickly morphs into de facto occupational necessity (consider commercial pilots or surgical residents facing 24-hour shift norms).',
    teachingTakeaway:
      'Indirect coercion: nobody puts a gun to your head—they just raise the curve until unenhanced baseline looks like underperformance.',
    distractorAnalysis: {
      1: { trapName: 'Efficacy Reversal', whyTempting: 'None.', refutation: 'Wakefulness agents measurably sustain vigilance during fatigue.' },
      2: { trapName: 'Literal Caricature', whyTempting: 'None.', refutation: 'Coercion works primarily through competitive norms and institutional incentives.' },
      3: { trapName: 'Naive Libertarianism', whyTempting: 'None.', refutation: 'Structural market pressures strongly constrain nominally free choices.' },
    },
  },
  {
    id: 'nsp-q270',
    number: 270,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: '2024–2026 Frontier: Unilateral vs. Bilateral Neuro-Privacy in Workplace Telemetry',
    sourceAnchor: 'Nita Farahany, The Battle for Your Brain (2023); UNESCO (2025)',
    stem: 'What real-world commercial deployment does **Nita Farahany (2023)** cite to show **workplace cognitive surveillance** is already here rather than distant sci-fi?',
    options: [
      'Mind-reading satellites reading every pedestrian’s credit card PIN from orbit.',
      'Surgical implantation of Bluetooth chips in all newborns.',
      'Employers banning all coffee breaks via fMRI.',
      'Mining, logistics, and factory firms deploying **EEG-equipped safety helmets/caps** to monitor worker fatigue, drowsiness, and attention levels continuously—creating asymmetric power where employers track brainwaves under "safety" banners.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Farahany documents existing commercial fatigue/attention EEG wearables (e.g., SmartCap in mining/trucking, focus headbands in offices/schools), demonstrating urgent practical need for workplace neurorights limiting data retention, algorithmic firing, and coercive monitoring.',
    teachingTakeaway:
      'Workplace EEG caps are already deployed under "safety/fatigue" labels—making workplace **mental privacy** an immediate policy fight.',
    distractorAnalysis: {
      0: { trapName: 'Sci-Fi Orbital Myth', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Invasive Fiction', whyTempting: 'None.', refutation: 'Workplace neuro-monitoring uses *non-invasive* wearable EEG.' },
      2: { trapName: 'Hardware Mismatch', whyTempting: 'None.', refutation: 'You cannot wear a multi-ton fMRI scanner while driving a truck.' },
    },
  },
  {
    id: 'nsp-q271',
    number: 271,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Bostrom & Sandberg: Why "Natural" Baseline Isn’t Morally Sacred',
    sourceAnchor: 'Bostrom & Sandberg (2009); Buchanan (2011)',
    stem: 'How does **Allen Buchanan / Bostrom & Sandberg’s** critique of **"Evolutionary Optimality"** respond to critics warning against "playing God with evolved human nature"?',
    options: [
      'Evolution is a blind tinkerer optimizing **gene replication under ancestral constraints**—frequently leaving suboptimal tradeoffs (cognitive biases, dementia, limited empathy, myopia) that human medicine and literacy already routinely improve upon.',
      'Humans should abandon eyeglasses, antibiotics, and written books as unnatural.',
      'Genes deliberately plan out 21st-century bioethics.',
      'Evolution always guarantees maximal ethical perfection.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Buchanan (*Better Than Human*) and Bostrom–Sandberg expose the fallacy of treating our evolved baseline as a finely tuned crystal masterpiece: human culture *already* massively re-engineered our minds via agriculture, literacy, and vaccines.',
    teachingTakeaway:
      'Evolution isn’t a wise engineer—it’s a blind Pleistocene scrap-yard tinkerer; literacy itself already hacked human cortex!',
    distractorAnalysis: {
      1: { trapName: 'Reductio Misattribution', whyTempting: 'None.', refutation: 'This is the *reductio* they deploy *against* naive "natural = good" critics.' },
      2: { trapName: 'Teleological Fiction', whyTempting: 'None.', refutation: 'Natural selection is non-foresighted.' },
      3: { trapName: 'Panglossian Fallacy', whyTempting: 'None.', refutation: 'Natural selection produces evolutionary trade-offs, not perfection.' },
    },
  },
  {
    id: 'nsp-q272',
    number: 272,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Informed Consent & Incapacity in Psychiatric DBS Trials',
    sourceAnchor: 'Dunn et al. (2011); Pugh, Maslen & Savulescu (2017)',
    stem: 'Why do ethics boards scrutinize **informed consent** especially closely in clinical trials of **DBS for severe, treatment-resistant depression or anorexia nervosa**?',
    options: [
      'Because anorexia trials never require ethics approval.',
      'Because desperation after years of failed treatments, combined with **illness-induced hopelessness or impaired valuation**, can distort risk perception—yet blanket exclusion would paternalistically deny severely suffering patients promising care.',
      'Because depressed patients are legally stripped of human status.',
      'Because DBS electrodes never touch brain tissue.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clinical neuroethics balances *vulnerability protection* (rigorous MacCAT-CR decisional-capacity assessment against desperation/misconception) against *respect for autonomy* (not assuming psychiatric illness automatically renders someone incompetent to consent).',
    teachingTakeaway:
      'Psychiatric DBS consent = test real decisional capacity rigorously without paternalistically disqualifying suffering adults.',
    distractorAnalysis: {
      0: { trapName: 'Regulatory Error', whyTempting: 'None.', refutation: 'Invasive neurosurgical trials undergo strictest IRB/ethics review.' },
      2: { trapName: 'Rights Denial', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Surgical Error', whyTempting: 'None.', refutation: 'DBS places intracranial leads stereotactically.' },
    },
  },
  {
    id: 'nsp-q273',
    number: 273,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Extended Mind + Closed-Loop BCI Legal Status (Assault vs. Property Damage)',
    sourceAnchor: 'Carter & Palermos (2016); Bublitz (2019); Levy (2007)',
    stem: 'If an attacker hacks or smashes a user’s deeply integrated **closed-loop neural prosthesis** (or permanent memory/speech BCI), why do extended-mind neuroethicists argue the offense should be treated closer to **assault / violation of Mental Integrity** than mere property damage?',
    options: [
      'Because silicon costs more than human flesh.',
      'Because once a bidirectional neuroprosthesis satisfies deep cognitive integration inside the user’s **extended mind / bodily agency loop**, sabotaging it directly impairs *constitutive mental functioning and personal autonomy*, not just an external gadget.',
      'Because all smartphones count as literal biological organs.',
      'Because property laws do not exist for electronics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'J. Adam Carter & Orestis Palermos (2016) extend Clark–Chalmers and Levy directly into neuro-law: damaging a tightly coupled cognitive/neural prosthesis constitutes *personal/mental assault* rather than mere misdemeanor vandalism.',
    teachingTakeaway:
      'Hack a deeply coupled BCI and you don’t just break a gadget—you assault a person’s **extended mental integrity**.',
    distractorAnalysis: {
      0: { trapName: 'Financial Reduction', whyTempting: 'None.', refutation: 'The shift rests on *constitutive agency*, not retail price.' },
      2: { trapName: 'Cognitive Bloat', whyTempting: 'Criticizes loose EM.', refutation: 'Carter & Palermos apply strict coupling/integration gates, not every casual phone.' },
      3: { trapName: 'Legal Fiction', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q274',
    number: 274,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Neuroscience of Free Will vs. Practical Compatibilist Law',
    sourceAnchor: 'Stephen J. Morse (2006); Eddy Nahmias (2011)',
    stem: 'How do **Stephen Morse** and experimental philosopher **Eddy Nahmias** counter claims that brain scans showing unconscious precursors undermine moral responsibility?',
    options: [
      'They claim fMRI proves humans have no unconscious brain activity.',
      'They argue unconscious motor cortex activity excuses all murders.',
      'They both endorse libertarian soul-magic.',
      'They argue ordinary people actually equate free will with **reasons-responsive, uncoerced agency** (compatibilism)—not conscious uncaused miracles—and showing neural precursors simply maps the physical implementation of ordinary choice rather than proving manipulation.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Nahmias’s empirical surveys and Morse’s legal philosophy converge: when mechanistic neural stories are framed cleanly *without* dualist "bypassing" illusions ("neurons fired *so* your decision happened" vs. "neurons *implement* your deliberation"), compatibilist moral accountability survives intact.',
    teachingTakeaway:
      'Neurons don’t *bypass* your deliberation—they *are* the physical machinery implementing your deliberation!',
    distractorAnalysis: {
      0: { trapName: 'Empirical Denial', whyTempting: 'None.', refutation: 'Subpersonal processing pervades cognition.' },
      1: { trapName: 'BOS Reversal', whyTempting: 'None.', refutation: 'Exact opposite of Morse.' },
      2: { trapName: 'Libertarian Misread', whyTempting: 'None.', refutation: 'Both are explicit compatibilists.' },
    },
  },
  {
    id: 'nsp-q275',
    number: 275,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: '2024–2026 Frontier: Dual-Use Military BCIs & International Humanitarian Law',
    sourceAnchor: 'Ienca, Jotterand & Elger (2018); Munyon (2018); UNESCO (2025)',
    stem: 'What distinctive legal gap arises when militaries develop **non-lethal neuro-weapons** or **cognitive-augmentation BCIs** for soldiers (e.g., closed-loop vigilance enhancers or rapid threat-detection decoders)?',
    options: [
      'Existing Chemical/Biological Weapons Conventions cover molecular agents cleanly yet leave **directed neuro-modulation, soldier cognitive enhancement consent under military command, and autonomous target-cued BCIs** ambiguously regulated under International Humanitarian Law (IHL).',
      'Military BCIs work exclusively via astrology.',
      'Soldiers automatically become immune to bullets once wearing EEG caps.',
      'International Humanitarian Law forbids soldiers from wearing helmets.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Dual-use neurotech blurs therapy/enhancement and defensive monitoring vs. coercive modulation: under military hierarchy, subordinate soldiers face acute **Cognitive Liberty** barriers to refusing performance boosters, while rapid BCI target-cued loops complicate IHL **Article 36** meaningful human accountability.',
    teachingTakeaway:
      'Military BCIs test IHL: subordinate soldiers can’t easily say "no" to command enhancements, and brain-coupled targeting blurs combatant liability.',
    distractorAnalysis: {
      1: { trapName: 'Nonsense Foil', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Sci-Fi Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q276',
    number: 276,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Cognitive Liberty: Positive vs. Negative Dimensions',
    sourceAnchor: 'Wrye Sententia (2004); Jan Christoph Bublitz (2013)',
    stem: 'Why would a purely **negative** right ("nobody can force a drug/chip into my brain") capture only *half* of **Cognitive Liberty**?',
    options: [
      'Because negative rights apply only to mathematics.',
      'Because positive cognitive liberty forces everyone to take LSD daily.',
      'Because Cognitive Liberty also protects the **positive autonomy** of competent adults to explore, modulate, or enhance their own mental states safely without paternalistic state prohibition.',
      'Because negative rights allow states to implant chips forcibly.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Coined by Sententia and Boire and formalized by Bublitz, Cognitive Liberty joins negative immunity against unwanted neural intrusion with positive freedom over one’s own consciousness (subject to non-harm to others).',
    teachingTakeaway:
      'Two sides of Cognitive Liberty: Shield against forced mental intrusion (Negative) + Freedom to steer your own mind (Positive).',
    distractorAnalysis: {
      0: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Coercion Reversal', whyTempting: 'Confuses liberty to choose with mandate.', refutation: 'Liberty protects voluntary choice, never compulsion.' },
      3: { trapName: 'Total Inversion', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q277',
    number: 277,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Eran Klein et al. (2016): Emotion Regulation via Adaptive DBS',
    sourceAnchor: 'Eran Klein, Sara Goering, Josh Gagne, Cynthia Shea, Rachel Franklin, Samantha Zorwich, Jonathan Stamm & Eberhard Fetz (2016)',
    stem: 'In Eran Klein et al.’s (2016) empirical neuroethics interviews with implanted **psychiatric DBS** patients, what ambivalence did patients express toward hypothetical **closed-loop mood-regulating algorithms**?',
    options: [
      'Patients complained DBS cured their arthritis too fast.',
      'No patient ever wondered about agency or emotional authenticity.',
      'While welcoming automated relief from sudden depressive/OCD spirals, patients worried about losing **normal emotional range** ("if a device auto-deletes sadness at my mother’s funeral, is my grief real?") and losing epistemic clarity over what comes from *me* vs. *the device*.',
      'Patients unanimously demanded zero personal awareness or override controls.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Klein et al. (2016) surfaced subtle lived phenomenology: adaptive closed-loop mood smoothing risks flattening appropriate grief/anxiety and blurring emotional self-attribution ("Did I calm down, or did the algorithm bump my gain?").',
    teachingTakeaway:
      'Adaptive mood BCIs raise a subtle human question: *Should* a chip auto-erase grief at a funeral, and how do you tell *your* calm from *its* voltage?',
    distractorAnalysis: {
      0: { trapName: 'Medical Confusion', whyTempting: 'None.', refutation: 'DBS targets neural circuits, not joints.' },
      1: { trapName: 'Empirical Denial', whyTempting: 'None.', refutation: 'Identity and agency ambivalence appeared repeatedly in interviews.' },
      3: { trapName: 'Preference Reversal', whyTempting: 'None.', refutation: 'Patients strongly valued visibility and ability to verify/override.' },
    },
  },
  {
    id: 'nsp-q278',
    number: 278,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Kaposy / Levy / Parens: Medicalization of Shyness & Sadness',
    sourceAnchor: 'Carl Elliott, Better Than Well (2003); Horwitz & Wakefield (2007); Parens (2005)',
    stem: 'How does the **Subfield 2** critique of **diagnostic bracket-creep** (medicalizing normal grief or temperamental shyness) fuel **Subfield 3** debates over pharmaceutical enhancement?',
    options: [
      'Once normal temperament or sorrow gets relabeled as DSM pathology ("Social Anxiety Disorder" for shyness; bereavement as MDD), pharmaceutical marketing shifts cosmetic/enhancement use seamlessly into reimbursed "therapy"—blurring genuine clinical need and cultural conformity.',
      'It eliminates all ethical questions about enhancement.',
      'It proves SSRIs have no effect on serotonin transporters.',
      'It demonstrates shyness is caused by infectious bacteria.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Cross-subfield linkage: shrinking the threshold of "disorder" (Subfield 2) automatically expands the domain of "therapy" vs. "enhancement" (Subfield 3), enabling pharmacological conformity to social ideals (Parens’ complicity critique).',
    teachingTakeaway:
      'Every time DSM widens "disorder," yesterday’s personality quirk becomes today’s reimbursable pharmacological target!',
    distractorAnalysis: {
      1: { trapName: 'Simplification Error', whyTempting: 'None.', refutation: 'It *intensifies* authenticity and complicity dilemmas.' },
      2: { trapName: 'Pharmacology Denial', whyTempting: 'None.', refutation: 'SSRIs measurably inhibit SERT.' },
      3: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q279',
    number: 279,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Neuroimaging in Civil Tort Law (Chronic Pain Biomarkers)',
    sourceAnchor: 'Adam Kolber (2007); Salomons & Davis (2013)',
    stem: 'Beyond criminal trials, what double-edged hazard arises if civil personal-injury courts demand **objective fMRI pain signatures** (e.g., Wager’s Neurologic Pain Signature) to prove chronic pain damages?',
    options: [
      'fMRI scanners physically eliminate all chronic pain instantaneously.',
      'It forces plaintiffs with real centralized/nociplastic pain whose patterns deviate from acute thermal-pain signatures to be unfairly dismissed as malingerers—committing a diagnostic **false-negative injustice**.',
      'Pain signatures work solely on broken wrists.',
      'Tort law forbids compensating pain and suffering altogether.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Tor Wager et al. (2013) developed sensitive acute nociceptive fMRI signatures, yet bioethicists (Davis, Kolber) warn chronic clinical pain recruits shifting affective-prefrontal networks—so treating an acute lab biomarker as a legal pass/fail gate risks unjustly invalidating genuine chronic sufferers.',
    teachingTakeaway:
      'Legal danger of "pain-scan lie detectors": acute thermal fMRI classifiers can falsely reject real chronic pain patients!',
    distractorAnalysis: {
      0: { trapName: 'Diagnostic-Cure Confusion', whyTempting: 'None.', refutation: 'fMRI observes BOLD signals; it does not cure pain.' },
      2: { trapName: 'Anatomical Restriction', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Legal Error', whyTempting: 'None.', refutation: 'Tort damages routinely compensate subjective pain.' },
    },
  },
  {
    id: 'nsp-q280',
    number: 280,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: '2024–2026 Frontier: Brain Organoids & Ex Vivo Consciousness Ethics',
    sourceAnchor: 'Farahany, Greely et al., Nature (2018); Lavazza & Massimini (2018); Sawai et al. (2022)',
    stem: 'How do **Metzinger’s PSM/MPE** and **Integrated Information/Complexity metrics (PCI)** inform emerging 2024–2026 neuroethics governance of **human brain organoids and chimeras**?',
    options: [
      'Because vascularized, sensory-coupled cortical organoids displaying complex spontaneous oscillations raise a **precautionary sentience threshold question**—prompting ethicists (Greely, Farahany, Lavazza) to propose complexity/PCI monitoring before pain or rudimentary conscious experience could plausibly emerge.',
      'Because organoids consist solely of plastic LEGO bricks.',
      'Because ethicists demand implanting human organoids into all public smartphones.',
      'Because brain organoids already deliver full courtroom legal testimony.',
    ],
    correctIndex: 0,
    correctExplanation:
      'While current millimeter-scale organoids lack vascularization, thalamocortical loops, and sensory embodiment needed for a Beast Machine or PSM, 2022–2026 advances (human–rodent neural integration, retinal-coupled organoids) motivate precautionary governance anchored in empirical consciousness markers.',
    teachingTakeaway:
      'Brain organoid ethics = apply empirical consciousness science (PCI, thalamocortical/interoceptive loops) proactively *before* accidental sentience arises.',
    distractorAnalysis: {
      1: { trapName: 'Material Absurdity', whyTempting: 'None.', refutation: 'Organoids are 3D iPSC-derived human neural tissues.' },
      2: { trapName: 'Sci-Fi Fabrication', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Overstatement', whyTempting: 'None.', refutation: 'Current organoids lack language or developed cognitive circuits.' },
    },
  },
  {
    id: 'nsp-q281',
    number: 281,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Cognitive Enhancement vs. Motivational Enhancement',
    sourceAnchor: 'Bostrom & Sandberg (2009); Kjærsgaard (2015)',
    stem: 'What empirical finding about students using non-medical prescription stimulants (Adderall/methylphenidate) underscores the importance of distinguishing **cognitive capacity** from **motivational/task-enjoyment effects**?',
    options: [
      'Subjective confidence and objective accuracy always rise identically.',
      'Adderall instantly teaches fluent Mandarin overnight.',
      'Stimulants put healthy students to deep sleep within 3 minutes.',
      'Healthy students often experience **elevated subjective arousal, task engagement, and perceived confidence** on mundane chores even when objective memory/IQ test gains are modest or zero ("motivational enhancement" masquerading as genius pills).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Ilieva, Boland & Farah (2013) demonstrated a famous placebo-controlled dissociation: mixed amphetamine salts boosted *perceived* performance and drive on boring tasks while yielding negligible objective improvements across memory/reasoning batteries in healthy young adults.',
    teachingTakeaway:
      'Ilieva & Farah (2013): Stimulants often boost *wakeful drive and confidence* far more than raw objective intelligence!',
    distractorAnalysis: {
      0: { trapName: 'Metacognitive Error', whyTempting: 'None.', refutation: 'Stimulants frequently inflate *perceived* competence above objective gain.' },
      1: { trapName: 'Magic-Learning Myth', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Pharmacology Reversal', whyTempting: 'None.', refutation: 'Stimulants promote wakefulness.' },
    },
  },
  {
    id: 'nsp-q282',
    number: 282,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Extended Mind Parity & Cognitive Offloading Deskilling',
    sourceAnchor: 'Neil Levy (2007); Shannon Vallor (2015); Risko & Gilbert (2016)',
    stem: 'If Neil Levy’s **Parity Principle** treats internal pills and external GPS/AI tools symmetrically, what symmetric ethical worry applies to *both*?',
    options: [
      'Both can induce **cognitive/moral deskilling**—weakening unassisted spatial navigation, memory retrieval, or independent moral deliberation when agents over-rely passively on automated external or chemical crutches.',
      'Neither pills nor external apps can ever alter cognitive habits.',
      'Only pills can cause habit dependency; external AI never affects human memory.',
      'Deskilling improves navigational hippocampus volume automatically.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Parity works cleanly here too: just as chronic GPS offloading shrinks hippocampal spatial memory and over-reliance on LLM co-pilots risks epistemic deskilling (Suite 14), uncritical pharmacological dependence can displace durable metacognitive strategies.',
    teachingTakeaway:
      'Parity in reverse: if external AI crutches can deskill us, and internal chemical shortcuts can too, apply *symmetric* resilience standards to both!',
    distractorAnalysis: {
      1: { trapName: 'Plasticity Denial', whyTempting: 'None.', refutation: 'Use-dependent neuroplasticity responds to both offloading and pharmacology.' },
      2: { trapName: 'Asymmetry Error', whyTempting: 'Violates Parity.', refutation: 'GPS and AI tools measurably alter user recall and critical skill retention.' },
      3: { trapName: 'Neuroanatomy Reversal', whyTempting: 'London taxi drivers *grew* posterior hippocampus by *not* using GPS!', refutation: 'Over-offloading reduces spatial hippocampus engagement.' },
    },
  },
  {
    id: 'nsp-q283',
    number: 283,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Mental Integrity vs. Persuasion vs. Covert Neuromarketing',
    sourceAnchor: 'Ienca & Andorno (2017); Susser, Roessler & Nissenbaum (2019); Bublitz (2013)',
    stem: 'In distinguishing ordinary persuasive advertising from unlawful violations of **Mental Integrity** and **Cognitive Liberty**, what functional threshold do neuroethicists use?',
    options: [
      'Whether the company spent more than $100.',
      'Every billboard automatically violates Mental Integrity.',
      'Whether the influence **bypasses or subverts the agent’s conscious deliberative reasons-responsiveness** (e.g., subpersonal neural modulation, covert timing tuned to real-time affective EEG vulnerability) rather than engaging explicit rational/cultural persuasion.',
      'Whether the advertisement uses blue ink instead of black ink.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Drawing on Susser et al.’s theory of manipulation and Bublitz’s cognitive-liberty criteria, persuasion appeals openly to reasons we can evaluate and reject, whereas covert neural/closed-loop manipulation exploits subpersonal vulnerabilities beneath reflective defense.',
    teachingTakeaway:
      'Persuasion = open appeal you can argue back against; Mental-Integrity violation = stealthy subpersonal bypass of your deliberative radar.',
    distractorAnalysis: {
      0: { trapName: 'Monetary Nonsense', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Hyperbolic Collapse', whyTempting: 'None.', refutation: 'Equating every public message with brainwashing trivializes genuine cognitive liberty.' },
      3: { trapName: 'Trivial Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q284',
    number: 284,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Moral Responsibility Under Hybrid Closed-Loop DBS: Forward vs. Backward Looking',
    sourceAnchor: 'Hannah Maslen, Jonathan Pugh & Julian Savulescu (2015); Eran Klein (2016)',
    stem: 'Suppose a patient’s **adaptive DBS** algorithm transiently triggers mild disinhibition contributing to an impulsive shoplifting incident *before* the patient notices the parameter shift. How do **forward-looking** and **backward-looking** responsibility analyses handle this?',
    options: [
      'Backward-looking blameworthiness is **mitigated** if the unexpected algorithmic stimulation genuinely compromised volitional control without prior user negligence—while **forward-looking responsibility** shifts onto clinician–patient–engineer duties to recalibrate thresholds, log telemetry, and install user alerts.',
      'Manufacturers hold zero product-safety duties for medical software.',
      'The patient receives triple prison time solely for having a battery.',
      'The titanium battery casing goes to criminal trial as a person.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Like autonomous-vehicle shared-control law, unforeseen algorithmic neuro-modulation mitigates retrospective personal blame (absent knowing user misuse like cranking parameters intentionally), while generating strict *prospective* safety, logging, and recalibration duties.',
    teachingTakeaway:
      'Hybrid BCI/DBS mishaps split responsibility: mitigate *backward blame* for unendorsed algorithmic glitches; tighten *forward engineering & monitoring duties*.',
    distractorAnalysis: {
      1: { trapName: 'Liability Denial', whyTempting: 'None.', refutation: 'Medical device makers face strict software/product safety standards.' },
      2: { trapName: 'Punitive Absurdity', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Object Personification', whyTempting: 'None.', refutation: 'Hardware lacks moral agency.' },
    },
  },
  {
    id: 'nsp-q285',
    number: 285,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Greene’s Personal vs. Impersonal Trolley Criteria Revised',
    sourceAnchor: 'Joshua D. Greene et al. (2009); Mikhail (2007)',
    stem: 'In his follow-up empirical work (Greene et al., 2009), what specific causal-motor variable did Greene isolate—beyond vague "emotionality"—as driving people’s strong deontological refusal in the **Footbridge** dilemma?',
    options: [
      'Whether the trolley happened to be painted red.',
      'Only whether the person in the dilemma wore glasses.',
      'Whether participants disliked trains in childhood.',
      'The intersection of **personal physical force** (directly pushing with hands/muscles) and using harm as a **means** rather than an unintended side-effect (**Doctrine of Double Effect**).',
    ],
    correctIndex: 3,
    correctExplanation:
      'Greene et al. (2009) tested remote-trapdoor variations and found *both* intended-means structure (Doctrine of Double Effect) and direct physical muscle force interact to trigger emotional refusal—reinforcing his argument that physical-force heuristics are morally irrelevant noise.',
    teachingTakeaway:
      'Greene (2009): Direct bodily *pushing force* + *harm as a means* trigger the anti-harm alarm (whereas pushing a remote switch bypasses the physical-force trigger!).',
    distractorAnalysis: {
      0: { trapName: 'Trivial Feature', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Irrelevant Detail', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Biographical Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q286',
    number: 286,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Roskies’ Two Branches: Cross-Pollination Example',
    sourceAnchor: 'Adina Roskies (2002)',
    stem: 'Which scenario best demonstrates how **Roskies’ two branches** of neuroethics actively **cross-pollinate** each other?',
    options: [
      'Writing hospital billing rules for cafeteria food.',
      'Never allowing ethicists and neuroscientists to read each other’s papers.',
      'Discovering via moral neuroscience that severe orbitofrontal damage compromises affective impulse valuation (*Neuroscience of Ethics*) directly informs how criminal law and clinicians evaluate DBS consent and sentencing (*Ethics of Neuroscience*).',
      'Measuring knee reflexes in frogs without ever mentioning ethics.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Though analytically distinct, discoveries in the Neuroscience of Ethics (how frontal/limbic systems mediate empathy, self-control, and valuation) feed straight into Ethics of Neuroscience policy (consent competence, forensic culpability, enhancement limits).',
    teachingTakeaway:
      'Roskies’ two lanes aren’t walled silos—discoveries about *how brains judge morally* transform *how we regulate brain tech and law*.',
    distractorAnalysis: {
      0: { trapName: 'Administrative Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Anti-Interdisciplinary Error', whyTempting: 'None.', refutation: 'Roskies explicitly founded neuroethics to bridge both.' },
      3: { trapName: 'Non-Ethical Biology', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q287',
    number: 287,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Brain-Reading & Mental Privacy vs. Behavioral Surveillance Inference',
    sourceAnchor: 'Ienca & Andorno (2017); Susser & Cabrera (2024)',
    stem: 'Why do **Susser & Cabrera (2024)** and **Ienca** argue that **"mental privacy"** rules must scrutinize *inferred* mental states—not solely raw EEG/fMRI waveforms?',
    options: [
      'Because digital proxies have zero predictive power.',
      'Because EEG waves cannot be stored on computers.',
      'Because eye-tracking requires open brain surgery.',
      'Because modern AI can infer identical intimate mental health, affective, and political states from **non-neural digital proxies** (eye-tracking, pupil dilation, voice prosody, keystroke rhythms)—making neuro-data-only statutes easy to bypass unless **mental privacy covers psychological inference broadly**.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Linking Levy’s Parity Principle with modern privacy law: if Meta/Apple VR headsets infer cognitive load, attraction, or depression accurately via pupillometry and micro-expressions without touching EEG, protecting *only* EEG leaves mental privacy wide open.',
    teachingTakeaway:
      'Mental privacy gap: don’t guard EEG electrodes while letting VR eye-tracking and voice AI infer the exact same thoughts unregulated!',
    distractorAnalysis: {
      0: { trapName: 'Capability Denial', whyTempting: 'None.', refutation: 'Pupillometry and gaze robustly track arousal, load, and attention.' },
      1: { trapName: 'Tech Denial', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Invasiveness Error', whyTempting: 'None.', refutation: 'Eye-tracking uses harmless infrared cameras.' },
    },
  },
  {
    id: 'nsp-q288',
    number: 288,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Boorse / Wakefield vs. Enhancement Boundary',
    sourceAnchor: 'Norman Daniels (2000); Wakefield (1992); Bostrom & Sandberg (2009)',
    stem: 'How does **Subfield 2’s** debate between **Boorse and Wakefield** over "what counts as normal functioning vs. disorder" directly destabilize **Subfield 3’s** "Therapy vs. Enhancement" border?',
    options: [
      'It proves therapy and enhancement never intersect.',
      'If clinicians and philosophers cannot agree on a clean, value-free biological line separating *dysfunction* from *low-normal trait variance* (e.g., normal age-related memory decline or mild attention variance), then deciding what counts as "restorative therapy" vs. "illicit enhancement" stays inherently contested.',
      'It guarantees every citizen has identical memory performance.',
      'It shows philosophy of psychiatry has no connection to neuroethics.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Therapy presupposes a baseline of *normal healthy function* (Subfield 2). Because aging memory loss, mild sadness, and statistical attention tails blur Boorse’s statistical cutoffs and Wakefield’s evolutionary thresholds, the Therapy/Enhancement border blurs right along with them.',
    teachingTakeaway:
      'Blurry "disorder" border (Subfield 2) = blurry "therapy vs. enhancement" border (Subfield 3)!',
    distractorAnalysis: {
      0: { trapName: 'Silo Error', whyTempting: 'None.', refutation: 'The two borders are conceptually coupled.' },
      2: { trapName: 'Uniformity Myth', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Field Isolation', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q289',
    number: 289,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Neuro-Determinism & Reactive Attitudes (Strawson vs. Greene–Cohen)',
    sourceAnchor: 'P. F. Strawson, "Freedom and Resentment" (1962); Greene & Cohen (2004); Morse (2006)',
    stem: 'How does **P. F. Strawson’s** classic compatibilist account of **reactive attitudes** (resentment, gratitude, indignation) reinforce **Stephen Morse’s** resistance to **Greene & Cohen’s** consequentialist neurolaw revolution?',
    options: [
      'Strawson endorses locking up innocent citizens for deterrence.',
      'Greene & Cohen cite Strawson as agreeing that retributivism is invincible.',
      'Strawson argues interpersonal **reactive attitudes** are deeply woven into human social life and depend on *local interpersonal quality of will*—not metaphysical libertarian souls—so neuroscientific determinism cannot rationally abolish blame or excuse normal agents unless local interpersonal capacity breaks.',
      'Strawson proves humans feel zero resentment toward intentional betrayal.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Strawson’s *objective attitude* (viewing someone as a malfunctioning mechanism to be managed/treated rather than blamed) applies appropriately only to severe local incapacity (psychosis, infancy)—confirming Morse’s thesis that universal determinism does not justify treating all responsible agents merely as broken machines.',
    teachingTakeaway:
      'Strawson + Morse: Viewing *everyone* purely through Greene–Cohen’s clinical "objective attitude" would hollow out human interpersonal respect.',
    distractorAnalysis: {
      0: { trapName: 'Consequentialist Extremism', whyTempting: 'None.', refutation: 'Strawson explicitly opposes purely manipulative utilitarian treatment of responsible persons.' },
      1: { trapName: 'Citation Reversal', whyTempting: 'None.', refutation: 'Greene & Cohen explicitly try to overcome Strawsonian retributive intuition.' },
      3: { trapName: 'Psychology Denial', whyTempting: 'None.', refutation: 'Strawson treats reactive attitudes as foundational to human relationship.' },
    },
  },
  {
    id: 'nsp-q290',
    number: 290,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Diminished Culpability vs. Bifurcated Guilt/Sentencing Phases',
    sourceAnchor: 'Stephen J. Morse (2006, 2011); Farahany (2016)',
    stem: 'Why are US courts far more receptive to admitting brain scans during the **sentencing/mitigation phase** than during the **guilt/insanity phase**?',
    options: [
      'Because guilt phases only prosecute corporations.',
      'Because guilt/insanity requires crossing strict binary legal thresholds (*mens rea* absence or M’Naghten cognitive blindness), whereas sentencing allows **broad contextual mitigation** showing partial impairment of impulse control, trauma, or diminished moral blameworthiness.',
      'Because judges cannot read MRI images before noon.',
      'Because sentencing phases forbid all defense evidence.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In *mens rea* or M’Naghten insanity, a defendant who planned a crime knowing it was illegal loses—even with frontal damage. Yet at sentencing, partial diminished rationality/impulse capacity ("diminished culpability") legitimately mitigates punishment severity (subject to the double-edged future-dangerousness hazard).',
    teachingTakeaway:
      'Guilt/Insanity = strict binary door; Sentencing = graded dimmer switch where corroborating neuro-impairment often mitigates.',
    distractorAnalysis: {
      0: { trapName: 'Scope Error', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Absurdity Foil', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Legal Reversal', whyTempting: 'None.', refutation: 'Capital/felony mitigation rules are explicitly broad.' },
    },
  },
  {
    id: 'nsp-q291',
    number: 291,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Mental Privacy Definition Check',
    sourceAnchor: 'Ienca & Andorno (2017); Yuste et al. (2017)',
    stem: 'What core harm does the neuroright to **Mental Privacy** specifically prevent?',
    options: [
      'Non-consensual **extraction, retention, decoding, or commercial/state commodification** of raw neural data and inferred unspoken mental states.',
      'Discussing philosophy out loud in a seminar.',
      'Allowing doctors to treat epilepsy with informed consent.',
      'Reading published medical textbooks.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Mental Privacy protects the informational boundary of the brain—ensuring neural recordings and decoded cognitive/affective profiles aren’t harvested, leaked, sold, or weaponized without explicit, informed, revocable consent.',
    teachingTakeaway:
      'Mental Privacy = protecting the *informational boundary* around your unspoken brain activity.',
    distractorAnalysis: {
      1: { trapName: 'Speech Confusion', whyTempting: 'None.', refutation: 'Voluntary public speech is outside mental-privacy intrusion.' },
      2: { trapName: 'Clinical Confusion', whyTempting: 'None.', refutation: 'Consensual medical diagnostics uphold autonomy.' },
      3: { trapName: 'Public Domain Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q292',
    number: 292,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Self-Model Theory Meets DBS: Phenomenal Opacity of Mood Modulation',
    sourceAnchor: 'Metzinger (2009); Klein et al. (2016); Kraemer (2013)',
    stem: 'Synthesizing **Subfield 1 (Metzinger’s Transparency)** and **Subfield 3 (Closed-Loop DBS)**, why is an **opaque visual indicator** (showing the patient when adaptive DBS changes gain) ethically helpful for agency?',
    options: [
      'Because Metzinger favors turning every patient’s vision completely black.',
      'Because transparency always increases patient self-knowledge in Metzinger.',
      'Because visual LEDs directly charge intracranial batteries.',
      'Because without feedback, closed-loop mood modulation operates **transparently** inside the PSM—making the patient mistake algorithmic affective nudges for purely spontaneous personal feelings—whereas subtle telemetry restores **epistemic opacity** and reflective endorsement.',
    ],
    correctIndex: 3,
    correctExplanation:
      'Bridging Subfields 1 & 3: if an adaptive mood implant alters valence silently inside a transparent PSM, the user lacks introspective access to whether a shift came from life context or stimulation. Providing gentle state-logging/feedback restores *opacity* and self-governance!',
    teachingTakeaway:
      'Subfield 1 + 3 synthesis: Silent BCI mood tweaks stay *transparent* (hidden authorship); transparent-dashboard alerts restore *opacity* and agency!',
    distractorAnalysis: {
      0: { trapName: 'Visual Harm Foil', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Terminology Trap', whyTempting: 'Everyday "transparent."', refutation: 'In Metzinger, *transparency* conceals mechanism; *opacity* reveals it!' },
      2: { trapName: 'Engineering Nonsense', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q293',
    number: 293,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Moral Bioenhancement: Oxytocin In-Group Bias Counterexample',
    sourceAnchor: 'De Dreu et al., Science (2010); Persson & Savulescu (2012)',
    stem: 'What empirical finding about **oxytocin** (De Dreu et al., 2010) serves as a stark cautionary tale against simplistic "pro-social pill" proposals in **moral bioenhancement**?',
    options: [
      'Oxytocin completely abolished all human memory.',
      'Oxytocin turned humans into strictly solitary hermits with zero group loyalty.',
      'Oxytocin exists only in jellyfish.',
      'Oxytocin did not create universal cosmopolitan love—instead it heightened **in-group favoritism alongside defensive out-group derogation/aggression**, demonstrating that biochemical "empathy boosters" can worsen tribal polarization.',
    ],
    correctIndex: 3,
    correctExplanation:
      'De Dreu’s *Science* study showed intranasal oxytocin boosted in-group cooperation *and* pre-emptive aggression toward competing out-groups—proving affective neuro-interventions have context-sensitive tribal trade-offs rather than simple "more love" dials.',
    teachingTakeaway:
      'Oxytocin warning: boosting in-group bonding chemically can simultaneously sharpen *out-group tribal hostility*!',
    distractorAnalysis: {
      0: { trapName: 'Amnesia Fiction', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Social Reversal', whyTempting: 'None.', refutation: 'Oxytocin strengthened in-group parochial bonding.' },
      2: { trapName: 'Species Error', whyTempting: 'None.', refutation: 'Oxytocin is a conserved mammalian peptide.' },
    },
  },
  {
    id: 'nsp-q294',
    number: 294,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: '2024–2026 Frontier: UNESCO Global Standard on Ethics of Neurotechnology',
    sourceAnchor: 'UNESCO Recommendation on the Ethics of Neurotechnology (2024–2025 drafting/adoption); Yuste (2017)',
    stem: 'What global governance shift characterizes **2024–2026 international neurotech frameworks** (such as UNESCO and OECD initiatives) following Chile’s neurorights legislation?',
    options: [
      'Nationalizing every university MRI scanner for strictly military usage.',
      'Legalizing unconsented workplace EEG resale to advertisers.',
      'Moving beyond voluntary corporate pledges toward **binding lifecycle protections for neural data, heightened safeguards for children/adolescents and psychiatric patients, algorithmic transparency for decoders, and prohibition of manipulative non-consensual neuro-marketing**.',
      'Declaring all neuroscientists exempt from human-subjects IRB rules.',
    ],
    correctIndex: 2,
    correctExplanation:
      'International bodies (OECD, UNESCO, Council of Europe) are converging around concrete lifecycle neurodata governance—protecting developing adolescent brains, banning deceptive neuro-nudging, and auditing decoder bias without stalling therapeutic innovation.',
    teachingTakeaway:
      '2024–2026 Global Neuroethics: moving from academic manifestos to enforceable lifecycle neurodata, youth, and anti-manipulation standards.',
    distractorAnalysis: {
      0: { trapName: 'Militarization Foil', whyTempting: 'None.', refutation: 'UNESCO emphasizes peaceful civilian human-rights governance.' },
      1: { trapName: 'Commercial Inversion', whyTempting: 'None.', refutation: 'UNESCO explicitly targets stopping predatory neural data brokerage.' },
      3: { trapName: 'Deregulation Fiction', whyTempting: 'None.', refutation: 'IRB/ethical oversight is strengthened, not abolished.' },
    },
  },
  {
    id: 'nsp-q295',
    number: 295,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Neuroscience of Ethics: Damasio vs. Greene on Emotion’s Value',
    sourceAnchor: 'Antonio Damasio (1994); Joshua Greene (2008); Roskies (2002)',
    stem: 'Notice the striking irony comparing **Antonio Damasio** and **Joshua Greene** inside the **Neuroscience of Ethics**: how do they evaluate emotional circuits (like vmPFC) in moral/practical judgment?',
    options: [
      'Both scientists agree vmPFC handles only digestion.',
      'Greene relies exclusively on lesion patients without fMRI, while Damasio rejects lesion patients.',
      'Damasio believes emotions always ruin logic; Greene believes vmPFC never activates.',
      'Damasio argues **vmPFC emotional somatic markers are indispensable** for sound practical/moral judgment (without them, "Elliot" makes ruinous choices), whereas Greene argues **fast vmPFC emotional alarms distort** modern moral philosophy (biasing us toward irrational personal-force deontology over utilitarianism).',
    ],
    correctIndex: 3,
    correctExplanation:
      'A classic synthesis insight: both study vmPFC emotion! Damasio shows losing vmPFC somatic signals cripples everyday wisdom and moral care; Greene argues *some* evolutionarily parochial vmPFC alarms misfire on modern impersonal/global trade-offs—showing neuroscience can’t treat "emotion" monolithically as all good or all bad.',
    teachingTakeaway:
      'Same vmPFC, opposite moral verdicts: Damasio says we’re lost *without* somatic emotion; Greene warns parochial gut-alarms can mislead utilitarian calculation!',
    distractorAnalysis: {
      0: { trapName: 'Anatomy Nonsense', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Method Swap', whyTempting: 'None.', refutation: 'Damasio pioneered vmPFC lesion studies; Greene pioneered trolley fMRI.' },
      2: { trapName: 'Position Reversal', whyTempting: 'Swaps their views.', refutation: 'Damasio champions somatic markers; Greene critiques emotional deontological heuristics.' },
    },
  },
  {
    id: 'nsp-q296',
    number: 296,
    tier: 'Basic',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Authenticity vs. Alienation in Psychopharmacology',
    sourceAnchor: 'Peter Kramer, Listening to Prozac (1993); Carl Elliott (2003); Parens (2005)',
    stem: 'What classic question did Peter Kramer’s phrase **"cosmetic psychopharmacology"** raise for neuroethics?',
    options: [
      'Whether SSRIs alter bone height in adults.',
      'Whether antidepressants can be used as literal lipstick.',
      'If medications shift shyness, mild perfectionism, or social sensitivity in non-psychotic individuals until patients say *"I feel more like myself than ever"* (or *"I don’t know who I am without the pill"*), how do we evaluate authenticity and medical boundaries?',
      'Whether pharmacists must study cosmetology.',
    ],
    correctIndex: 2,
    correctExplanation:
      'Kramer’s *Listening to Prozac* (1993) sparked early neuroethics by observing temperament shifts on SSRIs beyond acute illness—igniting Parens, Elliott, and Levy’s debates over authenticity, social conformity, and "better than well."',
    teachingTakeaway:
      '"Better than well" SSRI stories launched modern neuroethical debates on temperament vs. authentic selfhood.',
    distractorAnalysis: {
      0: { trapName: 'Physiological Fiction', whyTempting: 'None.', refutation: 'False.' },
      1: { trapName: 'Literal Pun', whyTempting: 'Word "cosmetic."', refutation: 'Metaphor for lifestyle/personality tuning beyond strict disease treatment.' },
      3: { trapName: 'Wordplay Foil', whyTempting: 'None.', refutation: 'False.' },
    },
  },
  {
    id: 'nsp-q297',
    number: 297,
    tier: 'Advanced',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Neurolaw: Automatism (Sleepwalking) vs. Insanity',
    sourceAnchor: 'Stephen J. Morse (2006); R. v. Parks (1992)',
    stem: 'In criminal law, why does genuine **non-insane automatism** (e.g., documented parasomnia sleepwalking or acute complex partial epileptic seizure) defeat criminal liability differently than an **insanity defense**?',
    options: [
      'Automatism negates the foundational **voluntary act (*actus reus*) and conscious *mens rea*** completely (yielding outright acquittal without psychiatric commitment, if non-recurrent), whereas insanity presupposes a voluntary act driven by enduring mental disease impairing cognitive/volitional rationality.',
      'Sleepwalking automatic behaviors trigger automatic life imprisonment.',
      'Insanity negates only tax audits.',
      'Criminal law treats sleepwalkers as wide-awake planners.',
    ],
    correctIndex: 0,
    correctExplanation:
      'In landmark cases like *R. v. Parks* (sleepwalking homicide acquittal), genuine somnambulism means no conscious voluntary *actus reus* occurred—unlike M’Naghten insanity, where the agent acted intentionally while deluded.',
    teachingTakeaway:
      'Automatism (seizure/sleepwalking) = no conscious *actus reus* at all; Insanity = conscious act warped by severe mental disease.',
    distractorAnalysis: {
      1: { trapName: 'Outcome Reversal', whyTempting: 'None.', refutation: 'Non-insane automatism typically brings full acquittal rather than indefinite commitment.' },
      2: { trapName: 'Domain Error', whyTempting: 'None.', refutation: 'False.' },
      3: { trapName: 'Doctrinal Denial', whyTempting: 'None.', refutation: 'Sleepwalking law explicitly distinguishes unconscious motor execution from waking intent.' },
    },
  },
  {
    id: 'nsp-q298',
    number: 298,
    tier: 'Intermediate',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Predictive Psychiatry + Neurolaw Risk: Pre-Crime Neuro-Screening',
    sourceAnchor: 'Nadelhoffer et al. (2012); Morse (2011); Greene & Cohen (2004)',
    stem: 'Suppose a developmental neuro-AI classifier claims 70% AUC accuracy predicting future juvenile arrest from adolescent MRI + genetics. Why do both **Morse** and **Neurorights scholars** vehemently oppose using it for pre-crime detention?',
    options: [
      'Because punishing or detaining citizens *prior to any unlawful act* destroys the **actus reus requirement**, inflicts massive false-positive harm (low base-rate prediction error), violates **mental privacy**, and entrenches self-fulfilling algorithmic stigma.',
      'Because adolescents lack prefrontal lobes completely.',
      'Because detention centers never have MRI access.',
      'Because 70% AUC means 100% deterministic certainty.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Even setting aside base-rate false positives (70% AUC on low-base-rate violence yields huge false-alarm errors), liberal jurisprudence requires a voluntary wrongful act (*actus reus*), never pre-emptive confinement for unchosen neuro-risk traits.',
    teachingTakeaway:
      'Predictive neuro-screening without an *actus reus* violates both mathematical base-rate reality and fundamental liberal criminal justice.',
    distractorAnalysis: {
      1: { trapName: 'Anatomy Caricature', whyTempting: 'None.', refutation: 'Adolescent PFC matures gradually through early 20s; it is fully present.' },
      2: { trapName: 'Logistics Foil', whyTempting: 'None.', refutation: 'The barrier is constitutional/moral, not scanner shipping.' },
      3: { trapName: 'Statistics Error', whyTempting: 'None.', refutation: 'AUC 0.70 leaves vast individual overlap and false positives.' },
    },
  },
  {
    id: 'nsp-q299',
    number: 299,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: 'Grand Synthesis Across All Three Subfields of Suite 09',
    sourceAnchor: 'Metzinger (2003, 2024); Seth (2021); Wakefield (1992); Corlett (2016); Levy (2007); Morse (2006)',
    stem: 'Which synthesis statement *most accurately* integrates **Self-Model Theory (Subfield 1)**, **Psychiatric Nosology & Delusions (Subfield 2)**, and **Neuroethics/BCIs/Neurolaw (Subfield 3)**?',
    options: [
      'Because selfhood and agency are dynamic, transparent **predictive neuro-models** rather than Cartesian substances, psychiatric disorders reflect multilevel breakdowns in **allostatic, salience, and precision-evaluation loops**—requiring clinical/legal frameworks (**Parity, Neurorights, Hybrid Co-Agency, and Reasons-Responsiveness**) that protect mental sovereignty without committing Brain Overclaim Syndrome.',
      'Closed-loop BCIs operate strictly outside skull boundaries via paper notebooks without raising mental-integrity issues.',
      'Metzinger’s PSM proves immaterial souls exist, DSM-5 is biologically infallible, and every brain scan automatically acquits all defendants.',
      'Seth’s Beast Machine rejects interoception, Coltheart denies Factor 2, and Roskies bans empirical neuroscience from ethics.',
    ],
    correctIndex: 0,
    correctExplanation:
      'This capstone synthesis unites Suite 09 cleanly: plastic predictive self-models (Metzinger/Seth/Hohwy) → multilevel circuit/precision pathologies & hybrid conceptual boundaries (Wakefield/RDoC/Two-Factor/Bayesian) → calibrated governance of enhancement, neurorights, BCIs, and compatibilist neurolaw (Roskies/Levy/Ienca/Klein/Morse).',
    teachingTakeaway:
      'Suite 09 Spine: Plastic Self-Models → Precision/Nosology Pathology → Sovereign Agency, Neurorights & Reasons-Responsive Law.',
    distractorAnalysis: {
      1: { trapName: 'Extended-Mind Drift', whyTempting: 'Mixes Otto’s notebook with implantable BCIs.', refutation: 'Closed-loop BCIs involve real-time neural interfacing posing acute mental-integrity challenges.' },
      2: { trapName: 'Triple Inversion', whyTempting: 'Uses suite vocabulary.', refutation: 'Reverses Metzinger, DSM validity critiques, and Morse simultaneously.' },
      3: { trapName: 'Author Reversal Triad', whyTempting: 'None.', refutation: 'Negates Seth, Coltheart, and Roskies directly.' },
    },
  },
  {
    id: 'nsp-q300',
    number: 300,
    tier: 'Expert',
    subfield: 'neuroethics-enhancement-bci',
    topic: '2024–2026 Research Frontier: Closed-Loop Psychiatric BCIs & Ethical Self-Authorship',
    sourceAnchor: 'Klein (2016, 2020); Pugh, Maslen & Savulescu (2017); Metzinger (2024); Ienca (2021)',
    stem: 'Looking ahead to 2025–2030 **closed-loop psychiatric neurotechnologies** (adaptive DBS for treatment-resistant depression/OCD coupled with neural decoding), what deepest philosophical synthesis remains an **open research frontier**?',
    options: [
      'Replacing all human consciousness with non-feeling silicon calculators immediately.',
      'Designing neural controllers that relieve severe predictive-interoceptive pathology while preserving **phenomenal transparency/opacity calibration, reflective self-endorsement, Mental Integrity against commercial steering, and legible shared responsibility** across co-adapting brain–algorithm loops.',
      'Eliminating informed consent to accelerate commercial gadget sales.',
      'Proving psychiatric illnesses never involve brain circuits.',
    ],
    correctIndex: 1,
    correctExplanation:
      'The unified frontier of Suite 09 sits right where adaptive neural engineering meets self-model phenomenology, precision psychiatry, and neurorights: restoring genuine human flourishing and reasons-responsive agency without quietly hijacking who the person becomes.',
    teachingTakeaway:
      'Ultimate benchmark for future neurotech: Heal pathological loops *while leaving the human as the lucid, endorsed author of their own self-model*.',
    distractorAnalysis: {
      0: { trapName: 'Sci-Fi Erasure', whyTempting: 'None.', refutation: 'False.' },
      2: { trapName: 'Bioethics Abandonment', whyTempting: 'None.', refutation: 'Consent and cognitive liberty remain foundational.' },
      3: { trapName: 'Anti-Neuroscience Reversal', whyTempting: 'None.', refutation: 'Closed-loop psychiatric BCIs directly target dysfunctional neuro-circuits.' },
    },
  },
];

