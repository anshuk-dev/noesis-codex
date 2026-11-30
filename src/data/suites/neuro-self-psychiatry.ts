import type { PhilosophySuite } from '../../types/philosophy.ts';

const suite: PhilosophySuite = {
  id: 'neuro-self-psychiatry',
  code: '09',
  title: 'Self-Model Theory, Psychiatry & Neuroethics',
  subtitle: 'Metzinger’s PSM, Beast Machine, Computational Nosology & Brain Interfaces',
  group: 'Neurophilosophy',
  guideWords: 'PHENOMENAL SELF — RDOC',
  summary:
    'Suite 09 unites three interlocking frontiers of clinical and normative neurophilosophy: (1) **Phenomenal Self-Models & Predictive Interoception**, spanning Thomas Metzinger’s *Being No One* and *Minimal Phenomenal Experience* (MPE, 2024), Lenggenhager/Blanke full-body illusions, Anil Seth’s *Beast Machine* allostatic selfhood, and Hohwy/Friston active-inference accounts of agency vs. schizophrenic passivity; (2) **Philosophy of Psychiatry & Computational Nosology**, contrasting DSM polythetic syndromes with NIMH RDoC neuro-circuits, Boorse’s Biostatistical Theory vs. Wakefield’s Harmful Dysfunction, Murphy/Cooper/Zachar on psychiatric kinds, and Davies–Coltheart’s Two-Factor delusion theory vs. Corlett–Friston Bayesian aberrant salience; and (3) **Neuroethics, Neurorights, Closed-Loop BCIs & Neurolaw**, bridging Roskies’ canonical bifurcation, Levy’s Parity Principle in enhancement, Ienca–Andorno and Yuste’s neurorights, DBS/BCI extended agency, and Morse’s "Brain Overclaim Syndrome" vs. Greene–Cohen’s consequentialist neurolaw.',
  primarySources: [
    'Thomas Metzinger, Being No One: The Self-Model Theory of Subjectivity (MIT Press, 2003)',
    'Thomas Metzinger, The Ego Tunnel: The Science of the Mind and the Myth of the Self (Basic Books, 2009)',
    'Thomas Metzinger, The Elephant and the Blind: The Experience of Pure Consciousness (MIT Press, 2024)',
    'Bigna Lenggenhager, Tej Tadi, Thomas Metzinger & Olaf Blanke, "Video Ergo Sum: Manipulating Bodily Self-Consciousness" (Science, 2007)',
    'Anil Seth, Being You: A New Science of Consciousness (Faber & Faber / Dutton, 2021)',
    'Jakob Hohwy, The Predictive Mind (Oxford UP, 2013)',
    'Christopher Boorse, "Health as a Theoretical Concept" (Philosophy of Science, 1977)',
    'Jerome C. Wakefield, "The Concept of Mental Disorder: On the Boundary Between Biological Facts and Social Values" (American Psychologist, 1992)',
    'Dominic Murphy, Psychiatry in the Scientific Image (MIT Press, 2006)',
    'Max Coltheart, Robyn Langdon & Ryan McKay, "Delusional Belief" (Annual Review of Psychology, 2011)',
    'Adina L. Roskies, "Neuroethics for the New Millenium" (Neuron, 2002)',
    'Stephen J. Morse, "Brain Overclaim Syndrome and Criminal Responsibility: A Diagnostic Note" (Ohio State Journal of Criminal Law, 2006)',
  ],
  etymologyLexicon: [
    {
      term: 'Phenomenal Self-Model (PSM)',
      tradition: 'Representationalist Neurophilosophy (Metzinger)',
      meaning:
        'The ongoing, dynamic subpersonal and conscious neural representation of the organism’s body, autobiographical trajectory, and epistemic capacities currently active in conscious experience.',
      source: 'Thomas Metzinger, Being No One (2003), Ch. 6',
      contrastTerm: 'Cartesian Substance-Self (Res Cogitans)',
      teachingCue: 'You never encounter a metaphysical soul—you live inside a real-time neurocomputational avatar of yourself.',
    },
    {
      term: 'Phenomenal Transparency',
      tradition: 'Self-Model Theory of Subjectivity',
      meaning:
        'The epistemic-phenomenological property whereby earlier subpersonal construction stages of a mental representation are inaccessible to introspective attention, making the represented content appear directly and immediately real.',
      source: 'Thomas Metzinger, Being No One (2003), Sec. 3.2.7',
      contrastTerm: 'Phenomenal Opacity (e.g., lucid dreaming)',
      teachingCue: 'Like a spotless glass window: you look *through* the representation straight at "yourself," forgetting there is glass at all.',
    },
    {
      term: 'Allostasis',
      transliteration: 'Greek: allos (other/variable) + stasis (standing)',
      tradition: 'Physiology / Predictive Interoception',
      meaning:
        'Predictive physiological regulation by which the brain anticipates energetic, thermal, and autonomic needs *before* homeostatic deviation occurs, rather than merely reacting after the fact.',
      source: 'Peter Sterling (1988); Anil Seth, Being You (2021); Lisa Feldman Barrett (2017)',
      contrastTerm: 'Reactive Homeostasis',
      teachingCue: 'Homeostasis waits for the tank to drop; allostasis refuels before you climb the hill.',
    },
    {
      term: 'Polythetic Category',
      transliteration: 'Greek: poly (many) + thetos (placed/arranged)',
      tradition: 'Psychiatric Nosology (DSM-III through DSM-5-TR)',
      meaning:
        'A diagnostic classification defined by meeting a threshold number of items from a symptom checklist (e.g., 5 of 9 criteria for Major Depressive Disorder) without any single necessary essence.',
      source: 'APA, DSM-5-TR (2022); Kenneth Kendler (2016)',
      contrastTerm: 'Monothetic / Essentialist Natural Kind',
      teachingCue: 'Two patients can share a DSM diagnosis while overlapping on only one—or zero—specific symptoms.',
    },
    {
      term: 'Research Domain Criteria (RDoC)',
      tradition: 'Translational Neuroscience / NIMH Nosology',
      meaning:
        'A dimensional matrix classifying psychopathology across six neurobehavioral domains (e.g., Negative Valence, Cognitive Systems) and multiple units of analysis (genes, circuits, physiology, behavior) rather than discrete symptom checklists.',
      source: 'Bruce Cuthbert & Thomas Insel, BMC Medicine (2013)',
      contrastTerm: 'DSM Categorical Syndrome Taxonomy',
      teachingCue: 'Swap symptom-bins for a periodic table of transdiagnostic brain-circuit dimensions.',
    },
    {
      term: 'Monothematic Delusion',
      transliteration: 'Greek: monos (single) + thema (proposition/theme)',
      tradition: 'Cognitive Neuropsychiatry',
      meaning:
        'A circumscribed false belief concerning a single specific domain (e.g., "my spouse is an impostor" in Capgras, or "I am dead" in Cotard) occurring in an otherwise cognitively intact or minimally impaired mind.',
      source: 'Martin Davies, Max Coltheart, Robyn Langdon & Nora Breen (2001)',
      contrastTerm: 'Polythematic / Elaborated Florid Psychosis',
      teachingCue: 'A surgical laser error in one belief-domain rather than global collapse of rationality.',
    },
    {
      term: 'Neuroethics (Roskies Bifurcation)',
      tradition: 'Normative & Empirical Neurophilosophy',
      meaning:
        'Adina Roskies’ foundational division between the **Ethics of Neuroscience** (ethical governance of neurotech, consent, privacy, enhancement) and the **Neuroscience of Ethics** (how brain science illuminates moral agency, emotion, and responsibility).',
      source: 'Adina Roskies, "Neuroethics for the New Millenium" (Neuron, 2002)',
      contrastTerm: 'Unitary Bioethics',
      teachingCue: 'Branch 1 asks "Should we implant this chip?"; Branch 2 asks "Does fMRI show moral judgment is emotional?"',
    },
    {
      term: 'Brain Overclaim Syndrome (BOS)',
      tradition: 'Neurolaw / Criminal Jurisprudence',
      meaning:
        'Stephen Morse’s diagnostic label for invalidly leaping from neuroscientific causation or brain-scan differences to legal excuse or diminished responsibility without showing impairment of practical reasoning.',
      source: 'Stephen J. Morse, Ohio State Journal of Criminal Law (2006)',
      contrastTerm: 'Hard Incompatibilist Neuro-Determinism (Greene–Cohen)',
      teachingCue: 'Showing an amygdala difference does not excuse murder unless it actually compromised the agent’s capacity for reasons-responsiveness.',
    },
  ],
  progressionLadder: [
    {
      tier: 'Basic',
      focus: 'Foundational Models of Self, Nosology & Neuroethical Domains',
      competency:
        'Explain Metzinger’s PSM and transparency, Botvinick–Cohen’s Rubber-Hand Illusion, Seth’s Beast Machine intuition, DSM polythetic syndromes vs. RDoC, Boorse vs. Wakefield on disorder, Roskies’ two branches of neuroethics, and Morse’s critique of crude scan-based excuses.',
      diagnosticCheck:
        'Can you distinguish a transparent self-model from an opaque lucid-dream model, a DSM checklist from an RDoC circuit dimension, and the Ethics of Neuroscience from the Neuroscience of Ethics?',
    },
    {
      tier: 'Intermediate',
      focus: 'Clinical Dissociations, Explanatory Kinds & Moral Parity',
      competency:
        'Trace Lenggenhager/Blanke full-body illusions, comparator/efference-copy failures in schizophrenic passivity, Two-Factor vs. One-Factor delusion models, Kapur’s dopaminergic aberrant salience, Cooper/Zachar practical kinds, Levy’s Parity Principle, and Ienca–Andorno neurorights.',
      diagnosticCheck:
        'Why does Capgras require a prefrontal Factor 2 in addition to autonomic hyporeactivity (Factor 1), and why does Levy’s Parity Principle equalize moral scrutiny between Ritalin and tutors?',
    },
    {
      tier: 'Advanced',
      focus: 'Active Inference, Computational Psychiatry & Hybrid BCI Agency',
      competency:
        'Reconstruct Hohwy/Friston precision-weighting models of agency and Corlett/Fletcher/Jardri Bayesian delusion models, Murphy’s two-stage neuropsychiatry, Hacking’s looping effects, closed-loop DBS narrative authenticity, and Greene–Cohen’s retributivist challenge.',
      diagnosticCheck:
        'How does precision-weighted predictive coding dissolve the rigid boundary between perceptual Factor 1 and cognitive Factor 2 in delusions?',
    },
    {
      tier: 'Expert',
      focus: '2024–2026 Research Frontiers: MPE, Precision Nosology & Constitutional Neurorights',
      competency:
        'Evaluate Metzinger’s 2024 *Minimal Phenomenal Experience* (MPE) as awareness without an Epistemic Agent Model, transdiagnostic computational phenotyping limits, closed-loop neural-interface legal responsibility gaps, and Chile/UNESCO neurorights enforcement conflicts.',
      diagnosticCheck:
        'If MPE lacks a Phenomenal Model of the Intentionality Relation (PMIR) and egoic identification, how does it survive without collapsing into mere unconsciousness?',
    },
  ],
  coreConcepts: [
    {
      id: 'phenomenal-self-model-psm',
      name: 'Phenomenal Self-Model (PSM)',
      tier: 'Basic',
      subfield: 'self-model-predictive-neuro',
      plainEnglishIntro:
        'Start Here: Look around the room—you feel like a solid inner observer sitting behind your eyes looking out. Thomas Metzinger argues that this "inner observer" is not a little soul or immaterial thing; it is an active, constantly updated brain simulation of your own body, feelings, and attention.',
      definition:
        'In Metzinger’s Self-Model Theory of Subjectivity (SMT), the **Phenomenal Self-Model (PSM)** is the coherent, globally available conscious neural representation of the system itself as a whole—integrating bodily posture, interoception, agency, and autobiographical continuity.',
      intuitiveAnalogy:
        'A flight simulator that not only renders the terrain outside the cockpit, but also renders a virtual cockpit and pilot inside the simulation so the plane can steer itself efficiently.',
      mechanism:
        '1. Subpersonal sensory, motor, and visceral maps bind into an integrated whole-organism representation. 2. Global neural broadcast makes that self-representation available for flexible executive control and report. 3. Because the representation is phenomenally transparent, the organism identifies with the content of the PSM rather than recognizing it as a computational model.',
      nuanceAndEdgeCases:
        'Metzinger is NOT saying we consciously notice a "model" in everyday life—on the contrary, the PSM functions *precisely* by hiding its representational status. Nor is the PSM identical to the entire brain; most neural self-regulation (spinal reflexes, baroreceptors) remains outside the phenomenal model.',
      argueAndTeachPlaybook:
        'To defeat naive Cartesian intuitions in seminar: cite rubber-hand and full-body illusions as experimental perturbations that shift *where* the PSM anchors "me" within seconds—something an indivisible Cartesian soul could never undergo.',
      researchFrontierGap:
        'Mapping the precise neural implementation of the PSM across cortical midline structures (DMN), temporoparietal junction (TPJ), and anterior insula—and testing whether non-biological AI systems could instantiate functional self-models without phenomenal consciousness (2024–2026 debates).',
      linkedConceptIds: ['phenomenal-transparency-opacity', 'self-model-theory-being-no-one', 'minimal-phenomenal-experience-mpe'],
      linkedSuiteIds: ['mind-consciousness-qualia-self', 'neuro-consciousness-agency', 'ai-foundation-interpretability'],
      primarySource: 'Thomas Metzinger, Being No One (MIT Press, 2003), Ch. 6; The Ego Tunnel (2009)',
      recallAnchor: 'PSM = The brain’s real-time conscious user-interface avatar of the whole organism.',
    },
    {
      id: 'phenomenal-transparency-opacity',
      name: 'Phenomenal Transparency vs. Phenomenal Opacity',
      tier: 'Intermediate',
      subfield: 'self-model-predictive-neuro',
      plainEnglishIntro:
        'Start Here: Why does a chair look like a real physical chair rather than "pixels in my visual cortex," and why do you feel like a real self rather than "a brain simulation"? Because the brain hides the machinery that built the experience—just like clean glass lets you see the street while forgetting the glass.',
      definition:
        '**Phenomenal transparency** is the property of a conscious representation whose earlier computational construction stages are unavailable to introspective attention, generating **naive realism** toward its content; **phenomenal opacity** occurs when the representation’s constructed, vehicle-dependent nature becomes directly experienced (as in lucid dreams or optical illusions).',
      intuitiveAnalogy:
        'Transparent = looking through spotless VR goggles that trick you into thinking the cliff is physically there. Opacity = suddenly noticing the pixel grid and lens distortion, realizing "this is a simulation."',
      mechanism:
        '1. Attention cannot penetrate subpersonal feature-binding and predictive-coding priors that assemble a percept or the PSM. 2. Without access to construction dynamics, the system takes the representational *content* for mind-independent *existence* ("epistemic naivety"). 3. In lucid dreaming or depersonalization/meditation, meta-attentional shifts render the representation *opaque*—experienced *as* a mental construct rather than reality.',
      nuanceAndEdgeCases:
        'CRITICAL DISTINCTION: Do NOT confuse Metzinger’s *phenomenal transparency* with **G. E. Moore’s / Fred Dretske’s perceptual transparency** (though related): Metzinger specifically targets *inaccessibility of earlier processing stages* generating *existential certainty* about the self (the root of the Cartesian myth). Also note that opacity in *pseudo-hallucinations* preserves insight ("I know that spider isn’t real"), whereas transparent hallucinations compel delusional conviction.',
      argueAndTeachPlaybook:
        'Use lucid dreaming as your cleanest teaching wedge: the exact same dream body (PSM) transforms from *transparent* (you flee the monster believing you are in danger) to *opaque* (you realize "this is just a dream avatar") without changing visual resolution!',
      researchFrontierGap:
        'Operationalizing transparency vs. opacity via EEG/fMRI meta-awareness signatures in lucid dreaming (REM sleep neuroimaging) and psychedelic ego-dissolution (5-HT2A DMN decoupling) remains actively contested.',
      linkedConceptIds: ['phenomenal-self-model-psm', 'pmir-first-person-perspective', 'minimal-phenomenal-experience-mpe'],
      linkedSuiteIds: ['mind-consciousness-qualia-self', 'cogsci-4e-predictive'],
      primarySource: 'Thomas Metzinger, Being No One (2003), Sec. 3.2.7 & Ch. 7',
      recallAnchor: 'Transparency hides the model’s brushstrokes (naive selfhood); Opacity exposes the canvas (lucidity).',
    },
    {
      id: 'dsm-polythetic-vs-rdoc',
      name: 'DSM Polythetic Categories vs. NIMH RDoC',
      tier: 'Basic',
      subfield: 'computational-psychiatry-nosology',
      plainEnglishIntro:
        'Start Here: Imagine diagnosing "fever disease" purely by checking off 5 out of 9 symptoms like cough, fatigue, or headache, without ever looking at whether it is a virus, bacteria, or allergy. Critics argue the DSM does something similar in psychiatry—and the NIMH created RDoC to rebuild classification around measurable brain circuits and cognitive dimensions instead.',
      definition:
        'The **DSM** (since DSM-III) classifies mental disorders as discrete, **polythetic** syndromic checklists optimized for inter-rater diagnostic reliability, whereas **RDoC (Research Domain Criteria)** proposes a dimensional neurobiological matrix crossing six functional domains (Negative Valence, Positive Valence, Cognitive, Social, Arousal/Regulatory, Sensorimotor) with multi-level units of analysis.',
      intuitiveAnalogy:
        'DSM is like sorting birds solely by field-guide feather checklists; RDoC is like reorganizing biology around underlying genetic, metabolic, and anatomical mechanisms across species.',
      mechanism:
        '1. DSM-5 sets a threshold (e.g., ≥5 of 9 MDD criteria for 2 weeks), yielding huge symptom heterogeneity within one label and rampant artificial comorbidity across labels. 2. RDoC rejects top-down DSM boundaries for research, sampling transdiagnostic patients along continuous neuro-circuit dimensions (e.g., cortico-striatal reward prediction error) from genes to self-report.',
      nuanceAndEdgeCases:
        'RDoC is explicitly a *research framework*, NOT a clinical billing manual ready to replace DSM-5 in hospitals tomorrow. Conversely, critics (including Lilienfeld and Wakefield) warn RDoC risks **neurobiological reductionism**—neglecting subjective meaning, cultural context, and the basic normative distinction between adaptive distress and genuine dysfunction.',
      argueAndTeachPlaybook:
        'Show students the combinatorics of DSM-5 Major Depressive Disorder: with 9 criteria (at least 1 core, plus compound "insomnia OR hypersomnia" sub-items), hundreds of distinct symptom profiles receive the exact same diagnosis—exposing the reliability-without-validity trap.',
      researchFrontierGap:
        'Bridging RDoC’s circuit-level transdiagnostic dimensions with hierarchical dimensional nosologies like **HiTOP** (Hierarchical Taxonomy of Psychopathology) and translating them into personalized clinical treatment selection (2023–2026 precision psychiatry).',
      linkedConceptIds: ['validity-reliability-reification-gap', 'murphy-two-stage-neuropsychiatry', 'zachar-practical-kinds-mpc'],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'cogsci-architecture-concepts'],
      primarySource: 'Bruce N. Cuthbert & Thomas R. Insel, "Toward the Future of Psychiatric Diagnosis: The Seven Pillars of RDoC" (BMC Medicine, 2013); APA DSM-5-TR (2022)',
      recallAnchor: 'DSM = Reliable polythetic symptom bins; RDoC = Dimensional transdiagnostic brain-circuit matrix.',
    },
    {
      id: 'boorse-bst-vs-wakefield-hda',
      name: 'Boorse’s Biostatistical Theory (BST) vs. Wakefield’s Harmful Dysfunction (HDA)',
      tier: 'Intermediate',
      subfield: 'computational-psychiatry-nosology',
      plainEnglishIntro:
        'Start Here: Is mental disorder a purely objective biological fact (like a broken bone), or does society decide what counts as disordered (like calling political dissent or grief "sick")? Boorse claims disease is 100% value-free biology; Wakefield argues you need BOTH a broken evolutionary mechanism AND culturally judged harm.',
      definition:
        'Christopher Boorse’s **Biostatistical Theory (BST)** defines disease as a value-free, statistically subnormal functional efficiency of an internal part relative to a species-typical **reference class** (age, sex) that contributes to survival and reproduction; Jerome Wakefield’s **Harmful Dysfunction Analysis (HDA)** defines disorder as a hybrid: (1) an objective **failure of an evolutionary selected-effect function** (*dysfunction*) PLUS (2) a value-laden judgment of **harm** (*harmful*) by cultural standards.',
      intuitiveAnalogy:
        'For Boorse, a heart valve leaking below the statistical norm for 40-year-old humans is a disease even if you feel fine. For Wakefield, having a minor benign birthmark or an evolutionary mismatch (like craving sugar) fails one of the two halves—disorder requires *both* an evolutionary malfunction and socially recognized harm.',
      mechanism:
        '1. **BST**: Define reference class (species, sex, age) → identify statistical normal function contributing to survival/reproduction → deviation below normal efficiency = theoretical disease (distinguished from value-laden clinical *illness*). 2. **HDA**: Natural selection fixes a mechanism’s *selected effect* (biological function) → failure to perform that evolved function = factual dysfunction → socio-cultural values evaluate whether that dysfunction causes harm to the person → Disorder.',
      nuanceAndEdgeCases:
        'Classic counterexamples expose each model’s weak seam. Against BST: universal tooth decay or epidemic myopia would become "healthy" if statistically common, and homosexuality was historically mislabeled via statistical/reproductive framing. Against HDA: we rarely know the true evolutionary history (selected effects) of psychiatric circuits, and a "spandrel" (byproduct) malfunctioning could cause catastrophic psychosis without having been directly selected-for (Murphy & Woolfolk critique).',
      argueAndTeachPlaybook:
        'Frame the debate as a **2×2 matrix** (Value-Free vs. Value-Laden × Evolutionary vs. Statistical). Notice how Wakefield deliberately defeats Szasz’s "mental illness is just social policing" by anchoring dysfunction in objective evolution while preventing over-pathologizing harmless variation via the Harm criterion.',
      researchFrontierGap:
        'Updating selected-effect dysfunction for polygenic, mismatch-driven psychiatric phenotypes (e.g., depressive withdrawal or anxious hypervigilance that may be intact ancestral threat-calibration systems misfiring in modern environments).',
      linkedConceptIds: ['szasz-myth-vs-nordenfelt-normativism', 'dsm-polythetic-vs-rdoc', 'zachar-practical-kinds-mpc'],
      linkedSuiteIds: ['neuro-reduction-mechanisms', 'mind-intentionality-representation'],
      primarySource: 'Christopher Boorse, "Health as a Theoretical Concept" (1977); Jerome C. Wakefield, "The Concept of Mental Disorder" (1992)',
      recallAnchor: 'Boorse BST = Value-free statistical subnormality; Wakefield HDA = Evolutionary dysfunction + cultural harm.',
    },
    {
      id: 'roskies-neuroethics-bifurcation',
      name: 'Roskies’ Bifurcation: Ethics of Neuroscience vs. Neuroscience of Ethics',
      tier: 'Basic',
      subfield: 'neuroethics-enhancement-bci',
      plainEnglishIntro:
        'Start Here: Neuroethics is not one single question—it is a two-way street. One lane asks ethical questions *about* brain tools ("Is it fair to take smart pills or read brain scans?"). The other lane asks how brain science changes ethics *itself* ("If moral intuition comes from emotion circuits, are our moral theories just rationalizations?").',
      definition:
        'Adina Roskies’ foundational taxonomy splits **neuroethics** into two complementary branches: (1) **The Ethics of Neuroscience** (normative governance of neuroscientific research, clinical neuroimaging, enhancement, privacy, and neurotechnology) and (2) **The Neuroscience of Ethics** (empirical investigation of the neural bases of moral judgment, agency, empathy, and free will, and their meta-ethical implications).',
      intuitiveAnalogy:
        'Medical ethics vs. Evolutionary psychology of morality: the first sets rules for the scalpel and scanner; the second puts the moral judge inside the scanner.',
      mechanism:
        '1. **Ethics of Neuroscience**: Applies bioethical, legal, and political principles (autonomy, justice, privacy, non-maleficence) to novel brain interventions—including incidental MRI findings, brain death, cognitive enhancement, and BCIs. 2. **Neuroscience of Ethics**: Uses fMRI, lesion studies (e.g., vmPFC), and neuromodulation to dissect moral cognition (Greene’s deontological vs. utilitarian systems, Haidt’s moral dumbfounding), then evaluates whether empirical debunking undermines normative claims (Hume’s Is–Ought gap).',
      nuanceAndEdgeCases:
        'A rookie mistake is treating *Neuroscience of Ethics* as automatically refuting moral realism. Showing *which* brain region activates when someone makes a deontological choice does not by itself prove deontology is false—to bridge descriptive neuroscience to normative invalidity, one needs an independent epistemic debunking premise (as Greene later recognized).',
      argueAndTeachPlaybook:
        'Always open any neuroethics essay by sorting your topic onto Roskies’ two tracks—and note where the two tracks collide (e.g., if neuroscience of ethics revises our concept of responsibility, that immediately reshapes the ethics of forensic neuroimaging and neurolaw!).',
      researchFrontierGap:
        'Uniting both branches in **neuro-AI governance** (2024–2026): as brain foundation models decode semantic intent from fMRI/MEG, empirical discoveries about unconscious decision precursors directly trigger urgent legal neurorights protections.',
      linkedConceptIds: ['greene-cohen-consequentialist-neurolaw', 'neurorights-ienca-andorno-yuste', 'levy-parity-principle-neuroethics'],
      linkedSuiteIds: ['ai-ethics-fairness-opacity', 'ai-ethics-responsibility-welfare'],
      primarySource: 'Adina L. Roskies, "Neuroethics for the New Millenium" (Neuron, 2002)',
      recallAnchor: 'Roskies = Ethics of Neuroscience (governing brain tech) + Neuroscience of Ethics (brain science of morality).',
    },
    {
      id: 'morse-brain-overclaim-neurolaw',
      name: 'Morse’s Brain Overclaim Syndrome & The Fundamental Psycholegal Error',
      tier: 'Intermediate',
      subfield: 'neuroethics-enhancement-bci',
      plainEnglishIntro:
        'Start Here: Suppose a defense lawyer holds up a colorful brain scan showing the defendant has an underactive frontal lobe and says, "His brain made him do it—not guilty!" Legal philosopher Stephen Morse calls this a huge confusion: criminal law cares about whether you could understand rules and control yourself, not whether your behavior had a physical brain cause.',
      definition:
        'Stephen Morse’s **Brain Overclaim Syndrome (BOS)** diagnoses exaggerated claims that neuroimaging proves lack of moral/legal responsibility; it rests on **The Fundamental Psycholegal Error**: mistakenly assuming that **causation is an excuse** (*tout comprendre, c’est tout pardonner*) within a folk-psychological, compatibilist legal system that excuses only genuine deficits in rationality or control.',
      intuitiveAnalogy:
        'Every action—saving a child or robbing a bank—is 100% caused by brain activity. Pointing at an fMRI to say "his brain caused the robbery" is like pointing at an engine to say "the car’s pistons drove through the red light, not the driver."',
      mechanism:
        '1. Anglo-American criminal law operates on a **folk-psychological model of practical reason** (beliefs, desires, intentions, capacity for reasons-responsiveness). 2. Responsibility requires minimal rationality and lack of severe compulsion—not contra-causal libertarian free will. 3. A neuroimage can *corroborate* a clinically documented impairment (e.g., frontotemporal dementia destroying impulse comprehension), but neural difference *alone* without behavioral/rational incapacity is legally irrelevant.',
      nuanceAndEdgeCases:
        'Morse is NOT a dualist denying that brains matter! He explicitly accepts physicalism/determinism for science while defending compatibilist legal criteria. His target is the non-sequitur: `Brain anomaly → Causal determinism → No responsibility`. Contrast this with **Greene & Cohen (2004)**, who argue that vivid neuroscientific causal stories will erode human retributive intuitions even if formal legal doctrine remains technically compatibilist.',
      argueAndTeachPlaybook:
        'Whenever someone presents a brain scan in a courtroom scenario, ask Morse’s two acid questions: (1) Did the defendant’s behavioral record already show rational incapacity? (2) What *new* legal threshold does the scan establish that behavioral evidence did not?',
      researchFrontierGap:
        'Assessing admissibility of AI-assisted neuroimaging biomarkers, polygenic risk scores, and predictive recidivism algorithms in sentencing vs. insanity defenses without committing BOS or algorithmic bias.',
      linkedConceptIds: ['greene-cohen-consequentialist-neurolaw', 'mens-rea-insanity-diminished-culpability', 'roskies-neuroethics-bifurcation'],
      linkedSuiteIds: ['neuro-consciousness-agency', 'ai-ethics-fairness-opacity'],
      primarySource: 'Stephen J. Morse, "Brain Overclaim Syndrome and Criminal Responsibility: A Diagnostic Note" (2006); "Determinism and the Death of Folk Psychology" (2008)',
      recallAnchor: 'Brains don’t commit crimes—people do; causation ≠ excuse (Fundamental Psycholegal Error).',
    },
  ],
  conceptualChains: [
    {
      id: 'chain-psm-to-beast-machine-mpe',
      title: 'From Representational Self-Models to Interoceptive Allostasis and Pure Awareness',
      subfield: 'self-model-predictive-neuro',
      arcSummary:
        'Traces contemporary neurophilosophy of selfhood from Metzinger’s transparent Phenomenal Self-Model (2003), through Blanke/Lenggenhager’s bodily-illusion perturbations (2007) and Seth’s predictive-interoceptive Beast Machine (2021), to Metzinger’s 2024 Minimal Phenomenal Experience (MPE).',
      synthesisTakeaway:
        'The felt "I" is neither an immutable Cartesian soul nor a single cortical locus—it is a multi-layered predictive control model rooted in bodily survival that can be spatially displaced (FBI) or stripped away entirely in pure awareness (MPE).',
      linkedConceptIds: [
        'phenomenal-self-model-psm',
        'phenomenal-transparency-opacity',
        'full-body-illusion-tpj-obe',
        'seth-beast-machine-interoception',
        'minimal-phenomenal-experience-mpe',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Transparent Self-Modeling',
          thinkerOrText: 'Thomas Metzinger, Being No One (2003)',
          claim: 'Conscious subjectivity arises when an organism generates a transparent PSM and PMIR, mistaking its representational avatar for a substantial self.',
          transitionWhy: 'Called for experimental manipulations proving that bodily self-identification and spatial location are plastic neural bindings.',
        },
        {
          stepNumber: 2,
          label: 'Multisensory Spatial Displacement',
          thinkerOrText: 'Lenggenhager, Tadi, Metzinger & Blanke (Science, 2007)',
          claim: 'Synchronous visuotactile stroking of a VR avatar shifts felt self-location outside the physical body via TPJ multisensory integration.',
          transitionWhy: 'Demonstrated exteroceptive malleability—prompting Anil Seth to ask what anchors the deeper, non-visual core of felt being alive.',
        },
        {
          stepNumber: 3,
          label: 'Interoceptive Beast Machine',
          thinkerOrText: 'Anil Seth, Being You (2021)',
          claim: 'The deepest layer of selfhood is predictive interoception oriented toward physiological allostasis ("controlled hallucination" turned inward for survival).',
          transitionWhy: 'Raised a striking limit case: what remains of consciousness if *both* bodily self-models and egoic epistemic agency fall silent?',
        },
        {
          stepNumber: 4,
          label: 'Minimal Phenomenal Experience (MPE)',
          thinkerOrText: 'Thomas Metzinger, The Elephant and the Blind (2024)',
          claim: 'Pure awareness is an epistemic-capacities representation without self-identification—non-egoic, non-conceptual tonic alertness.',
          transitionWhy: 'Redefines the baseline target of consciousness science from "what is it like to be a self?" to "what is awareness itself?"',
        },
      ],
    },
    {
      id: 'chain-dsm-to-bayesian-psychiatry',
      title: 'From Polythetic DSM Checklists to Two-Factor & Bayesian Computational Psychiatry',
      subfield: 'computational-psychiatry-nosology',
      arcSummary:
        'Follows the epistemological evolution of psychiatric classification and delusion explanation from DSM reliability checklists through Boorse/Wakefield boundary debates and Coltheart’s Two-Factor modular neuropsychiatry to RDoC and Corlett/Friston precision-weighted predictive coding.',
      synthesisTakeaway:
        'Modern computational psychiatry replaces surface symptom-counting and rigid perception/cognition splits with hierarchical Bayesian inference—while still needing Wakefield/Zachar normative analysis to define what counts as pathological.',
      linkedConceptIds: [
        'dsm-polythetic-vs-rdoc',
        'boorse-bst-vs-wakefield-hda',
        'two-factor-delusion-theory',
        'bayesian-computational-psychiatry',
      ],
      steps: [
        {
          stepNumber: 1,
          label: 'Polythetic Syndromes & Reliability',
          thinkerOrText: 'DSM-III (1980) → DSM-5-TR (2022)',
          claim: 'Atheoretical symptom checklists rescued inter-rater reliability but produced extreme heterogeneity and arbitrary comorbidity.',
          transitionWhy: 'Exposed a crisis of construct validity: labels failed to carve causal neurobiological mechanisms.',
        },
        {
          stepNumber: 2,
          label: 'Dimensional Circuits (RDoC) & Normative Boundaries',
          thinkerOrText: 'Cuthbert & Insel (2013); Wakefield (1992); Zachar (2014)',
          claim: 'RDoC maps transdiagnostic neuro-circuits across levels, yet still requires conceptual clarity on harm, dysfunction, and practical kinds.',
          transitionWhy: 'Needed concrete mechanistic models showing *how* circuit-level prediction abnormalities yield specific clinical symptoms like delusions.',
        },
        {
          stepNumber: 3,
          label: 'Two-Factor Cognitive Neuropsychiatry',
          thinkerOrText: 'Davies, Coltheart, Langdon & Breen (2001, 2011)',
          claim: 'Monothematic delusions require (1) an anomalous perceptual/autonomic experience plus (2) a right-PFC belief-evaluation failure.',
          transitionWhy: 'Challenged by aberrant salience and predictive coding frameworks arguing that a single hierarchical precision pathology can disturb both.',
        },
        {
          stepNumber: 4,
          label: 'Hierarchical Bayesian Precision Models',
          thinkerOrText: 'Kapur (2003); Fletcher & Frith (2009); Corlett (2016)',
          claim: 'Aberrant dopamine/glutamate precision-weighting assigns excessive weight to prediction errors, forcing higher-level delusional priors to explain away noisy surprise.',
          transitionWhy: 'Sets the 2020s translational frontier: fitting computational parameters (learning rate, precision ratio) to individual patients.',
        },
      ],
    },
  ],
  argumentReconstructions: [
    {
      id: 'arg-metzinger-no-such-thing-as-selves',
      title: 'Metzinger’s Self-Model Eliminativist Argument ("Nobody Ever Was or Had a Self")',
      subfield: 'self-model-predictive-neuro',
      proponent: 'Thomas Metzinger',
      sourceWork: 'Being No One (2003), Ch. 1 & Ch. 8; The Ego Tunnel (2009)',
      premises: [
        'P1: Phenomenologically, what we call "the self" appears as an enduring, indivisible, directly given epistemic and bodily subject.',
        'P2: Cognitive neuroscience and clinical/VR perturbations (RHI, FBI, somatoparaphrenia, lucid dreaming) show that this phenomenology is fully produced by a dynamic, subpersonally constructed Phenomenal Self-Model (PSM).',
        'P3: Because the PSM is phenomenally transparent, its representational construction stages are introspectively inaccessible, misleading the organism into naive realism about an inner entity.',
        'P4: An ontologically irreducible substance-self adds zero causal or explanatory work once the PSM + PMIR dynamics are accounted for.',
      ],
      bridgeRule: 'Parsimony + Error-Theory of Transparent Representation: when a transparent model accounts exhaustively for the illusion of an irreducible entity, no such entity exists in the ontology.',
      conclusion: 'No such things as selves exist in the world; there are only biological organisms running transparent Phenomenal Self-Models ("Nobody ever was or had a self").',
      steelmanVersion:
        'Metzinger does not deny *phenomenal selfhood* (the lived *feeling* of being a self—which is real as a dynamic process); he denies only that *substances* or unchanging inner homunculi correspond to that model.',
      classicObjection:
        'Dennett / Neo-Lockean / Pragmatist objection: If "self" simply denotes the narrative, functional, or biological center of gravity—not a Cartesian ghost—then proving the self is a dynamic process or virtual model does not prove selves do not exist; it simply explains *what selves are*!',
      counterReply:
        'Metzinger replies that ordinary and philosophical usage builds substantiality and epistemic directness into "self"; retaining the word encourages subtle Cartesianism unless explicitly reframed as "phenomenal selfhood via PSM."',
      seminarDebateMove:
        'Ask your opponent: "Tell me precisely what ontological property your "self" has that goes beyond the dynamic biological organism + its active PSM—and show me why an indivisible soul could be tricked into feeling inside a mannequin in 60 seconds."',
      teachingAnalogy:
        'Just as "the sunset" is real as a visual phenomenon caused by Earth’s rotation, yet *the sun physically sinking* does not exist—the *experience* of selfhood is real, while an inner *thing* called "the Self" is an optical illusion of transparency.',
    },
    {
      id: 'arg-coltheart-two-factor-delusion',
      title: 'Davies & Coltheart’s Two-Factor Argument for Monothematic Delusions',
      subfield: 'computational-psychiatry-nosology',
      proponent: 'Max Coltheart, Martin Davies, Robyn Langdon & Nora Breen',
      sourceWork: 'Davies et al., "Monothematic Delusions: Towards a Two-Factor Account" (2001); Coltheart et al. (2011)',
      premises: [
        'P1 (Maher’s Anomalous Experience is Necessary): Patients with Capgras delusion exhibit intact overt facial recognition (fusiform face area) yet severely blunted autonomic skin-conductance responses (SCR) to familiar faces.',
        'P2 (Double Dissociation Against One-Factor): Patients with ventromedial prefrontal cortex (vmPFC) damage (Tranel, Damasio & Damasio, 1995) show the *exact same* blunted autonomic SCR to familiar faces *without* developing Capgras delusion.',
        'P3 (Explanatory Demand): Therefore, an anomalous perceptual/affective experience (Factor 1) is *insufficient* by itself to produce a persistent, incorrigible delusional belief.',
        'P4 (Localization of Factor 2): Neuropsychological and lesion overlap studies implicate right lateral prefrontal cortex dysfunction in impaired belief evaluation/hypothesis rejection across Capgras, Cotard, and somatoparaphrenia.',
      ],
      bridgeRule: 'Neuropsychological Double Dissociation Logic: if Factor 1 occurs without the delusion, a second causal factor impairing belief-revision/rejection must co-occur to generate the delusion.',
      conclusion: 'Monothematic delusions require two distinct neurocognitive deficits: Factor 1 (anomalous perceptual/affective datum explaining delusional *content*) and Factor 2 (impaired belief-evaluation machinery explaining why the implausible hypothesis is accepted and maintained).',
      steelmanVersion:
        'Two-Factor Theory cleanly separates *why a patient thinks specifically of impostors vs. being dead* (Factor 1 domain specificity) from *why they fail to discard an absurd hypothesis despite family protests* (Factor 2 domain-general evaluation deficit).',
      classicObjection:
        'Predictive-Coding / One-Factor Bayesian Objection (Fletcher & Frith 2009; Corlett 2010): What looks like two separate modular boxes is actually a *single* disturbance in hierarchical precision-weighting—when bottom-up prediction errors carry abnormally high precision or top-down priors fail to attenuate noise, anomalous experience and aberrant belief-updating emerge together.',
      counterReply:
        'Coltheart replies that single-factor Bayesian models still struggle to explain why vmPFC patients with identically absent SCRs do *not* form Capgras beliefs, whereas patients with added right-PFC damage *do*—indicating empirically dissociable functional stages.',
      seminarDebateMove:
        'Deploy the Tranel-Damasio vmPFC patient as your knockout counterexample against pure One-Factor theories: "Same missing gut-feeling when seeing mom, zero impostor delusion—what explains the difference?"',
      teachingAnalogy:
        'Factor 1 is a faulty smoke alarm chirping in the hallway (generating the weird hunch "something is wrong"); Factor 2 is a broken circuit-breaker in your reasoning panel that prevents you from checking the battery and instead makes you swear someone replaced your house.',
    },
    {
      id: 'arg-morse-fundamental-psycholegal-error',
      title: 'Morse’s Critique of Brain Overclaim Syndrome in Criminal Law',
      subfield: 'neuroethics-enhancement-bci',
      proponent: 'Stephen J. Morse',
      sourceWork: 'Morse, "Brain Overclaim Syndrome and Criminal Responsibility" (2006)',
      premises: [
        'P1: Under Anglo-American criminal law, responsibility turns on folk-psychological capacities: minimal rationality (comprehending facts and moral/legal rules) and capacity for reasons-responsive control.',
        'P2: Every human action—lawful or criminal—is causally produced by neural mechanisms in the brain.',
        'P3: Demonstrating that a defendant’s brain anomaly caused or correlates with criminal behavior merely shows *causation*, not that the defendant lacked rational comprehension or control.',
        'P4: Equating "a brain difference caused X" with "the agent is excused for X" commits the **Fundamental Psycholegal Error** (conflating causation with legal compulsion or irrationality).',
      ],
      bridgeRule: 'Compatibilist Legal Threshold Principle: only demonstrated impairment of *legal criteria* (rationality/control)—never bare neuro-causality—justifies excuse or mitigation.',
      conclusion: 'Neuroimaging alone cannot establish legal non-responsibility unless paired with independent behavioral evidence proving genuine impairment of practical reasoning or volitional control.',
      steelmanVersion:
        'Morse welcomes neuroscience as *corroborative* evidence when behavioral history shows severe cognitive decline (e.g., an orbital-frontal tumor corroborating late-onset disinhibition), rejecting only the invalid inference from scan directly to excuse.',
      classicObjection:
        'Greene & Cohen (2004) Critique: Even if formal legal *doctrine* is compatibilist, vivid mechanistic neuroscience exposes that "ultimate moral desert" (retributivism) is an illusion, compelling society to shift from retributive punishment toward purely forward-looking consequentialist prevention and treatment.',
      counterReply:
        'Morse counters that Greene & Cohen smuggle in hard incompatibilism, which law neither presupposes nor could coherently adopt without erasing the distinction between responsible citizens and dangerous machines—and reducing human dignity to risk-management.',
      seminarDebateMove:
        'Challenge a neurolaw enthusiast: "Show me a scan of a murderer’s amygdala; now tell me why it counts as an excuse without using the hidden premise that *being caused means not being free*—because if *being caused* excuses, then the judge and the law-abiding citizen are equally unfree!"',
      teachingAnalogy:
        'Blaming the brain structure alone for a crime is like dismissing a speeding ticket because "a defective fuel injector caused the pistons to fire"—unless the brakes and steering wheel (rationality/control) actually failed, the driver remains accountable.',
    },
  ],
  operationalAnalysis: {
    id: 'protocol-self-disorder-agency-audit',
    title: 'Neuro-Phenomenological Audit of Self-Disorders & Agency Disruptions',
    subfield: 'self-model-predictive-neuro',
    purpose:
      'Systematically diagnose whether a clinical, experimental, or meditative phenomenon alters bodily ownership, spatial self-location, phenomenal transparency, or sense of agency—and avoid conflating these distinct levels.',
    steps: [
      {
        phase: 'Step 1: Isolate Bodily Ownership vs. Self-Location vs. First-Person Perspective (1PP)',
        operation:
          'Determine whether the subject misidentifies *whose limb/body* it is (RHI, somatoparaphrenia), *where* the self feels located in space (FBI, OBE), or the *origin point* of visual/epistemic perspective (1PP).',
        edgeCaseFailure:
          'Assuming Rubber-Hand Illusion shifts full-body self-location or 1PP—when it modifies limb ownership/proprioceptive drift only.',
      },
      {
        phase: 'Step 2: Check Phenomenal Transparency vs. Opacity (Insight Gate)',
        operation:
          'Ask whether the subject takes the altered self-experience as direct reality (transparent: non-lucid dreams, Capgras, acute psychosis) or recognizes it as an internal construct/model (opaque: lucid dreams, VR awareness, pseudo-hallucination).',
        edgeCaseFailure:
          'Treating depersonalization or lucid dreaming as "loss of reality testing" when opacity actually *preserves* cognitive insight ("it feels unreal, though I know I am alive").',
      },
      {
        phase: 'Step 3: Separate Feeling of Agency (FoA) vs. Judgment of Agency (JoA) & Interoceptive Allostasis',
        operation:
          'Audit low-level motor efference-copy/sensory attenuation (FoA, disrupted in schizophrenic passivity) separately from higher-level retrospective attribution (JoA) and interoceptive emotional prediction (Seth’s Beast Machine).',
        edgeCaseFailure:
          'Explaining passivity delusions (alien control) purely via high-level social beliefs while ignoring impaired sensory attenuation of self-generated movement.',
      },
    ],
    workedCase: {
      scenario:
        'A patient with a right parietal lesion reports that her left arm belongs to her brother and insists nurses remove it from her bed, yet speaks coherently about current events and recognizes her brother’s face normally.',
      diagnosis:
        'Classic **Somatoparaphrenia** (a localized PSM bodily-ownership breakdown coupled with right-hemisphere belief-evaluation vulnerability / Factor 2). Notice: 1PP and global self-location remain intact, interoceptive arousal is localized, and *transparency* binds the delusion so firmly that verbal counter-evidence fails.',
    },
    applyInDebateOrTeaching:
      'Never talk about "the Self" as an undifferentiated blob in neurophilosophy; immediately split any case along **Ownership / Location / 1PP / Transparency / Agency / Interoception**.',
  },
  wisdomOutline: [
    'Metzinger’s Core Maxim: Nobody ever was or had a self—only transparent Phenomenal Self-Models (PSM) dynamically steering biological organisms.',
    'Transparency breeds naive Cartesian realism ("there is an inner me"); Opacity (lucid dreaming, meditative deconstruction) exposes the representational brushstroke.',
    'Seth’s Beast Machine Inversion: Consciousness did not evolve primarily to solve abstract puzzles—it evolved as predictive interoception regulating allostatic survival from the inside out.',
    'DSM bought inter-rater *reliability* in 1980 at the price of construct *validity*; RDoC bets on transdiagnostic neuro-circuits, yet cannot escape normative questions of what counts as *harmful dysfunction*.',
    'Two-Factor Delusion Rule: An anomalous gut/sensory signal (Factor 1) supplies the *theme*, but only an impaired belief-evaluation filter (Factor 2) locks it into unshakeable delusion.',
    'Roskies’ Two-Way Mirror: Never let empirical fMRI findings in the *Neuroscience of Ethics* cross Hume’s Is–Ought barrier without an explicit epistemological debunking premise.',
  ],
  connectionsAndPatterns: {
    recurringPatterns: [
      {
        name: 'Transparency-Induced Reification',
        subfield: 'self-model-predictive-neuro',
        mechanics:
          'A representational system lacks introspective access to its own subpersonal construction mechanisms, causing it to mistake a dynamic functional model (self, color, diagnostic label) for an irreducible substantial entity.',
        canonicalExamples: [
          'Cartesian res cogitans inferred from transparent PSM (Metzinger)',
          'Naive realism about perceived redness (visual transparency)',
          'Reifying DSM polythetic checklists into natural biological essences',
        ],
        recognitionCue: 'Look for phrases like "directly given," "self-evident inner observer," or "essence behind the symptoms."',
        teachingHook: 'Clean glass makes you forget the window; clean models make you invent a soul.',
        linkedConceptIds: ['phenomenal-transparency-opacity', 'validity-reliability-reification-gap'],
      },
      {
        name: 'Two-Level Dissociation Trap (Feeling vs. Evaluation)',
        subfield: 'computational-psychiatry-nosology',
        mechanics:
          'Explaining a complex clinical or phenomenological state requires distinguishing a lower-level subpersonal signal/feeling (e.g., autonomic familiarity, efference-copy attenuation) from a higher-level evaluative judgment or precision-weighted prior.',
        canonicalExamples: [
          'Coltheart Two-Factor Theory (Factor 1 anomalous experience vs. Factor 2 PFC evaluation)',
          'Synofzik, Vosgerau & Newen (Feeling of Agency vs. Judgment of Agency)',
          'Boorse/Wakefield factual dysfunction vs. evaluative clinical harm',
        ],
        recognitionCue: 'Double dissociations where Patient A has the weird feeling without the delusion, while Patient B has both.',
        teachingHook: 'A weird sensation asks a question; only a broken editor writes the absurd answer in permanent ink.',
        linkedConceptIds: ['two-factor-delusion-theory', 'feeling-vs-judgment-of-agency'],
      },
      {
        name: 'Causal-Determinism-to-Excuse Non-Sequitur',
        subfield: 'neuroethics-enhancement-bci',
        mechanics:
          'Illicitly concluding that because a behavior, preference, or mental state has identifiable neural causes (MRI lesion, neurotransmitter shift, genetic risk), the agent lacks moral or legal agency—without showing impairment of reasons-responsiveness.',
        canonicalExamples: [
          'Morse’s Fundamental Psycholegal Error / Brain Overclaim Syndrome',
          'Genetic or neuroimaging mitigation claims absent functional incapacity',
          'Confusing Roskies’ Neuroscience of Ethics with automatic moral nihilism',
        ],
        recognitionCue: 'Watch for "the fMRI shows his brain caused it, therefore he had no choice."',
        teachingHook: 'Every saint and every sinner has neural causes; excuse requires broken *reasons-control*, not physical causation.',
        linkedConceptIds: ['morse-brain-overclaim-neurolaw', 'greene-cohen-consequentialist-neurolaw'],
      },
      {
        name: 'Internal–External Parity Inversion',
        subfield: 'neuroethics-enhancement-bci',
        mechanics:
          'Applying asymmetric moral alarm to interventions inside the skull (pills, DBS, BCIs) compared to functionally equivalent environmental, pedagogical, or digital interventions outside the skull.',
        canonicalExamples: [
          'Levy’s Parity Principle in cognitive enhancement (modafinil vs. private tutors)',
          'Closed-loop BCI mood control vs. cognitive behavioral therapy / smartphone cues',
          'Neural decoding privacy vs. behavioral surveillance inference',
        ],
        recognitionCue: 'Ask: "If this exact cognitive boost came from a notebook or teacher instead of a pill/electrode, would you still ban it?"',
        teachingHook: 'Skin and skull are poor moral boundaries—judge mechanisms by autonomy, risk, and fairness, not by geography.',
        linkedConceptIds: ['levy-parity-principle-neuroethics', 'closed-loop-bci-extended-agency'],
      },
    ],
    crossConnections: [
      {
        targetSuiteId: 'mind-consciousness-qualia-self',
        targetSuiteTitle: 'Consciousness, Qualia & Personal Identity',
        bridgeConcept: 'Self-Models, Illusionism & Non-Substantial Identity',
        structuralParallel:
          'Metzinger’s PSM eliminativism parallels Parfit’s Reductionism about personal identity and Frankish’s Illusionism about phenomenal consciousness—replacing Cartesian substances with functional representational dynamics.',
        keyContrast:
          'Frankish targets phenomenal *qualia* broadly as introspective illusions, whereas Metzinger retains genuine phenomenal *selfhood* (lived subjectivity) while eliminating an ontological *self-thing*, and even posits pure MPE awareness in 2024.',
        teachingBridge: 'Compare Parfit’s Teletransporter (no further-fact soul) with Metzinger’s Full-Body Illusion (no further-fact self inside the avatar).',
      },
      {
        targetSuiteId: 'cogsci-4e-predictive',
        targetSuiteTitle: '4E Cognition & Predictive Processing',
        bridgeConcept: 'Active Inference, Interoception & Extended Parity',
        structuralParallel:
          'Seth’s Beast Machine and Corlett/Friston computational psychiatry apply the exact Bayesian predictive-coding / precision-weighting formalism to visceral survival and delusions; Levy’s Neuroethical Parity directly extends Clark & Chalmers’ Parity Principle.',
        keyContrast:
          'Suite 05 emphasizes external environmental scaffolding (4E) and normal perception, while Suite 09 turns predictive machinery *inward* (allostasis), into *pathology* (psychosis), and into *moral/legal boundaries* (BCI responsibility).',
        teachingBridge: 'Show how Clark–Chalmers’ Parity Principle (Otto’s notebook) morphs into Levy’s Parity Principle (Adderall vs. mnemonic training).',
      },
      {
        targetSuiteId: 'neuro-consciousness-agency',
        targetSuiteTitle: 'NCC, Split-Brain, Memory & Neural Agency',
        bridgeConcept: 'Efference Copy, Volition & Empirical Agency Dissociations',
        structuralParallel:
          'Libet/Schurger readiness-potential debates and split-brain confabulation feed directly into Hohwy/Frith’s agency comparator models, schizophrenic passivity, and neurolaw’s assessment of volitional control.',
        keyContrast:
          'Suite 08 focuses on healthy empirical paradigms (Libet, Cogitate NCC, memory engrams), whereas Suite 09 examines clinical breakdowns (delusions, DBS personality shifts) and legal/ethical accountability.',
        teachingBridge: 'Connect Gazzaniga’s left-hemisphere interpreter (Suite 08) to Factor 2 right-PFC belief-evaluation deficits in Capgras/somatoparaphrenia (Suite 09).',
      },
    ],
  },
  keyDistractors: [
    {
      id: 'dist-psm-is-soul',
      trapName: 'Reifying the PSM into a Neo-Cartesian Self',
      subfield: 'self-model-predictive-neuro',
      severity: 'Classic',
      confusedPair: 'Phenomenal Self-Model (PSM) vs. Ontological Self',
      whySmartLearnersFallForIt:
        'Because Metzinger writes at length about "self-modeling," learners assume the PSM is simply neuroscientific proof of *the real inner self* rather than a denial of substance-selves.',
      exactDistinction:
        'The PSM is a *neurocomputational process/representation* inside an organism; Metzinger explicitly concludes from its transparent, malleable nature that "nobody ever was or had a self" as an ontological entity.',
      primarySourceDisproof: 'Metzinger, Being No One (2003), p. 1: "No such things as selves exist in the world."',
      quickDiagnosticTest: 'Ask: "Does Metzinger say the brain *discovers* a self or *simulates* a process that mistakes itself for a self?"',
    },
    {
      id: 'dist-transparency-means-awareness',
      trapName: 'Inverting Phenomenal Transparency & Opacity',
      subfield: 'self-model-predictive-neuro',
      severity: 'Lethal',
      confusedPair: 'Phenomenal Transparency vs. Phenomenal Opacity',
      whySmartLearnersFallForIt:
        'In everyday English, "transparent" means "obvious/easy to see how something works" (like transparent government). In Metzinger, it means the exact opposite!',
      exactDistinction:
        '**Transparent** = you look *through* the model’s glass without seeing the model (naive realism, ordinary waking selfhood). **Opaque** = the model becomes visible *as* a constructed representation (lucid dreaming, pseudo-hallucination).',
      primarySourceDisproof: 'Metzinger, Being No One (2003), Sec. 3.2.7: transparency renders earlier processing stages *inaccessible* to attention.',
      quickDiagnosticTest: 'Remember the window metaphor: a *transparent* window is invisible—you think you’re touching the street directly.',
    },
    {
      id: 'dist-rdoc-clinical-manual',
      trapName: 'Treating RDoC as a Ready-to-Bill Clinical Replacement for DSM-5',
      subfield: 'computational-psychiatry-nosology',
      severity: 'Classic',
      confusedPair: 'Research Framework (RDoC) vs. Clinical Diagnostic Manual (DSM/ICD)',
      whySmartLearnersFallForIt:
        'Critics contrast RDoC sharply with DSM-5, making learners think hospitals already diagnose patients using RDoC codes.',
      exactDistinction:
        'RDoC was explicitly launched by NIMH (Cuthbert & Insel, 2013) as a *research classification framework* to drive neurobiological discovery across dimensions—not an immediate clinical billing or forensic diagnostic manual.',
      primarySourceDisproof: 'Cuthbert & Insel, BMC Medicine (2013): RDoC is designed for *research grants and translational studies*, complementing rather than immediately replacing clinical DSM/ICD.',
      quickDiagnosticTest: 'Check whether the claim treats RDoC as an insurance/courtroom manual—if yes, reject it.',
    },
    {
      id: 'dist-wakefield-value-free',
      trapName: 'Conflating Boorse’s Pure Naturalism with Wakefield’s Hybrid HDA',
      subfield: 'computational-psychiatry-nosology',
      severity: 'Subtle',
      confusedPair: 'Boorse BST (Statistical, Value-Free) vs. Wakefield HDA (Evolutionary + Value-Laden)',
      whySmartLearnersFallForIt:
        'Both defend an objective biological component against pure social constructivists like Szasz.',
      exactDistinction:
        'Boorse’s BST defines disorder (theoretical disease) *entirely value-free* via statistical subnormality within a reference class; Wakefield’s HDA requires *both* a factual failure of an *evolutionarily selected* function AND a *value-laden social judgment of harm*.',
      primarySourceDisproof: 'Wakefield (1992), American Psychologist: explicitly criticizes Boorse’s statistical criterion and inserts a normative "harm" requirement.',
      quickDiagnosticTest: 'Two words check: "statistical & value-free" = Boorse; "evolutionary selected-effect + social harm" = Wakefield.',
    },
    {
      id: 'dist-neuroscience-of-ethics-normative',
      trapName: 'Sliding from Descriptive Brain Scans to Normative Moral Refutation',
      subfield: 'neuroethics-enhancement-bci',
      severity: 'Lethal',
      confusedPair: 'Descriptive Moral Neuroscience vs. Normative Ethical Validity',
      whySmartLearnersFallForIt:
        'Studies like Greene’s trolley fMRI experiments show emotional vmPFC activity correlates with deontological judgments, tempting students to jump straight to "deontology is false."',
      exactDistinction:
        'Descriptive neuroscience shows *how* brains process moral dilemmas; crossing into normative invalidity requires an independent *epistemic debunking premise* (e.g., arguing evolutionary emotional triggers track morally irrelevant factors like physical proximity).',
      primarySourceDisproof: 'Roskies (2002); Selim Berker, "The Normative Insignificance of Neuroscience" (Philosophy & Public Affairs, 2009).',
      quickDiagnosticTest: 'Look for Hume’s Is–Ought gap: does the argument smuggle a normative premise disguised as an fMRI finding?',
    },
    {
      id: 'dist-morse-libertarian',
      trapName: 'Misreading Morse as a Libertarian Free-Will Defender',
      subfield: 'neuroethics-enhancement-bci',
      severity: 'Subtle',
      confusedPair: 'Compatibilist Reasons-Responsiveness vs. Libertarian Contra-Causal Free Will',
      whySmartLearnersFallForIt:
        'Because Morse attacks neuroscientific determinism-as-excuse ("Brain Overclaim Syndrome"), readers assume he denies physical determinism or defends immaterial free will.',
      exactDistinction:
        'Morse explicitly accepts that criminal law does *not* require libertarian contra-causal free will; law is compatibilist and demands only *minimal rationality and control*, which remain intact even in a deterministic physical universe.',
      primarySourceDisproof: 'Morse (2006, 2008): explicitly rejects libertarian free will as unnecessary for legal responsibility.',
      quickDiagnosticTest: 'Does Morse say "brains aren’t deterministic"? No—he says "determinism doesn’t excuse!"',
    },
  ],
  questions: [
    // =========================================================================
    // SUBFIELD 1: self-model-predictive-neuro (Q1..Q20)
    // =========================================================================
    {
      id: 'nsp-q001',
      number: 1,
      tier: 'Basic',
      subfield: 'self-model-predictive-neuro',
      topic: 'Metzinger’s Self-Model Theory Core Thesis',
      sourceAnchor: 'Thomas Metzinger, Being No One (2003), Ch. 1 & Ch. 6',
      stem: 'What is the central ontological thesis of Thomas Metzinger’s *Being No One* (2003)?',
      options: [
        'Selfhood is an illusion that disappears completely whenever a human engages in ordinary visual perception.',
        'The self is identical to the peripheral spinal reflex arc independently of cerebral cortex integration.',
        'Every conscious brain houses an indivisible immaterial soul that interfaces with the pineal gland.',
        'No such things as selves exist in the world; there are only biological organisms running dynamic, transparent Phenomenal Self-Models (PSMs).',
      ],
      correctIndex: 3,
      correctExplanation:
        'Metzinger argues that "nobody ever was or had a self": phenomenal selfhood is real as a lived process, generated by a dynamic neural Phenomenal Self-Model (PSM), not by an enduring substantial entity.',
      teachingTakeaway:
        'Distinguish eliminating *substantial selves* (metaphysics) from explaining *phenomenal selfhood* (cognitive neuroscience).',
      distractorAnalysis: {
        0: {
          trapName: 'Hyper-Eliminativist Distortion',
          whyTempting: 'Confuses denying a *substance-self* with denying *phenomenal experience of selfhood*.',
          refutation: 'Ordinary waking perception runs *through* an active transparent PSM; selfhood phenomenology does not vanish during normal vision.',
        },
        1: {
          trapName: 'Peripheral Reduction',
          whyTempting: 'Sounds neurobiological.',
          refutation: 'Spinal reflexes operate subpersonally outside global phenomenal availability and cannot constitute a PSM.',
        },
        2: {
          trapName: 'Cartesian Substance Revival',
          whyTempting: 'Reflects intuitive dualism that Metzinger explicitly diagnoses.',
          refutation: 'Metzinger’s entire SMT is an anti-Cartesian neurophilosophical alternative to substance dualism.',
        },
      },
    },
    {
      id: 'nsp-q002',
      number: 2,
      tier: 'Basic',
      subfield: 'self-model-predictive-neuro',
      topic: 'Phenomenal Transparency vs. Opacity',
      sourceAnchor: 'Metzinger, Being No One (2003), Sec. 3.2.7; The Ego Tunnel (2009)',
      stem: 'Why, according to Metzinger, do ordinary waking humans experience themselves as direct, unmediated entities rather than neural simulations?',
      options: [
        'Because language eliminates all sensorimotor imagery prior to adolescence.',
        'Because the Phenomenal Self-Model is **phenomenally opaque**, hiding external objects from vision.',
        'Because cortical midline neurons contain literal Cartesian soul-particles immune to neuro-perturbation.',
        'Because the Phenomenal Self-Model is **phenomenally transparent**, rendering its earlier subpersonal construction stages inaccessible to introspective attention.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Phenomenal transparency prevents attention from accessing the subpersonal construction stages of the PSM, inducing naive realism toward our own modeled selfhood.',
      teachingTakeaway:
        'In Metzinger, *transparent* means you look right through the representational vehicle without noticing it is a model.',
      distractorAnalysis: {
        0: {
          trapName: 'Linguistic Overclaim',
          whyTempting: 'Language shapes narrative selfhood.',
          refutation: 'Transparency is a subpersonal architectural property of perceptual and bodily representations, predating language.',
        },
        1: {
          trapName: 'Transparency/Opacity Inversion',
          whyTempting: 'Everyday English equates "transparent" with "obvious as a construct."',
          refutation: 'Opacity reveals representational status (as in lucid dreams); transparency conceals it.',
        },
        2: {
          trapName: 'Dualist Fabrication',
          whyTempting: 'Echoes Descartes.',
          refutation: 'Metzinger explicitly replaces immaterial souls with dynamic neural modeling.',
        },
      },
    },
    {
      id: 'nsp-q003',
      number: 3,
      tier: 'Intermediate',
      subfield: 'self-model-predictive-neuro',
      topic: 'Lucid Dreaming as Phenomenal Opacity',
      sourceAnchor: 'Metzinger, Being No One (2003), Ch. 7; Voss et al. (2009)',
      stem: 'How does Metzinger interpret the transition from an ordinary non-lucid dream into a **lucid dream**?',
      options: [
        'The dream world stops having any visual or bodily phenomenology altogether.',
        'Proprioceptive signals from paralyzed REM muscles suddenly gain full motor control over the physical bed.',
        'The dreamer leaves their physical brain and enters an objective astral dimension.',
        'The dreamer’s Phenomenal Model of the Intentionality Relation (PMIR) shifts from **phenomenally transparent** to **phenomenally opaque**, exposing the dream avatar and scene *as* internally generated representations.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In lucid dreaming, frontopolar metacognitive reactivation lets the dreamer recognize the representational character of the dream body and environment—turning transparent hallucination into opaque virtual simulation.',
      teachingTakeaway:
        'Lucid dreaming is Metzinger’s flagship empirical example of phenomenal opacity arising inside an active PSM.',
      distractorAnalysis: {
        0: {
          trapName: 'Phenomenal Extinction Error',
          whyTempting: 'Confuses lucidity with dreamless sleep or MPE.',
          refutation: 'Lucid dreams retain rich audiovisual and bodily imagery—what changes is epistemic insight into their constructedness.',
        },
        1: {
          trapName: 'REM Atonia Confusion',
          whyTempting: 'Mentions REM physiology.',
          refutation: 'REM sleep atonia keeps skeletal muscles inhibited (except eye movements used for lucid signaling).',
        },
        2: {
          trapName: 'Literal OBE Fallacy',
          whyTempting: 'OBE phenomenology feels non-physical.',
          refutation: 'Metzinger explains lucid dreams and OBEs strictly within neurocomputational brain modeling.',
        },
      },
    },
    {
      id: 'nsp-q004',
      number: 4,
      tier: 'Basic',
      subfield: 'self-model-predictive-neuro',
      topic: 'Botvinick & Cohen Rubber-Hand Illusion',
      sourceAnchor: 'Botvinick & Cohen, Nature (1998)',
      stem: 'In Botvinick and Cohen’s classic **Rubber-Hand Illusion (RHI)**, what experimental condition is essential for generating illusory ownership and proprioceptive drift toward the dummy hand?',
      options: [
        'Synchronous visuotactile stroking of the hidden real hand and the visible anatomically aligned rubber hand.',
        'Direct electrical stimulation of the primary auditory cortex without tactile contact.',
        'Complete surgical anesthesia of the optic nerve prior to viewing the mannequin.',
        'Asynchronous stroking separated by 1,000 ms while the rubber hand is rotated backward 180 degrees.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Synchronous visuotactile correlation between felt touch (hidden real hand) and seen touch (aligned rubber hand) drives Bayesian multisensory binding, shifting felt ownership and proprioceptive localization toward the rubber hand.',
      teachingTakeaway:
        'Temporal synchrony + anatomical plausibility gate Bayesian bodily ownership.',
      distractorAnalysis: {
        1: {
          trapName: 'Modality Mismatch',
          whyTempting: 'Mentions brain stimulation.',
          refutation: 'RHI relies on visuotactile-proprioceptive integration, not auditory cortex stimulation.',
        },
        2: {
          trapName: 'Sensory Ablation Error',
          whyTempting: 'Sounds clinical.',
          refutation: 'Visual feedback of the stroked rubber hand is mandatory for the illusion.',
        },
        3: {
          trapName: 'Control Condition Confusion',
          whyTempting: 'Both conditions appear in RHI papers.',
          refutation: 'Asynchronous stroking and anatomically impossible orientation are the *control* conditions that abolish the illusion.',
        },
      },
    },
    {
      id: 'nsp-q005',
      number: 5,
      tier: 'Intermediate',
      subfield: 'self-model-predictive-neuro',
      topic: 'Lenggenhager/Blanke Full-Body Illusion',
      sourceAnchor: 'Lenggenhager, Tadi, Metzinger & Blanke, Science (2007)',
      stem: 'What did Lenggenhager, Tadi, Metzinger, and Blanke (2007) demonstrate by stroking a participant’s back while they viewed a virtual 3D avatar two meters ahead through head-mounted goggles?',
      options: [
        'Visual feedback can never override vestibular or tactile coordinates for whole-body location.',
        'Participants remained strictly anchored inside their physical torso regardless of synchrony.',
        'Synchronous visuotactile stimulation shifted participants’ felt **self-location** forward toward the virtual body seen in front of them, showing whole-body self-identification is dynamically constructed.',
        'Participants immediately lost all linguistic competence and memory of their names.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Synchronous stroking induced drift in felt self-location toward the virtual avatar (measured by blindfolded walking back to the "true" position), extending RHI mechanisms to global bodily self-consciousness.',
      teachingTakeaway:
        '"Video ergo sum": even where *I* am located in space is a plastic multisensory inference.',
      distractorAnalysis: {
        0: {
          trapName: 'Sensory Dominance Reversal',
          whyTempting: 'Vestibular cues are normally strong.',
          refutation: 'The study proved correlated visuotactile cues can systematically bias felt whole-body location against static proprioception.',
        },
        1: {
          trapName: 'Immunity Myth',
          whyTempting: 'Whole-body location feels harder to trick than a single hand.',
          refutation: 'The landmark finding was precisely that global self-location *did* drift toward the avatar during synchronous stroking.',
        },
        3: {
          trapName: 'Cognitive Collapse Exaggeration',
          whyTempting: 'Conflates spatial drift with global dementia.',
          refutation: 'Autobiographical memory and language remained completely intact.',
        },
      },
    },
    {
      id: 'nsp-q006',
      number: 6,
      tier: 'Basic',
      subfield: 'self-model-predictive-neuro',
      topic: 'Anil Seth’s Beast Machine Theory',
      sourceAnchor: 'Anil Seth, Being You (2021), Ch. 9–11',
      stem: 'What does Anil Seth’s **"Beast Machine"** theory claim about the primary evolutionary function of conscious selfhood and emotion?',
      options: [
        'Consciousness evolved mainly to play chess, prove theorems, and categorize external objects accurately.',
        'Only non-human predators possess consciousness, while humans rely solely on symbolic language.',
        'Conscious experience—especially emotional and bodily selfhood—is rooted in **predictive interoception** designed to regulate physiological viability and **allostasis** rather than mirror objective reality.',
        'Interoceptive signals from the heart and gut have no influence on perceptual consciousness.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Seth argues we are "beast machines": our deepest sense of being an embodied self emerges from top-down Bayesian predictions aimed at keeping the physiological body alive (allostatic control), not disembodied truth-seeking.',
      teachingTakeaway:
        'Perception is controlled hallucination outward; emotion and selfhood are controlled hallucination *inward* for survival.',
      distractorAnalysis: {
        0: {
          trapName: 'Intellectualist Fallacy',
          whyTempting: 'Classical AI and GOFAI equate mind with abstract reasoning.',
          refutation: 'Seth explicitly rejects Cartesian/intellectualist views in favor of visceral biological regulation.',
        },
        1: {
          trapName: 'Literal Name Trap',
          whyTempting: 'Takes "Beast Machine" to exclude humans.',
          refutation: 'Seth adapts Descartes’ phrase *bête-machine* to argue *humans* too are living predictive physiological machines—and conscious *because* of it.',
        },
        3: {
          trapName: 'Cranial Seclusion Error',
          whyTempting: 'Treats vision as isolated.',
          refutation: 'Heartbeat-evoked potentials and insular interoceptive priors actively shape emotion, time perception, and visual awareness.',
        },
      },
    },
    {
      id: 'nsp-q007',
      number: 7,
      tier: 'Intermediate',
      subfield: 'self-model-predictive-neuro',
      topic: 'Predictive Interoception vs. James–Lange',
      sourceAnchor: 'Anil Seth, Trends in Cognitive Sciences (2013); Being You (2021)',
      stem: 'How does Seth’s **interoceptive predictive coding** refine the classical James–Lange theory of emotion ("we are afraid because our heart races")?',
      options: [
        'It reduces all emotions to conscious propositional beliefs about ethics.',
        'It locates emotional feeling exclusively in skeletal muscle spindles rather than the anterior insula.',
        'It retains visceral causality while replacing passive bottom-up readout with **active top-down generative predictions** of internal bodily states integrated with external context.',
        'It reverses James–Lange completely by denying that visceral signals ever contribute to emotion.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Rather than passively reading raw bodily changes upward (pure James–Lange), the anterior insula and ACC generate continuous interoceptive predictions about visceral states, updating emotional feelings from weighted interoceptive prediction errors.',
      teachingTakeaway:
        'Seth = James–Lange upgraded with Bayesian top-down priors and allostatic control.',
      distractorAnalysis: {
        0: {
          trapName: 'Hyper-Cognitivist Collapse',
          whyTempting: 'Confuses appraisal theory with computational interoception.',
          refutation: 'Interoceptive inference operates subpersonally via insular/visceral hierarchies, not explicit ethical propositions.',
        },
        1: {
          trapName: 'Receptor Mismatch',
          whyTempting: 'Skeletal muscles handle proprioception.',
          refutation: 'Interoception tracks internal milieu (viscera, heart, temperature, osmolarity) converging in insular cortex.',
        },
        3: {
          trapName: 'Total Rejection Error',
          whyTempting: 'Assumes predictive coding eliminates bottom-up signals.',
          refutation: 'Prediction *errors* rising from the viscera remain essential to update top-down emotional inferences.',
        },
      },
    },
    {
      id: 'nsp-q008',
      number: 8,
      tier: 'Intermediate',
      subfield: 'self-model-predictive-neuro',
      topic: 'Comparator Model & Sensory Attenuation',
      sourceAnchor: 'Chris Frith (1992); Blakemore, Wolpert & Frith (1998); Hohwy (2013)',
      stem: 'Why can you not easily tickle yourself, and how does this same mechanism illuminate **delusions of control** (passivity phenomena) in schizophrenia?',
      options: [
        'Passivity delusions stem from hyper-strong efference copies that erase all external touch.',
        'Skin mechanoreceptors shut down whenever motor cortex fires, creating total numbness during self-touch.',
        'Self-generated movements send an **efference copy** that predicts and attenuates expected somatosensory consequences; when this attenuation or precision balance fails, one’s own movements feel externally caused.',
        'Tickling requires visual contact from another person’s eyes rather than somatosensory prediction.',
      ],
      correctIndex: 2,
      correctExplanation:
        'During voluntary action, an efference copy lets forward models predict sensory feedback, attenuating self-caused sensation ("not ticklish"). In passivity phenomena, impaired prediction or aberrant precision weighting prevents normal attenuation, making self-generated movement feel unexpected and alien.',
      teachingTakeaway:
        'Failure to attenuate self-caused sensation turns inner agency into felt external intrusion.',
      distractorAnalysis: {
        0: {
          trapName: 'Direction Reversal',
          whyTempting: 'Uses technical jargon ("efference copy").',
          refutation: 'Hyper-attenuation would dampen external input, whereas passivity reflects *insufficient* attenuation/prediction of self-produced action.',
        },
        1: {
          trapName: 'Total Numbness Distortion',
          whyTempting: 'Exaggerates attenuation into sensory blindness.',
          refutation: 'Attenuation is graded gain reduction, not total peripheral receptor shutdown.',
        },
        3: {
          trapName: 'Social-Only Myth',
          whyTempting: 'Tickling usually happens socially.',
          refutation: 'Blakemore’s robotic tickle-delay experiments prove temporal/spatial *prediction mismatch*—even via a machine—restores ticklishness.',
        },
      },
    },
    {
      id: 'nsp-q009',
      number: 9,
      tier: 'Advanced',
      subfield: 'self-model-predictive-neuro',
      topic: 'Active Inference & Sensory Attenuation (Friston/Hohwy)',
      sourceAnchor: 'Brown, Adams, Parees, Edwards & Friston (2013); Hohwy, The Predictive Mind (2013)',
      stem: 'In Karl Friston and Jakob Hohwy’s **active inference** framework, why *must* the brain temporarily lower the precision (gain) of somatosensory prediction errors during self-initiated movement?',
      options: [
        'Because otherwise high-precision sensory evidence that the arm is currently stationary would override proprioceptive predictions and prevent the movement from ever starting.',
        'Because lowering sensory precision permanently destroys the Markov blanket around the skull.',
        'Because high sensory precision automatically induces lucid dreaming during walking.',
        'Because active inference forbids motor neurons from receiving descending predictions.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Under active inference, movement occurs by driving spinal motor arcs to fulfill proprioceptive predictions ("my arm is moving"). If current sensory evidence ("arm is still") keeps high precision, the system updates beliefs instead of moving—so sensory precision *must* be attenuated during action.',
      teachingTakeaway:
        'To move under active inference, you must temporarily deafen yourself to "I haven’t moved yet" sensory error!',
      distractorAnalysis: {
        1: {
          trapName: 'Markov Blanket Confusion',
          whyTempting: 'Both are Fristonian concepts.',
          refutation: 'Modulating precision within the blanket’s sensory channels does not dissolve the blanket itself.',
        },
        2: {
          trapName: 'Lucidity Mismatch',
          whyTempting: 'Cross-links Metzinger terms.',
          refutation: 'Sensorimotor attenuation happens constantly in ordinary waking walking and reaching.',
        },
        3: {
          trapName: 'Active Inference Inversion',
          whyTempting: 'Confuses classical motor commands with active inference.',
          refutation: 'In active inference, descending signals *are* proprioceptive predictions, not classic torque commands.',
        },
      },
    },
    {
      id: 'nsp-q010',
      number: 10,
      tier: 'Expert',
      subfield: 'self-model-predictive-neuro',
      topic: 'Metzinger’s Minimal Phenomenal Experience (MPE, 2024)',
      sourceAnchor: 'Thomas Metzinger, The Elephant and the Blind (MIT Press, 2024)',
      stem: 'In *The Elephant and the Blind* (2024), what structural feature distinguishes **Minimal Phenomenal Experience (MPE)** ("pure awareness") from ordinary waking self-consciousness?',
      options: [
        'MPE is identical to non-REM slow-wave coma with zero conscious experience.',
        'MPE occurs exclusively when the Rubber-Hand Illusion merges two physical limbs.',
        'MPE represents the **epistemic capacity** of wakefulness/tonic alertness itself, yet lacks a **Phenomenal Model of the Intentionality Relation (PMIR)** and egoic self-identification.',
        'MPE retains a vivid autobiographical narrative while deleting visual color perception.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Drawing on ~1,400 contemplative phenomenology reports, Metzinger characterizes MPE as non-egoic, non-conceptual "awareness of awareness"—where the system models pure epistemic openness/wakefulness without constructing an active subject-object PMIR or egoic agent.',
      teachingTakeaway:
        'MPE = consciousness *without* an inner "I" looking at an object (no EAM/PMIR).',
      distractorAnalysis: {
        0: {
          trapName: 'Unconsciousness Collapse',
          whyTempting: 'No self and no objects sounds like total blackout.',
          refutation: 'MPE’s philosophical puzzle is precisely that it is *maximally alert, luminous awareness* in the absence of egoic subject–object structure.',
        },
        1: {
          trapName: 'Bodily Illusion Conflation',
          whyTempting: 'Another Metzinger-linked topic.',
          refutation: 'RHI modifies limb ownership inside an active PSM; MPE strips away egoic PSM identification altogether.',
        },
        3: {
          trapName: 'Narrative Retention Error',
          whyTempting: 'Confuses MPE with blindfold imagery.',
          refutation: 'Autobiographical narration is one of the first layers to dissolve in MPE.',
        },
      },
    },
    {
      id: 'nsp-q011',
      number: 11,
      tier: 'Intermediate',
      subfield: 'self-model-predictive-neuro',
      topic: 'Phenomenal Model of the Intentionality Relation (PMIR)',
      sourceAnchor: 'Metzinger, Being No One (2003), Ch. 6.5',
      stem: 'What cognitive work does the **Phenomenal Model of the Intentionality Relation (PMIR)** perform in Metzinger’s architecture?',
      options: [
        'It converts external DSM diagnostic labels into neural action potentials.',
        'It explicitly models the dynamic arrow of "self-currently-attending-to-or-acting-upon-object," grounding the felt **first-person perspective (1PP)**.',
        'It represents a static, unconscious list of dictionary definitions stored in Wernicke’s area.',
        'It blocks all sensory inputs during deep anesthesia.',
      ],
      correctIndex: 1,
      correctExplanation:
        'A PSM alone only models the organism; the PMIR models the *relationship* connecting the modeled self (subject component) to an actively selected target (object component), creating the felt "I am attending to / grasping this."',
      teachingTakeaway:
        'PSM = virtual "me"; PMIR = virtual arrow "me → world-object" (creating 1PP).',
      distractorAnalysis: {
        0: {
          trapName: 'Cross-Subfield Nonsense',
          whyTempting: 'Borrows DSM jargon.',
          refutation: 'PMIR is a neuro-phenomenological architecture, unrelated to DSM coding.',
        },
        2: {
          trapName: 'Lexical Storage Error',
          whyTempting: '"Intentionality" sounds semantic/linguistic.',
          refutation: 'PMIR is an online conscious subject-object relation, not a static semantic lexicon.',
        },
        3: {
          trapName: 'Anesthetic Shutdown',
          whyTempting: 'Mentions sensory gating.',
          refutation: 'Anesthesia collapses PMIR and consciousness together.',
        },
      },
    },
    {
      id: 'nsp-q012',
      number: 12,
      tier: 'Advanced',
      subfield: 'self-model-predictive-neuro',
      topic: 'TPJ & Dissociating Self-Location from 1PP',
      sourceAnchor: 'Blanke et al. (2004, 2005); Ionta et al., Neuron (2011)',
      stem: 'Neurological studies of **out-of-body experiences (OBEs)** and VR full-body illusions implicate the **temporoparietal junction (TPJ)** primarily in:',
      options: [
        'Storing episodic childhood vocabulary in isolation from the body.',
        'Generating autonomic cardiac pacemaker rhythms independently of the brainstem.',
        'Integrating vestibular, visual, and somatosensory signals to bind **embodied self-location** and **first-person visuospatial perspective (1PP)**.',
        'Encoding purely moral rules without any spatial coordinates.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Lesion, epilepsy, and electrical-stimulation findings (Blanke et al.) show TPJ dysfunction disrupts multisensory vestibular–visuotactile integration, causing felt self-location and 1PP to decouple from the physical body.',
      teachingTakeaway:
        'TPJ = the brain’s spatial glue anchoring *where I feel I am* to my physical body.',
      distractorAnalysis: {
        0: {
          trapName: 'Temporal Lobe Overgeneralization',
          whyTempting: 'Temporal cortex handles some semantics.',
          refutation: 'OBE spatial binding specifically depends on multisensory TPJ integration, not vocabulary storage.',
        },
        1: {
          trapName: 'Brainstem Confusion',
          whyTempting: 'Links interoception carelessly.',
          refutation: 'Cardiac pacing belongs to SA node and medullary nuclei, not cortical TPJ.',
        },
        3: {
          trapName: 'Moral-Theory-of-Mind Narrowing',
          whyTempting: 'Right TPJ *is* also active in Theory of Mind!',
          refutation: 'While rTPJ participates in perspective-taking/ToM, OBE/FBI findings specifically prove its role in *multisensory bodily self-location and 1PP*.',
        },
      },
    },
    {
      id: 'nsp-q013',
      number: 13,
      tier: 'Intermediate',
      subfield: 'self-model-predictive-neuro',
      topic: 'Homeostasis vs. Allostasis',
      sourceAnchor: 'Peter Sterling (1988); Seth, Being You (2021), Ch. 10',
      stem: 'Why does Anil Seth emphasize **allostasis** rather than classical **homeostasis** when modeling interoceptive selfhood?',
      options: [
        'Because allostasis eliminates the need for any energy or oxygen intake.',
        'Because allostasis denies any involvement of the hypothalamus or brainstem.',
        'Because allostasis predicts physiological demands *in advance* so the organism can act preemptively before catastrophic deviation occurs.',
        'Because homeostasis applies only to plants while allostasis applies only to computers.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Reactive homeostasis waits for a setpoint error (e.g., low blood glucose) before responding; predictive allostasis anticipates future metabolic demand (e.g., raising heart rate before standing up) via predictive interoceptive control.',
      teachingTakeaway:
        'Predictive regulation beats reactive damage control—and makes our brain a forward-looking Beast Machine.',
      distractorAnalysis: {
        0: {
          trapName: 'Thermodynamic Impossibility',
          whyTempting: 'Misunderstands "stability through change."',
          refutation: 'Allostasis optimizes metabolic energy procurement rather than abolishing energy needs.',
        },
        1: {
          trapName: 'Anatomical Exclusion',
          whyTempting: 'Focuses overly on cortex.',
          refutation: 'Cortical interoceptive hierarchies work directly with hypothalamic and brainstem autonomic effectors.',
        },
        3: {
          trapName: 'Domain Fabrication',
          whyTempting: 'Technical suffixes sound split across domains.',
          refutation: 'Both are biological physiological-regulation concepts.',
        },
      },
    },
    {
      id: 'nsp-q014',
      number: 14,
      tier: 'Advanced',
      subfield: 'self-model-predictive-neuro',
      topic: 'Feeling of Agency (FoA) vs. Judgment of Agency (JoA)',
      sourceAnchor: 'Synofzik, Vosgerau & Newen, Consciousness and Cognition (2008)',
      stem: 'How do Synofzik, Vosgerau, and Newen (2008) distinguish the **Feeling of Agency (FoA)** from the **Judgment of Agency (JoA)**?',
      options: [
        'Both terms refer identically to conscious verbal confessions.',
        'FoA is a pre-reflective, non-conceptual sensorimotor feeling of control, whereas JoA is a reflective, conceptual attribution ("I caused that") shaped by beliefs and contextual cues.',
        'FoA occurs only in courts of law, whereas JoA occurs only in spinal reflexes.',
        'FoA requires reading a textbook about neuroscience, whereas JoA is innate in infants.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Synofzik et al. separate low-level sensorimotor FoA (driven by motor prediction and perceptual cues) from higher-order conceptual JoA (explicit attribution integrating FoA with beliefs, intentions, and social context).',
      teachingTakeaway:
        'You can *feel* control without judging it (habitual typing), or *judge* control despite weird FoA (or vice versa in passivity).',
      distractorAnalysis: {
        0: {
          trapName: 'Conceptual Collapse',
          whyTempting: 'Collapses a two-level model.',
          refutation: 'Their whole paper argues single-level comparator accounts miss the FoA/JoA dissociation.',
        },
        2: {
          trapName: 'Complete Reversal',
          whyTempting: 'Swaps the two terms.',
          refutation: '"Judgment" is the reflective, conceptual/evaluative layer; "Feeling" is the pre-reflective sensorimotor layer.',
        },
        3: {
          trapName: 'Pedagogical Absurdity',
          whyTempting: 'Sounds developmental.',
          refutation: 'Sensorimotor FoA develops early and operates pre-reflectively without scientific beliefs.',
        },
      },
    },
    {
      id: 'nsp-q015',
      number: 15,
      tier: 'Basic',
      subfield: 'self-model-predictive-neuro',
      topic: 'Somatoparaphrenia vs. Asomatognosia',
      sourceAnchor: 'Vallar & Ronchi (2009); Metzinger (2003)',
      stem: 'How does **somatoparaphrenia** differ clinically from **asomatognosia**?',
      options: [
        'In somatoparaphrenia the patient actively confabulates delusional ownership (e.g., "this arm belongs to my cousin"), whereas asomatognosia involves mere unawareness or non-recognition of a limb’s existence/ownership without elaborated external attribution.',
        'Somatoparaphrenia affects only the visual perception of inanimate tables, never limbs.',
        'Asomatognosia is a deliberate philosophical theory defended by Thomas Metzinger.',
        'Both terms describe lucid dreaming during REM sleep.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following right-hemisphere (often temporoparietal/insular) stroke, asomatognosia presents as absence/neglect of limb ownership, while somatoparaphrenia adds positive delusional misattribution of the limb to another person.',
      teachingTakeaway:
        'Asomatognosia = "missing limb from PSM"; Somatoparaphrenia = "that’s someone else’s limb in my bed!"',
      distractorAnalysis: {
        1: {
          trapName: 'Object Agnosia Confusion',
          whyTempting: 'Sounds like general visual agnosia.',
          refutation: '"Somato-" specifically designates bodily representation.',
        },
        2: {
          trapName: 'Theory vs. Syndrome Confusion',
          whyTempting: 'Metzinger cites neurological syndromes.',
          refutation: 'Asomatognosia is a clinical neurological deficit, not a philosophical doctrine.',
        },
        3: {
          trapName: 'Sleep-State Shift',
          whyTempting: 'Lucid dreaming appears elsewhere in this subfield.',
          refutation: 'Both are waking focal-lesion bodily self-disorders.',
        },
      },
    },
    {
      id: 'nsp-q016',
      number: 16,
      tier: 'Intermediate',
      subfield: 'self-model-predictive-neuro',
      topic: 'Ehrsson (2007) vs. Lenggenhager (2007) Full-Body Paradigms',
      sourceAnchor: 'Ehrsson, Science (2007); Lenggenhager et al., Science (2007)',
      stem: 'How did Henrik Ehrsson’s (2007) camera-behind-the-back full-body paradigm differ from Lenggenhager et al.’s (2007) virtual-avatar paradigm?',
      options: [
        'Ehrsson proved that full-body illusions are impossible in healthy humans.',
        'Lenggenhager studied rats while Ehrsson studied dolphins.',
        'Ehrsson used audio headphones only, with zero visual goggles.',
        'Ehrsson showed participants a third-person view of their own back two meters ahead while stroking their chest, eliciting a backward shift of felt self-location *behind* their physical body (mirroring OBE perspective).',
      ],
      correctIndex: 3,
      correctExplanation:
        'In Ehrsson’s setup, cameras mounted behind the subject fed live 3D video so the subject saw their *own* back ahead while feeling a rod touch their chest synchronously with a rod touching below the cameras—feeling located *behind* their seen body.',
      teachingTakeaway:
        'Lenggenhager pulled self-location *forward* into a seen avatar; Ehrsson pulled self-location *backward* to the camera viewpoint behind the seen body.',
      distractorAnalysis: {
        0: {
          trapName: 'Negative Result Reversal',
          whyTempting: 'Critics debated aspects of skin-conductance measures.',
          refutation: 'Both 2007 *Science* papers positively demonstrated whole-body self-location manipulation in healthy volunteers.',
        },
        1: {
          trapName: 'Species Fabrication',
          whyTempting: 'Purely false foil.',
          refutation: 'Both experiments tested healthy human adults.',
        },
        2: {
          trapName: 'Modality Deletion',
          whyTempting: 'Audio cues exist in other illusions.',
          refutation: 'Ehrsson’s 2007 study critically relied on stereoscopic head-mounted video displays.',
        },
      },
    },
    {
      id: 'nsp-q017',
      number: 17,
      tier: 'Advanced',
      subfield: 'self-model-predictive-neuro',
      topic: 'Epistemic Agent Model (EAM) in Metzinger',
      sourceAnchor: 'Metzinger, "Why Are Dreams Interesting for Philosophers?" (2013); The Elephant and the Blind (2024)',
      stem: 'What distinguishes Metzinger’s **Epistemic Agent Model (EAM)** from a bare bodily **PSM**?',
      options: [
        'An EAM persists unaltered during dreamless slow-wave sleep.',
        'An EAM specifically models the system *as an agent capable of actively controlling its own attention and epistemic inquiry* ("I am deliberately trying to know or focus").',
        'An EAM exists only in peripheral autonomic nerves controlling digestion.',
        'An EAM is a commercial brain-computer interface manufactured by Neuralink.',
      ],
      correctIndex: 1,
      correctExplanation:
        'The EAM is a specific sub-type of PSM representing the organism as an *epistemic agent*—a deliberate controller of attention, inquiry, and cognitive effort—which vanishes in mind-wandering, non-lucid dreams, and MPE.',
      teachingTakeaway:
        'Body-PSM = "this body is mine"; EAM = "I am deliberately steering my attention and knowing."',
      distractorAnalysis: {
        0: {
          trapName: 'Sleep Continuity Error',
          whyTempting: 'Assumes the self-model stays constant across states.',
          refutation: 'Metzinger argues non-lucid dreaming and mind-wandering specifically show frequent loss of the EAM.',
        },
        2: {
          trapName: 'Autonomic Lowering Error',
          whyTempting: 'Uses biological terms.',
          refutation: 'Autonomic digestion lacks epistemic agency representation.',
        },
        3: {
          trapName: 'Hardware Conflation',
          whyTempting: 'Matches Subfield 3 tech themes.',
          refutation: 'EAM is a purely philosophical/neurocomputational construct in Metzinger’s SMT.',
        },
      },
    },
    {
      id: 'nsp-q018',
      number: 18,
      tier: 'Expert',
      subfield: 'self-model-predictive-neuro',
      topic: 'Thought Insertion & Efference-Copy Debate',
      sourceAnchor: 'Christopher Frith (1992); Stephens & Graham (2000); Vosgerau & Newen (2007)',
      stem: 'Why have critics (e.g., Stephens & Graham; Vosgerau & Newen) challenged a simplistic **motor efference-copy** explanation of **thought insertion** in schizophrenia?',
      options: [
        'Because patients experiencing thought insertion actually lack any conscious inner speech.',
        'Because thought insertion is caused solely by external radio transmitters.',
        'Because unlike physical arm movements, thoughts do not involve skeletal muscle kinematics, making it problematic to posit literal motor efference copies—prompting shifted focus toward **predictive-coding precision** and **ownership vs. agency** distinctions.',
        'Because efference copies exist only in amphibians, not primates.',
      ],
      correctIndex: 2,
      correctExplanation:
        'While motor efference copy cleanly explains *delusions of physical control*, inner thoughts lack overt biomechanical effectors/proprioception; modern accounts refine this via failed predictive attenuation of inner speech or dissociated agency vs. mental ownership.',
      teachingTakeaway:
        'Moving an arm has clear motor kinematics; thinking a thought challenges crude motor-comparator analogies.',
      distractorAnalysis: {
        0: {
          trapName: 'Phenomenology Denial',
          whyTempting: 'Thought insertion feels alien.',
          refutation: 'Patients *consciously experience* the thoughts inside their own head—what is lost is the sense of generating/owning them as agent.',
        },
        1: {
          trapName: 'Endorsing Delusion Content',
          whyTempting: 'Reflects what patients sometimes report.',
          refutation: 'Philosophical psychiatry explains the symptom neurocognitively rather than adopting literal external-transmitter claims.',
        },
        3: {
          trapName: 'Phylogenetic Fiction',
          whyTempting: 'False biological claim.',
          refutation: 'Corollary discharge / efference copy is conserved across invertebrates, birds, and primates.',
        },
      },
    },
    {
      id: 'nsp-q019',
      number: 19,
      tier: 'Intermediate',
      subfield: 'self-model-predictive-neuro',
      topic: 'Controlled Hallucination & Interoceptive Inference',
      sourceAnchor: 'Anil Seth, Being You (2021), Ch. 5 & Ch. 10',
      stem: 'When Anil Seth calls normal perception a **"controlled hallucination,"** what prevents ordinary waking perception from degenerating into clinical hallucination?',
      options: [
        'A homunculus inside the thalamus deletes erroneous guesses before awareness.',
        'Top-down generative guesses are continuously constrained ("reined in") by precision-weighted bottom-up sensory prediction errors from the body and world.',
        'Language forces visual cortex to copy physical objects identically.',
        'Normal waking brains turn off all top-down expectations and rely 100% on raw retinal pixels.',
      ],
      correctIndex: 1,
      correctExplanation:
        'In Seth’s predictive processing synthesis, both normal perception and hallucination involve top-down generative models; "controlled" means sensory prediction errors continuously tether internal hypotheses to external and bodily constraints.',
      teachingTakeaway:
        'Perception = hallucination *tethered* by sensory error; clinical hallucination = top-down priors *unleashed* from sensory constraint.',
      distractorAnalysis: {
        0: {
          trapName: 'Homunculus Fallacy',
          whyTempting: 'Personifies thalamic gating.',
          refutation: 'Bayesian precision weighting is distributed across cortical/thalamic circuits with zero inner observer.',
        },
        2: {
          trapName: 'Linguistic Determinism',
          whyTempting: 'Overstates language.',
          refutation: 'Non-linguistic animals also run predictive perceptual inference.',
        },
        3: {
          trapName: 'Naive Feedforward Realism',
          whyTempting: 'Matches textbook feedforward vision diagrams.',
          refutation: 'Seth explicitly insists top-down priors are *essential* for normal perception, not absent.',
        },
      },
    },
    {
      id: 'nsp-q020',
      number: 20,
      tier: 'Expert',
      subfield: 'self-model-predictive-neuro',
      topic: 'Cardio-Visual & Interoceptive Rubber-Hand Extensions',
      sourceAnchor: 'Suzuki, Garfinkel, Critchley & Seth, Neuropsychologia (2013); Aspell et al. (2013)',
      stem: 'What did Suzuki, Garfinkel, Critchley, and Seth (2013) show using a **cardio-visual virtual hand** flashing synchronously with a participant’s real-time ECG heartbeat?',
      options: [
        'Cardiac-visual synchrony proves that the heart, not the brain, stores autobiographical memory.',
        'Exclusively tactile touch—never cardiac rhythms—can modulate bodily ownership.',
        'Seeing one’s heartbeat visually stops cardiac vagal nerve activity permanently.',
        'Synchronous **interoceptive–exteroceptive** coupling (seeing a virtual hand pulse in sync with one’s own heartbeat) measurably increases illusory limb ownership and proprioceptive drift.',
      ],
      correctIndex: 3,
      correctExplanation:
        'By flashing a VR hand synchronously with real-time heartbeat signals (without physical stroking), Suzuki et al. demonstrated that *interoceptive* timing binds with visual form to shape bodily self-ownership—directly linking Metzinger’s PSM with Seth’s interoceptive inference.',
      teachingTakeaway:
        'Even silent cardiac rhythms can anchor "this virtual limb is mine" when temporally bound to vision.',
      distractorAnalysis: {
        0: {
          trapName: 'Cardiocentric Fallacy',
          whyTempting: 'Overreads heart-brain coupling.',
          refutation: 'It is *cerebral* integration of cardiac afferent signals with visual signals in insula/parietal cortex that constructs ownership.',
        },
        1: {
          trapName: 'Tactile-Only Assumption',
          whyTempting: 'Classical Botvinick–Cohen RHI used paintbrushes.',
          refutation: 'Suzuki et al. (2013) and Aspell et al. (2013) proved pure *cardio-visual* synchrony drives ownership shifts.',
        },
        2: {
          trapName: 'Physiological Fabrication',
          whyTempting: 'Mentions vagus nerve.',
          refutation: 'Cardio-visual VR alters bodily ownership without halting autonomic cardiac control.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 2: computational-psychiatry-nosology (Q21..Q40)
    // =========================================================================
    {
      id: 'nsp-q021',
      number: 21,
      tier: 'Basic',
      subfield: 'computational-psychiatry-nosology',
      topic: 'DSM Polythetic Reliability vs. Validity Trade-off',
      sourceAnchor: 'DSM-III (1980) / DSM-5-TR (2022); Kendler (2016)',
      stem: 'What was the central unintended consequence of the neo-Kraepelinian **DSM-III/DSM-5** shift toward atheoretical, **polythetic** operational checklists?',
      options: [
        'Psychiatry completely eliminated all overlap between anxiety and depressive diagnoses.',
        'Every DSM-5 diagnosis was mapped onto a single causal gene.',
        'Clinicians stopped being able to agree on whether a patient met criteria for schizophrenia.',
        'Clinicians achieved higher **inter-rater reliability**, yet diagnoses suffered from severe within-category symptom **heterogeneity**, rampant **comorbidity**, and weak **construct validity**.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Operational criteria fixed pre-1980 diagnostic anarchy (improving inter-rater agreement), but grouping heterogeneous symptom sets without mechanistic biomarkers left categories porous, comorbid, and poorly validated biologically.',
      teachingTakeaway:
        'DSM solved *reliability* ("do two doctors pick the same label?"), NOT *validity* ("does the label carve real causal mechanisms?").',
      distractorAnalysis: {
        0: {
          trapName: 'Success Reversal',
          whyTempting: 'Checklists look clean on paper.',
          refutation: 'Overlap between MDD and GAD remains notoriously massive in clinical practice.',
        },
        1: {
          trapName: 'Monogenic Fantasy',
          whyTempting: 'Reflects 1990s genetic optimism.',
          refutation: 'Psychiatric GWAS shows extreme polygenicity crossing traditional DSM boundaries.',
        },
        2: {
          trapName: 'Reliability Reversal',
          whyTempting: 'Pre-DSM-III US vs. UK studies *did* show poor agreement.',
          refutation: 'Post-1980 operational criteria *improved* agreement compared to psychoanalytic prose—validity was the lingering casualty.',
        },
      },
    },
    {
      id: 'nsp-q022',
      number: 22,
      tier: 'Basic',
      subfield: 'computational-psychiatry-nosology',
      topic: 'RDoC Matrix Architecture',
      sourceAnchor: 'Cuthbert & Insel, BMC Medicine (2013)',
      stem: 'How is the NIMH **Research Domain Criteria (RDoC)** matrix structured to move beyond DSM categorical diagnoses?',
      options: [
        'As a purely Freudian taxonomy of unconscious Oedipal complexes.',
        'As a financial billing manual designed strictly for pharmaceutical pricing.',
        'As a two-dimensional matrix crossing **functional neurobehavioral domains/constructs** (rows) with **units of analysis** from genes and circuits to behavior and self-report (columns) across continuous normal-to-abnormal spectra.',
        'As a list of 300 binary yes/no legal verdicts decided by hospital boards.',
      ],
      correctIndex: 2,
      correctExplanation:
        'RDoC organizes research around validated neurobehavioral constructs (e.g., Acute Threat, Reward Prediction Error) measured dimensionally across multi-level units of analysis (genes, molecules, cells, circuits, physiology, behavior, self-reports).',
      teachingTakeaway:
        'RDoC rows = functional constructs; columns = multi-scale units of analysis; measurements = dimensional spectra.',
      distractorAnalysis: {
        0: {
          trapName: 'Anachronistic Paradigm',
          whyTempting: 'Historical psychiatry.',
          refutation: 'RDoC is grounded in cognitive and systems neuroscience, not psychoanalysis.',
        },
        1: {
          trapName: 'Administrative Misattribution',
          whyTempting: 'ICD/DSM serve billing.',
          refutation: 'RDoC is a scientific research framework explicitly separated from insurance reimbursement codes.',
        },
        3: {
          trapName: 'Categorical Regression',
          whyTempting: 'DSM uses binary thresholds.',
          refutation: 'RDoC explicitly replaces binary cutoffs with continuous distributions.',
        },
      },
    },
    {
      id: 'nsp-q023',
      number: 23,
      tier: 'Intermediate',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Boorse’s Biostatistical Theory (BST)',
      sourceAnchor: 'Christopher Boorse, "Health as a Theoretical Concept" (1977)',
      stem: 'In Christopher Boorse’s **Biostatistical Theory (BST)**, what determines whether an internal state counts as a **theoretical disease**?',
      options: [
        'Whether evolutionary natural selection explicitly targeted modern urban anxiety.',
        'Whether society finds the person’s behavior offensive or morally blameworthy.',
        'Whether an internal organ or psychological mechanism functions statistically **below species-typical efficiency** relative to a natural **reference class** (age, sex), impairing contribution to survival and reproduction.',
        'Whether the patient subjectively feels unhappy regardless of bodily physiology.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Boorse defends strict value-free naturalism: health is statistically typical biological functional efficiency within an age/sex reference class aimed at survival and reproduction; clinical *illness* adds evaluative clinical concern later.',
      teachingTakeaway:
        'Boorse’s slogan: theoretical *disease* is a value-free statistical fact; *illness* adds social/clinical values.',
      distractorAnalysis: {
        0: {
          trapName: 'Wakefield Selected-Effect Mix-up',
          whyTempting: 'Both use biological function.',
          refutation: 'Boorse uses *goal-contribution / statistical normality* (1977), whereas Wakefield uses *etiological natural selection* (1992).',
        },
        1: {
          trapName: 'Normativist Confusion',
          whyTempting: 'Describes social constructivism or Wakefield’s harm prong.',
          refutation: 'Boorse insists theoretical disease is 100% value-free.',
        },
        3: {
          trapName: 'Subjective Suffering Conflation',
          whyTempting: 'Clinicians treat subjective distress.',
          refutation: 'Asymptomatic hypertension is a Boorsean disease without subjective distress; normal grief causes distress without biological subnormality.',
        },
      },
    },
    {
      id: 'nsp-q024',
      number: 24,
      tier: 'Intermediate',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Wakefield’s Harmful Dysfunction Analysis (HDA)',
      sourceAnchor: 'Jerome C. Wakefield, American Psychologist (1992)',
      stem: 'Why does Jerome Wakefield’s **Harmful Dysfunction Analysis (HDA)** require *both* an evolutionary **dysfunction** criterion and a socio-cultural **harm** criterion?',
      options: [
        'Because Wakefield wanted every normal grief reaction to be medicated as clinical depression.',
        'Dysfunction anchors disorder in objective evolutionary biology (blocking pure social labeling of dissent), while Harm prevents pathologizing benign biological variations that cause no impairment.',
        'Because neither evolution nor culture has anything to do with mental health.',
        'So that diagnostic manuals can replace all clinicians with statistical z-scores.',
      ],
      correctIndex: 1,
      correctExplanation:
        'HDA is a hybrid bridge: *dysfunction* (factual failure of an evolved selected-effect mechanism) blocks anti-psychiatric relativism (e.g., calling political dissidence a "disorder"), while *harm* (value judgment) excludes harmless biological quirks.',
      teachingTakeaway:
        'Evolutionary breakdown alone isn’t enough (must hurt/impair); social disapproval alone isn’t enough (must break a selected mechanism).',
      distractorAnalysis: {
        0: {
          trapName: 'Empirical Reversal',
          whyTempting: 'Grief and depression appear in DSM debates.',
          refutation: 'Wakefield is famous for *opposing* the removal of the DSM-5 bereavement exclusion—arguing normal grief is intact evolved function, NOT dysfunction!',
        },
        2: {
          trapName: 'Nihilist Foil',
          whyTempting: 'Clearly false.',
          refutation: 'HDA explicitly synthesizes evolutionary fact and cultural norm.',
        },
        3: {
          trapName: 'Boorsean Slide',
          whyTempting: 'Mentions z-scores.',
          refutation: 'Z-scores belong to statistical subnormality, which Wakefield rejects in favor of selected-effect etiology + harm.',
        },
      },
    },
    {
      id: 'nsp-q025',
      number: 25,
      tier: 'Advanced',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Dominic Murphy’s Revisionary Neuropsychiatry',
      sourceAnchor: 'Dominic Murphy, Psychiatry in the Scientific Image (2006)',
      stem: 'In Dominic Murphy’s *Psychiatry in the Scientific Image* (2006), what are the two stages of his **revisionary cognitive neuropsychiatry** program?',
      options: [
        'Stage 1: Preserve DSM-5 verbatim forever; Stage 2: Replace all therapy with psychoanalysis.',
        'Stage 1: Reduce all psychiatry to single-ion physics; Stage 2: Eliminate psychology.',
        'Stage 1: Use idealized clinical **exemplars** (ignoring messy boundary norms) to isolate target syndromes; Stage 2: Construct **multilevel causal-mechanistic explanations** linking neural circuits, cognition, and environment.',
        'Stage 1: Build pure astrological profiles; Stage 2: Ban neuroscience from hospitals.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Murphy argues psychiatry should stop obsessing over folk-normative "disorder vs. normal" boundaries (like Wakefield’s HDA) and emulate cognitive neuroscience: formulate idealized *exemplar* models of breakdown, then trace multi-level causal mechanisms.',
      teachingTakeaway:
        'Murphy shifts psychiatry from "is grief a disorder?" boundary policing to *exemplars + multi-level mechanistic explanation*.',
      distractorAnalysis: {
        0: {
          trapName: 'Conservatism Error',
          whyTempting: 'Sounds clinical.',
          refutation: 'Murphy is explicitly *revisionary*, urging psychiatry to overhaul DSM around causal mechanisms.',
        },
        1: {
          trapName: 'Ruthless Reductionism Confusion',
          whyTempting: 'Murphy endorses neuroscience.',
          refutation: 'Murphy defends *multilevel* explanation (including cognitive/social levels), NOT ruthless elimination of psychology.',
        },
        3: {
          trapName: 'Absurdity Foil',
          whyTempting: 'None.',
          refutation: 'Murphy champions hard scientific cognitive neuropsychiatry.',
        },
      },
    },
    {
      id: 'nsp-q026',
      number: 26,
      tier: 'Advanced',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Cooper vs. Zachar on Psychiatric Kinds',
      sourceAnchor: 'Rachel Cooper (2005); Peter Zachar, A Metaphysics of Psychopathology (2014)',
      stem: 'How does Peter Zachar’s **"Practical Kinds"** model differ from traditional **essentialist natural kinds** in psychiatric classification?',
      options: [
        'Practical kinds reject hidden timeless essences in favor of stable, pragmatically useful groupings calibrated for clinical prediction, prognosis, and intervention (allowing an "imperfect community" of traits).',
        'Practical kinds assert that chemical elements like gold are also social inventions.',
        'Practical kinds claim psychiatric diagnoses are completely arbitrary fiction with zero empirical constraints.',
        'Practical kinds require every patient with a disorder to share an identical single genetic mutation.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Zachar’s scientific pragmatism ("practical kinds" / "imperfect community") accepts real empirical symptom/mechanism clusters without requiring sharp Aristotelian essences—judging classifications by how reliably they guide treatment and science.',
      teachingTakeaway:
        'Not all real scientific groupings need rigid gold-like essences: psychiatric kinds are *pragmatically constrained*, messy empirical clusters.',
      distractorAnalysis: {
        1: {
          trapName: 'Physical-Kind Confusion',
          whyTempting: 'Gold (atomic number 79) is the classic Putnam natural kind.',
          refutation: 'Zachar contrasts messy biological/psychiatric kinds *with* clean chemical elements like gold.',
        },
        2: {
          trapName: 'Radical Relativism Trap',
          whyTempting: 'Confuses "practical" with "made up."',
          refutation: 'Zachar emphasizes *empirical constraint*—practical kinds cannot just be invented arbitrarily and still work clinically.',
        },
        3: {
          trapName: 'Essentialism Reversal',
          whyTempting: 'Reflects classical natural kinds.',
          refutation: 'Single-essence necessity is precisely what practical kinds reject.',
        },
      },
    },
    {
      id: 'nsp-q027',
      number: 27,
      tier: 'Intermediate',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Davies & Coltheart Two-Factor Model: Capgras vs. Cotard',
      sourceAnchor: 'Davies, Coltheart, Langdon & Breen (2001); Young et al. (1992)',
      stem: 'Within the **Two-Factor Theory**, what distinguishes the **Factor 1** deficit in **Capgras delusion** ("my spouse is an impostor") from that in **Cotard delusion** ("I am dead")?',
      options: [
        'Capgras is caused by complete blindness, whereas Cotard is caused by broken ankles.',
        'Capgras involves selective loss of autonomic affective familiarity to specific visually recognized faces, whereas Cotard involves **global affective/interoceptive flattening** stripping emotional resonance from the self and entire world.',
        'Capgras lacks Factor 2 altogether, whereas Cotard lacks Factor 1 altogether.',
        'Both syndromes share identical Factor 1 deficits and differ only by patient age.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Factor 1 specifies *content*: in Capgras, dorsal/autonomic pathways fail to fire familiarity for a loved one’s face despite intact ventral recognition ("looks like mom, feels like a stranger → impostor"); in Cotard, pervasive affective numbness strips bodily/existential feeling ("nothing feels alive → I am dead").',
      teachingTakeaway:
        'Factor 1 explains *why impostor* (selective facial-affective disconnect) vs. *why dead* (global affective flattening); Factor 2 explains *why believed*.',
      distractorAnalysis: {
        0: {
          trapName: 'Sensory Blindness Error',
          whyTempting: 'Faces are visual.',
          refutation: 'Capgras patients exhibit *intact* overt facial recognition (unlike prosopagnosia).',
        },
        2: {
          trapName: 'Asymmetric Factor Deletion',
          whyTempting: 'Tests Factor 1/2 symmetry.',
          refutation: 'Under Davies–Coltheart, *all* monothematic delusions require *both* Factor 1 and Factor 2.',
        },
        3: {
          trapName: 'Age-Only Fabrication',
          whyTempting: 'Ignores symptom content.',
          refutation: 'Different Factor 1 anomalous experiences explain the wildly different themes.',
        },
      },
    },
    {
      id: 'nsp-q028',
      number: 28,
      tier: 'Intermediate',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Kapur’s Dopaminergic Aberrant Salience',
      sourceAnchor: 'Shitij Kapur, "Psychosis as a State of Aberrant Salience" (American Journal of Psychiatry, 2003)',
      stem: 'How does Shitij Kapur’s (2003) **Aberrant Salience** hypothesis connect mesolimbic dopamine dysregulation to the formation of delusions?',
      options: [
        'Dopamine directly encodes grammatical sentences inside the hippocampus.',
        'Aberrant salience explains only visual color blindness without altering belief formation.',
        'Dopamine acts as a chemical mood-stabilizer that eliminates all emotional attention.',
        'Context-independent dopamine firing attaches undue **motivational salience** to neutral everyday stimuli (license plates, glances), and the patient constructs a cognitive delusion as a top-down narrative to make sense of those glowing, hyper-significant coincidences.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Normally dopamine signals reward/novelty prediction errors to flag what matters. When mesolimbic dopamine fires chaotically independent of context, trivial events feel intensely meaningful ("delusional mood"), and the patient’s reasoning crystallizes a delusion ("secret agents are signaling me") to explain that uncanny salience.',
      teachingTakeaway:
        'Chaos in dopamine "highlighters" makes random background details glow like urgent clues—and delusions explain the glow.',
      distractorAnalysis: {
        0: {
          trapName: 'Neuro-Linguistic Fabrication',
          whyTempting: 'False neurotransmitter claim.',
          refutation: 'Dopamine modulates motivational salience/prediction error, not syntactic trees.',
        },
        1: {
          trapName: 'Sensory Narrowing',
          whyTempting: 'Salience feels perceptual.',
          refutation: 'Kapur explicitly bridges perceptual salience to top-down delusional belief crystallization.',
        },
        2: {
          trapName: 'Antipsychotic Mechanism Reversal',
          whyTempting: 'D2 *blockers* dampen psychosis.',
          refutation: 'Excess/dysregulated dopamine *drives* aberrant salience; D2 antagonists dampen it.',
        },
      },
    },
    {
      id: 'nsp-q029',
      number: 29,
      tier: 'Expert',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Bayesian Computational Psychiatry & Precision Hierarchy',
      sourceAnchor: 'Fletcher & Frith (2009); Corlett, Frith & Fletcher (2016); Adams et al. (2013)',
      stem: 'Why do computational psychiatrists (Fletcher, Frith, Corlett) argue that hierarchical **Bayesian predictive coding** challenges the sharp boundary between Factor 1 (perception) and Factor 2 (belief)?',
      options: [
        'Because precision-weighting affects only peripheral autonomic nerves, never cognition.',
        'Because predictive coding denies that patients with psychosis have any brain activity in prefrontal cortex.',
        'Because Bayesian psychiatry rejects statistics and probability distributions entirely.',
        'Because predictive coding holds that perception and belief share a **continuous Bayesian hierarchy**: abnormal precision-weighting simultaneously distorts lower-level sensory error signals *and* higher-level belief updating.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In hierarchical predictive coding, there is no rigid box separating "pure perception" from "pure reasoning": weak top-down prior precision combined with aberrant bottom-up sensory error precision forces higher levels to adopt bizarre, overly rigid delusional priors to absorb surprise.',
      teachingTakeaway:
        'One broken precision-weighting hierarchy can disturb both sensory experience and high-level belief revision.',
      distractorAnalysis: {
        0: {
          trapName: 'Autonomic Limitation',
          whyTempting: 'Cross-links Seth’s interoception.',
          refutation: 'Precision weighting governs sensory, motor, interoceptive, *and* abstract conceptual hierarchies.',
        },
        1: {
          trapName: 'Prefrontal Deletion Error',
          whyTempting: 'Misreads hierarchical models.',
          refutation: 'Prefrontal areas host high-level priors in predictive hierarchies.',
        },
        2: {
          trapName: 'Terminology Contradiction',
          whyTempting: 'Clearly false.',
          refutation: 'Bayesian inference *is* probabilistic updating over priors and likelihoods.',
        },
      },
    },
    {
      id: 'nsp-q030',
      number: 30,
      tier: 'Intermediate',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Maher’s One-Factor Theory vs. vmPFC Dissociation',
      sourceAnchor: 'Brendan Maher (1974); Tranel, Damasio & Damasio (1995); Coltheart (2011)',
      stem: 'What empirical finding most directly refutes Brendan Maher’s **One-Factor** hypothesis that delusions are purely rational inferences from anomalous experiences?',
      options: [
        'Patients with Capgras delusion always have superior mathematical ability compared to controls.',
        'No Capgras patient has ever shown abnormal autonomic responses to faces.',
        'Patients with **ventromedial prefrontal cortex (vmPFC)** lesions show the exact same blunted skin-conductance response to familiar faces as Capgras patients, yet **do not develop Capgras delusion**.',
        'Delusions vanish immediately whenever someone tells the patient "that is illogical."',
      ],
      correctIndex: 2,
      correctExplanation:
        'Tranel, Damasio & Damasio (1995) found non-delusional vmPFC patients lacking autonomic familiarity responses to loved ones—proving that Factor 1 anomalous experience alone does not suffice to produce a persistent delusion without Factor 2.',
      teachingTakeaway:
        'Tranel-Damasio’s vmPFC patients = Factor 1 *present*, Factor 2 *absent* → *no delusion*!',
      distractorAnalysis: {
        0: {
          trapName: 'Irrelevant Skill Foil',
          whyTempting: 'Delusional patients can retain other IQ abilities.',
          refutation: 'Math skill neither supports nor refutes Maher’s model.',
        },
        1: {
          trapName: 'Empirical Denial',
          whyTempting: 'Contradicts Ellis & Young (1990) / Hirstein & Ramachandran.',
          refutation: 'Capgras patients reproducibly display absent differential SCR to familiar faces.',
        },
        3: {
          trapName: 'Rational Persuasion Myth',
          whyTempting: 'Normal beliefs yield to evidence.',
          refutation: 'Incorrigibility despite counter-evidence is the hallmark puzzle motivating Factor 2.',
        },
      },
    },
    {
      id: 'nsp-q031',
      number: 31,
      tier: 'Basic',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Szasz’s "Myth of Mental Illness"',
      sourceAnchor: 'Thomas Szasz, The Myth of Mental Illness (1961)',
      stem: 'On what core criterion did Thomas Szasz (1961) argue that **"mental illness is a myth"**?',
      options: [
        'Depression and schizophrenia are desirable evolutionary adaptations that never cause distress.',
        'True medical diseases require demonstrable **anatomical or physiological lesions** of tissues/organs; problems in living lacking physical lesions are moral/social conflicts mislabeled to justify psychiatric coercion.',
        'Only infectious bacteria—never genetic disorders—count as physical diseases.',
        'Human brains do not exist physically.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Szasz defined disease strictly via observable anatomical cellular/tissue pathology (Virchow’s lesion standard), claiming psychiatric conditions are non-lesional "problems in living" policed under medical disguise.',
      teachingTakeaway:
        'Szasz’s challenge forced philosophy of psychiatry to show how *functional* brain/cognitive breakdown counts as genuine disorder without a gross tumor.',
      distractorAnalysis: {
        0: {
          trapName: 'Distress Denial',
          whyTempting: 'Romanticizes anti-psychiatry.',
          refutation: 'Szasz acknowledged real human suffering ("problems in living") while rejecting its medicalization.',
        },
        2: {
          trapName: 'Infectious-Only Narrowing',
          whyTempting: 'Crude medical misconception.',
          refutation: 'Szasz cited structural cellular pathology broadly, not solely bacteria.',
        },
        3: {
          trapName: 'Hyperbolic Caricature',
          whyTempting: 'Szasz sounds extreme.',
          refutation: 'Szasz accepted physical brain diseases (like neurosyphilis or tumors)—he denied *non-lesional* mental illnesses.',
        },
      },
    },
    {
      id: 'nsp-q032',
      number: 32,
      tier: 'Advanced',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Ian Hacking’s Looping Effects & Rachel Cooper',
      sourceAnchor: 'Ian Hacking, "The Looping Effects of Human Kinds" (1995); Rachel Cooper, Classifying Madness (2005)',
      stem: 'What are **looping effects** in psychiatric classification (Hacking; Cooper), and why do they complicate comparisons with chemical natural kinds like water?',
      options: [
        'Looping effects prove psychiatric diagnoses are strictly genetic and immune to culture.',
        'Looping effects refer exclusively to electrical short-circuits inside MRI machines.',
        'Unlike water molecules—which do not care how chemists label them—diagnosed humans learn, internalize, resist, or enact their diagnostic labels, altering their own behaviors and forcing classifications themselves to evolve.',
        'Looping effects mean chemical elements change atomic number whenever physicists measure them.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Human/interactive kinds are feedback-sensitive: once a psychiatric category (e.g., Dissociative Identity Disorder, ADHD, Autism) enters public discourse, patients and clinicians interact with the label, shifting symptom presentation and reshaping the category itself.',
      teachingTakeaway:
        'Quarks don’t read physics textbooks; patients *do* read the DSM—creating feedback loops between label and labeled.',
      distractorAnalysis: {
        0: {
          trapName: 'Cultural Immunity Reversal',
          whyTempting: 'Opposite of Hacking’s point.',
          refutation: 'Looping specifically demonstrates cultural and institutional reactivity.',
        },
        1: {
          trapName: 'Hardware Misnomer',
          whyTempting: 'Sounds like a circuit loop.',
          refutation: 'Hacking’s looping is socio-cognitive feedback between classification and classified humans.',
        },
        3: {
          trapName: 'Natural-Kind Confusion',
          whyTempting: 'Muddies the contrast.',
          refutation: 'Atoms are Hacking’s paradigm *indifferent* kinds that do *not* loop in response to naming.',
        },
      },
    },
    {
      id: 'nsp-q033',
      number: 33,
      tier: 'Intermediate',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Reification Fallacy in DSM',
      sourceAnchor: 'Steven Hyman, "The Diagnosis of Mental Disorders: The Problem of Reification" (Annual Review of Clinical Psychology, 2010)',
      stem: 'What does former NIMH director Steven Hyman warn against as the **reification** of DSM diagnoses?',
      options: [
        'Refusing to write diagnostic manuals on paper.',
        'Using dimensional blood pressure measurements in cardiology.',
        'Mistaking provisional, heuristic clinical symptom clusters for solid, unitary biological disease entities—leading researchers to force genetics and trials into artificial DSM boundaries.',
        'Treating RDoC circuits as continuous rather than binary.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Hyman argues DSM-III/IV/5 labels became treated as natural biological essences ("things in nature") rather than heuristic placeholders, stalling discovery of cross-cutting neural mechanisms.',
      teachingTakeaway:
        'Don’t confuse a handy clinical map (DSM label) with the underlying biological territory.',
      distractorAnalysis: {
        0: {
          trapName: 'Literal Wordplay',
          whyTempting: 'Plays on "thingification."',
          refutation: 'Reification is an epistemic error of treating constructs as real essences, not about printing.',
        },
        1: {
          trapName: 'Cardiology Contrast',
          whyTempting: 'Hypertension is dimensional.',
          refutation: 'Cardiology uses continuous physiological cutoffs transparently without reifying symptoms into essences.',
        },
        3: {
          trapName: 'RDoC Inversion',
          whyTempting: 'Mentions RDoC.',
          refutation: 'Hyman champions RDoC specifically *to break* DSM reification.',
        },
      },
    },
    {
      id: 'nsp-q034',
      number: 34,
      tier: 'Advanced',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Kendler’s Mechanistic Property Clusters (MPC)',
      sourceAnchor: 'Kenneth S. Kendler, Peter Zachar & Carl Craver, Psychological Medicine (2011)',
      stem: 'Why do Kendler, Zachar, and Craver propose **Mechanistic Property Clusters (MPCs)** (adapting Richard Boyd) as an ontology for psychiatric disorders?',
      options: [
        'Because psychiatric disorders are best modeled as stable, probabilistically co-occurring symptom clusters sustained by **interacting multi-level causal mechanisms**—requiring neither strict single essences nor pure arbitrary construction.',
        'Because MPCs ban all neuroimaging and genetics from psychiatry.',
        'Because Boyd’s philosophy claims no causal mechanisms exist anywhere in biology.',
        'Because MPCs prove every psychiatric disorder is caused by a single bacterial toxin.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Like biological species (which lack single DNA essences yet cluster reliably via evolutionary/developmental mechanisms), psychiatric disorders under MPC are real *homeostatic/mechanistic property clusters* held together by causal networks across levels.',
      teachingTakeaway:
        'MPC = the golden mean between naive essentialism ("one gene per DSM label") and nihilistic anti-realism ("labels are pure fiction").',
      distractorAnalysis: {
        1: {
          trapName: 'Anti-Biology Distortion',
          whyTempting: 'None.',
          refutation: 'Craver and Kendler integrate genetic, synaptic, circuit, and environmental mechanisms.',
        },
        2: {
          trapName: 'Humean Anti-Realism',
          whyTempting: 'Misreads Boyd.',
          refutation: 'Boyd’s Homeostatic Property Clusters are explicitly *scientific realist* accounts of natural kinds in biology.',
        },
        3: {
          trapName: 'Single-Pathogen Essentialism',
          whyTempting: 'Classic infectious model.',
          refutation: 'MPC explicitly accommodates heterogeneous, multi-causal mechanisms.',
        },
      },
    },
    {
      id: 'nsp-q035',
      number: 35,
      tier: 'Expert',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Circular Inference in Psychosis (Jardri & Denève)',
      sourceAnchor: 'Renaud Jardri & Sophie Denève, Brain (2013); Jardri et al. (2017)',
      stem: 'In Jardri and Denève’s **Circular Inference** model of schizophrenia, how does an imbalance in excitatory/inhibitory (E/I) cortical loops corrupt hierarchical Bayesian reasoning?',
      options: [
        'By proving dopamine plays zero role in belief confidence.',
        'By allowing ascending sensory signals to reverberate back down as prior expectations—and descending priors to be miscounted as fresh sensory evidence—causing the brain to **double-count** the same information.',
        'By preventing all information from moving either up or down the cortical hierarchy.',
        'By turning visual cortex exclusively into auditory speech areas.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Normally, inhibitory feedback cancels out redundant loops so priors and sensory evidence stay statistically independent. When E/I inhibition weakens (e.g., NMDA/GABA dysfunction), priors amplify into fake "sensory confirmations" (or vice versa), locking in delusional certainty via circular double-counting.',
      teachingTakeaway:
        'Circular inference = mistaking your own echo for an independent witness ("I believe it → my prior echoes as sensory proof → I’m 100% certain!").',
      distractorAnalysis: {
        0: {
          trapName: 'Neurotransmitter Exclusion',
          whyTempting: 'Focuses on GABA/glutamate.',
          refutation: 'Neuromodulators and E/I balance interact across predictive circuits.',
        },
        2: {
          trapName: 'Total Disconnection Error',
          whyTempting: 'Sounds like a break.',
          refutation: 'Circular inference comes from *unchecked bidirectional reverberation*, not silence.',
        },
        3: {
          trapName: 'Cross-Modal Fabrication',
          whyTempting: 'Misreads cortical plasticity.',
          refutation: 'The model concerns statistical loop propagation within hierarchies, not sensory organ replacement.',
        },
      },
    },
    {
      id: 'nsp-q036',
      number: 36,
      tier: 'Intermediate',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Boorse’s Reference Class & Counterexamples',
      sourceAnchor: 'Christopher Boorse (1977, 1997); Rachel Cooper (2002)',
      stem: 'Why do critics argue that Boorse’s **universal/epidemic disease objection** (e.g., if 90% of a population develops dental caries or mild myopia) threatens the pure statistical baseline of his **Biostatistical Theory**?',
      options: [
        'Because Boorse explicitly excluded teeth and eyes from human anatomy.',
        'Because statistical models cannot compute means or standard deviations for populations over 1,000.',
        'Because if a pathology becomes statistically typical in a reference class, a pure statistical threshold risks classifying it as "healthy" unless Boorse sneaks in non-statistical functional or evaluative assumptions.',
        'Because myopia increases evolutionary fitness in hunter-gatherer environments.',
      ],
      correctIndex: 2,
      correctExplanation:
        'If "normal" means statistically typical in the reference class, then an epidemic affecting the majority (like tooth decay in sugar-rich societies) becomes statistically "normal"—forcing Boorse to rely on idealized environmental baselines or non-statistical biological design.',
      teachingTakeaway:
        'Pure statistics struggles when *nearly everyone* is sick (universal tooth decay) or when *benign outliers* outperform the mean.',
      distractorAnalysis: {
        0: {
          trapName: 'Anatomical Exclusion Fiction',
          whyTempting: 'Arbitrary foil.',
          refutation: 'BST applies across all organ systems.',
        },
        1: {
          trapName: 'Mathematical Absurdity',
          whyTempting: 'Clearly false.',
          refutation: 'Population statistics handle large cohorts effortlessly.',
        },
        3: {
          trapName: 'Adaptationist Reverse',
          whyTempting: 'Evolutionary mismatch ideas.',
          refutation: 'Untreated severe myopia degrades visual tracking and survival.',
        },
      },
    },
    {
      id: 'nsp-q037',
      number: 37,
      tier: 'Advanced',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Nordenfelt’s Holistic Normativism vs. Boorse',
      sourceAnchor: 'Lennart Nordenfelt, On the Nature of Health (1987)',
      stem: 'How does Lennart Nordenfelt’s **holistic theory of health** challenge Boorse’s part-functional naturalism?',
      options: [
        'Nordenfelt reduces health strictly to single-cell enzyme kinetics.',
        'Nordenfelt endorses Szasz’s denial that physical medicine exists.',
        'Nordenfelt argues health is identical to possessing a perfect MRI scan even if the patient is completely paralyzed.',
        'Nordenfelt defines health at the **whole-person level** as an agent’s ability, under standard circumstances, to realize their **vital goals**—making values and lived agency foundational rather than mere organ statistics.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Nordenfelt flips Boorse’s bottom-up organismic part-function approach into a top-down, holistic agency normativism: health concerns whether the *whole person* has the second-order ability to achieve their vital goals (minimal happiness).',
      teachingTakeaway:
        'Boorse = bottom-up organ parts (value-free); Nordenfelt = top-down whole person’s vital goals (normative).',
      distractorAnalysis: {
        0: {
          trapName: 'Micro-Reduction Error',
          whyTempting: 'Opposite of "holistic."',
          refutation: 'Holism explicitly ascends from cells to the intentional person.',
        },
        1: {
          trapName: 'Anti-Medical Conflation',
          whyTempting: 'Both oppose narrow positivism.',
          refutation: 'Nordenfelt provides a positive philosophical foundation for medicine, not anti-psychiatry.',
        },
        2: {
          trapName: 'Naturalism Reversal',
          whyTempting: 'Reflects pure physiological screening.',
          refutation: 'Complete paralysis destroying vital goals is the paradigm case of ill-health for Nordenfelt.',
        },
      },
    },
    {
      id: 'nsp-q038',
      number: 38,
      tier: 'Intermediate',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Fregoli & Mirrored-Self Misidentification Delusions',
      sourceAnchor: 'Coltheart, Langdon & McKay (2011); Breen, Caine & Coltheart (2001)',
      stem: 'How does **Fregoli delusion** contrast structurally with **Capgras delusion** in Two-Factor neuropsychiatry?',
      options: [
        'Fregoli requires zero Factor 2 impairment because hyper-familiarity is completely rational.',
        'Capgras involves *hypo-familiarity* ("this familiar person looks right, feels alien → impostor"), whereas Fregoli involves *hyper-familiarity* ("strangers carry the emotional familiarity of a known person → my persecutor is wearing disguises").',
        'Fregoli involves believing one’s own left arm is missing, whereas Capgras involves total amnesia.',
        'Capgras affects only animals, whereas Fregoli affects only inanimate mirrors.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Capgras is a *hypo-identification* (under-active autonomic familiarity to loved ones), while Fregoli is a *hyper-identification* (over-active familiarity signals firing toward strangers), both requiring Factor 2 belief-evaluation breakdown to accept the disguise/impostor explanation.',
      teachingTakeaway:
        'Capgras = "Known face, ZERO gut warmth → impostor"; Fregoli = "Strange face, HIGH gut alarm → familiar person in disguise."',
      distractorAnalysis: {
        0: {
          trapName: 'One-Factor Slide',
          whyTempting: 'Feels like hyper-familiarity explains everything.',
          refutation: 'Healthy people get uncanny déjà vu ("she looks just like Aunt May") without believing Aunt May uses prosthetic disguises—proving Factor 2 is still required.',
        },
        2: {
          trapName: 'Syndrome Confusion',
          whyTempting: 'Mixes somatoparaphrenia and amnesia.',
          refutation: 'Fregoli specifically concerns person misidentification in strangers.',
        },
        3: {
          trapName: 'Mirrored-Self Mix-up',
          whyTempting: 'Mirrored-self misidentification involves mirrors.',
          refutation: 'Fregoli targets real strangers in the environment, not one’s own mirror reflection.',
        },
      },
    },
    {
      id: 'nsp-q039',
      number: 39,
      tier: 'Expert',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Computational Phenotyping & Parameter Identification Gap',
      sourceAnchor: 'Huys, Maia & Frank, Nature Neuroscience (2016); Stephan & Mathys (2014)',
      stem: 'What key methodological obstacle currently limits translating **computational psychiatry** models (e.g., reinforcement-learning or HGF Bayesian parameters) into routine individual clinical diagnostics?',
      options: [
        'Computers cannot compute Bayesian posterior probabilities for more than two people.',
        'Low test–retest **parameter identifiability**, task-specific variance, and lack of large normative longitudinal baselines—meaning fitted computational parameters often struggle to separate individual clinical trajectories cleanly out-of-sample.',
        'Patients with depression cannot press buttons on behavioral tasks.',
        'Computational psychiatry assumes all psychiatric disorders are caused by lunar cycles.',
      ],
      correctIndex: 1,
      correctExplanation:
        'While group-level computational modeling reveals elegant circuit dynamics (e.g., volatility learning rate, precision ratio), 2020–2026 benchmarks show many behavioral task parameters exhibit modest test–retest reliability and parameter degeneracy when applied to single-patient clinical decisions.',
      teachingTakeaway:
        'Group-average model fit ≠ reliable individual clinical biomarker: parameter identifiability and reliability remain live 2025 bottlenecks.',
      distractorAnalysis: {
        0: {
          trapName: 'Compute Myth',
          whyTempting: 'Clearly false.',
          refutation: 'Modern MCMC/variational inference scales effortlessly; the bottleneck is psychometric/behavioral signal-to-noise.',
        },
        2: {
          trapName: 'Compliance Exaggeration',
          whyTempting: 'Psychomotor retardation exists.',
          refutation: 'Clinical cohorts routinely complete computerized tasks.',
        },
        3: {
          trapName: 'Absurdity Foil',
          whyTempting: 'None.',
          refutation: 'Computational psychiatry models synaptic/circuit inference.',
        },
      },
    },
    {
      id: 'nsp-q040',
      number: 40,
      tier: 'Basic',
      subfield: 'computational-psychiatry-nosology',
      topic: 'Comorbidity Artifact in DSM',
      sourceAnchor: 'Kendler (2016); Lilienfeld & Treadway (2016)',
      stem: 'Why does high **"comorbidity"** (a single patient simultaneously qualifying for 3–5 separate DSM disorders) cast doubt on DSM categories as discrete diseases?',
      options: [
        'Because overlapping symptom criteria (sleep disturbance, irritability, concentration deficits) across categories make one underlying transdiagnostic vulnerability appear artificially as multiple independent illnesses.',
        'Because comorbidity proves every psychiatric patient is malingering.',
        'Because DSM-5 forbids clinicians from assigning more than one diagnosis.',
        'Because human brains can never suffer from two problems at once.',
      ],
      correctIndex: 0,
      correctExplanation:
        'When shared non-specific symptoms appear inside multiple DSM checklists, one patient’s unified psychopathology triggers several categorical thresholds simultaneously—creating artifactual "pseudo-comorbidity."',
      teachingTakeaway:
        'Fake comorbidity happens when four separate checklists all grade the same headache.',
      distractorAnalysis: {
        1: {
          trapName: 'Malingering Dismissal',
          whyTempting: 'Cynical trope.',
          refutation: 'Artifactual comorbidity reflects nosological design, not patient dishonesty.',
        },
        2: {
          trapName: 'Rule Fabrication',
          whyTempting: 'Old DSM-III had some hierarchy exclusions.',
          refutation: 'DSM-5 actively permits multiple concurrent diagnoses.',
        },
        3: {
          trapName: 'Single-Pathology Myth',
          whyTempting: 'True physical comorbidity *can* occur (e.g., diabetes + asthma).',
          refutation: 'The critique is not that two diseases are impossible, but that DSM’s *overlapping checklists* inflate comorbidity astronomically.',
        },
      },
    },

    // =========================================================================
    // SUBFIELD 3: neuroethics-enhancement-bci (Q41..Q60)
    // =========================================================================
    {
      id: 'nsp-q041',
      number: 41,
      tier: 'Basic',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Adina Roskies’ Neuroethics Bifurcation',
      sourceAnchor: 'Adina L. Roskies, "Neuroethics for the New Millenium" (Neuron, 2002)',
      stem: 'Which pairing accurately exemplifies Adina Roskies’ two branches of neuroethics: **(1) Ethics of Neuroscience** vs. **(2) Neuroscience of Ethics**?',
      options: [
        '(1) Measuring skin conductance in snakes; (2) Abolishing criminal trials.',
        '(1) Studying rodent hippocampus synapses; (2) Writing hospital parking rules.',
        '(1) Assuming fMRI scans automatically prove utilitarianism is true; (2) Banning philosophy.',
        '(1) Regulating informed consent and privacy for neural implants; (2) Investigating via fMRI how vmPFC emotions shape moral judgment.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Ethics of Neuroscience governs neuroscientific practice and technology (consent, enhancement, privacy); Neuroscience of Ethics investigates the neural foundations of moral cognition, agency, and responsibility.',
      teachingTakeaway:
        'Branch 1 = Ethics *governing* brain tech; Branch 2 = Brain science *explaining* moral life.',
      distractorAnalysis: {
        0: {
          trapName: 'Nonsense Foil',
          whyTempting: 'None.',
          refutation: 'Unrelated to Roskies’ 2002 taxonomy.',
        },
        1: {
          trapName: 'Irrelevant Pairing',
          whyTempting: 'None.',
          refutation: 'Neither rodent synapses nor parking rules capture Roskies’ conceptual split.',
        },
        2: {
          trapName: 'Is–Ought Leap',
          whyTempting: 'Echoes moral neuroscience debates.',
          refutation: 'fMRI data alone cannot prove utilitarianism without normative premises.',
        },
      },
    },
    {
      id: 'nsp-q042',
      number: 42,
      tier: 'Intermediate',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Neil Levy’s Parity Principle in Neuroethics',
      sourceAnchor: 'Neil Levy, Neuroethics (Cambridge UP, 2007), Ch. 2',
      stem: 'What does Neil Levy’s **Parity Principle** (adapted from Clark & Chalmers’ Extended Mind) demand when evaluating cognitive enhancement?',
      options: [
        'Unless we find relevant ethical differences (such as safety, coercion, or inequality), **internal pharmacological/neural interventions** and **external environmental/pedagogical interventions** that produce equivalent cognitive changes merit equivalent moral treatment.',
        'Every citizen must be legally forced to take identical doses of modafinil.',
        'Internal pills are always intrinsically evil while external tutors are always morally pure.',
        'Brains and notebooks have identical physical chemistry.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Levy argues against "neuro-exceptionalism": the skull boundary itself carries no magic moral weight. If reading flash-cards, hiring a tutor, and taking a safe focus enhancer alter synaptic weights to the same functional effect, moral evaluation must focus on *consequences, safety, fairness, and autonomy* rather than "inside vs. outside the skull."',
      teachingTakeaway:
        'Don’t discriminate solely at the skull boundary: judge an enhancement by *risk, justice, and agency*, not whether it came in a capsule or a classroom.',
      distractorAnalysis: {
        1: {
          trapName: 'Mandatory Enhancement Fallacy',
          whyTempting: 'Confuses parity of scrutiny with legal compulsion.',
          refutation: 'Parity equalizes *moral assessment criteria*, rather than mandating enhancement.',
        },
        2: {
          trapName: 'Neuro-Exceptionalism (Anti-Parity)',
          whyTempting: 'Common bioconservative intuition.',
          refutation: 'This is the exact asymmetry Levy’s Parity Principle refutes.',
        },
        3: {
          trapName: 'Material Sameness Error',
          whyTempting: 'Misreads "parity."',
          refutation: 'Parity tracks *functional/moral equivalence*, not chemical identity.',
        },
      },
    },
    {
      id: 'nsp-q043',
      number: 43,
      tier: 'Basic',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Parens & Sandel on Enhancement & Authenticity',
      sourceAnchor: 'Erik Parens (1998, 2005); Michael Sandel, The Case Against Perfection (2007)',
      stem: 'What primary moral concern do bioconservatives/critics like **Michael Sandel** and **Erik Parens** raise against widespread pharmacological cognitive enhancement?',
      options: [
        'That cognitive enhancement violates the Second Law of Thermodynamics.',
        'That enhancement promotes a Promethean drive toward **mastery/perfection** that erodes appreciation of **"giftedness,"** undermines **authenticity**, and pressures individuals into hyper-competitive social conformity.',
        'That no student has ever studied harder to get ahead.',
        'That enhancers inevitably turn humans into literal silicon computers.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Sandel warns that seeking total mastery undermines humility toward the "gifted" contingencies of human life and solidarity; Parens worries enhancement fuels complicity with rigid norms of productivity and threatens authentic self-fashioning.',
      teachingTakeaway:
        'Sandel = loss of *giftedness* & solidarity; Parens = *complicity* with coercive productivity norms & authenticity tension.',
      distractorAnalysis: {
        0: {
          trapName: 'Physics Nonsense',
          whyTempting: 'None.',
          refutation: 'Irrelevant to ethics.',
        },
        2: {
          trapName: 'Competitive Denial',
          whyTempting: 'Contrast foil.',
          refutation: 'Sandel/Parens examine why medicalizing competition alters moral character.',
        },
        3: {
          trapName: 'Sci-Fi Hyperbole',
          whyTempting: 'Transhumanist imagery.',
          refutation: 'Sandel and Parens critique cultural/moral psychology, not literal cyborg conversion.',
        },
      },
    },
    {
      id: 'nsp-q044',
      number: 44,
      tier: 'Intermediate',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Bostrom & Sandberg’s Evolutionary Optimality Critique',
      sourceAnchor: 'Nick Bostrom & Anders Sandberg, "Cognitive Enhancement: Methods, Ethics, Regulatory Challenges" (2009)',
      stem: 'How do Nick Bostrom and Anders Sandberg counter the **"natural is best / don’t tamper with evolution"** objection to cognitive enhancement?',
      options: [
        'Natural selection optimized ancestral **inclusive reproductive fitness** under harsh caloric scarcity—NOT modern human flourishing, happiness, or abstract reasoning—so human baseline cognition is far from optimal for contemporary life.',
        'Because enhanced humans no longer need sleep, food, or legal rights.',
        'Evolution actually designed humans in a 20th-century laboratory.',
        'Because natural selection always produces infinite IQ in every mammal.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Evolutionary "optimality" tracks ancestral survival/reproduction under energetic constraints, often saddling us with cognitive biases, dementia, and limited working memory. Hence departing from "natural baseline" is not inherently unwise or hubristic.',
      teachingTakeaway:
        'Evolution cared about *surviving Pleistocene famine*, not maximizing your 21st-century flourishing or working memory.',
      distractorAnalysis: {
        1: {
          trapName: 'Transhumanist Exaggeration',
          whyTempting: 'Overstates modest nootropics.',
          refutation: 'Bostrom & Sandberg discuss incremental biological/technological trade-offs, not immortal bodiless beings.',
        },
        2: {
          trapName: 'Intelligent-Design Absurdity',
          whyTempting: 'None.',
          refutation: 'Obviously false.',
        },
        3: {
          trapName: 'Optimality Myth',
          whyTempting: 'Opposite of Bostrom–Sandberg.',
          refutation: 'Brains are metabolically expensive (~20% resting energy), so evolution capped cognitive capacity via trade-offs.',
        },
      },
    },
    {
      id: 'nsp-q045',
      number: 45,
      tier: 'Intermediate',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Ienca & Andorno’s Four Neurorights (2017)',
      sourceAnchor: 'Marcello Ienca & Roberto Andorno, Life Sciences, Society and Policy (2017)',
      stem: 'Which four **new human rights ("neurorights")** did Marcello Ienca and Roberto Andorno (2017) propose to protect individuals in the era of neurotechnology?',
      options: [
        'Cognitive liberty, mental privacy, mental integrity, and psychological continuity.',
        'Free high-speed internet, mandatory brain scans, copyright on dreams, and tax exemption.',
        'Right to biological immortality, right to infinite memory, right to clone oneself, and right to silence.',
        'Only medical malpractice insurance and patent royalties.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Ienca & Andorno argued existing human-rights instruments lack explicit safeguards against non-consensual neural monitoring/alteration, proposing: (1) Cognitive Liberty, (2) Mental Privacy, (3) Mental Integrity, and (4) Psychological Continuity.',
      teachingTakeaway:
        'Memorize Ienca–Andorno’s 4 pillars: **Liberty** (choose/refuse neurotech), **Privacy** (unaccessed neural data), **Integrity** (no unauthorized neuro-harm/hacking), **Continuity** (preserve identity).',
      distractorAnalysis: {
        1: {
          trapName: 'Policy Satire',
          whyTempting: 'Mentions "dreams."',
          refutation: 'Not part of Ienca & Andorno’s formal human-rights quartet.',
        },
        2: {
          trapName: 'Enhancement Mandate Distortion',
          whyTempting: 'Confuses protective neurorights with transhumanist entitlements.',
          refutation: 'Neurorights are primarily *defensive protections* against coercive intrusion and manipulation.',
        },
        3: {
          trapName: 'Commercial Law Narrowing',
          whyTempting: 'Legal terms.',
          refutation: 'Misses fundamental mental-autonomy protections.',
        },
      },
    },
    {
      id: 'nsp-q046',
      number: 46,
      tier: 'Advanced',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Yuste / Morningside Group & Constitutional Neurorights',
      sourceAnchor: 'Rafael Yuste et al., Nature (2017); Chile Constitutional Reform (2021)',
      stem: 'What distinctive policy focus characterized **Rafael Yuste and the Morningside Group’s (2017)** neurorights framework—later inspiring Chile’s 2021 constitutional amendment?',
      options: [
        'Requiring tech companies to own patients’ motor-cortex recordings indefinitely.',
        'Adding **equal access to cognitive enhancement** and **protection from algorithmic bias** alongside mental privacy, personal identity, and agency—framing brain data as non-commodifiable like human organs.',
        'Replacing international human rights with corporate terms-of-service agreements.',
        'Banning all clinical EEG and MRI scans worldwide.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Yuste’s Morningside Group highlighted five priorities—mental privacy, personal identity, free agency, fair access to augmentation, and protection from embedded algorithmic bias—influencing Chile’s pioneering constitutional protection of brain activity and mental integrity.',
      teachingTakeaway:
        'Yuste adds **Justice (Equal Access)** and **Algorithmic Bias Protection** to neural privacy/identity/agency.',
      distractorAnalysis: {
        0: {
          trapName: 'Data Commodification Reversal',
          whyTempting: 'Reflects current commercial defaults.',
          refutation: 'Yuste specifically calls for banning commercial sale/ownership of raw brain data via organ-donation analogies.',
        },
        2: {
          trapName: 'Deregulation Inversion',
          whyTempting: 'Opposite of Yuste’s goal.',
          refutation: 'The Morningside Group explicitly rejects weak click-wrap corporate consent.',
        },
        3: {
          trapName: 'Luddite Overreach',
          whyTempting: 'Sounds protective.',
          refutation: 'Yuste is a leading neurotechnologist (BRAIN Initiative co-architect) advocating *ethical regulation*, not banning clinical imaging.',
        },
      },
    },
    {
      id: 'nsp-q047',
      number: 47,
      tier: 'Advanced',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Closed-Loop BCIs & Extended Moral Agency',
      sourceAnchor: 'Eran Klein et al. (2016); Kellmeyer et al. (2016); Goering et al. (2017)',
      stem: 'Why do **closed-loop (adaptive) Brain–Computer Interfaces** pose sharper ethical challenges for moral agency than passive open-loop stimulation?',
      options: [
        'Because patients with closed-loop devices automatically lose all legal personhood.',
        'Because closed-loop BCIs operate solely outside the skull using paper notebooks.',
        'Because closed-loop systems cannot change neural firing rates.',
        'Because closed-loop systems autonomously sense neural biomarkers and deliver real-time stimulation without conscious user confirmation on each cycle—blurring whether an affective shift or impulse reflects the **agent’s own endorsement** or the **algorithm’s control policy**.',
      ],
      correctIndex: 3,
      correctExplanation:
        'In open-loop DBS, settings stay static until a clinician adjusts them. In closed-loop BCIs (e.g., adaptive DBS for OCD/depression or seizure/impulse control), machine-learning controllers read neural states and intervene subpersonally in real time, creating ambiguity over ownership, endorsement, and accountability.',
      teachingTakeaway:
        'Open-loop = steady volume knob; Closed-loop = an invisible AI co-pilot nudging your neural state before you even consciously decide.',
      distractorAnalysis: {
        0: {
          trapName: 'Legal Erasure Error',
          whyTempting: 'Exaggerates responsibility ambiguity.',
          refutation: 'Users retain legal personhood; the challenge is calibrating *shared/hybrid accountability* and user override.',
        },
        1: {
          trapName: 'Otto’s Notebook Drift',
          whyTempting: 'Mentions extended mind.',
          refutation: 'Closed-loop BCIs typically use intracranial electrodes/ECoG/DBS coupled dynamically to neural biomarkers.',
        },
        2: {
          trapName: 'Inefficacy Myth',
          whyTempting: 'False.',
          refutation: 'Closed-loop responsive neurostimulation (e.g., RNS for epilepsy, adaptive DBS) actively alters neural circuits.',
        },
      },
    },
    {
      id: 'nsp-q048',
      number: 48,
      tier: 'Expert',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'DBS, Authenticity & Burden of Normality (Gilbert / Maslen / Pugh)',
      sourceAnchor: 'Frederic Gilbert (2012); Maslen, Pugh & Savulescu (2015); Françoise Baylis (2013)',
      stem: 'What phenomenon did Frederic Gilbert (2012) identify as the **"Burden of Normality"** in patients receiving **Deep Brain Stimulation (DBS)**?',
      options: [
        'The literal weight in grams of the titanium battery pack placed under the clavicle.',
        'A purely statistical error in Boorse’s reference-class tables.',
        'An inability of DBS batteries to recharge wirelessly.',
        'Paradoxical psychological distress, identity estrangement, or impulsive risk-taking when chronic illness symptoms vanish abruptly—forcing patients to renegotiate who they are without the disability that long structured their self-narrative.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Originally described in epilepsy surgery (Wilson et al.) and applied to Parkinson’s/psychiatric DBS by Gilbert, rapid symptom relief can trigger existential crisis ("who am I if I’m no longer ill?"), relationship strain, or impulsive behavior as patients adjust to sudden "normality."',
      teachingTakeaway:
        'Curing a chronic neural condition overnight can still destabilize a patient’s *narrative self-model* ("Burden of Normality").',
      distractorAnalysis: {
        0: {
          trapName: 'Physical Weight Trap',
          whyTempting: 'Reads "burden" literally.',
          refutation: 'The burden is *psychosocial and identity-based*, not hardware mass.',
        },
        1: {
          trapName: 'Boorse Cross-Drift',
          whyTempting: 'Shares the word "normality."',
          refutation: 'Gilbert’s clinical phenomenon concerns lived identity adjustment post-DBS, not BST reference statistics.',
        },
        2: {
          trapName: 'Engineering Foil',
          whyTempting: 'Practical clinical detail.',
          refutation: 'Unrelated to the Burden of Normality.',
        },
      },
    },
    {
      id: 'nsp-q049',
      number: 49,
      tier: 'Intermediate',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Greene & Cohen’s "Changes Nothing and Everything"',
      sourceAnchor: 'Joshua D. Greene & Jonathan Cohen, Philosophical Transactions of the Royal Society B (2004)',
      stem: 'What do Joshua Greene and Jonathan Cohen (2004) mean by their famous thesis that neuroscience **"changes nothing and everything"** for the law?',
      options: [
        'Formally, existing compatibilist legal doctrine needs zero revision ("nothing"), *yet* vivid mechanistic neuroscience will shatter public retributive intuitions ("they freely deserved to suffer") and push law toward **consequentialist deterrence and rehabilitation** ("everything").',
        'Neuroscience proves that immaterial souls exist inside courts of law.',
        'Nothing in neuroscience can ever appear as courtroom evidence.',
        'Neuroscience changes civil tax law completely while leaving criminal murder trials untouched.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Greene & Cohen grant Morse that *formal* legal rules already assume compatibilism ("changes nothing"), yet predict that seeing the brain’s clockwork determinism vividly on fMRI will erode intuitive libertarian retributivism in favor of forward-looking consequentialism ("changes everything").',
      teachingTakeaway:
        'Doctrine stays compatibilist ("nothing"); intuitive retributivism collapses toward consequentialist prevention ("everything").',
      distractorAnalysis: {
        1: {
          trapName: 'Dualist Inversion',
          whyTempting: 'Opposite of their physicalism.',
          refutation: 'They argue mechanistic brain science *dissolves* dualist free-will intuitions.',
        },
        2: {
          trapName: 'Evidentiary Exclusion Myth',
          whyTempting: 'Echoes skepticism about fMRI lie detection.',
          refutation: 'Their thesis is philosophical-cultural, not a technical evidentiary ban.',
        },
        3: {
          trapName: 'Civil/Criminal Split Error',
          whyTempting: 'Invents a legal distinction.',
          refutation: 'Greene & Cohen focus specifically on *criminal punishment and retributive blame*.',
        },
      },
    },
    {
      id: 'nsp-q050',
      number: 50,
      tier: 'Advanced',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Greene’s Dual-Process Trolley Neuroimaging',
      sourceAnchor: 'Joshua D. Greene et al., Science (2001) & Neuron (2004); Berker (2009)',
      stem: 'In Joshua Greene’s dual-process neuroimaging model of **personal vs. impersonal trolley dilemmas**, what neural systems compete during moral judgment?',
      options: [
        'Moral judgment activates zero cortical areas outside the brainstem.',
        'Primary visual cortex supports utilitarianism while cerebellum supports deontology.',
        'Fast, automatic **emotional/social circuits** (vmPFC, amygdala) favor deontological prohibitions ("don’t push the man"), whereas slower **cognitive-control circuits** (dlPFC) support consequentialist utilitarian overrides ("save five").',
        'Hippocampus automatically forbids pulling switches while Broca’s area forbids pushing.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Greene’s fMRI studies found up-close "personal" harm (footbridge) recruits emotional salience regions (vmPFC, PCC, amygdala) driving deontological refusal, while "impersonal" trade-offs (switch) or utilitarian overrides recruit dlPFC cognitive control.',
      teachingTakeaway:
        'Greene’s neural dual-process: vmPFC emotional alarm = deontology; dlPFC cool cost-benefit control = utilitarianism (though Berker warns against leaping straight to debunking!).',
      distractorAnalysis: {
        0: {
          trapName: 'Subcortical Collapse',
          whyTempting: 'Brainstem supports arousal.',
          refutation: 'Prefrontal and limbic cortical networks are central to moral conflict resolution.',
        },
        1: {
          trapName: 'Anatomical Scramble',
          whyTempting: 'Random brain regions.',
          refutation: 'Visual cortex and cerebellum do not constitute the moral dual-process dissociation.',
        },
        3: {
          trapName: 'Hippocampus/Broca Misassignment',
          whyTempting: 'Real brain labels.',
          refutation: 'Memory/speech regions are not the emotional-vs-control contrast Greene identified.',
        },
      },
    },
    {
      id: 'nsp-q051',
      number: 51,
      tier: 'Expert',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Selim Berker’s Critique of Greene’s Moral Neuroscience',
      sourceAnchor: 'Selim Berker, "The Normative Insignificance of Neuroscience" (Philosophy & Public Affairs, 2009)',
      stem: 'What is Selim Berker’s (2009) central philosophical objection to using Greene’s fMRI results to debunk deontological intuitions?',
      options: [
        'Neuroscience merely tells us *which neural circuits correlate with* fast vs. slow judgments; the real normative work—deciding whether "emotional alarm at personal force" tracks morally irrelevant noise—comes entirely from **armchair moral philosophy**, not the fMRI scanner.',
        'fMRI scanners cannot detect blood-oxygenation signals in the frontal lobes.',
        'Utilitarianism is mathematically inconsistent because five is less than one.',
        'Deontology is true solely because evolution selected for it.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Berker argues Greene faces a dilemma: either he commits an Is–Ought fallacy by calling "emotional" inherently bad, or he relies on substantive moral arguments (e.g., physical proximity shouldn’t matter morally) that already did all the philosophical work before any brain scan was run.',
      teachingTakeaway:
        'Berker’s razor: Brain scans show *where* emotion fires, never *whether* that emotion is morally justified.',
      distractorAnalysis: {
        1: {
          trapName: 'Technical Scanner Denial',
          whyTempting: 'BOLD fMRI has methodological caveats.',
          refutation: 'Berker grants Greene’s empirical fMRI findings for the sake of argument and targets the *normative inference*.',
        },
        2: {
          trapName: 'Arithmetic Absurdity',
          whyTempting: 'None.',
          refutation: 'Obviously false.',
        },
        3: {
          trapName: 'Evolutionary Moral Realism',
          whyTempting: 'Reversed debunking.',
          refutation: 'Berker defends rationalist intuitionism/reflective ethics, not evolutionary selection as moral truthmaker.',
        },
      },
    },
    {
      id: 'nsp-q052',
      number: 52,
      tier: 'Intermediate',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Persson & Savulescu on Moral Bioenhancement',
      sourceAnchor: 'Ingmar Persson & Julian Savulescu, Unfit for the Future (Oxford UP, 2012)',
      stem: 'Why do Ingmar Persson and Julian Savulescu argue in *Unfit for the Future* (2012) that humans may have a **moral duty** to pursue **moral bioenhancement**?',
      options: [
        'Because John Harris proved that pharmacological enhancement removes all free will permanently.',
        'Because traditional education already eliminated climate change and global warfare.',
        'Because our evolved Stone-Age moral psychology (narrow in-group empathy, short-term bias) combined with exponential technological power (nuclear/biotech/AI) creates catastrophic existential risk unless we biologically augment empathy and fairness.',
        'Because moral bioenhancement guarantees every citizen will win the Nobel Prize in Literature.',
      ],
      correctIndex: 2,
      correctExplanation:
        'Persson & Savulescu warn of a fatal mismatch: cognitive science keeps multiplying destructive power, while Pleistocene moral psychology remains parochial and short-sighted—making safe biomedical augmentation of moral capacities an urgent existential safeguard.',
      teachingTakeaway:
        'Cognitive power scaled exponentially; Stone-Age empathy didn’t—hence Persson–Savulescu’s case for moral bioenhancement.',
      distractorAnalysis: {
        0: {
          trapName: 'Opponent Misattribution',
          whyTempting: 'John Harris *is* their chief critic!',
          refutation: 'Harris *objects* to mandatory/direct moral bioenhancement because it threatens "the freedom to fall"—that is an *objection* to Persson & Savulescu, not their premise.',
        },
        1: {
          trapName: 'Status Quo Optimism',
          whyTempting: 'Reflects classical liberal pedagogy.',
          refutation: 'Persson & Savulescu specifically argue slow cultural education is failing to match technological threat speed.',
        },
        3: {
          trapName: 'Irrelevant Reward Foil',
          whyTempting: 'None.',
          refutation: 'Moral bioenhancement targets altruism and impulse control, not literary prizes.',
        },
      },
    },
    {
      id: 'nsp-q053',
      number: 53,
      tier: 'Intermediate',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Pardo & Patterson’s Mereological Critique of Neurolaw',
      sourceAnchor: 'Michael S. Pardo & Dennis Patterson, Minds, Brains, and Law (Oxford UP, 2013)',
      stem: 'Applying Bennett & Hacker’s **mereological fallacy** to **neurolaw**, what conceptual error do Michael Pardo and Dennis Patterson target when courts say "the brain lied" or "the amygdala intended harm"?',
      options: [
        'Ascribing psychological and normative legal predicates (*lying, intending, knowing*)—which apply intelligibly only to whole **persons**—to a bodily part (the **brain** or subcortical region).',
        'Assuming humans possess two cerebral hemispheres.',
        'Failing to use high-Tesla magnets during structural MRI scans.',
        'Allowing defense attorneys to cross-examine expert witnesses.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Following Wittgenstein and Bennett & Hacker, Pardo & Patterson argue minds and legal actions (*mens rea*, deception, rule-following) are attributes of whole embodied agents acting in social practices, not subpersonal neural tissues.',
      teachingTakeaway:
        'Brains fire neurons; *people* tell lies and form criminal intent (mereological boundary in neurolaw).',
      distractorAnalysis: {
        1: {
          trapName: 'Anatomical Denial',
          whyTempting: 'Clearly false.',
          refutation: 'Neuroanatomy is undisputed; attributing person-level predicates to hemispheres is the target.',
        },
        2: {
          trapName: 'Hardware Detour',
          whyTempting: 'MRI resolution matters empirically.',
          refutation: 'The mereological fallacy is *conceptual/grammatical*, remaining false even at 11.7 Tesla.',
        },
        3: {
          trapName: 'Procedural Foil',
          whyTempting: 'Legal setting.',
          refutation: 'Pardo & Patterson critique conceptual confusions in neuro-evidence, not trial cross-examination.',
        },
      },
    },
    {
      id: 'nsp-q054',
      number: 54,
      tier: 'Basic',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Bublitz on Cognitive Liberty',
      sourceAnchor: 'Jan Christoph Bublitz, "My Mind Is Mine?!" (2013); Ienca & Andorno (2017)',
      stem: 'What dual aspect defines **cognitive liberty** (mental self-determination) in Jan Christoph Bublitz’s neurolegal framework?',
      options: [
        'Both a **positive liberty** to use neurotechnology or pharmaceuticals to alter one’s own mental states, and a **negative liberty** protecting against coerced neural intrusion or involuntary mental alteration by the state or corporations.',
        'Only the negative duty never to read books or take caffeine.',
        'A commercial right allowing employers to install brain trackers on workers without consent.',
        'Permission to ignore traffic laws whenever feeling stressed.',
      ],
      correctIndex: 0,
      correctExplanation:
        'Bublitz defines cognitive liberty symmetrically: citizens hold sovereignty over their own consciousness—free both to enhance/modulate their minds voluntarily and to refuse unwanted neuro-interventions or mind-reading.',
      teachingTakeaway:
        'Cognitive liberty has two shields: "Let me modulate my own mind" (positive) AND "Keep your electrodes/algorithms out of my mind" (negative).',
      distractorAnalysis: {
        1: {
          trapName: 'Ascetic Restriction',
          whyTempting: 'Focuses on "negative."',
          refutation: 'Cognitive liberty explicitly encompasses *autonomy to alter* one’s own consciousness safely.',
        },
        2: {
          trapName: 'Employer-Rights Inversion',
          whyTempting: 'Opposite of neurorights.',
          refutation: 'Cognitive liberty protects *workers/citizens* against coerced neuro-surveillance.',
        },
        3: {
          trapName: 'Behavioral License Caricature',
          whyTempting: 'Confuses inner mental freedom with external lawlessness.',
          refutation: 'Mental sovereignty never excuses harmful external physical acts.',
        },
      },
    },
    {
      id: 'nsp-q055',
      number: 55,
      tier: 'Advanced',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Maslen, Pugh & Savulescu on DBS Authenticity',
      sourceAnchor: 'Pugh, Maslen & Savulescu (2017); Kraemer (2013)',
      stem: 'How do Jonathan Pugh, Hannah Maslen, and Julian Savulescu evaluate whether **Deep Brain Stimulation (DBS)** compromises a patient’s **authenticity** when it alters mood or personality?',
      options: [
        'They claim authenticity exists only if a patient stays severely depressed for life.',
        'They distinguish *essentialist* authenticity ("true self frozen before surgery") from *reflective/autonomous endorsement*—arguing DBS-induced shifts can actually *enhance* authenticity when they restore a patient’s capacity to live by reflectively endorsed values.',
        'They reduce authenticity strictly to whether the DBS battery was manufactured domestically.',
        'They conclude every DBS implant permanently destroys moral authenticity and must be outlawed.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Rather than treating untreated illness (e.g., severe OCD or treatment-resistant depression) as the sole "authentic baseline," Pugh, Maslen & Savulescu combine narrative coherence and Frankfurtian reflective endorsement: if DBS frees a patient from compulsive paralysis to pursue their own endorsed values, it supports authenticity.',
      teachingTakeaway:
        'Don’t romanticize untreated neuro-pathology as "the authentic self": ask whether the patient can *reflectively endorse* their post-DBS values.',
      distractorAnalysis: {
        0: {
          trapName: 'Pathology Essentialism',
          whyTempting: 'Common trap in depression/ADHD debates.',
          refutation: 'Pugh et al. reject equating crippling symptoms with the "real self."',
        },
        2: {
          trapName: 'Manufacturing Foil',
          whyTempting: 'None.',
          refutation: 'Irrelevant to personal autonomy.',
        },
        3: {
          trapName: 'Blanket Bio-Conservatism',
          whyTempting: 'Assumes any electrode change is artificial.',
          refutation: 'Oxford neuroethicists explicitly show DBS can *restore* authentic agency when properly calibrated.',
        },
      },
    },
    {
      id: 'nsp-q056',
      number: 56,
      tier: 'Expert',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Neuroscience-Driven Diminished Culpability vs. Insanity',
      sourceAnchor: 'Stephen J. Morse (2006, 2011); Farahany (2016)',
      stem: 'Empirically, how have US and European courts actually tended to react when defense lawyers introduce structural/functional neuroimaging (e.g., traumatic brain injury or frontal hypometabolism) in criminal cases?',
      options: [
        'Judges universally adopt Greene & Cohen’s abolition of prisons after viewing fMRI slides.',
        'Neuro-evidence rarely wins outright **legal insanity acquittals**, yet frequently functions as a **"double-edged sword"** in sentencing—sometimes supporting **mitigation** (diminished culpability), while other times persuading judges/juries of incurable **future dangerousness**.',
        'Neuro-evidence automatically grants immediate full acquittal in over 90% of felony trials.',
        'Courts strictly forbid mentioning any medical brain injury during death-penalty mitigation.',
      ],
      correctIndex: 1,
      correctExplanation:
        'Empirical neurolaw surveys (Nita Farahany, Deborah Denno) confirm the "double-edged sword": while rarely meeting strict M’Naghten cognitive insanity thresholds, brain abnormalities mitigate culpability at sentencing *unless* prosecutors frame permanent brain damage as proof of intractable recidivism risk.',
      teachingTakeaway:
        'In real courtrooms, a "broken brain" can either *reduce blame* (mitigation) OR *increase fear* (permanent dangerousness → harsher confinement).',
      distractorAnalysis: {
        0: {
          trapName: 'Retributivist Abolition Myth',
          whyTempting: 'Confuses Greene–Cohen’s prediction with current law.',
          refutation: 'Criminal courts remain overwhelmingly retributive-compatibilist in doctrine.',
        },
        2: {
          trapName: 'Exaggerated Acquittal Myth',
          whyTempting: 'Media sensationalism.',
          refutation: 'Insanity defenses succeed in under 1% of felony trials overall, and scans rarely overturn cognitive criteria.',
        },
        3: {
          trapName: 'Sentencing Ban Error',
          whyTempting: 'Confuses guilt-phase rules with sentencing.',
          refutation: 'US capital sentencing broadly permits mitigating medical/neuro-history (e.g., *Roper*, *Atkins*, TBI evidence).',
        },
      },
    },
    {
      id: 'nsp-q057',
      number: 57,
      tier: 'Intermediate',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Therapy vs. Enhancement Boundary Critique',
      sourceAnchor: 'Norman Daniels (2000); Erik Parens (1998); Bostrom & Sandberg (2009)',
      stem: 'Why do many neuroethicists find the **"Therapy vs. Enhancement"** distinction unstable as a bright-line moral boundary?',
      options: [
        'Because human diseases never require any medical therapy.',
        'Because enhancement drugs exist only in science fiction movies.',
        'Because vaccines decrease human immune memory.',
        'Because "species-typical normal functioning" shifts across populations and contexts (consider vaccines, eyeglasses, or age-related memory decline), making it unclear why restoring an average IQ is morally obligatory while boosting slightly above average is taboo.',
      ],
      correctIndex: 3,
      correctExplanation:
        'While Norman Daniels ties healthcare justice to restoring "species-typical normal functioning" (therapy), preventive medicine (vaccines), literacy, and aging research blur what counts as "normal baseline" vs. "beyond normal enhancement."',
      teachingTakeaway:
        'Therapy vs. enhancement is a useful *heuristic* for insurance triage, NOT a bulletproof metaphysical wall.',
      distractorAnalysis: {
        0: {
          trapName: 'Therapeutic Nihilism',
          whyTempting: 'None.',
          refutation: 'Obviously false.',
        },
        1: {
          trapName: 'Empirical Denial',
          whyTempting: 'Overstates current nootropic hype vs. reality.',
          refutation: 'Stimulants (methylphenidate, modafinil), transcranial stimulation, and vaccines already straddle the boundary.',
        },
        2: {
          trapName: 'Immunological Reversal',
          whyTempting: 'None.',
          refutation: 'Vaccines *enhance* immune memory beyond naive evolutionary exposure!',
        },
      },
    },
    {
      id: 'nsp-q058',
      number: 58,
      tier: 'Advanced',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'Neural Decoding Privacy & Foundation Models (2023–2026)',
      sourceAnchor: 'Tang et al., Nature Neuroscience (2023); Ienca (2021)',
      stem: 'How did non-invasive semantic decoding studies (e.g., Tang et al., 2023, using fMRI + autoregressive language models) sharpen the **mental privacy** debate?',
      options: [
        'They demonstrated fMRI signals contain zero semantic information about imagined speech.',
        'They confirmed human thoughts are transmitted over public Bluetooth frequencies.',
        'They proved non-invasive EEG hats can secretly read any passerby’s exact passwords from 500 meters away without training.',
        'They showed generative AI decoders can reconstruct continuous semantic gist from non-invasive brain activity—yet still require lengthy **subject cooperation** during training, showing both genuine future privacy risks and current technical limits against covert mind-reading.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Tang et al. (2023) reconstructed semantic language continuations from BOLD fMRI—a watershed advance—while simultaneously proving decoders fail on non-cooperating subjects or untrained brains, grounding realistic 2024–2026 neurorights policy.',
      teachingTakeaway:
        'Balance realism and vigilance: semantic brain-AI decoding is real and advancing rapidly, yet currently relies on cooperative individualized calibration.',
      distractorAnalysis: {
        0: {
          trapName: 'Skeptical Overcorrection',
          whyTempting: 'Dismisses neuroimaging altogether.',
          refutation: '2023–2025 LLM-coupled decoders unmistakably extract rich semantic gist from cooperating brains.',
        },
        1: {
          trapName: 'Physics Nonsense',
          whyTempting: 'None.',
          refutation: 'Obviously false.',
        },
        2: {
          trapName: 'Telepathy Exaggeration',
          whyTempting: 'Sensationalized headlines.',
          refutation: 'Non-invasive EEG/fMRI cannot covertly extract exact passwords from uncalibrated strangers across a street.',
        },
      },
    },
    {
      id: 'nsp-q059',
      number: 59,
      tier: 'Basic',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'John Harris’s "Freedom to Fall" Objection',
      sourceAnchor: 'John Harris, "Moral Enhancement and Freedom" (Bioethics, 2011)',
      stem: 'What is John Harris’s (2011) core objection to Persson & Savulescu’s call for direct biomedical **moral enhancement**?',
      options: [
        'Only surgical brain implants—never pills—can alter human choices.',
        'Humans are already incapable of committing crimes or wars.',
        'Moral reasoning has no connection whatsoever to freedom or choice.',
        'Genuine moral agency requires the cognitive and volitional **freedom to fall** (to choose wrongly and struggle with temptation); hardwiring virtuous impulses pharmacologically replaces moral virtue with robotic compliance.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Harris argues that if a pill directly suppresses antisocial impulses bypassingly without rational deliberation, the resulting behavior is automated harmlessness rather than praiseworthy moral choice—eroding autonomy ("freedom to fall").',
      teachingTakeaway:
        'Harris: "Making us unable to choose evil isn’t making us *moral*—it’s turning us into harmless automatons."',
      distractorAnalysis: {
        0: {
          trapName: 'Modality Restriction',
          whyTempting: 'Ignores psychopharmacology.',
          refutation: 'Harris critiques pharmacological interventions (oxytocin, SSRIs, propranolol) directly.',
        },
        1: {
          trapName: 'Utopian Denial',
          whyTempting: 'Clearly false.',
          refutation: 'Harris grants human moral imperfection; he argues *how* we improve must preserve rational freedom.',
        },
        2: {
          trapName: 'Compatibilist Erasure',
          whyTempting: 'Confuses Harris’s argument.',
          refutation: 'Harris rests his entire critique on the necessity of autonomous choice for moral worth.',
        },
      },
    },
    {
      id: 'nsp-q060',
      number: 60,
      tier: 'Expert',
      subfield: 'neuroethics-enhancement-bci',
      topic: 'BCI Responsibility Gap & Extended Agency',
      sourceAnchor: 'Kellmeyer et al. (2016); Bublitz et al. (2019); Klein (2020)',
      stem: 'Suppose a patient’s **closed-loop BCI** wheelchair or robotic arm executes a sudden erroneous movement that injures a bystander during subtle motor-intent decoding error. Why does this create a **neuro-legal responsibility gap**?',
      options: [
        'Because BCI users lose all human rights once implanted.',
        'Because robotic arms are morally blameworthy conscious persons under criminal statutes.',
        'Because physical injuries caused by electricity are exempt from civil tort law.',
        'Because neither the human user (who had no conscious intent to strike and could not veto the sub-second decode) nor the device manufacturer (if the ML decoder adapted plastically to noisy user neural drift) cleanly satisfies traditional *mens rea* or sole causal fault.',
      ],
      correctIndex: 3,
      correctExplanation:
        'Like AI-assisted autonomous systems (Suite 15), closed-loop neuroprostheses distribute causal agency across co-adapting user neural signals and adaptive ML decoders—creating thorny attribution gaps between patient negligence, clinician calibration, and software liability.',
      teachingTakeaway:
        'When human intent and adaptive neural decoders co-evolve in milliseconds, blame falls into the seam between *user* and *algorithm*.',
      distractorAnalysis: {
        0: {
          trapName: 'Rights Stripping Error',
          whyTempting: 'Confuses responsibility ambiguity with status loss.',
          refutation: 'Implanted patients retain full human and legal rights.',
        },
        1: {
          trapName: 'Artifact Personification',
          whyTempting: 'AI agency tropes.',
          refutation: 'Standard motor-decoding prostheses are non-conscious tools, not moral agents.',
        },
        2: {
          trapName: 'Tort Law Fiction',
          whyTempting: 'Sounds legalistic.',
          refutation: 'Tort product-liability law explicitly covers electrical and medical device harms—the puzzle is apportioning fault.',
        },
      },
    },
  ],
};

export default suite;
