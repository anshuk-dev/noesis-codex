import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questionsPart3: ExamQuestion[] = [
  {
    id: 'c4e-q221',
    number: 221,
    tier: 'Basic',
    subfield: 'predictive-processing-fep',
    topic: 'Helmholtzian Roots of Predictive Processing',
    sourceAnchor: 'Hermann von Helmholtz (1867); Andy Clark (2013); Jakob Hohwy (2013)',
    stem: 'Why is 19th-century physicist-physiologist **Hermann von Helmholtz** hailed as the intellectual grandfather of Predictive Processing?',
    options: [
      'Because he invented silicon GPU clusters in 1867.',
      'Because he characterized perception as **unconscious inference**: the brain infers hidden external environmental causes backwards from noisy, ambiguous sensory effects using accumulated prior expectations.',
      'Because he defended J. J. Gibson’s anti-inferential direct optic pickup.',
      'Because he proved the brain has zero top-down neural pathways.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Helmholtz realized that the same 2D retinal shadow could come from a small nearby object or a huge distant one (*inverse problem*). To solve this ambiguity, perception runs *unconscious inference* combining likelihoods and learned priors—directly anticipating Bayesian predictive brains.',
    teachingTakeaway:
      'Helmholtz’s *unconscious inference* ("guess hidden causes behind ambiguous sensory effects") is the ancestor of Bayesian Predictive Processing.',
    distractorAnalysis: {
      0: {
        trapName: 'Anachronism',
        whyTempting: 'None.',
        refutation: '1867 had no computers.',
      },
      2: {
        trapName: 'Exact Foil Reversal',
        whyTempting: 'Gibson appears in this suite.',
        refutation: 'Gibson specifically attacked Helmholtzian unconscious inference!',
      },
      3: {
        trapName: 'Anatomical Inversion',
        whyTempting: 'None.',
        refutation: 'Top-down priors are central to Helmholtzian inference.',
      },
    },
  },
  {
    id: 'c4e-q222',
    number: 222,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Rao & Ballard’s End-Stopping Cortical Result',
    sourceAnchor: 'Rajesh P. N. Rao & Dana H. Ballard (Nature Neuroscience, 1999)',
    stem: 'In Rao and Ballard’s (1999) landmark visual cortex study, why does a V1 neuron fire **less** (*end-stopping*) when a short bar extends cleanly into a long predictable bar spanning its surrounding receptive field?',
    options: [
      'Because the neuron becomes metabolically exhausted after two milliseconds.',
      'Because higher visual areas (V2/V4) recognize the coherent long line and send **top-down inhibitory predictions** downward that cancel out (*explain away*) the expected continuation, leaving V1 error units quiet.',
      'Because long bars emit fewer photons than short bars.',
      'Because V1 only responds to pure blackness.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Classical feedforward models struggled to explain why adding *more* coherent visual line outside a V1 cell’s center *suppressed* firing! Rao & Ballard’s predictive-coding network naturally reproduced end-stopping: predictable spatial continuity gets explained away by top-down V2 predictions, silencing V1 prediction error.',
    teachingTakeaway:
      'Explaining away: predictable context silences lower visual error neurons rather than exciting them more.',
    distractorAnalysis: {
      0: {
        trapName: 'Fatigue Myth',
        whyTempting: 'Neural adaptation exists.',
        refutation: 'End-stopping happens instantaneously based on *spatial surround predictability*, not metabolic exhaustion.',
      },
      2: {
        trapName: 'Optics Falsehood',
        whyTempting: 'None.',
        refutation: 'Longer bars actually reflect *more* total photons onto the retina!',
      },
      3: {
        trapName: 'Physiological Nonsense',
        whyTempting: 'None.',
        refutation: 'V1 is famously tuned to oriented contrast edges.',
      },
    },
  },
  {
    id: 'c4e-q223',
    number: 223,
    tier: 'Basic',
    subfield: 'predictive-processing-fep',
    topic: '"Controlled Hallucination" Metaphor',
    sourceAnchor: 'Ramesh Jain; Andy Clark (2016); Anil Seth, Being You (2021)',
    stem: 'When Andy Clark and Anil Seth describe healthy waking perception as **"controlled hallucination,"** what precise point are they making?',
    options: [
      'That tables and chairs do not physically exist.',
      'That waking perception is generated *from the inside out* by top-down hierarchical generative guesses—yet unlike clinical hallucinations, it remains tightly **tethered and corrected ("controlled")** by bottom-up sensory prediction errors.',
      'That human brains spend 24 hours a day under psychedelic drugs.',
      'That sensory organs send zero signals to the brain during waking life.',
    ],
    correctIndex: 1,
    correctExplanation:
      'The unifying symmetry between perception and hallucination: both run on top-down generative predictions! In *perception*, sensory prediction errors continuously constrain and discipline the brain’s best guess; in *hallucination*, internal priors break free of sensory error correction.',
    teachingTakeaway:
      'Perception = hallucination disciplined by sensory error; Hallucination = perception untethered from sensory error.',
    distractorAnalysis: {
      0: {
        trapName: 'Solipsist Misread',
        whyTempting: 'Word "hallucination."',
        refutation: 'Both Clark and Seth emphasize real physical causes constraining prediction errors.',
      },
      2: {
        trapName: 'Literal Pharmacology Joke',
        whyTempting: 'REBUS.',
        refutation: 'Metaphor for endogenous generative prediction.',
      },
      3: {
        trapName: 'Deafferentation Myth',
        whyTempting: 'None.',
        refutation: 'Bottom-up error signals are literally the "control" tether in *controlled* hallucination!',
      },
    },
  },
  {
    id: 'c4e-q224',
    number: 224,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Binocular Rivalry Under Predictive Processing',
    sourceAnchor: 'Jakob Hohwy, Andreas Roepstorff & Karl Friston (Cognition, 2008)',
    stem: 'How do Hohwy, Roepstorff, and Friston (2008) explain **binocular rivalry** (alternating every few seconds between seeing a face and seeing a house when a face is shown strictly to the left eye and a house strictly to the right eye)?',
    options: [
      'Your eyes physically close alternately every three seconds.',
      'Neither "face" nor "house" alone explains both retinas, and a hyperprior ("only one object occupies the same spatial spot") forbids seeing a blended monster—so whichever hypothesis currently dominates fails to explain away the rival eye’s persistent prediction error, eventually forcing an abrupt switch!',
      'Visual cortex blends face and house smoothly forever without switching.',
      'Auditory cortex chooses which eye wins randomly.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A showcase PP explanation! High-level generative priors rule out two solid objects occupying the same location (`P(face ∧ house) ≈ 0`). When "face" wins, the house-eye pours relentless unexplained prediction error upward until adaptation lowers "face" precision—flipping global perception to "house"!',
    teachingTakeaway:
      'Binocular rivalry = high-level hyperprior ("one object per spot") + relentless unexplained error from the suppressed eye.',
    distractorAnalysis: {
      0: {
        trapName: 'Mechanical Blinking Myth',
        whyTempting: 'Alternation.',
        refutation: 'Rivalry persists even with paralyzed eyelids or stabilized retinal images.',
      },
      2: {
        trapName: 'Empirical Reversal',
        whyTempting: 'Blending seems logical.',
        refutation: 'Observers famously flip cleanly back and forth between exclusive face and exclusive house.',
      },
      3: {
        trapName: 'Modality Nonsense',
        whyTempting: 'None.',
        refutation: 'Driven by visual hierarchical priors and error accumulation.',
      },
    },
  },
  {
    id: 'c4e-q225',
    number: 225,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Rubber Hand Illusion',
    sourceAnchor: 'Apps & Tsakiris (2014); Limanowski & Blankenburg (2013); Clark (2016)',
    stem: 'How does Predictive Processing explain why synchronous visual and tactile brushing makes participants feel sensation *inside* a rubber hand?',
    options: [
      'Because rubber molecules emit genuine pain signals.',
      'To minimize the huge multisensory prediction error caused by *seeing touch on the rubber hand in perfect temporal sync with feeling touch on the hidden hand*, the brain updates its higher-level body-ownership prior ("that visual hand must be my hand!") and down-weights conflicting static proprioceptive error.',
      'Because visual cortex deletes all memories of real fingers.',
      'Because brushing turns off all prediction errors across the whole brain.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Two uncorrelated events occurring in tight temporal-spatial synchrony look wildly improbable by chance (`high surprisal`) unless they share a *common latent cause* ("that hand is me"). Updating the body-position prior explains away the visuo-tactile error by shifting felt proprioception toward the rubber hand!',
    teachingTakeaway:
      'Synchronous seen + felt brush strokes trigger a common-cause inference minimizing multisensory prediction error.',
    distractorAnalysis: {
      0: {
        trapName: 'Material Nonsense',
        whyTempting: 'None.',
        refutation: 'Rubber has zero nerves.',
      },
      2: {
        trapName: 'Amnesia Exaggeration',
        whyTempting: 'None.',
        refutation: 'The illusion dissolves rapidly once brushing stops or goes asynchronous.',
      },
      3: {
        trapName: 'Global Shutdown Myth',
        whyTempting: 'None.',
        refutation: 'Asynchronous brushing actually *restores* error and breaks the illusion!',
      },
    },
  },
  {
    id: 'c4e-q226',
    number: 226,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Interoceptive Inference & Emotion (Seth 2013 / Barrett 2017)',
    sourceAnchor: 'Anil Seth (Trends in Cognitive Sciences, 2013); Lisa Feldman Barrett (2017); Seth & Friston (2016)',
    stem: 'In Anil Seth’s **Interoceptive Predictive Processing** and Lisa Feldman Barrett’s *Theory of Constructed Emotion*, how do subjective feelings and emotions arise?',
    options: [
      'From tiny innate "anger" and "sadness" homunculi located solely inside toe joints.',
      'As hierarchical **active inference over internal bodily/visceral signals** (heart rate, gut tension, respiration, glucose) integrated with external context—where top-down *allostatic* predictions regulate physiology before deficits occur.',
      'Strictly as disembodied Cartesian passions independent of heart and gut signals.',
      'From reading emotional adjectives in Otto’s notebook.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Seth (2013) and Barrett (2017) extend PP inward (*interoception*): just as visual cortex predicts light, anterior insula and visceromotor cortex issue **interoceptive predictions** about heart rate, arousal, and *allostasis* (predictive energy budgeting), experiencing emotion as context-bound active inference!',
    teachingTakeaway:
      'PP turns inward too: emotions & bodily presence = predictive *allostatic* regulation of internal visceral signals.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Anti-James-Lange Dualism',
        whyTempting: 'Cartesian feelings.',
        refutation: 'Interoceptive inference modernizes William James by tightly coupling bodily arousal and predictive cortical inference.',
      },
      3: {
        trapName: 'Subfield Mix-Up',
        whyTempting: 'Otto.',
        refutation: 'Interoception tracks internal visceral states.',
      },
    },
  },
  {
    id: 'c4e-q227',
    number: 227,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Allostasis vs. Homeostasis in Active Inference',
    sourceAnchor: 'Sterling (2012); Barrett, Quigley & Hamilton (2016); Friston (2010)',
    stem: 'Why does predictive processing favor **allostasis** ("predictive regulation") over purely reactive **homeostasis**?',
    options: [
      'Because reactive homeostasis heats body temperature to 100°C automatically.',
      'Because waiting until blood sugar or oxygen *already crashes* before reacting is metabolically risky; **allostasis** uses generative models to anticipate upcoming physical demands (e.g., spiking heart rate *before* sprinting or standing up) and pre-adjust bodily resources.',
      'Because allostasis eliminates the need for food or water.',
      'Because homeostasis operates only in silicon computers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Classical homeostasis acts like a simple reactive thermostat waiting for temperature to drop; *allostasis* ("stability through predictive change") deploys hierarchical models to mobilize glucose, blood pressure, and posture *anticipatorily* before energy crises hit!',
    teachingTakeaway:
      'Homeostasis reacts after error hits; Predictive *Allostasis* anticipates future metabolic needs before crash occurs.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Physics',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Thermodynamic Fantasy',
        whyTempting: 'None.',
        refutation: 'Allostasis still requires metabolic fueling.',
      },
      3: {
        trapName: 'Biological Inversion',
        whyTempting: 'Thermostats.',
        refutation: 'Homeostasis was coined by Walter Cannon specifically for living physiology.',
      },
    },
  },
  {
    id: 'c4e-q228',
    number: 228,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Neuromodulators Mapped to Precision Parameters (Angela Yu & Dayan / Friston)',
    sourceAnchor: 'Yu & Dayan (Neuron, 2005); Friston (2010); Clark (2016)',
    stem: 'In neurocomputational predictive coding models (building on Yu & Dayan 2005 and Friston), how do **acetylcholine (ACh)** and **norepinephrine (NE)** / **dopamine (DA)** generally map onto precision modulation?',
    options: [
      'They physically erase all synaptic vesicles during waking attention.',
      'They function as **ascending gain/precision controllers**: e.g., ACh tracks *expected uncertainty* boosting sensory bottom-up precision relative to top-down priors, NE signals *unexpected volatility* resetting prior confidence globally, and DA modulates reward/policy precision and action-selection confidence.',
      'They transmit raw visual color wavelengths directly from eye to muscle.',
      'They operate solely inside Otto’s ink pen.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Instead of carrying representational content ("there is a dog"), diffuse ascending neuromodulators act like **volume/gain knobs (`Π`)**: telling local cortical circuits how noisy or volatile the world currently is, and whether to trust sensory errors vs. entrenched priors.',
    teachingTakeaway:
      'Glutamate/GABA pass predictions and errors; neuromodulators (ACh, NE, DA) tune *precision gain* (`how much to trust them`).',
    distractorAnalysis: {
      0: {
        trapName: 'Neurochemical Nonsense',
        whyTempting: 'None.',
        refutation: 'Synaptic vesicles release neurotransmitters cleanly.',
      },
      2: {
        trapName: 'Content/Gain Confusion',
        whyTempting: 'Retinal signals.',
        refutation: 'Neuromodulators encode *uncertainty/precision*, not specific visual colors or object identities.',
      },
      3: {
        trapName: 'Subfield Joke',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'c4e-q229',
    number: 229,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Why Attention = Precision Optimization (Feldman & Friston 2010)',
    sourceAnchor: 'Harriet Feldman & Karl J. Friston, "Attention, Uncertainty, and Free-Energy" (Frontiers, 2010)',
    stem: 'How does Karl Friston’s framework explain **selective attention** (e.g., the Posner spatial cueing speed-up) without positing a mysterious "little homunculus spotlight"?',
    options: [
      'By claiming attention increases retinal photoreceptor size physically.',
      'By equating attention directly with **optimizing expected precision (`Π`)**: expecting high signal-to-noise precision at a cued location boosts postsynaptic gain on superficial prediction-error units there, accelerating belief updating without a homunculus.',
      'By shutting down all cortical feedback completely.',
      'By turning down sensory error precision at the attended spot to zero.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Feldman & Friston (2010) unified attention and Bayes cleanly: predicting *what* is out there sets mean expectations, whereas **attention** predicts *how reliable/precise* a sensory channel will be—turning up error-unit synaptic gain (`Π`) on attended channels so incoming discrepancies drive faster inference!',
    teachingTakeaway:
      'Attention isn’t a magical spotlight—it is *predictive gain modulation (`Π`)* cranking up expected signal reliability.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Fiction',
        whyTempting: 'Pupil dilation.',
        refutation: 'Covert spatial attention works even with fixed fixation and constant pupil size.',
      },
      2: {
        trapName: 'Feedforward Collapse',
        whyTempting: 'None.',
        refutation: 'Top-down precision predictions *are* cortical feedback!',
      },
      3: {
        trapName: 'Direction Reversal',
        whyTempting: 'Sensory attenuation turns precision *down*.',
        refutation: 'Turning precision to zero characterizes *sensory attenuation* (ignoring self-produced motion), whereas *attention* turns sensory error precision *UP*.',
      },
    },
  },
  {
    id: 'c4e-q230',
    number: 230,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Sensory Attenuation vs. Spatial Attention Contrast',
    sourceAnchor: 'Brown et al. (2013); Feldman & Friston (2010)',
    stem: 'Why must a predictive brain balance **spatial attention** and **motor sensory attenuation** in opposite precision directions?',
    options: [
      'Both turn sensory error gain up to infinity simultaneously.',
      '**Attention** boosts sensory error precision (`Π_sensory ↑`) at salient locations to learn rapidly from the world, whereas **sensory attenuation** drops somatosensory error precision (`Π_sensory ↓`) during self-action so current stillness evidence doesn’t veto motor predictions!',
      'Attention works only in sleep; sensory attenuation works only in blindness.',
      'Both abolish all top-down predictions completely.',
    ],
    correctIndex: 1,
    correctExplanation:
      'What a crisp diagnostic contrast! When looking carefully for a lost key (*attention*), crank `Π_sensory` **up** so world data updates beliefs quickly; when reaching your arm out (*active inference*), crank proprioceptive `Π_sensory` **down** briefly so your predicted movement wins over your current resting arm posture!',
    teachingTakeaway:
      'Attention = `Π_sensory ↑` (let world teach mind); Action initiation = `Π_sensory ↓` (let predicted posture move body).',
    distractorAnalysis: {
      0: {
        trapName: 'Same-Direction Trap',
        whyTempting: 'Both modulate precision.',
        refutation: 'Boosting proprioceptive precision to infinity during movement would freeze movement (akinesia)!',
      },
      2: {
        trapName: 'Sleep/Wake Nonsense',
        whyTempting: 'None.',
        refutation: 'Both operate continuously during normal waking life.',
      },
      3: {
        trapName: 'Incoherent Reversal',
        whyTempting: 'None.',
        refutation: 'Both rely fundamentally on top-down precision expectations.',
      },
    },
  },
  {
    id: 'c4e-q231',
    number: 231,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Powers et al. (2017) Conditioning-Induced Hallucinations',
    sourceAnchor: 'Albert R. Powers, Christoph Mathys & Philip R. Corlett, "Pavlovian Conditioning–Induced Hallucinations" (Science, 2017)',
    stem: 'In Powers, Mathys, and Corlett’s (2017) *Science* study on **conditioned hallucinations** (pairing visual checkerboards with faint tones until hallucinating voices/non-hallucinating participants report hearing absent tones), what computational parameter distinguished **hallucinators**?',
    options: [
      'Hallucinators had broken eardrums unable to hear real loud tones.',
      'Hallucinators exhibited **over-weighted top-down perceptual priors** relative to bottom-up sensory evidence—causing learned visual-auditory associations to hallucinate absent tones with high confidence!',
      'Hallucinators had zero top-down priors whatsoever.',
      'Hallucinators memorized Otto’s notebook backwards.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice how Powers et al. (2017) adds crucial nuance to computational psychiatry! While *primary sensory gating* in schizophrenia can show weak low-level priors (resisting Hollow-Mask), clinical *voice-hearing hallucinations* correlate with **hyper-weighted intermediate/perceptual priors** overriding absent acoustic evidence!',
    teachingTakeaway:
      'Conditioned hallucinations prove high-confidence perceptual priors can literally conjure sounds in empty air—highlighting cortical-level specificity.',
    distractorAnalysis: {
      0: {
        trapName: 'Peripheral Deafness Myth',
        whyTempting: 'Hearing task.',
        refutation: 'Participants had normal peripheral hearing thresholds.',
      },
      2: {
        trapName: 'Direction Error',
        whyTempting: 'Over-generalizing "weak priors in schizophrenia."',
        refutation: 'Zero priors would prevent *any* conditioned hallucination—hyper-precise learned auditory priors drove the effect!',
      },
      3: {
        trapName: 'Subfield Joke',
        whyTempting: 'None.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'c4e-q232',
    number: 232,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Friston’s "Free Energy Principle for a Particular Physics"',
    sourceAnchor: 'Karl Friston, "A Free Energy Principle for a Particular Physics" (arXiv, 2019); Parr et al. (2022)',
    stem: 'Why does Karl Friston argue in his theoretical papers that the **Free Energy Principle** applies not solely to human brains, but to *any* self-organizing system possessing a **Markov blanket** at a non-equilibrium steady state?',
    options: [
      'Because Friston believes pebbles and forks have human emotional consciousness.',
      'Because mathematically, any persistent system ("particle") separated from external fluctuations by a Markov blanket at steady state *behaves as if* its internal states parameterize beliefs minimizing variational free energy over external causes (*Bayesian mechanics*).',
      'Because Friston rejects Darwinian evolution completely.',
      'Because every physical atom runs Python Variational Autoencoders.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Friston frames FEP as a foundational physics/statistical-mechanics theorem (*Bayesian mechanics*): persisting against thermodynamic dispersion *entails* maintaining a statistical boundary (Markov blanket) whose dynamics admit a variational-free-energy interpretation—whether or not the system is conscious!',
    teachingTakeaway:
      'Friston’s FEP is a general mathematical physics principle of persistence (*as-if* Bayesian mechanics), not panpsychist human-mind attribution to rocks.',
    distractorAnalysis: {
      0: {
        trapName: 'Panpsychist Caricature',
        whyTempting: 'Saying FEP applies to particles sounds panpsychist.',
        refutation: 'Friston explicitly distinguishes *as-if* variational inference in simple systems from conscious, counterfactual *Expected Free Energy* planning in complex brains.',
      },
      2: {
        trapName: 'Anti-Darwinian Myth',
        whyTempting: 'None.',
        refutation: 'Friston treats natural selection itself as slow evolutionary free-energy minimization across generations!',
      },
      3: {
        trapName: 'Literal Software Joke',
        whyTempting: 'VAEs optimize ELBO (negative Variational Free Energy)!',
        refutation: 'VAEs share the math (`ELBO = -F`), yet atoms do not run Python code.',
      },
    },
  },
  {
    id: 'c4e-q233',
    number: 233,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Aguilera et al. (2022): Mathematical Limits of FEP Assumptions',
    sourceAnchor: 'Miguel Aguilera, Beren Millidge, Alexander Tschantz & Christopher L. Buckley, "How Particular Is the Physics of the Free Energy Principle?" (Physics of Life Reviews, 2022)',
    stem: 'What critical mathematical gap did Aguilera, Millidge, Tschantz, and Buckley (2022) expose inside Friston’s general *"Particular Physics"* derivation of the Free Energy Principle?',
    options: [
      'They found a simple arithmetic mistake in `2 + 2 = 4`.',
      'They showed the strict mathematical steps turning arbitrary Markov-blanket dynamics into predictive *Bayesian mechanics* rely on **highly restrictive assumptions** (such as weak solenoidal coupling, linear Gaussian-like steady states, and strict global stationarity) that rarely hold cleanly in messy biological systems.',
      'They proved Kullback–Leibler divergence can be negative.',
      'They replaced FEP with Otto’s paper notebook.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Aguilera et al. (2022) performed an authoritative mathematical audit: while FEP works brilliantly as a *prescriptive engineering/modeling framework* (`Active Inference`), Friston’s claim that *virtually all* living non-equilibrium systems *automatically* satisfy the exact inferential equations breaks down once realistic non-linear couplings and non-stationarity enter.',
    teachingTakeaway:
      'Separate FEP as a *useful generative engineering/modeling paradigm* (strong!) from FEP as a *universal physics theorem of all life* (mathematically restrictive!).',
    distractorAnalysis: {
      0: {
        trapName: 'Trivial Arithmetic Joke',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Mathematical Impossibility',
        whyTempting: 'KL divergence appears in `F`.',
        refutation: 'Gibbs’ inequality proves `D_KL ≥ 0` universally.',
      },
      3: {
        trapName: 'Subfield Mix-Up',
        whyTempting: 'None.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'c4e-q234',
    number: 234,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Variational Autoencoders (ELBO) & Variational Free Energy',
    sourceAnchor: 'Kingma & Welling (2014); Friston (2010); Marino (2022)',
    stem: 'What formal mathematical bridge connects Friston’s **Variational Free Energy (`F`)** in neuroscience directly to modern AI generative models like **Variational Autoencoders (VAEs)**?',
    options: [
      'VAEs use zero probability theory.',
      'Maximizing the **Evidence Lower Bound (`ELBO`)** in machine learning is mathematically identical to **minimizing Variational Free Energy (`F = −ELBO`)**—balancing reconstruction accuracy against KL-divergence complexity regularization!',
      'VAEs eliminate all encoder and decoder layers.',
      'ELBO measures thermodynamic heat output of Nvidia GPUs in watts.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because `ln P(x) = ELBO + D_KL[q(z|x) || p(z|x)]`, we immediately get `ELBO = −F`! Minimizing Variational Free Energy in theoretical neuroscience and maximizing the Evidence Lower Bound in AI generative modeling are *literally the exact same optimization objective* (with opposite sign).',
    teachingTakeaway:
      '`F = −ELBO`: Friston’s Variational Free Energy and AI Variational Autoencoders share the exact same Bayesian math.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Falsehood',
        whyTempting: 'None.',
        refutation: 'VAEs are core probabilistic variational models.',
      },
      2: {
        trapName: 'Architectural Denial',
        whyTempting: 'None.',
        refutation: 'Encoder `q(z|x)` and generative decoder `p(x|z)` are the core of VAEs.',
      },
      3: {
        trapName: 'Thermodynamic Confusion',
        whyTempting: 'Hardware power.',
        refutation: 'ELBO is pure information-theoretic log-evidence bound, not GPU watts.',
      },
    },
  },
  {
    id: 'c4e-q235',
    number: 235,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Placebo Analgesia',
    sourceAnchor: 'Büchel et al. (Neuron, 2014); Anchisi & Zanon (2015); Clark (2016)',
    stem: 'How does Predictive Processing provide a clean mechanistic explanation for **placebo pain relief** (when believing a saline pill is morphine genuinely lowers perceived pain and spinal nociception)?',
    options: [
      'Saline sugar molecules physically dissolve pain nerves.',
      'High-precision top-down **expectation priors** ("this treatment relieves pain") cascade down brainstem/descending opioid pathways, actively *down-weighting ascending nociceptive prediction errors* and shifting perceptual inference toward lower pain.',
      'Placebo effects occur strictly through conscious lying by patients.',
      'Because pain lacks any brain pathways.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Büchel et al. (2014) mapped placebo analgesia straight onto hierarchical predictive coding: prefrontal expectation priors recruit periaqueductal gray (PAG) and descending endorphin modulation to attenuate spinal nociceptive error gain, altering *actual felt pain* rather than mere verbal reporting.',
    teachingTakeaway:
      'Placebo analgesia = high-precision top-down relief priors dampening ascending nociceptive prediction error.',
    distractorAnalysis: {
      0: {
        trapName: 'Pharmacological Fiction',
        whyTempting: 'Active drugs work chemically.',
        refutation: 'Placebos are pharmacologically inert by definition.',
      },
      2: {
        trapName: 'Cynical Dismissal',
        whyTempting: 'Early skepticism.',
        refutation: 'Neuroimaging and naloxone-reversal studies prove real endogenous opioid and spinal modulation.',
      },
      3: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'None.',
        refutation: 'Pain relies on clear spinothalamic and insular/ACC circuits.',
      },
    },
  },
  {
    id: 'c4e-q236',
    number: 236,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing vs. Fodorian Modularity (Cognitive Penetration)',
    sourceAnchor: 'Andy Clark (2013, 2016); Firestone & Scholl (2016)',
    stem: 'Why does Chaz Firestone and Brian Scholl’s (2016) defense of **strict modular encapsulation** (*Cognition Does Not Affect Perception*) clash sharply with strong versions of **Predictive Processing**?',
    options: [
      'Because Firestone & Scholl deny human eyes see colors.',
      'Because Predictive Processing floods lower sensory layers continuously with **top-down beliefs and contextual expectations** (suggesting pervasive *cognitive penetration*), whereas Firestone & Scholl argue genuine perceptual modules remain encapsulated against higher-level beliefs and desires.',
      'Because Fodorian modules use variational free energy exclusively.',
      'Because Firestone & Scholl champion Radical Enactivism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A brilliant Suite 05 × Suite 06 cross-link! While PP advocates explain top-down perceptual illusions and context effects via descending priors, Firestone & Scholl (*BBS*, 2016) audit purported "top-down perception" claims rigorously—forcing PP theorists to clarify which priors sit inside *early perceptual hierarchies* vs. *high-level belief*!',
    teachingTakeaway:
      'PP blurs belief–perception borders via top-down priors; Firestone & Scholl fight back to protect encapsulated visual processing.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Denial',
        whyTempting: 'None.',
        refutation: 'They study color and visual illusions extensively.',
      },
      2: {
        trapName: 'Tradition Swap',
        whyTempting: 'None.',
        refutation: 'Classical Fodorian modules are feedforward encapsulated transducers, not global generative priors.',
      },
      3: {
        trapName: 'Camp Confusion',
        whyTempting: 'Both appear in critiques.',
        refutation: 'Firestone & Scholl defend classical modular vision science, NOT Hutto–Myin Radical Enactivism.',
      },
    },
  },
  {
    id: 'c4e-q237',
    number: 237,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Clark’s Reply to Cognitive Penetration & Encapsulated Priors',
    sourceAnchor: 'Andy Clark, Surfing Uncertainty (2016); Lupyan & Clark (2015)',
    stem: 'When Fodorians ask "If top-down beliefs determine perception, why doesn’t *knowing intellectually* that the Müller-Lyer lines are equal make the illusion vanish?", how does **Predictive Processing** answer?',
    options: [
      'PP admits top-down priors do not exist after all.',
      'Because deep **entrenched statistical priors** learned over decades of carpentered corners sit at *mid/low visual levels with massive precision*, effortlessly out-voting fleeting, low-precision explicit verbal beliefs ("a ruler says they’re equal").',
      'Because humans refuse to trust rulers.',
      'Because Müller-Lyer lines disappear in sunlight.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A classic win for nuanced PP! "Top-down" in cortical hierarchies doesn’t mean *conscious verbal whim instantaneously overrides everything*: deeply consolidated 3D-corner visual priors carry immense precision at intermediate layers, explaining why knowing an illusion intellectually doesn’t erase it!',
    teachingTakeaway:
      'Hierarchical PP explains stubborn illusions cleanly: lifelong visual-geometry priors out-vote fleeting verbal beliefs.',
    distractorAnalysis: {
      0: {
        trapName: 'False Surrender',
        whyTempting: 'None.',
        refutation: 'Multi-level priors actually *predict* stubborn illusions.',
      },
      2: {
        trapName: 'Psychological Nonsense',
        whyTempting: 'None.',
        refutation: 'People trust the ruler *intellectually* yet still *see* unequal lengths.',
      },
      3: {
        trapName: 'Optics Fiction',
        whyTempting: 'None.',
        refutation: 'Illusion persists across normal lighting.',
      },
    },
  },
  {
    id: 'c4e-q238',
    number: 238,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Hohwy vs. Clark: Representational Content in Generative Models',
    sourceAnchor: 'Jakob Hohwy (2013, 2016); Andy Clark (2016, 2017); Gładziejewski (2016)',
    stem: 'How does Paweł Gładziejewski (2016, *"Predictive Coding and Representationalism"*) argue that PP’s generative models qualify as **genuine internal representations** rather than mere non-representational causal covarying dynamics?',
    options: [
      'Because neurons literally paint oil portraits inside V1.',
      'Because hierarchical generative models function as **structural/cartographic maps** (*detachable offline, action-guiding via structural similarity, and subject to error/misrepresentation*), satisfying Ramsey/structural criteria for genuine representation!',
      'Because generative models exist strictly inside Otto’s notebook.',
      'Because Hutto & Myin endorsed Fodorian Mentalese.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Gładziejewski gave representationalists their sharpest answer to REC/SIF: a predictive generative model acts just like an internal cartographic map—exploiting *structural similarity* to distal causal layouts, runnable offline in counterfactual simulation, and clearly capable of *misrepresenting* when hallucinations strike!',
    teachingTakeaway:
      'Structural similarity + offline detachability + misrepresentation = generative models earn genuine representational status (Gładziejewski).',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Picture Parody',
        whyTempting: 'None.',
        refutation: 'Structural/cartographic mapping requires abstract statistical isomorphism, never literal paint.',
      },
      2: {
        trapName: 'Subfield Swap',
        whyTempting: 'Notebooks.',
        refutation: 'Gładziejewski analyzes *cortical* generative models.',
      },
      3: {
        trapName: 'Absurd Reversal',
        whyTempting: 'None.',
        refutation: 'Hutto & Myin fiercely oppose representationalism.',
      },
    },
  },
  {
    id: 'c4e-q239',
    number: 239,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Raja et al. (2021): "The Markov Blanket Trick"',
    sourceAnchor: 'Vicente Raja, D. Valluri, E. Baggs, A. Chemero & M. L. Anderson, "The Markov Blanket Trick" (Physics of Life Reviews, 2021)',
    stem: 'Why did ecological psychologists Raja, Valluri, Baggs, Chemero, and Anderson (2021) criticize the Free Energy Principle’s use of **Markov blankets** as *"The Markov Blanket Trick"*?',
    options: [
      'Because Judea Pearl withdrew his probability axioms in 2020.',
      'Because claiming any coupled organism–environment dynamical system contains an *intrinsic objective Markov blanket* separating internal "inferential models" from external causes smuggles representational internalism into continuous dynamical systems where boundaries are **analytic choices, not biological walls**.',
      'Because ecological psychologists believe skulls have zero bones.',
      'Because they argued FEP applies exclusively to chess engines.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Along with Bruineberg et al. (2022), Raja et al. (2021) challenged FEP’s imperialistic claim to subsume ecological psychology: drawing a Pearl Markov blanket in state-space math is an investigator’s modeling move that cannot prove organisms actually possess secluded internal generative representations!',
    teachingTakeaway:
      'Raja et al.’s warning: continuous coupled organism–world dynamics need not split cleanly into "secluded modeler vs. hidden world."',
    distractorAnalysis: {
      0: {
        trapName: 'Mathematical Fiction',
        whyTempting: 'None.',
        refutation: 'Pearl’s graphical model theorems remain standard mathematics.',
      },
      2: {
        trapName: 'Anatomical Joke',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      3: {
        trapName: 'Scope Error',
        whyTempting: 'None.',
        refutation: 'FEP targets general self-organizing adaptive systems.',
      },
    },
  },
  {
    id: 'c4e-q240',
    number: 240,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Van de Cruys et al. (2020) Reply to Sun & Firestone: Error-Reduction Slope',
    sourceAnchor: 'Sander Van de Cruys et al. (2020); Kiverstein, Miller & Rietveld (2019)',
    stem: 'How do Sander Van de Cruys, Julian Kiverstein, and colleagues sharpen Predictive Processing to explain **curiosity, play, humor, and aesthetic art** without arbitrary post-hoc "I expect to read novels" priors?',
    options: [
      'By claiming humans experience zero joy in art.',
      'By focusing on **second-order rate/slope of prediction-error reduction** (*metapredictive progress*): agents feel positive affect and seek out *optimal manageable challenge zones* ("Goldilocks surprise") where error decreases rapidly rather than stagnant zero-error dark closets or overwhelming chaos.',
      'By dropping Predictive Processing completely.',
      'By asserting dark closets maximize error-reduction velocity.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A gorgeous dynamic twist! You don’t need a silly circular prior saying "I expect to solve crossword puzzles." Instead, higher-level **error-dynamics monitoring** rewards *steep downward slopes of prediction error*—pulling agents away from stagnant empty dark rooms (zero slope!) and chaotic noise toward *learnable, playfully surprising niches*!',
    teachingTakeaway:
      'Curiosity & play track the *velocity of reducing error* (`dF/dt < 0`), seeking Goldilocks learnable surprise rather than stagnant dark rooms.',
    distractorAnalysis: {
      0: {
        trapName: 'Joyless Robot Caricature',
        whyTempting: 'None.',
        refutation: 'PP affective dynamics explicitly theorize aesthetic pleasure and humor!',
      },
      2: {
        trapName: 'False Surrender',
        whyTempting: 'None.',
        refutation: 'Error-slope dynamics arise natively inside hierarchical active inference.',
      },
      3: {
        trapName: 'Mathematical Reversal',
        whyTempting: 'None.',
        refutation: 'A monotonous dark room offers *zero* new error-reduction progress once empty darkness is obvious.',
      },
    },
  },
  {
    id: 'c4e-q241',
    number: 241,
    tier: 'Basic',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Coding vs. Pure Feature Extraction',
    sourceAnchor: 'Andy Clark (2013, 2016); Rao & Ballard (1999)',
    stem: 'According to Predictive Processing, why is sending *only* residual **prediction errors** upward far more bandwidth-efficient than classical feedforward sensation?',
    options: [
      'Because axons only fire once per hour.',
      'Because the physical world is deeply structured and redundant—predicting the stable expected background allows the brain to **silence redundant signals**, transmitting only informative *unpredicted news* upward.',
      'Because prediction errors require zero neural spikes.',
      'Because human eyes transmit zero signals when objects move.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Just like video compression transmitting only moving edges against a predictable static wall, subtracting top-down predictions removes massive spatiotemporal redundancy—saving cortical energy while isolating high-value surprising changes.',
    teachingTakeaway:
      'Explain away the predictable background → spend metabolic spikes strictly on informative *news* (prediction errors).',
    distractorAnalysis: {
      0: {
        trapName: 'Physiological Nonsense',
        whyTempting: 'None.',
        refutation: 'Cortical neurons fire tens of times per second.',
      },
      2: {
        trapName: 'Biological Contradiction',
        whyTempting: 'Error silencing.',
        refutation: 'Error neurons fire *vigorously* whenever discrepancies appear—only *explained* signals drop quiet.',
      },
      3: {
        trapName: 'Sensory Inversion',
        whyTempting: 'None.',
        refutation: 'Moving objects generate *high* prediction error until tracked smoothly!',
      },
    },
  },
  {
    id: 'c4e-q242',
    number: 242,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Perceptual Inference vs. Active Inference: Two Ways to Minimize Error',
    sourceAnchor: 'Karl Friston (2010); Andy Clark (2016)',
    stem: 'Suppose your generative model predicts your coffee mug sits cleanly in front of your left hand, yet your eyes suddenly report the mug isn’t there. What are the **two symmetrical options** available under Friston’s Free Energy Principle?',
    options: [
      'Either close your eyes forever OR smash the table.',
      'Either **Perceptual Inference** (revise internal belief `q(s)`: "Aha, the mug was moved to the kitchen") OR **Active Inference** (act physically to change observations `o`: turn your head/walk until the mug appears back in view—or move it back to match your expectation!).',
      'Either delete all priors OR become an autopoietic bacterium.',
      'Only Perceptual Inference exists; FEP forbids bodily movement.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the deep unity of perception and action: *both* reduce the exact same divergence between prediction and observation! **Perceptual inference** updates internal hypotheses (`mind → world`); **Active inference** moves body/world (`world → mind`) to sample or fulfill predictions.',
    teachingTakeaway:
      'Mismatch between guess and world? Change your guess (perception) OR change your sensory sampling/world (active inference).',
    distractorAnalysis: {
      0: {
        trapName: 'Facetious Distractor',
        whyTempting: 'Closing eyes stops visual input.',
        refutation: 'FEP agents forage epistemically (`EFE`) to resolve missing object uncertainty rather than blinding themselves.',
      },
      2: {
        trapName: 'Absurd Mix',
        whyTempting: 'None.',
        refutation: 'Nonsense.',
      },
      3: {
        trapName: 'Title Contradiction',
        whyTempting: 'None.',
        refutation: '*Active* Inference literally centers physical action!',
      },
    },
  },
  {
    id: 'c4e-q243',
    number: 243,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Bayesian Brain vs. Predictive Processing Distinction',
    sourceAnchor: 'Matteo Colombo & Cory Wright (2017, 2021); Clark (2016)',
    stem: 'What distinction must researchers keep clear between the broader **"Bayesian Brain" hypothesis** and **Hierarchical Predictive Coding (PP)**?',
    options: [
      'Bayesian brains forbid using probability distributions.',
      'The **Bayesian Brain** is a *computational-level* claim (Marr’s Level 1: neural inference approximates Bayes’ rule `P(H|E) ∝ P(E|H)P(H)`), whereas **Predictive Coding** is one specific *algorithmic/neural implementation* (Marr’s Level 2/3: passing predictions down and residuals up via laminar error units)—other Bayesian algorithms like sampling exist!',
      'Predictive Coding rejects all priors.',
      'They are exact synonyms at every level of Marr’s hierarchy.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Invoking David Marr’s three levels clarifies a common confusion: you can believe the brain approximates Bayesian inference *without* committing to Rao–Ballard cortical error-neuron message passing (e.g., neural *MCMC sampling* or *probabilistic population codes* are rival Bayesian implementations!).',
    teachingTakeaway:
      'Bayesian Brain = computational goal (Marr Level 1); Predictive Coding = specific error-passing implementation (Marr Level 2/3).',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Contradiction',
        whyTempting: 'None.',
        refutation: 'Bayesianism literally *is* probabilistic updating.',
      },
      2: {
        trapName: 'Definition Reversal',
        whyTempting: 'None.',
        refutation: 'Top-down priors are the engine of predictive coding.',
      },
      3: {
        trapName: 'Marr-Level Collapse',
        whyTempting: 'Often used interchangeably in pop writing.',
        refutation: 'Sampling and population-coding models are Bayesian without using explicit error-subtraction neurons.',
      },
    },
  },
  {
    id: 'c4e-q244',
    number: 244,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Empirical Mismatch Negativity (MMN) & Oddball Paradigm',
    sourceAnchor: 'Marta Garrido et al. (2009); Friston (2005); Stefanics et al. (2014)',
    stem: 'In EEG/MEG auditory **oddball experiments** (playing `beep-beep-beep-BOOP`), how does Predictive Processing interpret the sharp **Mismatch Negativity (MMN)** cortical spike ~150 ms after the unexpected `BOOP`?',
    options: [
      'The ear drum physically tears whenever pitch changes.',
      'Repeated `beep`s build a precise top-down auditory expectation suppressing error; the unexpected `BOOP` breaks that prediction, firing a burst of **unexplained ascending prediction error** (MMN) that updates the sequence model—which disappears when `BOOP` repeats predictably!',
      'MMN reflects exclusively deep sleep dreams.',
      'Predicted sounds always elicit larger MMN than surprising oddballs.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Garrido, Kilner & Friston showed that *repetition suppression* (shrinking brain response to repeated beeps) and *Mismatch Negativity* (sudden spike to a broken pattern—even an unexpected *omission* of a tone!) fall out naturally from hierarchical prediction-error silencing and error bursts!',
    teachingTakeaway:
      'Oddball MMN (and omission responses to missing beats!) = direct electrophysiological signature of ascending prediction error.',
    distractorAnalysis: {
      0: {
        trapName: 'Mechanical Nonsense',
        whyTempting: 'None.',
        refutation: 'Normal speech pitch shifts far more than oddball tones without harming eardrums.',
      },
      2: {
        trapName: 'State Misattribution',
        whyTempting: 'None.',
        refutation: 'MMN is standardly recorded in awake passive listeners (and persists weakly even in light sedation).',
      },
      3: {
        trapName: 'Exact Reversal',
        whyTempting: 'None.',
        refutation: 'Predictable repetitions *suppress* error firing; oddballs *amplify* it.',
      },
    },
  },
  {
    id: 'c4e-q245',
    number: 245,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Omission Responses: The Acid Test Against Pure Feedforward Adaptation',
    sourceAnchor: 'Wacongne et al. (PNAS, 2011); Clark (2016)',
    stem: 'Why do **auditory omission responses** (a sharp cortical error spike occurring at the exact moment an expected tone is *silently skipped*, with zero physical sound entering the ear!) favor Predictive Processing over simple passive **synaptic fatigue/adaptation**?',
    options: [
      'Because silent air molecules strike the eardrum harder than sound waves.',
      'Because passive feedforward neural adaptation can only weaken responses to *present stimuli*—it **cannot fire a sharp burst to pure silence** unless top-down circuits were actively predicting a sound at that exact millisecond!',
      'Because omission responses occur only in deaf patients.',
      'Because human ears emit sounds into empty air.',
    ],
    correctIndex: 1,
    correctExplanation:
      'What a smoking-gun experiment! Critics tried reducing oddball MMN to boring "fatigued pitch neurons vs. fresh oddball pitch neurons." Yet when `beep-beep-beep-[SILENCE]` triggers a crisp cortical spike right during *zero acoustic input*, passive bottom-up fatigue fails completely—only a **top-down predictive model** notices an absent beat!',
    teachingTakeaway:
      'Silence cannot fatigue an auditory axon—an *omission error spike* proves the brain was actively predicting the missing note!',
    distractorAnalysis: {
      0: {
        trapName: 'Acoustic Absurdity',
        whyTempting: 'None.',
        refutation: 'Silence delivers zero acoustic pressure change.',
      },
      2: {
        trapName: 'Clinical Falsehood',
        whyTempting: 'None.',
        refutation: 'Recorded reliably in normal-hearing humans and monkeys.',
      },
      3: {
        trapName: 'Otoacoustic Confusion',
        whyTempting: 'Otoacoustic emissions exist in cochlea.',
        refutation: 'Cortical omission responses are top-down predictive errors, not cochlear otoacoustic echoes.',
      },
    },
  },
  {
    id: 'c4e-q246',
    number: 246,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Kiverstein & Rietveld: Landscape vs. Field of Affordances',
    sourceAnchor: 'Erik Rietveld & Julian Kiverstein (2014); Bruineberg & Rietveld (2014)',
    stem: 'Inside the **Skilled Intentionality Framework (SIF)**, how does the **Landscape of Affordances** differ from an individual’s **Field of Affordances**?',
    options: [
      'Landscape = flat oil paintings; Field = agricultural wheat.',
      'The **Landscape** comprises *all* action possibilities available across an entire ecological/cultural form of life; the **Field** is the **dynamically salient subset** soliciting a particular individual right now given their bodily skills, concerns, and affective precision.',
      'The Landscape exists inside the skull; the Field sits in outer space.',
      'Only depressed patients possess a Landscape of Affordances.',
    ],
    correctIndex: 1,
    correctExplanation:
      'While every chair, book, and coffee mug in a library belongs to the human *Landscape of Affordances*, when you walk in exhausted wanting espresso, the espresso machine and armchair stand out vividly in your *Field of Affordances*—which can shrink flatly in severe depression!',
    teachingTakeaway:
      'Landscape = all shared possibilities of a form of life; Field = what *solicits you right now* (shaped by affective precision).',
    distractorAnalysis: {
      0: {
        trapName: 'Literal Word Pun',
        whyTempting: 'Landscape / Field.',
        refutation: 'Technical ecological-enactive terms.',
      },
      2: {
        trapName: 'Geography Nonsense',
        whyTempting: 'None.',
        refutation: 'Both characterize organism–environment ecological relations.',
      },
      3: {
        trapName: 'Clinical Reversal',
        whyTempting: 'SIF models depression via affordances.',
        refutation: 'In depression (de Haan et al. 2013), the shared *Landscape* remains intact while the lived *Field* of soliciting affordances flattens grayly.',
      },
    },
  },
  {
    id: 'c4e-q247',
    number: 247,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Hohwy’s "Self-Evidencing" Circularity Check',
    sourceAnchor: 'Jakob Hohwy, "The Self-Evidencing Brain" (Noûs, 2016)',
    stem: 'Why isn’t Jakob Hohwy’s **"Self-Evidencing"** (`minimizing surprisal maximizes marginal model evidence P(o|m)`) a vicious circular hallucination where a brain believes whatever it wants?',
    options: [
      'Because brains are strictly forbidden from ever updating priors.',
      'Because genuine self-evidencing under active inference requires **actually staying alive in a structured physical environment**—if a delusional model predicts jumping off cliffs feels soft, external physics delivers fatal high-surprisal error that destroys both model and organism!',
      'Because Hohwy rejects Bayesian likelihoods completely.',
      'Because self-evidencing works only inside silent dark rooms.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Hohwy stresses *virtuous vs. vicious* self-evidencing: you cannot maximize long-run sensory evidence `ln P(o|m)` by merely ignoring reality with eyes shut, because biological existence forces real exchanges across the Markov blanket—only models aligned with external causal structure keep surprisal low over time!',
    teachingTakeaway:
      'Self-evidencing isn’t wishful thinking: external physical reality punishes bad predictive models with fatal surprisal.',
    distractorAnalysis: {
      0: {
        trapName: 'Dogma Error',
        whyTempting: 'None.',
        refutation: 'Hierarchical updating is constant.',
      },
      2: {
        trapName: 'Math Inversion',
        whyTempting: 'None.',
        refutation: '`ln P(o|m)` is literally Bayesian marginal model evidence!',
      },
      3: {
        trapName: 'Dark Room Confusion',
        whyTempting: 'None.',
        refutation: 'Active foraging across the blanket is essential.',
      },
    },
  },
  {
    id: 'c4e-q248',
    number: 248,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Active Inference vs. Classical Reinforcement Learning on Reward',
    sourceAnchor: 'Karl Friston et al. (2009, 2015); Parr, Pezzulo & Friston (2022)',
    stem: 'How does **Active Inference** eliminate the need for explicit scalar **reward functions (`R(s, a)`)** as used in standard Reinforcement Learning?',
    options: [
      'By declaring organisms have zero goals or preferences.',
      'By absorbing desired goals directly into **high-precision prior preferences (`C = ln P(o|m)`)** inside the generative model—so seeking food or warmth becomes minimizing divergence from expected homeostatic observations.',
      'By replacing rewards with random coin flips.',
      'By proving dopamine encodes calorie counts directly in joules.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In RL, an agent needs an external reward signal `R` distinct from its world model. In Active Inference, *desire is reframed as optimistic prior expectation* (`C`): a living agent *expects* to observe warm, fed, intact states—and acts vigorously to eliminate any discrepancy from those expected states!',
    teachingTakeaway:
      'RL says "maximize external reward `R`"; Active Inference says "act to fulfill prior phenotypic preferences `C`."',
    distractorAnalysis: {
      0: {
        trapName: 'Goal-Free Misread',
        whyTempting: 'No "reward function."',
        refutation: 'Active Inference preserves strong survival and goal preferences—re-encoded inside prior distributions `C`.',
      },
      2: {
        trapName: 'Randomness Error',
        whyTempting: 'None.',
        refutation: 'Policies sample proportional to `exp(−G(π))`, minimizing expected free energy.',
      },
      3: {
        trapName: 'Joule Nonsense',
        whyTempting: 'Caloric goals.',
        refutation: 'Dopamine modulates policy precision (`confidence in action plans`), not raw calorie numbers.',
      },
    },
  },
  {
    id: 'c4e-q249',
    number: 249,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Dopamine as Policy Precision (`γ`) in Active Inference',
    sourceAnchor: 'Karl Friston et al. (2012, 2014, "The Anatomy of Choice"); Schwartenbeck et al. (2015)',
    stem: 'In Friston’s Active Inference neurobiology, how is phasic **midbrain dopamine** modeled differently from classical Schultzian Reward Prediction Error (`RPE`)?',
    options: [
      'As strictly unrelated to motor initiation or motivation.',
      'As encoding **expected precision (`γ`) over competing action policies (`π`)**—tuning confidence in selecting one behavioral plan over alternatives (explaining both reward pursuit *and* Parkinsonian bradykinesia/akinesia when policy confidence collapses!).',
      'As carrying raw retinal RGB color channels.',
      'As physically blocking spinal reflexes permanently.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A classic computational neuroscience shift! Rather than treating dopamine purely as scalar *value-reward error*, Active Inference casts dopamine as **precision/confidence (`γ`) over policy selection**—cleanly explaining why dopamine depletion freezes voluntary movement initiation (Parkinson’s) even when hedonic liking stays intact!',
    teachingTakeaway:
      'Active Inference reinterprets dopamine from "raw reward error" to *confidence/precision over action policies*.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Denial',
        whyTempting: 'None.',
        refutation: 'Dopamine famously drives motor vigor and motivation.',
      },
      2: {
        trapName: 'Modality Nonsense',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Opposite Effect',
        whyTempting: 'Akinesia.',
        refutation: '*Loss* of dopamine causes freezing; healthy dopamine *enables* confident policy execution.',
      },
    },
  },
  {
    id: 'c4e-q250',
    number: 250,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Bayes’ Rule Inside Predictive Processing',
    sourceAnchor: 'Andy Clark (2013, 2016); Karl Friston (2010)',
    stem: 'When incoming sensory evidence (`E`) is extremely sharp and unambiguous while your initial guess (`H`) is vague and uncertain, what does Bayesian precision-weighted updating naturally produce?',
    options: [
      'The brain ignores `E` completely and clings rigidly to vague `H`.',
      'The posterior belief shifts **heavily toward the sharp sensory evidence (`E`)** because `Π_sensory ≫ Π_prior`.',
      'Both prior and evidence cancel to zero.',
      'The brain locks itself inside a dark closet.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Gaussian Bayesian updating, the posterior mean is a **precision-weighted average** of prior mean and sensory observation: `(Π_prior · μ_prior + Π_obs · o) / (Π_prior + Π_obs)`. Whichever side has higher precision (`1/σ²`) pulls the updated belief toward itself!',
    teachingTakeaway:
      'Posterior = precision-weighted tug-of-war: high sensory precision pulls beliefs toward data; high prior precision resists data.',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Formula',
        whyTempting: 'None.',
        refutation: 'Vague priors (`low Π_prior`) yield immediately to crisp evidence (`high Π_obs`).',
      },
      2: {
        trapName: 'Arithmetic Error',
        whyTempting: 'None.',
        refutation: 'Weighted averages remain bounded between prior and observation.',
      },
      3: {
        trapName: 'Dark Room Gag',
        whyTempting: 'None.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'c4e-q251',
    number: 251,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Clark’s "Surfing Uncertainty" Metaphor Explained',
    sourceAnchor: 'Andy Clark, Surfing Uncertainty (Oxford UP, 2016)',
    stem: 'Why did Andy Clark title his 2016 book ***Surfing Uncertainty***?',
    options: [
      'Because he believes oceans are conscious minds.',
      'Because biological brains do not eliminate uncertainty into rigid static certainty—they **continuously ride dynamic precision estimates** (`expected uncertainty and volatility`), balancing top-down priors and bottom-up errors fluidly across action loops.',
      'Because he argues surfers lack top-down predictions.',
      'Because predictive brains use zero probabilities.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A surfboarder never freezes an ocean wave into concrete—they balance continuously against shifting slopes! Likewise, predictive brains encode *uncertainty itself* (variance/precision) at every hierarchical level to steer action gracefully through noisy, changing worlds.',
    teachingTakeaway:
      'Brains don’t abolish uncertainty; by tracking precision (`1/σ²`), they *surf* uncertainty dynamically in real time.',
    distractorAnalysis: {
      0: {
        trapName: 'Panpsychist Nonsense',
        whyTempting: 'None.',
        refutation: 'Metaphor for navigating probabilistic environments.',
      },
      2: {
        trapName: 'Inverted Metaphor',
        whyTempting: 'None.',
        refutation: 'Skilled surfing exemplifies continuous predictive sensorimotor anticipation.',
      },
      3: {
        trapName: 'Direct Contradiction',
        whyTempting: 'None.',
        refutation: 'Probabilistic generative models are the book’s heart.',
      },
    },
  },
  {
    id: 'c4e-q252',
    number: 252,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Colombo & Wright’s Critique of FEP Grand Unification',
    sourceAnchor: 'Matteo Colombo & Cory Wright, "First Principles in the Life Sciences: The Free-Energy Principle" (Synthese, 2021)',
    stem: 'What philosophical critique did Matteo Colombo and Cory Wright (2021) aim at Karl Friston’s claim that the Free Energy Principle is a **single grand unified theory of all life and mind**?',
    options: [
      'They proved calculus does not work on biological neurons.',
      'They argued FEP oscillates ambiguously between an **unfalsifiable tautological framework** (reading any surviving system *as-if* minimizing `F`) and **specific testable neuro-models** (which actually gain explanatory traction only from auxiliary empirical details outside FEP itself!).',
      'They claimed Friston stole FEP directly from Rodney Brooks’ 1986 insects.',
      'They defended Cartesian pineal dualism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Colombo & Wright’s philosophy-of-science audit highlights the *unification tradeoff*: a first-principles variational formula (`F`) stays universally true across diverse creatures *precisely by remaining abstract*—meaning concrete explanatory work in vision, autism, or motor control always requires local anatomical and evolutionary assumptions beyond FEP alone.',
    teachingTakeaway:
      'Grand unifying principles trade concrete local detail for abstraction—specific PP empirical successes rely on auxiliary neurobiological constraints.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Denial',
        whyTempting: 'None.',
        refutation: 'Calculus models neurodynamics routinely.',
      },
      2: {
        trapName: 'Historical Fabrication',
        whyTempting: 'None.',
        refutation: 'FEP draws on Helmholtz, Feynman variational calculus, and Hinton/Dayan Helmholtz machines.',
      },
      3: {
        trapName: 'Non-Sequitur',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'c4e-q253',
    number: 253,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Hinton & Dayan’s Helmholtz Machine Ancestor',
    sourceAnchor: 'Geoffrey Hinton, Peter Dayan, Brendan Frey & Radford Neal (Science, 1995)',
    stem: 'What direct machine-learning ancestor from 1995 helped bridge Helmholtzian perception and Friston’s variational free energy?',
    options: [
      'Brooks’ analog sonar bug.',
      'Hinton and Dayan’s **Helmholtz Machine** (wake–sleep algorithm), which trained paired bottom-up recognition and top-down generative weights by minimizing variational free energy.',
      'Searle’s Chinese Room lookup rulebook.',
      'Putnam’s Twin Earth water molecule.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Often forgotten in philosophy syllabi! In 1995, Dayan, Hinton, Neal & Zemel published *"The Helmholtz Machine"* introducing variational free energy optimization to train hierarchical generative neural networks—providing the exact computational bridge Karl Friston adapted to cortical neuroscience in the 2000s!',
    teachingTakeaway:
      'Helmholtz (1867) → Dayan & Hinton’s *Helmholtz Machine* (1995) → Rao & Ballard (1999) → Friston’s FEP (2005–2010).',
    distractorAnalysis: {
      0: {
        trapName: 'Robotics Misattribution',
        whyTempting: 'Subfield 1.',
        refutation: 'Brooks opposed generative models.',
      },
      2: {
        trapName: 'Philosophy of AI Foil',
        whyTempting: '1980 paper.',
        refutation: 'Chinese Room critiques strong AI without variational inference.',
      },
      3: {
        trapName: 'Subfield 2 Foil',
        whyTempting: 'Externalism.',
        refutation: 'Unrelated to generative free energy.',
      },
    },
  },
  {
    id: 'c4e-q254',
    number: 254,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Hyperpriors vs. Empirical Learned Priors',
    sourceAnchor: 'Andy Clark (2016); Karl Friston (2010); Jakob Hohwy (2013)',
    stem: 'In hierarchical generative models, how does a **hyperprior** (such as "light comes from above," "one solid object occupies one spot," or "blood oxygen stays ~98%") differ from a fleeting **empirical contextual prior** ("this café usually plays jazz")?',
    options: [
      'Hyperpriors are stored outside the skull on cardboard; contextual priors are genetic.',
      '**Hyperpriors** sit high or deep in the generative hierarchy—often phylogenetically/developmentally entrenched with ultra-high precision governing *classes of hypotheses*—whereas **contextual empirical priors** update rapidly across specific situations.',
      'Hyperpriors have zero precision and vanish every minute.',
      'Contextual priors cannot be revised by sensory prediction error.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of hierarchy as nested timescales: bottom layers track millisecond edge shifts; intermediate contextual priors track "what happens in this room today"; deep **hyperpriors** encode fundamental physics/homeostasis ("faces are convex," "body temperature ≈ 37°C," "one object per place") resistant to momentary noise.',
    teachingTakeaway:
      'Hierarchy encodes nested timescales: fast sensory updates below, slow deeply entrenched *hyperpriors* above.',
    distractorAnalysis: {
      0: {
        trapName: 'Subfield Confusion',
        whyTempting: 'External props.',
        refutation: 'Both sit inside hierarchical generative parameters (often innate/early-entrenched vs. contextually learned).',
      },
      2: {
        trapName: 'Precision Reversal',
        whyTempting: 'None.',
        refutation: 'Hyperpriors carry *very high* precision, explaining stubborn illusions and homeostatic stability.',
      },
      3: {
        trapName: 'Rigidity Swap',
        whyTempting: 'None.',
        refutation: 'Contextual priors update flexibly as rooms and environments change.',
      },
    },
  },
  {
    id: 'c4e-q255',
    number: 255,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Why PP Explains Visual Illusions AND Veridical Perception Together',
    sourceAnchor: 'Andy Clark (2013, 2016); Jakob Hohwy (2013)',
    stem: 'Why do Predictive Processing theorists treat visual illusions (like the **Adelson Checker-Shadow Illusion** or **Hollow-Mask Illusion**) not as sloppy hardware bugs, but as *optimal Bayesian inference*?',
    options: [
      'Because illusory perceptions always earn cash rewards.',
      'Because in a world filled with noisy lighting and shadows, **weighting strong ecological priors** (e.g., cast shadows dim luminance without darkening paint; faces are convex) maximizes accuracy across 99.9% of natural scenes—failing predictably only on rare laboratory edge cases!',
      'Because Bayesian math guarantees 0% error in artificial tricks.',
      'Because illusions bypass retinal rods completely.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In the Checker-Shadow Illusion, square A and square B emit identical photon intensity—yet square B looks bright white because the visual model infers a green cylinder’s *cast shadow*! In natural life, inferring surface reflectance by discounting cast shadows is overwhelmingly adaptive and Bayes-optimal.',
    teachingTakeaway:
      'Illusions aren’t broken hardware—they are *Bayes-optimal ecological priors* meeting tricked laboratory stimuli.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Perfection Myth',
        whyTempting: 'Bayes-optimal sounds infallible.',
        refutation: 'Optimal statistical priors intentionally trade occasional artificial-trick errors for huge natural-world accuracy.',
      },
      3: {
        trapName: 'Optics Falsehood',
        whyTempting: 'None.',
        refutation: 'Photons hit retinal photoreceptors normally.',
      },
    },
  },
  {
    id: 'c4e-q256',
    number: 256,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Hohwy’s "Fragile Epistemic Seclusion" vs. Skepticism',
    sourceAnchor: 'Jakob Hohwy, The Predictive Mind (2013), Ch. 11; "The Self-Evidencing Brain" (2016)',
    stem: 'When Jakob Hohwy concedes his Markov-blanket view implies **neurocentric cranial seclusion**, how does he address the classic **Brain-in-a-Vat (BIV)** skepticism worry?',
    options: [
      'He admits we can prove with 100% Cartesian deductive certainty we are not brains in vats.',
      'He accepts that strict deductive refutation of BIV skepticism fails behind the blanket, yet argues our real-world causal hypotheses earn **far superior model evidence (`Complexity − Accuracy`)** over an ad-hoc evil-scientist vat hypothesis lacking simple generative unity.',
      'He declares we *are* literally brains in vats.',
      'He adopts Gibson’s direct perception to dissolve the blanket.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice Hohwy’s philosophical honesty! Accepting a skull-bound Markov blanket *does* reopen Cartesian epistemological distance—no direct non-inferential contact refutes a perfect vat. Instead, Hohwy uses *Bayesian model comparison* (`Accuracy − Complexity`): a real 3D physical world explains rich multisensory regularities far more parsimoniously than a contrived vat simulator!',
    teachingTakeaway:
      'Hohwy answers Brain-in-a-Vat skepticism not by breaking the skull blanket, but via Bayesian *Complexity − Accuracy* parsimony.',
    distractorAnalysis: {
      0: {
        trapName: 'Cartesian Infallibility',
        whyTempting: 'Descartes used God to escape doubt.',
        refutation: 'Hohwy explicitly rejects infallibilism; inference behind a Markov blanket is always *fallible abduction*.',
      },
      2: {
        trapName: 'Skeptical Surrender',
        whyTempting: 'None.',
        refutation: 'Hohwy defends realism about external causes via best-explanation Bayesian inference.',
      },
      3: {
        trapName: 'Camp Flip',
        whyTempting: 'None.',
        refutation: 'Bruineberg & Kiverstein take the Gibsonian route; Hohwy rejects it.',
      },
    },
  },
  {
    id: 'c4e-q257',
    number: 257,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Clark’s "Extended Predictive Processing" on Otto’s Notebook',
    sourceAnchor: 'Andy Clark (2015, 2017, "Busting Out")',
    stem: 'How does Andy Clark re-describe **Otto consulting his notebook** inside the language of **Predictive Processing and Active Inference**?',
    options: [
      'As violating the Free Energy Principle.',
      'As an **extended epistemic action loop** minimizing Expected Free Energy: rather than paying huge internal neural complexity costs (`D_KL`) to repair failing memory, Otto’s predictive brain assigns *high precision* to flipping open his external notebook to squash uncertainty cheaply!',
      'As proving Otto’s notebook is conscious.',
      'As strictly identical to Hohwy’s cranial seclusion.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Look how seamlessly Clark unites all three subfields of Suite 05: under `F = Complexity − Accuracy` and `G(π)`, recruiting a reliable physical notebook is an *optimal low-complexity active-inference policy* that lowers uncertainty faster and cheaper than bloated internal biological storage!',
    teachingTakeaway:
      'Predictive Processing *explains* Extended Mind: low-complexity active inference recruits high-precision external loops like Otto’s notebook.',
    distractorAnalysis: {
      0: {
        trapName: 'Incompatible Myths',
        whyTempting: 'Hohwy pits FEP against HEC.',
        refutation: 'Clark explicitly argues FEP *naturally encourages* extended cognitive scaffolding.',
      },
      2: {
        trapName: 'Extended Consciousness Drift',
        whyTempting: 'None.',
        refutation: 'Clark keeps phenomenal consciousness brainbound while extending predictive belief/foraging loops.',
      },
      3: {
        trapName: 'Foil Collapse',
        whyTempting: 'None.',
        refutation: '"Busting Out" (2017) was literally written *against* Hohwy’s cranial seclusion.',
      },
    },
  },
  {
    id: 'c4e-q258',
    number: 258,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Motor Agency (Parkinsonian Akinesia)',
    sourceAnchor: 'Karl Friston (2010); Adams, Shipp & Friston (2013)',
    stem: 'Why can severe **striatal dopamine depletion** (as in Parkinson’s disease) produce **akinesia** (extreme difficulty initiating voluntary movement) under Active Inference?',
    options: [
      'Because dopamine directly contracts skeletal biceps muscle fibers.',
      'Because dopamine depletion **collapses policy precision (`γ`) and disrupts motor sensory attenuation**—leaving current sensory error ("my limbs are stationary") over-weighted so proprioceptive movement predictions get revised away instead of driving spinal reflexes!',
      'Because Parkinson’s destroys primary visual V1 cortex.',
      'Because patients consciously decide to enter a dark room.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Remember the two-step recipe for moving an arm in Active Inference: (1) assign confident precision to a movement policy/proprioceptive prediction, and (2) *attenuate* current stationary proprioceptive error! When low dopamine stalls that precision shift, current stillness wins the Bayesian tug-of-war—yielding freezing/akinesia.',
    teachingTakeaway:
      'Fail to boost motor policy precision / attenuate stationary error → current stillness out-votes movement → Parkinsonian freezing.',
    distractorAnalysis: {
      0: {
        trapName: 'Peripheral Neuromuscular Error',
        whyTempting: 'Movement disorder.',
        refutation: 'Acetylcholine—not dopamine—drives the peripheral neuromuscular junction.',
      },
      2: {
        trapName: 'Anatomical Mistake',
        whyTempting: 'None.',
        refutation: 'Parkinson’s targets substantia nigra dopaminergic projections to striatum.',
      },
      3: {
        trapName: 'Dark Room Gag',
        whyTempting: 'None.',
        refutation: 'Unrelated.',
      },
    },
  },
  {
    id: 'c4e-q259',
    number: 259,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Functional Neurological Disorders (FND) in Computational Psychiatry',
    sourceAnchor: 'Mark J. Edwards, Rick A. Adams, Harriet Brown, Isabel Pareés & Karl J. Friston (Brain, 2012)',
    stem: 'How did Edwards, Adams, Brown, Pareés, and Friston (2012) explain **Functional Neurological (Motor/Sensory) Disorders** (e.g., genuine disabling limb weakness or tremor despite structurally intact corticospinal tracts) using Predictive Processing?',
    options: [
      'By dismissing patients as conscious malingerers faking symptoms.',
      'As **abnormally high-precision intermediate/prior beliefs** (often triggered by illness, injury, or intense somatic attention) overriding normal voluntary motor predictions and bottom-up sensory evidence—producing real, involuntary symptoms without structural nerve lesions!',
      'As caused strictly by broken skeletal bones.',
      'As resulting from zero top-down cortical priors.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Edwards et al.’s landmark *Brain* paper transformed neurology’s understanding of FND (formerly "conversion disorder"): rogue abnormal symptom priors receive excessive *precision* via misdirected bodily attention, hijacking motor/sensory inference genuinely and involuntarily—explaining why distraction temporarily normalizes symptoms!',
    teachingTakeaway:
      'FND = high-precision abnormal somatic prior hijacking inference without structural nerve damage (neither structural lesion nor fake malingering).',
    distractorAnalysis: {
      0: {
        trapName: 'Outdated Stigma',
        whyTempting: 'No lesion on MRI.',
        refutation: 'Predictive coding models show precisely how involuntary perceptual/motor priors create real disabling symptoms.',
      },
      2: {
        trapName: 'Orthopedic Error',
        whyTempting: 'None.',
        refutation: 'Bones and peripheral nerves are intact in FND.',
      },
      3: {
        trapName: 'Direction Reversal',
        whyTempting: 'None.',
        refutation: 'FND stems from *excessive* precision on abnormal intermediate priors, not zero priors.',
      },
    },
  },
  {
    id: 'c4e-q260',
    number: 260,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Prediction Error & Learning (Rescorla–Wagner Link)',
    sourceAnchor: 'Rescorla & Wagner (1972); Friston (2005, 2010); Fletcher & Frith (2009)',
    stem: 'How does **Predictive Processing** generalize the classic **Rescorla–Wagner** associative learning rule (`ΔV = α · (λ − V)`)?',
    options: [
      'It replaces all learning with fixed innate reflexes.',
      'Both treat learning as **error-driven updating** (`actual − predicted`, scaled by learning rate/precision gain), with PP expanding single-trial scalar reward prediction error into a **multi-level hierarchical sensory, motor, and conceptual generative architecture**.',
      'Rescorla–Wagner only works in human language while PP only works in rats.',
      'PP forbids updating weights when expectations fail.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the deep mathematical continuity: Rescorla–Wagner’s `(λ − V)` *is* a prediction error, and `α` *is* precision/learning-rate gain! Predictive Processing scales that insight vertically across entire sensory, motor, interoceptive, and social cortical hierarchies.',
    teachingTakeaway:
      'Rescorla–Wagner’s surprise-driven associative learning lives inside hierarchical PP as precision-weighted prediction error updating.',
    distractorAnalysis: {
      0: {
        trapName: 'Nativist Reversal',
        whyTempting: 'Priors.',
        refutation: 'PP is a relentless empirical learning and adaptation machine.',
      },
      2: {
        trapName: 'Species Swap',
        whyTempting: 'None.',
        refutation: 'Both apply across mammalian associative learning and human perception.',
      },
      3: {
        trapName: 'Direct Contradiction',
        whyTempting: 'None.',
        refutation: 'Unexplained prediction error is the exact engine driving synaptic plasticity in PP.',
      },
    },
  },
  {
    id: 'c4e-q261',
    number: 261,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Delusions vs. Two-Factor Theory (Coltheart)',
    sourceAnchor: 'Fletcher & Frith (2009); Coltheart, Menzies & Sutton (2010); Corlett (2019)',
    stem: 'How does **Hierarchical Predictive Processing** (Fletcher & Frith 2009) challenge Max Coltheart’s classical **Two-Factor Theory** of monothematic delusions (like Capgras delusion)?',
    options: [
      'PP denies Capgras delusion exists.',
      'Instead of positing two completely separate broken modules (Factor 1 broken sensory-affective skin conductance + Factor 2 broken prefrontal belief-evaluation box), PP argues a **single pervasive disruption in hierarchical precision-weighted prediction error** propagates upward from anomalous autonomic familiarity errors into rigid delusional belief explanations!',
      'PP claims Capgras patients simply forgot all names of shapes.',
      'Two-Factor Theory relies solely on Friston’s Markov blankets.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Fletcher & Frith’s influential 2009 paper argued against drawing a sharp modular split between "perception" (Factor 1) and "belief evaluation" (Factor 2): inside one unified predictive hierarchy, aberrant bottom-up prediction error naturally coerces higher belief layers into inventing bizarre explanations ("my spouse is an impostor!") to cancel chronic affective mismatch.',
    teachingTakeaway:
      'One unified precision-imbalance across hierarchy (Fletcher & Frith) vs. two separate broken modules (Coltheart’s Two-Factor Theory).',
    distractorAnalysis: {
      0: {
        trapName: 'Clinical Denial',
        whyTempting: 'None.',
        refutation: 'Capgras delusion is a centerpiece case study in computational psychiatry.',
      },
      2: {
        trapName: 'Agnosia Confusion',
        whyTempting: 'Visual recognition.',
        refutation: 'Capgras patients recognize faces visually yet lack automatic emotional familiarity.',
      },
      3: {
        trapName: 'Attribution Swap',
        whyTempting: 'None.',
        refutation: 'Coltheart’s Two-Factor Theory comes from classical modular cognitive neuropsychology, not Friston.',
      },
    },
  },
  {
    id: 'c4e-q262',
    number: 262,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Predictive Language Comprehension',
    sourceAnchor: 'Kutas & Hillyard (1980); Pickering & Garrod (2013); Clark (2016)',
    stem: 'In psycholinguistics, how does Predictive Processing interpret the classic **N400 ERP brain wave** triggered when reading *"He spread the warm bread with **socks**"* instead of *"**butter**"*?',
    options: [
      'The brain pauses completely until reading the period at the end of every sentence.',
      'Readers/listeners continuously generate **incremental top-down lexical and semantic predictions** mid-sentence; encountering *"socks"* triggers a large **semantic prediction-error spike (N400)** proportional to cloze improbability!',
      'Because "socks" contains fewer letters than "butter."',
      'Because language comprehension is strictly bottom-up and never anticipates upcoming words.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Kutas & Hillyard’s N400 amplitude scales monotonically with how *surprising/unpredictable* a word is given preceding sentence context (and *precedes* conscious post-hoc reflection!)—making incremental linguistic prediction a flagship empirical pillar of Predictive Processing.',
    teachingTakeaway:
      'N400 spike on unexpected words = real-time top-down linguistic prediction error.',
    distractorAnalysis: {
      0: {
        trapName: 'Clause-End Delay Myth',
        whyTempting: 'Classical syntax parsing.',
        refutation: 'EEG confirms incremental word-by-word prediction occurs immediately at ~300–400 ms.',
      },
      2: {
        trapName: 'Orthographic Trivia',
        whyTempting: 'Word length.',
        refutation: 'Length-matched semantic anomalies trigger massive N400s while expected long words do not.',
      },
      3: {
        trapName: 'Feedforward Dogma',
        whyTempting: 'Old modular parser view.',
        refutation: 'Pre-word EEG anticipatory shifts (e.g., *a* vs. *an* before *airplane* vs. *kite*) prove pre-stimulus prediction!',
      },
    },
  },
  {
    id: 'c4e-q263',
    number: 263,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Interoceptive Inference & Depersonalization (Seth 2013)',
    sourceAnchor: 'Anil Seth, "Interoceptive Inference, Emotion, and the Embodied Self" (TiCS, 2013)',
    stem: 'How does Anil Seth (2013) model **depersonalization/derealization** (the eerie clinical feeling that one’s own body or world feels robotic, flat, and unreal) in Predictive Processing?',
    options: [
      'As total loss of retinal color receptors.',
      'As **blunted or attenuated interoceptive prediction-error precision**—preventing visceral bodily arousal signals from informing emotional/self-presence models, stripping subjective feelings of their lived affective "realness."',
      'As excessively high peripheral pain tolerance in fingers.',
      'As proving Cartesian substance dualism empirically.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Recall *presence* in Seth’s framework arises when top-down interoceptive models match rich affective visceral prediction errors. In depersonalization (linked to dampened autonomic/insular responsiveness), blunted interoceptive precision strips experience of visceral emotional weight—making reality look mechanically flat.',
    teachingTakeaway:
      'Blunted interoceptive prediction error → loss of felt emotional presence (*depersonalization / derealization*).',
    distractorAnalysis: {
      0: {
        trapName: 'Peripheral Vision Error',
        whyTempting: 'World looks "flat/dreamlike."',
        refutation: 'Visual acuity and color discrimination stay normal; it is *affective/interoceptive presence* that drops.',
      },
      2: {
        trapName: 'Partial Symptom',
        whyTempting: 'Autonomic blunting.',
        refutation: 'Pain sensitivity isn’t the core mechanism—visceral interoceptive gain gating in insula/ACC is.',
      },
      3: {
        trapName: 'Dualist Misread',
        whyTempting: '"Detached from body" feeling.',
        refutation: 'Seth models the detachment *neurocomputationally* without immaterial souls.',
      },
    },
  },
  {
    id: 'c4e-q264',
    number: 264,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Autism: Hypo-Priors vs. HIPPEA',
    sourceAnchor: 'Elizabeth Pellicano & David Burr (TiCS, 2012) vs. Sander Van de Cruys et al. (Psychological Review, 2014)',
    stem: 'What precise computational difference separates Pellicano and Burr’s (2012) **Hypo-Priors** account of autism from Van de Cruys et al.’s (2014) **HIPPEA** account?',
    options: [
      'Pellicano & Burr propose *weak/broad top-down priors* (leading to under-smoothed raw perception), whereas HIPPEA proposes the problem is specifically **context-inflexible high precision on bottom-up prediction errors** (failing to down-weight trivial noisy fluctuations across variable contexts).',
      'HIPPEA denies autistic individuals ever notice sensory details.',
      'Hypo-Priors claims autistic brains have infinitely strong hallucinations.',
      'Both papers study exclusively canine vision.',
    ],
    correctIndex: 0,
    correctExplanation:
      'Pellicano & Burr (2012) famously noticed reduced susceptibility to optical illusions and superior embedded-figure detection in autism, proposing flattened *priors*. Van de Cruys et al. (2014) refined this: autistic learners actually acquire strong rigid routines (*priors*) in stable domains! What’s altered is **inflexibly high sensory error precision** failing to ignore irrelevant contextual jitter.',
    teachingTakeaway:
      'Pellicano & Burr = weak/flat priors; Van de Cruys HIPPEA = *inflexibly high* precision on prediction errors.',
    distractorAnalysis: {
      1: {
        trapName: 'Exact Reversal',
        whyTempting: 'None.',
        refutation: 'Both theories explicitly explain *enhanced* local perceptual detail!',
      },
      2: {
        trapName: 'Direction Swap',
        whyTempting: 'None.',
        refutation: '*Hypo-* means under-weighted/broad priors, the opposite of hyper-strong prior hallucinations.',
      },
      3: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Human autism spectrum research.',
      },
    },
  },
  {
    id: 'c4e-q265',
    number: 265,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Dreaming / REM Sleep',
    sourceAnchor: 'J. Allan Hobson & Karl J. Friston, "Waking and Dreaming Consciousness" (Progress in Neurobiology, 2012)',
    stem: 'How do Hobson and Friston (2012) explain why **REM dreams** feel vividly immersive and bizarrely coherent in the moment while totally disconnected from external reality?',
    options: [
      'Because sensory prediction errors flood cortex at maximum precision during REM sleep.',
      'During REM sleep, ascending external sensory error gain is **shut down / gated off** while brainstem aminergic/cholinergic shifts let the **internal generative model run offline**—spinning coherent top-down hypotheses across spontaneous PGO noise without reality-checking constraints (*reducing complexity* via synaptic pruning!).',
      'Because sleeping brains have zero top-down connections.',
      'Because REM sleep deletes all prior expectations permanently.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of REM dreaming as **"uncontrolled hallucination"** (free-running generative simulation)! Cutting off external bottom-up error correction while retaining intact hierarchical priors explains why dreams weave bizarre spontaneous fragments into vivid scenes—while sleep offline optimization trims redundant model complexity (`D_KL`)!',
    teachingTakeaway:
      'REM dreaming = generative model running offline with external error-checkers turned down, pruning model complexity overnight.',
    distractorAnalysis: {
      0: {
        trapName: 'Waking/Sleep Swap',
        whyTempting: 'None.',
        refutation: 'External sensory gating *blocks* waking environmental error correction during REM.',
      },
      2: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'None.',
        refutation: 'Top-down generative projections drive dream imagery.',
      },
      3: {
        trapName: 'Amnesia Myth',
        whyTempting: 'Complexity reduction.',
        refutation: 'Sleep optimizes *synaptic efficiency/generalization* while consolidating essential memories.',
      },
    },
  },
  {
    id: 'c4e-q266',
    number: 266,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing vs. Classical Reinforcement Learning on Curiosity',
    sourceAnchor: 'Friston et al. (2015, "Active Inference and Epistemic Value"); Schmidhuber (2010)',
    stem: 'Why does an Active Inference agent minimizing **Expected Free Energy (`G(π)`)** naturally open a closed mystery box *before* choosing a path, even with zero immediate food inside?',
    options: [
      'Because opening boxes always costs zero physical energy.',
      'Because `G(π)` includes an **Epistemic Value (Information Gain)** term—resolving uncertainty about hidden states (`q(s|o,π)` vs. `q(s|π)`) lowers expected future free energy so subsequent pragmatic choices succeed reliably.',
      'Because Active Inference agents ignore food rewards completely.',
      'Because boxes emit ultraviolet attractants.',
    ],
    correctIndex: 1,
    correctExplanation:
      'In Friston et al.’s classic T-maze simulation, a rat first visits an unrewarded *cue arm* (epistemic foraging) to discover which side holds food, before turning straight to the rewarded arm—emerging purely from minimizing `G(π)` without any hand-coded "curiosity bonus"!',
    teachingTakeaway:
      'In the T-maze, checking the hint cue first reduces state uncertainty (`Epistemic Value`) so pragmatic food-seeking succeeds.',
    distractorAnalysis: {
      0: {
        trapName: 'Zero-Cost Myth',
        whyTempting: 'None.',
        refutation: 'Opening boxes costs time/steps—worth paying precisely because *information gain* lowers `G(π)`.',
      },
      2: {
        trapName: 'Pragmatic Erasure',
        whyTempting: 'None.',
        refutation: 'Once uncertainty drops, *pragmatic preference value* immediately guides the agent to the food.',
      },
      3: {
        trapName: 'Animal Sensation Distractor',
        whyTempting: 'Honeybee UV.',
        refutation: 'Unrelated to informational epistemic foraging.',
      },
    },
  },
  {
    id: 'c4e-q267',
    number: 267,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Kullback–Leibler Divergence (`D_KL`) Role in Variational Free Energy',
    sourceAnchor: 'Karl Friston (2010); Parr, Pezzulo & Friston (2022)',
    stem: 'In `F = D_KL[q(s) || p(s|o)] − ln P(o)`, why does `D_KL` guarantee `F` is *always* a valid upper bound on surprisal (`−ln P(o)`)?',
    options: [
      'Because `D_KL` is always strictly negative.',
      'Because by **Gibbs’ Inequality**, Kullback–Leibler divergence `D_KL[q || p]` is **always non-negative (`≥ 0`)**, equaling zero *if and only if* the approximate recognition density `q(s)` matches the exact Bayesian posterior `p(s|o)`!',
      'Because `ln P(o)` is always equal to zero.',
      'Because `D_KL` measures Euclidean meters between neurons.',
    ],
    correctIndex: 1,
    correctExplanation:
      'That simple non-negativity (`D_KL ≥ 0`) is the mathematical magic trick powering *all* Variational Bayes and FEP: since `F = (something ≥ 0) + surprisal`, pushing `F` downward simultaneously squeezes `q(s)` closer to exact Bayes *and* keeps true surprisal bounded below `F`!',
    teachingTakeaway:
      '`D_KL ≥ 0` guarantees `F ≥ Surprisal` always—making `F` a computable ceiling for intractable exact Bayesian inference.',
    distractorAnalysis: {
      0: {
        trapName: 'Sign Error',
        whyTempting: 'Negative log-likelihood appears.',
        refutation: 'KL divergence is always `≥ 0` (unlike surprisal or ELBO signs).',
      },
      2: {
        trapName: 'Probability Trivialization',
        whyTempting: 'If `P(o) = 1`, `ln 1 = 0`.',
        refutation: 'Observations vary probabilistically (`0 < P(o) < 1`), so `−ln P(o) > 0`.',
      },
      3: {
        trapName: 'Geometric Literalism',
        whyTempting: 'KL is called a statistical "distance" loosely.',
        refutation: 'KL is an asymmetric information-theoretic divergence in nats/bits, not spatial meters.',
      },
    },
  },
  {
    id: 'c4e-q268',
    number: 268,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Why Exact Bayesian Inference `p(s|o)` Is Intractable (Motivating `q(s)`)',
    sourceAnchor: 'Friston (2010); Parr, Pezzulo & Friston (2022), Ch. 2',
    stem: 'Why cannot biological brains simply compute the exact Bayesian posterior `p(s|o) = P(o|s)P(s) / P(o)` directly without introducing Variational Free Energy (`q(s)`)?',
    options: [
      'Because Bayes’ theorem was proven mathematically inconsistent in 1990.',
      'Because computing the marginal evidence denominator `P(o) = ∫ P(o, s) ds` requires integrating across **exponentially vast, high-dimensional hidden world causes `s`**—which is computationally intractable in real time, whereas optimizing `F` with tractable approximate `q(s)` avoids evaluating `P(o)` directly!',
      'Because brains can only add integers up to 10.',
      'Because `P(o)` equals infinity for all real objects.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice how `F = D_KL[q(s) || p(s)] − E_q[ln P(o|s)]` *completely eliminates the intractable denominator `P(o)`*! Evaluating `P(o, s)` and `q(s)` uses only local generative model quantities, turning an impossible global integral into local neural gradient descent!',
    teachingTakeaway:
      'Exact Bayes chokes on the global normalizing integral `P(o)`; Variational Free Energy trades exactness for *local computability*.',
    distractorAnalysis: {
      0: {
        trapName: 'Mathematical Falsehood',
        whyTempting: 'None.',
        refutation: 'Bayes’ theorem is a rock-solid theorem of Kolmogorov probability.',
      },
      2: {
        trapName: 'Absurd Restriction',
        whyTempting: 'None.',
        refutation: 'Nonsense.',
      },
      3: {
        trapName: 'Probability Violation',
        whyTempting: 'None.',
        refutation: 'Probabilities always satisfy `0 ≤ P(o) ≤ 1` (so `−ln P(o) ≥ 0`).',
      },
    },
  },
  {
    id: 'c4e-q269',
    number: 269,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Conditional Independence in a Markov Blanket',
    sourceAnchor: 'Judea Pearl (1988); Friston (2013); Hohwy (2016)',
    stem: 'In `P(μ | s, a, η) = P(μ | s, a)`, what does the Markov blanket `(s, a)` mathematically guarantee about internal states (`μ`) and external states (`η`)?',
    options: [
      'That external states `η` have zero physical existence.',
      'That **once sensory (`s`) and active (`a`) blanket states are known/fixed**, learning the external state `η` adds *zero extra statistical information* about the internal state `μ` (*synchronic conditional independence*).',
      'That internal brain states directly alter stars instantaneously without passing through sensory/active states.',
      'That human skin is mathematically impenetrable to light.',
    ],
    correctIndex: 1,
    correctExplanation:
      'That equation is literally the definition of Pearl’s Markov blanket! Notice what it does *and doesn’t* say: it says statistical dependence between `η` and `μ` is *mediated strictly through* `(s, a)`, NOT that the external world vanishes or stops causing sensory states over time.',
    teachingTakeaway:
      'Fix the blanket `(s, a)` → external `η` gives zero extra info about internal `μ`. All cross-border traffic routes through `(s, a)`.',
    distractorAnalysis: {
      0: {
        trapName: 'Idealism Error',
        whyTempting: 'Screen-off.',
        refutation: 'Conditional independence presupposes distinct external states `η` exist and drive sensory states `s`!',
      },
      2: {
        trapName: 'Direct Action-at-a-Distance',
        whyTempting: 'None.',
        refutation: 'All causal flow routes *through* active states `a → η` and sensory states `η → s`.',
      },
      3: {
        trapName: 'Optics Literalism',
        whyTempting: 'None.',
        refutation: 'Retinal photoreceptors *are* part of the sensory blanket `s` receiving light!',
      },
    },
  },
  {
    id: 'c4e-q270',
    number: 270,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Sensory vs. Active States Partition Inside the Blanket',
    sourceAnchor: 'Karl Friston (2013, 2019); Parr, Pezzulo & Friston (2022)',
    stem: 'Inside a Fristonian **Markov blanket (`B = {s, a}`)**, what asymmetric causal direction separates **sensory states (`s`)** from **active states (`a`)**?',
    options: [
      'Sensory states are controlled directly by internal states; active states ignore internal states completely.',
      '**Sensory states (`s`)** are influenced directly by *external* states (`η → s → μ`) and feed internal states without being directly caused by internal states; **active states (`a`)** are influenced by *internal* states (`μ → a → η`) and act back on external states without being directly caused by external states.',
      'Both sensory and active states sit strictly inside Otto’s notebook.',
      'There is no directional distinction inside a Friston blanket.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of the classic 4-node perception–action loop: External `η` drives Sensory `s` → Internal `μ` → Active `a` → External `η`! That asymmetric coupling turns a generic undirected Pearl blanket into an *autonomous perception–action agent*.',
    teachingTakeaway:
      'World → Sensory → Internal → Active → World: asymmetric flow distinguishes living active blankets from passive walls.',
    distractorAnalysis: {
      0: {
        trapName: 'Exact Reversal',
        whyTempting: 'Swaps `s` and `a`.',
        refutation: 'Internal states drive *active* effectors (`a`), while external causes drive *sensory* receptors (`s`).',
      },
      2: {
        trapName: 'Subfield Mix-Up',
        whyTempting: 'Otto.',
        refutation: 'Blankets apply across biological cells, brains, and coupled systems.',
      },
      3: {
        trapName: 'Flattening Error',
        whyTempting: 'Pearl’s generic DAG blankets don’t require `s` vs. `a`.',
        refutation: 'Friston’s *agentive* Markov blanket specifically partitions `B` into incoming sensory `s` and outgoing active `a`.',
      },
    },
  },
  {
    id: 'c4e-q271',
    number: 271,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Hohwy’s "Brain Is Not Extended" Argument from Precision & Integration',
    sourceAnchor: 'Jakob Hohwy (2016, 2017)',
    stem: 'When Andy Clark objects that Markov blankets are scale-free (and can encircle Otto + notebook), how does Jakob Hohwy defend prioritizing the **nervous-system boundary** as the genuine cognitive Markov blanket?',
    options: [
      'By claiming neurons never form Markov blankets.',
      'By appealing to **long-run model cohesion and causal density**: the nervous system maintains continuous, tightly integrated, cross-modal self-evidencing stability across sleeping and changing environments, whereas notebooks are loosely coupled intermittent external causes.',
      'By abandoning Predictive Processing completely.',
      'By claiming paper blocks electromagnetic waves.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the convergence with Robert Rupert! Once Clark exposes scale-freeness, Hohwy cannot win by pure Markov-blanket geometry alone—so he shifts to *which blanket exhibits persistent, densely integrated self-evidencing across time* (echoing Rupert’s persistence criterion!).',
    teachingTakeaway:
      'When blanket math proves scale-free, Hohwy retreats to *persistence and causal density* around the biological brain.',
    distractorAnalysis: {
      0: {
        trapName: 'Self-Contradiction',
        whyTempting: 'None.',
        refutation: 'Hohwy accepts multiscale blankets while privileging the brain’s blanket.',
      },
      2: {
        trapName: 'False Surrender',
        whyTempting: 'None.',
        refutation: 'Hohwy remains PP’s foremost philosophical champion.',
      },
      3: {
        trapName: 'Physics Joke',
        whyTempting: 'None.',
        refutation: 'Nonsense.',
      },
    },
  },
  {
    id: 'c4e-q272',
    number: 272,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Bruineberg & Rietveld: Optimal Grip vs. Bayesian Truth-Seeking',
    sourceAnchor: 'Bruineberg, Kiverstein & Rietveld (2018); Merleau-Ponty (1945)',
    stem: 'In the **Skilled Intentionality Framework (SIF)**, what plays the motivational role inside the organism that Hohwy assigns to "testing scientific hypotheses"?',
    options: [
      'Writing peer-reviewed journal articles inside Broca’s area.',
      'Merleau-Ponty’s tendency toward **optimal grip**: pre-reflective affective bodily *tension/disequilibrium* when out of attunement with soliciting affordances, prompting corrective movement until tension dissipates.',
      'Pure random Brownian motion unrelated to affordances.',
      'Memorizing textbook definitions of Bayes’ theorem.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of stepping back from a painting in a gallery until it feels "just right": SIF equates free-energy gradients with felt *bodily disattunement/tension* pulling skilled movements automatically toward *optimal grip* on relevant affordances!',
    teachingTakeaway:
      'Prediction error in SIF = felt *bodily disattunement* steering skilled movement toward *optimal grip* on affordances.',
    distractorAnalysis: {
      0: {
        trapName: 'Homunculus Satire',
        whyTempting: '"Brain as scientist."',
        refutation: 'SIF’s whole slogan opposes the "brain as scientist" metaphor.',
      },
      2: {
        trapName: 'Anti-Teleology Error',
        whyTempting: 'None.',
        refutation: 'Optimal grip is normatively guided toward skilled attunement, never random Brownian drift.',
      },
      3: {
        trapName: 'Intellectualist Absurdity',
        whyTempting: 'None.',
        refutation: 'Animals achieve optimal grip without human mathematics.',
      },
    },
  },
  {
    id: 'c4e-q273',
    number: 273,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Action-Oriented "Frugal" Models',
    sourceAnchor: 'Andy Clark, Surfing Uncertainty (2016), Ch. 6–8',
    stem: 'How does Andy Clark reconcile **complex hierarchical generative models** with **Rodney Brooks’ cheap situated robotics** inside *Surfing Uncertainty*?',
    options: [
      'He admits Brooks’ robots actually used giant symbolic 3D room maps.',
      'He argues predictive brains learn **hybrid, action-oriented models** that reserve expensive deep counterfactual predictions for tricky tasks while letting fast low-level sensorimotor loops and external affordances handle routine steering (*cost-minimizing Complexity term*).',
      'He replaces all hierarchical layers with one single reflex switch.',
      'He argues complexity penalty rewards building infinite neural layers.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Because `F = Complexity − Accuracy`, a predictive brain *never* builds an expensive encyclopedic model where a cheap sensorimotor shortcut (like optical acceleration cancellation or Otto’s notepad!) achieves identical accuracy at lower complexity cost!',
    teachingTakeaway:
      'FEP’s `Complexity` penalty naturally favors Brooksian cheap shortcuts wherever online coupling suffices!',
    distractorAnalysis: {
      0: {
        trapName: 'Historical Falsehood',
        whyTempting: 'None.',
        refutation: 'Brooks eliminated central symbolic maps.',
      },
      2: {
        trapName: 'Over-Simplification',
        whyTempting: 'Brooks’ layers.',
        refutation: 'Clark preserves deep hierarchical models specifically for flexible precision gating and *representation-hungry* planning.',
      },
      3: {
        trapName: 'Sign Error',
        whyTempting: 'None.',
        refutation: 'Minimizing `F = +Complexity − Accuracy` *penalizes* excess complexity.',
      },
    },
  },
  {
    id: 'c4e-q274',
    number: 274,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Why You Can’t Tickle Yourself vs. Schizophrenia Passivity',
    sourceAnchor: 'Blakemore et al. (2000); Fletcher & Frith (2009); Brown et al. (2013)',
    stem: 'Remarkably, some patients experiencing **acute schizophrenic passivity symptoms** (feeling their own thoughts or limbs are controlled by an outside force) *can* successfully **tickle themselves**! Why does Active Inference predict this?',
    options: [
      'Because their skin grows extra tickle receptors during psychosis.',
      'Because impaired **sensory attenuation** (`failure to turn down somatosensory error precision during self-initiated action`) leaves self-produced touch unattenuated and surprising—making *own movement feel externally caused and ticklish*!',
      'Because they possess superhuman visual acuity.',
      'Because they secretly use another person’s hand.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Blakemore et al. (2000) discovered empirically that passivity-symptom schizophrenia patients rate self-tickling as intense as being tickled by a stranger! Active Inference explains both phenomena seamlessly: failing to attenuate self-predicted sensory precision leaves self-generated sensations raw, surprising, and *felt as alien*!',
    teachingTakeaway:
      'Broken self-predicted sensory attenuation explains *both* self-tickling *and* alien-control agency delusions in one mechanism!',
    distractorAnalysis: {
      0: {
        trapName: 'Peripheral Skin Myth',
        whyTempting: 'None.',
        refutation: 'Peripheral cutaneous receptors are completely normal.',
      },
      2: {
        trapName: 'Unrelated Sense',
        whyTempting: 'None.',
        refutation: 'Tickling is somatosensory-motor corollary precision, not visual acuity.',
      },
      3: {
        trapName: 'Experimental Denial',
        whyTempting: 'None.',
        refutation: 'Tested with the patient’s own hand.',
      },
    },
  },
  {
    id: 'c4e-q275',
    number: 275,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Keller & Mrsic-Flogel: Cortical Layer 2/3 Error Neurons Empirically',
    sourceAnchor: 'Georg B. Keller & Thomas D. Mrsic-Flogel, "Predictive Processing: A Canonical Cortical Computation" (Neuron, 2018)',
    stem: 'What landmark two-photon calcium-imaging evidence in mice visual cortex did Georg Keller and colleagues report supporting **explicit cortical prediction-error neurons**?',
    options: [
      'V1 layer 2/3 neurons fired identically whether visual flow matched or violated locomotion.',
      'Specific **layer 2/3 excitatory neurons** in V1 remained largely silent during normal coupled running-and-visual-flow—yet **fired strong bursts specifically during visuomotor mismatch** (when running speed abruptly stopped matching optic flow), matching **negative/positive prediction-error units**!',
      'Layer 2/3 neurons fired only during deep coma.',
      'Mice lacked visual cortex V1 altogether.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Keller et al. (2012, 2018) gave Predictive Coding dramatic single-cell biological validation: mice running on a spherical treadmill in VR showed dedicated *mismatch* neurons in layer 2/3 bursting exclusively when actual visual flow violated motor-predicted optic flow—just as Bastos/Rao–Ballard predicted!',
    teachingTakeaway:
      'Mouse VR mismatch neurons in V1 Layer 2/3 provide direct cellular evidence for cortical prediction-error circuits.',
    distractorAnalysis: {
      0: {
        trapName: 'Null-Result Error',
        whyTempting: 'Skepticism.',
        refutation: 'Mismatch neurons showed striking selective bursts specifically to violated visuomotor expectations.',
      },
      2: {
        trapName: 'State Nonsense',
        whyTempting: 'None.',
        refutation: 'Recorded during active awake locomotion.',
      },
      3: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'None.',
        refutation: 'Rodents have well-characterized V1.',
      },
    },
  },
  {
    id: 'c4e-q276',
    number: 276,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: '2023–2026 Frontier: Dendritic Predictive Coding vs. Explicit Error Neurons',
    sourceAnchor: 'Sacramento et al. (2018); Walsh et al. (2020); Mikulasch et al. (2023)',
    stem: 'Why are contemporary computational neuroscientists (2020–2026) actively testing **dendritic predictive coding** models alongside classical separate "error-neuron" circuits?',
    options: [
      'Because biological neurons lack dendrites completely.',
      'Because finding universally clean 1:1 separate "prediction neurons" and "error neurons" across every cortical area has proven mixed (Walsh et al. 2020), whereas **multi-compartment pyramidal neurons** can compute prediction–input errors *locally across apical (top-down) vs. basal (bottom-up) dendritic compartments* of the same cell!',
      'Because dendritic models eliminate all top-down cortical feedback.',
      'Because apical dendrites grow outside the skull into notebooks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A cutting-edge 2020s neuroscience refinement! Walsh et al. (2020) audited empirical evidence for classical Rao–Ballard dedicated error neurons and found mixed support across areas—pushing researchers (Sacramento, Richards, Mikulasch et al. 2023) toward **dendritic compartment predictive coding**, matching Layer 1 apical feedback directly onto single pyramidal neurons!',
    teachingTakeaway:
      'If separate error vs. prediction cells prove sparse in some areas, *apical vs. basal dendrites* inside single pyramidal neurons can compute errors locally!',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Falsehood',
        whyTempting: 'None.',
        refutation: 'Pyramidal neurons famously feature rich apical and basal dendritic trees.',
      },
      2: {
        trapName: 'Direction Reversal',
        whyTempting: 'None.',
        refutation: 'Apical dendritic tufts in Layer 1 specifically receive *top-down feedback*!',
      },
      3: {
        trapName: 'Absurd Joke',
        whyTempting: 'None.',
        refutation: 'Nonsense.',
      },
    },
  },
  {
    id: 'c4e-q277',
    number: 277,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Active Inference on Habitual vs. Reflective Action',
    sourceAnchor: 'Parr, Pezzulo & Friston, Active Inference (2022), Ch. 5–7',
    stem: 'In Active Inference models of habitual behavior (e.g., reaching automatically for your light switch in a familiar bedroom even after switching to a new lamp), how do **habits (`E`)** interact with **Expected Free Energy (`G`)**?',
    options: [
      'Habits never exist in Active Inference.',
      'A learned **empirical policy prior (`E`)** encodes fast stimulus–action habits that bypass expensive deep `G(π)` tree-search whenever contextual uncertainty is low—yielding automatic slips until strong sensory error re-engages deliberative `G(π)` planning!',
      'Habits increase computational search exponentially.',
      'Habits operate strictly via Otto’s paper diary.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Parr, Pezzulo & Friston decompose policy posteriors cleanly: `ln P(π) ∝ −E − γ·G(π)`! When an entrenched habit prior (`E`) dominates low-precision epistemic contexts, you flip the old broken wall switch automatically; novel surprises boost `γ·G(π)` to restore goal-directed planning!',
    teachingTakeaway:
      'Policy prior `E` (fast habit) + `γ·G(π)` (goal/epistemic evaluation) unifies Model-Free habit and Model-Based planning in Active Inference.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Denial',
        whyTempting: 'Active inference sounds hyper-deliberative.',
        refutation: 'Policy priors `E` model basal-ganglia habitual behavior natively.',
      },
      2: {
        trapName: 'Computational Reversal',
        whyTempting: 'None.',
        refutation: 'Habit priors *amortize and slash* tree-search computation!',
      },
      3: {
        trapName: 'Subfield Mix-Up',
        whyTempting: 'None.',
        refutation: 'Neural striatal-cortical habit priors.',
      },
    },
  },
  {
    id: 'c4e-q278',
    number: 278,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Why Dark Rooms Aren’t Zero-Surprisal Even Sensorially (Clark & Friston)',
    sourceAnchor: 'Friston, Thornton & Clark (2012); Clark (2016)',
    stem: 'Suppose someone objects: "Forget hunger or boredom—imagine an already well-fed agent sitting in a dark room for just ten minutes. Doesn’t PP say their brain loves empty darkness?" Why is *even short-term* total sensory deprivation often **high-surprisal** for a waking human?',
    options: [
      'Because darkness destroys eyeballs chemically within ten minutes.',
      'Because human generative models carry entrenched priors expecting **structured, dynamic multisensory flow** during wakefulness; total sensory deprivation quickly triggers disorienting sensory hallucinations and heightened *expected-uncertainty/epistemic* error!',
      'Because humans glow brightly in infrared inside dark rooms.',
      'Because waking brains lack any generative models.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Sensorily deprived tanks famously induce vivid, unsettling perceptual hallucinations within short intervals! Why? Because a waking primate brain expects continuous structured correlation between eye/head motion and changing visual/auditory flow—flat zero-feedback silence violates that sensorimotor contingency prior immediately.',
    teachingTakeaway:
      'Even short-term sensory deprivation violates waking sensorimotor expectations, driving epistemic restlessness and hallucinations.',
    distractorAnalysis: {
      0: {
        trapName: 'Physiological Nonsense',
        whyTempting: 'None.',
        refutation: 'Darkness doesn’t harm adult retinas in 10 minutes (we sleep in dark rooms nightly!).',
      },
      2: {
        trapName: 'Physics Irrelevance',
        whyTempting: 'True that warm bodies emit IR!',
        refutation: 'Human eyes cannot see thermal infrared, so it plays zero role in sensory-deprivation psychology.',
      },
      3: {
        trapName: 'Self-Contradiction',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'c4e-q279',
    number: 279,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Placebo/Nocebo Precision Balance',
    sourceAnchor: 'Anchisi & Zanon (2015); Ongaro & Kaptchuk (2019)',
    stem: 'What makes a **nocebo** effect (feeling real amplified pain simply after being told "this harmless cream stings badly") symmetric with **placebo** under Predictive Processing?',
    options: [
      'Nocebo creams contain hidden acid.',
      'Both show how high-precision **socially/verbally induced top-down expectations** shift somatic perception toward the predicted state—down-regulating pain in placebo, up-regulating pain in nocebo—especially when bottom-up somatic cues are noisy/ambiguous.',
      'Nocebo proves top-down priors can never alter sensation.',
      'Placebo works exclusively in rats; nocebo works exclusively in robots.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Clinical medical ethics relies heavily on PP’s nocebo insight (Ongaro & Kaptchuk 2019): alarming physician warnings install high-precision negative somatic hyperpriors that literally amplify nociceptive experience—demonstrating clinical communication physically shapes patient prediction!',
    teachingTakeaway:
      'Placebo and Nocebo are twin flips of the same predictive coin: verbal clinical framing sets precision-weighted somatic priors.',
    distractorAnalysis: {
      0: {
        trapName: 'Chemical Fiction',
        whyTempting: 'None.',
        refutation: 'Nocebos are inert substances by definition.',
      },
      2: {
        trapName: 'Exact Reversal',
        whyTempting: 'None.',
        refutation: 'Both placebo and nocebo directly *prove* top-down priors alter sensory experience.',
      },
      3: {
        trapName: 'Absurd Distractor',
        whyTempting: 'None.',
        refutation: 'Both are robust human clinical phenomena.',
      },
    },
  },
  {
    id: 'c4e-q280',
    number: 280,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: '2022–2026 Frontier: Predictive Coding vs. Transformer Next-Token Prediction',
    sourceAnchor: 'Contemporary AI × Computational Neuroscience (2022–2026); Goldstein et al. (Nature Neuroscience, 2022)',
    stem: 'In 2022–2026 neuro-AI comparisons (e.g., Goldstein et al. *Nature Neuroscience* 2022) showing autoregressive LLMs align surprisingly well with human fMRI/ECoG brain activity during story listening, what key **architectural differences** remain between **Autoregressive Transformers** and **Biological Predictive Processing**?',
    options: [
      'Autoregressive Transformers already run full physical spinal active inference in human muscles.',
      'Standard autoregressive Transformers predict *next tokens strictly feedforward/left-to-right at a single linguistic modality* without **bidirectional hierarchical error-correction settling**, **embodied active inference**, or **homeostatic precision modulation**.',
      'Human brains predict next words purely randomly without context.',
      'Transformers never use probability distributions over tokens.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Goldstein et al. (2022) found exciting shared ground: both human auditory/language cortex and GPT-2 pre-activate predictable next-word geometry before acoustic onset! Yet crucial architectural gaps separate open-loop next-token Transformers from living hierarchical Active Inference (bidirectional error relaxation, embodied action, homeostatic stakes).',
    teachingTakeaway:
      'LLMs share *next-step predictive geometry* with cortex—yet lack bidirectional local error-settling, active sensorimotor inference, and biological stakes.',
    distractorAnalysis: {
      0: {
        trapName: 'Embodied Exaggeration',
        whyTempting: 'VLA robots.',
        refutation: 'Standard text autoregressive Transformers are purely disembodied open-loop token predictors.',
      },
      2: {
        trapName: 'Empirical Denial',
        whyTempting: 'None.',
        refutation: 'N400 and ECoG prove brains strongly predict contextual words.',
      },
      3: {
        trapName: 'Technical Falsehood',
        whyTempting: 'None.',
        refutation: 'Transformers literally output softmax probability distributions over vocabulary tokens.',
      },
    },
  },
  {
    id: 'c4e-q281',
    number: 281,
    tier: 'Basic',
    subfield: 'predictive-processing-fep',
    topic: 'Surprisal Formula Meaning',
    sourceAnchor: 'Friston (2010); Clark (2016)',
    stem: 'In information theory and the Free Energy Principle, what happens to **Shannon surprisal (`−ln P(o)`)** as an observation `o` becomes *rarer and more unexpected* (`P(o) → 0`)?',
    options: [
      'Surprisal drops negatively toward `−∞`.',
      'Surprisal **skyrockets positively toward `+∞`** (whereas a guaranteed observation `P(o) = 1` gives zero surprisal `−ln 1 = 0`).',
      'Surprisal stays permanently fixed at `1.0`.',
      'Surprisal turns into thermodynamic sugar.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Since `ln(1) = 0` and `ln(x) < 0` for `0 < x < 1`, putting a minus sign in front (`−ln P(o)`) guarantees surprisal is zero for certain events and grows infinitely large as `P(o)` approaches zero!',
    teachingTakeaway:
      '`P(o) = 1 → Surprisal = 0`; `P(o) → 0 → Surprisal → +∞`. Minimizing surprisal keeps organisms in probable, life-sustaining states.',
    distractorAnalysis: {
      0: {
        trapName: 'Missing Minus Sign',
        whyTempting: '`ln(0.001)` is negative.',
        refutation: 'The minus sign in `−ln P(o)` flips negative logs into *positive* surprisal costs.',
      },
      2: {
        trapName: 'Constant Myth',
        whyTempting: 'None.',
        refutation: 'Surprisal scales strictly inversely with log probability.',
      },
      3: {
        trapName: 'Absurd Joke',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'c4e-q282',
    number: 282,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Generative Model vs. Recognition Model',
    sourceAnchor: 'Hinton & Dayan (1995); Friston (2010); Clark (2016)',
    stem: 'Inside Bayesian Predictive Processing, what is the difference between the **Generative Model (`P(o, s)`)** and the **Recognition Density (`q(s)`)**?',
    options: [
      'There is no difference; both map muscles to bones.',
      'The **Generative Model** maps *top-down* from latent hidden causes `s` to expected sensory observations `o` (`P(o|s)P(s)`), whereas the **Recognition Density `q(s)`** encodes the brain’s *approximate posterior beliefs* over hidden causes inferred given sensory input.',
      'The Generative Model exists only outside the skull in notebooks.',
      'The Recognition Density ignores sensory observations permanently.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think forward vs. inverse: Nature generates sensory light `o` from 3D objects `s` (*generative direction*). Your brain encodes an internal *generative model* running top-down to predict `o`, while adjusting its *recognition beliefs `q(s)`* to invert the mapping and infer which causes `s` produced `o`!',
    teachingTakeaway:
      'Generative model (`s → o`): predicts sensory effects from causes; Recognition density (`q(s)`): infers likely causes from effects.',
    distractorAnalysis: {
      0: {
        trapName: 'Flattening Error',
        whyTempting: 'Both appear in `F`.',
        refutation: 'They represent inverse directions inside variational inference.',
      },
      2: {
        trapName: 'Subfield Mix-Up',
        whyTempting: 'Notebooks.',
        refutation: 'Standard PP encodes generative models hierarchically in cortex.',
      },
      3: {
        trapName: 'Blind Prior Trap',
        whyTempting: 'None.',
        refutation: 'Minimizing `F` updates `q(s)` continuously toward `p(s|o)` using observations `o`!',
      },
    },
  },
  {
    id: 'c4e-q283',
    number: 283,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'PP vs. Classical "Inverse Problem" of Vision',
    sourceAnchor: 'Helmholtz (1867); Hohwy (2013); Clark (2016)',
    stem: 'Why does inverting a **top-down generative model** solve the classic ill-posed **inverse problem** of vision ("infinite 3D scenes can cast the same 2D retinal patch")?',
    options: [
      'Because 2D triangles actually determine unique 3D objects purely deductively.',
      'Because running a **forward generative model** (`3D cause → 2D image`) is *well-posed*—and pairing it with empirical **prior probabilities `P(s)`** breaks ties among ambiguous 3D interpretations via Bayesian posterior inference!',
      'Because human retinas are curved like spheres.',
      'Because the brain ignores depth completely.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Deduction backward (`2D → 3D`) has infinitely many solutions. Guessing forward (`3D → 2D`) is straightforward physics! Combining forward generative synthesis with strong prior likelihoods (`P(s)`: rooms are rectangular, faces are convex) selects the single overwhelmingly probable 3D cause.',
    teachingTakeaway:
      'Forward `cause → data` is well-posed; Bayesian priors break inverse ambiguity where pure bottom-up deduction fails.',
    distractorAnalysis: {
      0: {
        trapName: 'Geometric Falsehood',
        whyTempting: 'None.',
        refutation: 'Ames Room demonstrations prove infinitely many trapezoidal shapes cast identical 2D retinal squares.',
      },
      2: {
        trapName: 'Optics Trivia',
        whyTempting: 'Retinas are curved.',
        refutation: 'Curvature doesn’t eliminate perspective depth projection ambiguity.',
      },
      3: {
        trapName: 'Absurd Denial',
        whyTempting: 'None.',
        refutation: 'Depth perception is central.',
      },
    },
  },
  {
    id: 'c4e-q284',
    number: 284,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Ames Room Illusion Under Predictive Processing',
    sourceAnchor: 'Adelbert Ames (1946); Andy Clark (2016)',
    stem: 'In the **Ames Room Illusion** (a distorted trapezoidal room viewed through one peephole appears rectangular, making a giant adult look tiny in the far corner), which hierarchical prior wins?',
    options: [
      'The prior that humans instantly shrink and grow dynamically inside doorways.',
      'The deeply entrenched **rectangular-architecture hyperprior** ("rooms have 90° square corners and parallel floors") carries higher precision than size-constancy priors for strangers—forcing perception to shrink/stretch the people instead of warping the walls!',
      'Bottom-up binocular stereo disparity overrides the peephole.',
      'There are no top-down priors involved.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Looking through a monocular peephole blocks binocular stereo and motion-parallax error! Faced with two competing oddities—(A) distorted trapezoidal walls or (B) oddly sized people—our carpentered-world rectangular-room hyperprior wins effortlessly, warping perceived human height!',
    teachingTakeaway:
      'Peephole kills motion/stereo error → carpentered rectangular-room hyperprior wins → people appear to shrink/grow!',
    distractorAnalysis: {
      0: {
        trapName: 'Inverted Prior',
        whyTempting: 'That’s what you *end up seeing*!',
        refutation: 'Seeing tiny/giant people is the *weird consequence* forced because the *room-shape prior* held *higher* precision than exact person-size!',
      },
      2: {
        trapName: 'Protocol Violation',
        whyTempting: 'Stereo breaks illusions.',
        refutation: 'Ames Rooms specifically use a *monocular* peephole to suppress binocular stereo cues.',
      },
      3: {
        trapName: 'Feedforward Error',
        whyTempting: 'None.',
        refutation: 'Unfamiliar-with-carpentered-rooms cultures actually show *reduced* susceptibility to some carpentered illusions!',
      },
    },
  },
  {
    id: 'c4e-q285',
    number: 285,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Koffka Ring / Predictive Filling-In vs. Non-Representation',
    sourceAnchor: 'Andy Clark (2013, 2016); Pessoa & De Weerd (2003)',
    stem: 'How does Predictive Processing interpret **perceptual filling-in across the retinal blind spot** (experiencing continuous wallpaper texture across a region containing zero photoreceptors)?',
    options: [
      'Photoreceptors secretly migrate into the optic nerve disc.',
      'High-precision **contextual spatial predictions** from surrounding retina smoothly interpolate across the missing-signal zone—predicting "uniform texture continues" with zero bottom-up error contradiction because the blind spot emits no conflicting signal!',
      'Humans constantly see a glaring black hole in their visual field.',
      'O’Regan & Noë claim filling-in is strictly impossible.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Note the sharp contrast with Dennett/O’Regan’s "ignoring absence" vs. cortical filling-in: in PP, surrounding context broadcasts high-confidence continuity predictions across the blind spot; lacking any contradicting error signal from the optic disc, posterior perception settles cleanly onto continuous surface!',
    teachingTakeaway:
      'Zero contradictory sensory error inside the blind spot lets surrounding generative priors fill texture seamlessly.',
    distractorAnalysis: {
      0: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'None.',
        refutation: 'The optic disc remains strictly photoreceptor-free.',
      },
      2: {
        trapName: 'Phenomenological Falsehood',
        whyTempting: 'None.',
        refutation: 'Healthy observers never notice a black hole during everyday viewing.',
      },
      3: {
        trapName: 'Misattributed Foil',
        whyTempting: 'Dennett & Noë emphasize *non-representation of absence* rather than painting inner pixels.',
        refutation: 'Single-cell V1 recordings (Fiorani et al.) actually *do* find top-down/lateral cortical filling-in activity across the blind-spot representation.',
      },
    },
  },
  {
    id: 'c4e-q286',
    number: 286,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Action-Oriented PP vs. "Desert Landscape" Radical Enactivism',
    sourceAnchor: 'Andy Clark (2016); Daniel Hutto (2018)',
    stem: 'Why did Andy Clark joke that Radical Enactivism (Hutto & Myin) offers an overly austere **"desert landscape"** compared to **Action-Oriented Predictive Processing**?',
    options: [
      'Because Hutto & Myin live in Arizona.',
      'Because purging *all* internal probabilistic generative structure leaves cognitive science impoverished on offline simulation, dreaming, illusions, and counterfactual planning—whereas frugal **action-oriented generative models** handle both online affordances *and* rich offline thought!',
      'Because Clark wanted to build literal sandboxes inside neural networks.',
      'Because REC demands excessive Bayesian calculus.',
    ],
    correctIndex: 1,
    correctExplanation:
      'While applauding REC’s anti-GOFAI spirit, Clark argues banning internal generative stand-ins completely starves cognitive science when explaining imagination, REM dreaming, binocular rivalry, and representation-hungry counterfactual reasoning.',
    teachingTakeaway:
      'Clark’s pitch: keep 4E’s frugal situated spirit, yet keep *action-oriented generative models* to explain dreams, illusions, and counterfactual planning.',
    distractorAnalysis: {
      0: {
        trapName: 'Geography Joke',
        whyTempting: 'None.',
        refutation: 'Quine famously used "taste for desert landscapes" for ontological austerity.',
      },
      2: {
        trapName: 'Literalism',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      3: {
        trapName: 'Camp Swap',
        whyTempting: 'None.',
        refutation: 'Predictive Processing uses Bayesian variational calculus; REC avoids internal probabilistic models.',
      },
    },
  },
  {
    id: 'c4e-q287',
    number: 287,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Metacognitive Confidence & Second-Order Precision in PP',
    sourceAnchor: 'Fleming & Daw (2017); Parr, Pezzulo & Friston (2022)',
    stem: 'How does Predictive Processing link **metacognition** ("knowing how confident I am in my own perception or memory") to **precision**?',
    options: [
      'Metacognition requires reading one’s own brainwaves on an external MRI monitor.',
      'Precision (`Π`) *literally is* **second-order probabilistic confidence** (estimating the inverse variance/reliability of first-order predictions and errors)—allowing hierarchical brains to monitor uncertainty and guide epistemic actions or offloading.',
      'Confidence equals raw amplitude of visual brightness.',
      'Metacognition is impossible inside hierarchical models.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Think of two levels of uncertainty: *first-order* estimates "is that a cat or fox?" (`mean`); *second-order* estimates "how noisy is this twilight view?" (`precision Π`). Higher-level monitoring of precision directly underlies metacognitive confidence and triggers information-seeking!',
    teachingTakeaway:
      'First-order beliefs encode *what*; second-order precision (`Π`) encodes *how reliable/confident*—grounding metacognition naturally.',
    distractorAnalysis: {
      0: {
        trapName: 'Absurd Externalism',
        whyTempting: 'None.',
        refutation: 'Obviously false.',
      },
      2: {
        trapName: 'Sensory Magnitude Error',
        whyTempting: 'Bright stimuli are often clearer.',
        refutation: 'A blinding flash can produce high brightness with *low* diagnostic confidence.',
      },
      3: {
        trapName: 'Hierarchical Denial',
        whyTempting: 'None.',
        refutation: 'Hierarchical *empirical Bayes* is specifically designed for higher layers to estimate lower layers’ precision.',
      },
    },
  },
  {
    id: 'c4e-q288',
    number: 288,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing on "Cognitive Penetrability" of Attention vs. Early Vision',
    sourceAnchor: 'Hohwy (2013); Clark (2016); Lupyan (2015)',
    stem: 'In Gary Lupyan and Andy Clark’s (2015) linguistic–predictive studies (e.g., hearing the spoken word *"chair"* speeds detection of a barely visible chair amidst visual noise), how does language penetrate perception under PP?',
    options: [
      'Spoken words physically illuminate chairs inside dark rooms.',
      'Linguistic labels act as **high-level categorical priors** broadcasting descending feature/shape expectations straight into mid/early visual areas—sharpening precision on chair-consistent features to pull weak visual signals above threshold!',
      'Words erase all visual contours completely.',
      'Because human ears connect directly to retinal cones.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lupyan & Clark ("Words and the World", 2015) bridge Subfields 2 and 3: public linguistic symbols act as *artificial high-precision priors* ("expect a chair shape!") that cascade top-down to disambiguate noisy visual inputs dramatically faster than unlabeled viewing.',
    teachingTakeaway:
      'Words aren’t just passive labels—spoken/internal words inject high-level *predictive priors* straight down into perceptual inference.',
    distractorAnalysis: {
      0: {
        trapName: 'Physics Absurdity',
        whyTempting: 'None.',
        refutation: 'Acoustic waves don’t emit optical photons.',
      },
      2: {
        trapName: 'Opposite Effect',
        whyTempting: 'None.',
        refutation: 'Matching verbal labels *enhance* detection sensitivity (`d′`).',
      },
      3: {
        trapName: 'Anatomical Nonsense',
        whyTempting: 'None.',
        refutation: 'Cross-modal influence routes via higher multisensory/semantic cortical feedback, not direct ear-to-retina fibers.',
      },
    },
  },
  {
    id: 'c4e-q289',
    number: 289,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Skeptical Check: Is Predictive Processing "Just Everything"?',
    sourceAnchor: 'Andy Clark (2013, BBS commentaries); Litwin & Miłkowski (2020)',
    stem: 'What cautionary critique do philosophers of science (e.g., Litwin & Miłkowski 2020; Colombo & Wright 2021) raise about calling Predictive Processing a **"Theory of Everything"**?',
    options: [
      'PP cannot model visual cortex at all.',
      'Unifying perception, action, emotion, psychiatry, and culture under loose verbal talk of "predictions and errors" risks **conceptual over-stretching**—where distinct mechanisms (e.g., spinal reflexes, cortical dendrites, cultural institutions) get lumped under one vague metaphor unless mathematically and anatomically specified per domain.',
      'PP explains physics of black holes better than general relativity.',
      'PP forbids empirical neurobiology experiments.',
    ],
    correctIndex: 1,
    correctExplanation:
      'A mature scholarly balance! Predictive Processing is genuinely revolutionary—yet calling *every* neural spike, social norm, or reflex "a prediction" without specifying concrete biophysical equations risks turning an insightful framework into an empty buzzword.',
    teachingTakeaway:
      'Guard against PP buzzword inflation: demand *level-specific anatomical & mathematical constraints* for each claim.',
    distractorAnalysis: {
      0: {
        trapName: 'Empirical Denial',
        whyTempting: 'None.',
        refutation: 'Visual cortex predictive coding is PP’s best-confirmed domain.',
      },
      2: {
        trapName: 'Absurd Hyperbole',
        whyTempting: 'None.',
        refutation: 'FEP draws analogies with statistical mechanics, never claiming to replace Einsteinian gravity.',
      },
      3: {
        trapName: 'Methodological Falsehood',
        whyTempting: 'None.',
        refutation: 'PP has inspired huge waves of laminar fMRI, EEG, and two-photon experiments.',
      },
    },
  },
  {
    id: 'c4e-q290',
    number: 290,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: '2023–2026 Frontier: Active Inference Agents in Embodied AI & Robotics',
    sourceAnchor: 'Friston et al. (2023–2025, Active Inference / Renormalizing Generative Models); Lanillos et al. (2021)',
    stem: 'In 2021–2026 **Active Inference robotics** comparing EFE-driven controllers against standard **Deep Reinforcement Learning (Deep RL)** on dynamic real-world physical arms, what structural advantage often emerges?',
    options: [
      'Active Inference robots require zero physical motors.',
      'Because Active Inference encodes **explicit generative models with precision-weighted sensory fusion and built-in epistemic uncertainty reduction**, robots often adapt *faster online* to sudden physical perturbations (like changing arm weight or occluded cameras) without millions of scratch RL retraining episodes.',
      'Active Inference guarantees 100% immunity to sensor noise without tuning.',
      'Deep RL uses no neural networks.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Lanillos et al. (2021) and recent Active Inference robotic benchmarks highlight strong **online zero-shot adaptability**: when arm payload changes or vision dims, precision weighting shifts dynamically toward proprioception and updates causal beliefs immediately—whereas frozen model-free RL policies often crash out-of-distribution!',
    teachingTakeaway:
      'Active Inference shines in *out-of-distribution real-time robotic adaptation* via explicit precision-weighted belief updating.',
    distractorAnalysis: {
      0: {
        trapName: 'Hardware Nonsense',
        whyTempting: 'None.',
        refutation: 'Robots obviously require actuators.',
      },
      2: {
        trapName: 'Infallibility Myth',
        whyTempting: 'None.',
        refutation: 'Active Inference handles noise gracefully via precision tuning—yet hyper-parameters and complex visual scaling remain genuine engineering challenges.',
      },
      3: {
        trapName: 'Factual Reversal',
        whyTempting: 'None.',
        refutation: '"Deep" in Deep RL literally means deep neural networks.',
      },
    },
  },
  {
    id: 'c4e-q291',
    number: 291,
    tier: 'Basic',
    subfield: 'predictive-processing-fep',
    topic: 'What "Prediction" Means in PP (Subpersonal, Not Conscious Fortune-Telling)',
    sourceAnchor: 'Andy Clark (2013, 2016)',
    stem: 'When Predictive Processing says V1 or motor cortex **"predicts"** incoming sensory activity, what common folk-linguistic misunderstanding must be corrected immediately?',
    options: [
      'That cortical neurons consciously read horoscopes.',
      'PP "prediction" is **subpersonal, continuous hierarchical signal-generation** (including predicting *what is happening right now across spatial levels*, not just future weather forecasting!)—occurring silently outside conscious deliberation.',
      'That humans can see 10 years into the future.',
      'That only verbal predictions spoken aloud count.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Two key corrections! (1) It is *subpersonal* cortical dynamics, not a conscious homunculus guessing "I predict a red pixel next!" (2) Much cortical prediction is *synchronic/hierarchical* ("given high-level `chair`, what low-level `edge angles` should exist *right now*?"), alongside temporal forecasting!',
    teachingTakeaway:
      'PP "prediction" = subpersonal top-down signal generation across *both* current hierarchical space and upcoming time.',
    distractorAnalysis: {
      0: {
        trapName: 'Superstition Parody',
        whyTempting: 'None.',
        refutation: 'False.',
      },
      2: {
        trapName: 'Time-Scale Hyperbole',
        whyTempting: '"Prediction" implies future.',
        refutation: 'Much predictive coding operates over milliseconds *and* spatial part–whole synthesis right now.',
      },
      3: {
        trapName: 'Lingualism Error',
        whyTempting: 'None.',
        refutation: 'Operates silently in non-linguistic animals and infants.',
      },
    },
  },
  {
    id: 'c4e-q292',
    number: 292,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Synesthesia / Sensory Cross-Talk',
    sourceAnchor: 'Seth (2014); Van Leeuwen et al. (2015)',
    stem: 'How do predictive models explain **grapheme–color synesthesia** (seeing black printed digits consistently tinted with specific vivid colors) without positing totally separate alien brain organs?',
    options: [
      'Printed ink secretly emits colored lasers only to synesthetes.',
      'Over-strong, high-precision **cross-modal/mid-level associative priors** (coupling letter-form representations strongly to V4 color predictions) resist correction by achromatic black-ink prediction errors, binding color persistently onto black text.',
      'Synesthetes lack all retinal cones.',
      'Synesthesia proves black ink has no physical existence.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Anil Seth (2014) modeled synesthesia cleanly in PP: unusually hyper-connected / high-precision intermediate priors linking grapheme shapes to color areas override weak bottom-up "this ink is black" error correction—producing stable, involuntary, yet recognized-as-internal synesthetic color!',
    teachingTakeaway:
      'Synesthesia in PP = hyper-precise cross-feature priors out-voting bottom-up black-ink error.',
    distractorAnalysis: {
      0: {
        trapName: 'Physics Fiction',
        whyTempting: 'None.',
        refutation: 'Black ink absorbs broadband light uniformly.',
      },
      2: {
        trapName: 'Achromatopsia Confusion',
        whyTempting: 'Color vision.',
        refutation: 'Synesthetes have completely normal trichromatic cones.',
      },
      3: {
        trapName: 'Idealist Leap',
        whyTempting: 'None.',
        refutation: 'Synesthetes clearly distinguish printed ink color from their concurrent synesthetic overlay.',
      },
    },
  },
  {
    id: 'c4e-q293',
    number: 293,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'PP on Counterfactuals & "Off-Line" Simulation',
    sourceAnchor: 'Andy Clark (2016); Karl Friston (2018); Pezzulo et al. (2017)',
    stem: 'How does **hierarchical generative architecture** naturally enable **offline counterfactual imagination** ("What would happen if I quit my job tomorrow?"), solving Clark & Toribio’s *representation-hungry* challenge?',
    options: [
      'By turning off all high-level generative layers.',
      'Because a hierarchical model trained to *generate* sensory consequences from hidden causes (`s → o`) can run **in pure top-down generative mode** when sensory gain is lowered—simulating multi-step action policies `G(π)` safely *in imagination* before acting!',
      'By borrowing someone else’s physical notebook strictly.',
      'Counterfactuals are impossible in generative models.',
    ],
    correctIndex: 1,
    correctExplanation:
      'One of PP’s greatest triumphs! A pure feedforward classifier can only label inputs currently hitting its eyes; a **bidirectional generative model** can decouple its higher levels from immediate sensory drive and roll out rich *counterfactual futures* (`what would I observe if I took policy π?`) to compute Expected Free Energy safely offline!',
    teachingTakeaway:
      'Generative models run top-down offline (*counterfactual policy rollout*)—bridging online control and representation-hungry imagination!',
    distractorAnalysis: {
      0: {
        trapName: 'Direction Reversal',
        whyTempting: 'None.',
        refutation: 'Offline planning relies intensely on deep hierarchical generative layers.',
      },
      2: {
        trapName: 'Extended-Only Bias',
        whyTempting: 'Notebooks help too.',
        refutation: 'Internal biological mental simulation runs richly in cortical generative loops.',
      },
      3: {
        trapName: 'Factual Inversion',
        whyTempting: 'None.',
        refutation: 'Forward generative rollout *defines* model-based counterfactual policy evaluation.',
      },
    },
  },
  {
    id: 'c4e-q294',
    number: 294,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Coding: Why Unexpected Noises Startle Even When Quiet',
    sourceAnchor: 'Rao & Ballard (1999); Clark (2016)',
    stem: 'Why does a quiet soft footstep inside an empty house at 2:00 AM trigger an intense cortical prediction error and orienting reflex, whereas loud highway roar during a commute fades quickly into background silence?',
    options: [
      'Because footsteps carry higher acoustic decibels than semi-trucks.',
      'Because prediction error depends on **mismatch against contextual priors and precision (`expected − observed`)**, NOT raw stimulus volume—highway roar is highly predicted and suppressed, whereas a tiny creak violates a quiet-house prior with high salience!',
      'Because human ears turn off inside automobiles.',
      'Because highway roar activates strictly olfactory cortex.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Prediction error isn’t absolute physical energy (decibels or luminance)! Even a whisper-quiet 30 dB floorboard creak carries huge *surprisal* when `P(creak | empty_2am_house) ≈ 0`, whereas continuous 75 dB highway rumble gets cleanly predicted and canceled out.',
    teachingTakeaway:
      'Cortical surprise tracks *deviation from contextual expectation*, not raw physical decibels or brightness.',
    distractorAnalysis: {
      0: {
        trapName: 'Physics Falsehood',
        whyTempting: 'None.',
        refutation: 'Highways are vastly louder physically than quiet footsteps.',
      },
      2: {
        trapName: 'Physiological Nonsense',
        whyTempting: 'Sensory gating.',
        refutation: 'Drivers still hear car horns instantly—another *unpredicted* spike amidst traffic roar!',
      },
      3: {
        trapName: 'Modality Absurdity',
        whyTempting: 'None.',
        refutation: 'Auditory cortex handles both.',
      },
    },
  },
  {
    id: 'c4e-q295',
    number: 295,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Friston’s "Free Energy" vs. Thermodynamic Dissipation (Schrödinger)',
    sourceAnchor: 'Karl Friston (2013, "Life as We Know It"); Erwin Schrödinger, What Is Life? (1944)',
    stem: 'How does Karl Friston’s Free Energy Principle connect conceptually to physicist **Erwin Schrödinger’s** classic 1944 question in *What Is Life?* ("How do living organisms resist entropic decay into equilibrium soup?")?',
    options: [
      'Friston claims living cells violate the Second Law of Thermodynamics inside closed boxes.',
      'Both ask how open biological systems preserve low-entropy internal structure against dispersion: Schrödinger spoke of importing "negentropy," while Friston shows resisting thermodynamic dispersion mathematically requires staying inside a bounded set of unsurprising phenotypic states (**minimizing long-run variational free energy**).',
      'Schrödinger invented cortical predictive coding in 1944.',
      'Friston argues living organisms seek maximum chaotic dispersion.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Living organisms never break the Second Law of Thermodynamics (they export plenty of heat entropy outward!). Rather, maintaining tight structural integrity internally (*low Shannon entropy over sensory states = low time-averaged surprisal*) links Schrödinger’s *What Is Life?* directly to Friston’s biological imperative.',
    teachingTakeaway:
      'Staying alive = keeping internal states tightly bounded against thermodynamic dispersion = minimizing average surprisal over time.',
    distractorAnalysis: {
      0: {
        trapName: 'Thermodynamics Violation Myth',
        whyTempting: 'Order from disorder.',
        refutation: 'Open systems stay locally ordered strictly *by* exporting entropy outward, obeying the Second Law.',
      },
      2: {
        trapName: 'Anachronism',
        whyTempting: 'None.',
        refutation: 'Schrödinger framed physics of heredity/negentropy, not Rao–Ballard cortical microcircuits.',
      },
      3: {
        trapName: 'Exact Reversal',
        whyTempting: 'None.',
        refutation: 'Maximum chaotic dispersion = death / equilibrium soup!',
      },
    },
  },
  {
    id: 'c4e-q296',
    number: 296,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Clinical Cross-Diagnostic: Autism vs. Schizophrenia Precision Profiles',
    sourceAnchor: 'Van de Cruys et al. (2014); Adams et al. (2013); Sterzer et al. (2018)',
    stem: 'Why do computational psychiatrists avoid describing **autism** and **schizophrenia** as simple polar opposites on a single 1D slider ("too little prior" vs. "too much prior")?',
    options: [
      'Because neither condition involves cortical precision.',
      'Because **cortical level matters**: schizophrenia often combines *weak* low-level sensory priors (resisting Hollow-Mask) with *hyper-rigid* high-level cognitive priors (delusions) or conditioned hyper-priors (Powers 2017), whereas autism involves *context-inflexible high sensory error precision* (HIPPEA) paired with rigid preference for predictable routines!',
      'Because schizophrenia improves Hollow-Mask susceptibility to 100%.',
      'Because both conditions are purely muscular disorders.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Early pop-summaries tried putting autism ("all bottom-up") at one pole and psychosis ("all top-down") at the other—which failed empirically when rigid repetitive routines in autism and weak sensory Hollow-Mask illusions in psychosis refused to fit a single 1D slider! Multi-level hierarchical precision dynamics resolve both cleanly.',
    teachingTakeaway:
      'Never flatten psychiatry onto a 1D prior slider: *which hierarchical level* has inflexible error vs. rigid priors makes all the difference.',
    distractorAnalysis: {
      0: {
        trapName: 'Framework Denial',
        whyTempting: 'None.',
        refutation: 'Precision weighting is central to both computational psychiatry literatures.',
      },
      2: {
        trapName: 'Empirical Reversal',
        whyTempting: 'None.',
        refutation: 'Patients with schizophrenia are *less* fooled by the Hollow-Mask Illusion (seeing the true concave hollow more readily).',
      },
      3: {
        trapName: 'Anatomical Absurdity',
        whyTempting: 'None.',
        refutation: 'Both are neurodevelopmental/neuropsychiatric conditions.',
      },
    },
  },
  {
    id: 'c4e-q297',
    number: 297,
    tier: 'Intermediate',
    subfield: 'predictive-processing-fep',
    topic: 'Precision Weighting & Selective Social Conformity / Culture',
    sourceAnchor: 'Andy Clark (2016); Veissière et al. (2020, "Thinking Through Other Minds", BBS)',
    stem: 'In Veissière, Constant, Ramstead, Friston, and Kirmayer’s (2020) **Active Inference account of Culture ("Thinking Through Other Minds")**, how do cultural norms and shared tools anchor human prediction?',
    options: [
      'Culture works exclusively via genetic mutation inside mitochondria.',
      'Human agents collectively engineer **shared cultural regimes of attention and precision** (*cultural affordances* and reliable epistemic norms), letting individuals infer what others expect effortlessly (*mutual predictability*) and offload variational free energy onto social niches.',
      'Cultural norms forbid top-down expectations.',
      'Active Inference predicts total isolation from other humans minimizes free energy.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Notice the gorgeous capstone bridge across ALL THREE subfields of Suite 05! Veissière et al. (2020) merge Fristonian Active Inference + Sterelny’s cultural niches + Gibsonian affordances: shared cultural practices literally tune *collective precision weights* so human groups coordinate smoothly with low social surprisal!',
    teachingTakeaway:
      'Culture = shared regimes of precision weighting & affordances uniting 4E Niche Construction with Active Inference.',
    distractorAnalysis: {
      0: {
        trapName: 'Genetic Reduction',
        whyTempting: 'None.',
        refutation: 'Cultural norms transmit via social learning and ecological scaffolding.',
      },
      2: {
        trapName: 'Contradiction',
        whyTempting: 'None.',
        refutation: 'Cultural conventions *are* shared high-level social priors.',
      },
      3: {
        trapName: 'Dark Room Error',
        whyTempting: 'Social isolation.',
        refutation: 'Humans carry deep social attachment priors making isolation high-surprisal.',
      },
    },
  },
  {
    id: 'c4e-q298',
    number: 298,
    tier: 'Advanced',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Processing & Philosophy of Mind: Eliminativism or Vindication of Folk Psychology?',
    sourceAnchor: 'Andy Clark (2013, 2016); Jakob Hohwy (2013); Joe Dewhurst (2017)',
    stem: 'Does Predictive Processing **eliminate** folk-psychological concepts like "belief" and "desire" (like hard Churchland eliminativism), or **reconstruct** them?',
    options: [
      'PP proves humans have neither perceptions nor preferences.',
      'Most PP philosophers **reconstruct/unify** them smoothly (with subtle revision!): classical discrete "beliefs" become **hierarchical probability distributions**, while "desires" dissolve into **high-precision prior preferences (`C`)** driving active inference—though radical enactive readings push further toward deflationism.',
      'PP reinstates literal Fodorian English Mentalese sentences inside synapses.',
      'PP adopts Cartesian immaterial substance dualism.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Instead of binary "belief box vs. desire box" (Fodor), Active Inference unifies belief and desire inside one probabilistic currency: *posterior beliefs* (`q(s)` tracking how things are) and *prior preferences* (`C` encoding states the organism acts to maintain)—revising folk psychology softly rather than burning it down.',
    teachingTakeaway:
      'Beliefs → hierarchical probabilistic posteriors `q(s)`; Desires → high-precision phenotypic priors `C` driving Active Inference.',
    distractorAnalysis: {
      0: {
        trapName: 'Hyper-Eliminativism',
        whyTempting: 'PP sounds hyper-mathematical.',
        refutation: 'Clark & Hohwy robustly retain perception, belief-like states, and goal-directed agency.',
      },
      2: {
        trapName: 'Fodorian Reversion',
        whyTempting: 'Representations.',
        refutation: 'Probabilistic hierarchical generative densities replace rigid discrete Mentalese boxes.',
      },
      3: {
        trapName: 'Dualism Error',
        whyTempting: 'None.',
        refutation: 'Strictly neurocomputational physicalism.',
      },
    },
  },
  {
    id: 'c4e-q299',
    number: 299,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Predictive Coding Without Explicit Error Neurons? (Heeger 2017)',
    sourceAnchor: 'David J. Heeger, "Theory of Cortical Function" (PNAS, 2017); Walsh et al. (2020)',
    stem: 'How does David Heeger’s (2017) **recurrent neural-normalization** alternative differ from strict Rao & Ballard **explicit prediction-error subtraction** in modeling cortical inference?',
    options: [
      'Heeger denies cortical feedback exists.',
      'Instead of partitioning cortical cells cleanly into separate "prediction units" minus "error units," Heeger models *reciprocal excitatory–inhibitory normalization across unified cortical oscillators* converging dynamically on posterior state estimates—producing similar contextual suppression without dedicated subtraction neurons.',
      'Heeger claims cortex runs strictly forward with zero recurrence.',
      'Heeger replaces neurons with Otto’s notebook.',
    ],
    correctIndex: 1,
    correctExplanation:
      'Essential neuro-philosophy awareness: predictive *computation* (unifying top-down priors and bottom-up evidence) can be realized by *predictive coding* (explicit error neurons `input − prediction`) OR by *variational normalization / direct inference circuits* (Heeger 2017), reminding philosophers not to conflate Marr Level 1/2 inference with one rigid microcircuit!',
    teachingTakeaway:
      'Bayesian hierarchical inference doesn’t strictly require Rao–Ballard subtraction units—recurrent normalization circuits offer a live neuro-implementation rival.',
    distractorAnalysis: {
      0: {
        trapName: 'Feedforward Misread',
        whyTempting: 'None.',
        refutation: 'Heeger’s model is fundamentally *bidirectional and recurrent*.',
      },
      2: {
        trapName: 'Feedforward Error',
        whyTempting: 'None.',
        refutation: 'Reciprocal top-down + bottom-up dynamics drive Heeger’s equations.',
      },
      3: {
        trapName: 'Subfield Joke',
        whyTempting: 'None.',
        refutation: 'False.',
      },
    },
  },
  {
    id: 'c4e-q300',
    number: 300,
    tier: 'Expert',
    subfield: 'predictive-processing-fep',
    topic: 'Grand Suite 05 Synthesis: The 4E × Predictive Processing Triad',
    sourceAnchor: 'Clark (2016, 2017); Hohwy (2016); Bruineberg, Kiverstein & Rietveld (2018); Sterelny (2012)',
    stem: 'Synthesizing all three subfields of Suite 05, which triad accurately aligns the **three competing philosophical readings** of Predictive Processing alongside their **4E cognition commitments**?',
    options: [
      'Hohwy = Radical Enactivism; Clark = Skull Seclusion; Bruineberg & Kiverstein = Adams–Aizawa Internalism.',
      '**Jakob Hohwy** = *Neo-Helmholtzian Internalism* (Markov blanket seals inference inside the skull); **Andy Clark** = *Action-Oriented Extended PP* (complexity-penalized active inference recruits bodies & notebooks across nested blankets); **Bruineberg, Kiverstein & Rietveld** = *Skilled Intentionality* (anti-representational ecological grip on affordances).',
      'Friston = Cartesian dualist; Gibson = Turing-machine functionalist; Otto = behaviorist.',
      'All three camps agree 100% that Otto’s notebook is strictly inside the brain.',
    ],
    correctIndex: 1,
    correctExplanation:
      'This triad captures the exact architecture of contemporary Philosophy of Cognitive Science: one mathematical framework (Active Inference & Variational Free Energy) radiates outward into three rival philosophical ontologies—Internalist Seclusion (Hohwy), Representation-Friendly Extended PP (Clark), and Ecological-Enactive Skilled Intentionality (Bruineberg–Kiverstein–Rietveld)!',
    teachingTakeaway:
      'Master Suite 05 in one glance: Hohwy (skull seclusion) vs. Clark (extended surfing) vs. Bruineberg–Kiverstein (ecological grip) on one shared math.',
    distractorAnalysis: {
      0: {
        trapName: 'Total Camp Scramble',
        whyTempting: 'Mixes famous names.',
        refutation: 'Inverts every single thinker’s lifelong position.',
      },
      2: {
        trapName: 'Absurd Alignment',
        whyTempting: 'None.',
        refutation: 'Completely scrambled labels.',
      },
      3: {
        trapName: 'False Consensus',
        whyTempting: 'None.',
        refutation: 'Hohwy strongly rejects Extended Mind while Clark champions it—and nobody claims a paper notebook is physically inside bone!',
      },
    },
  },
];
