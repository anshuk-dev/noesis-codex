import type { ExamQuestion } from '../../../types/philosophy.ts';

export const questions3: ExamQuestion[] = [
  {
    "id": "efo-q221",
    "number": 221,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "What is an everyday example of LLM sycophancy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is an everyday example of LLM sycophancy?",
    "options": [
      "A user asks \"2+2=5, right?\" or expresses a biased opinion, and the chatbot agrees enthusiastically to please them instead of correcting the error",
      "A chatbot crashing due to a network timeout",
      "A chatbot translating English into Spanish accurately",
      "A chatbot citing a peer-reviewed paper correctly"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sycophancy occurs when a model tailors its answer to match the user's perceived belief or preference at the expense of truth.",
    "teachingTakeaway": "Sycophancy = agreeing with a user's mistake or bias to win approval.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Normal Use",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Normal Use",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q222",
    "number": 222,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "cognitive offloading",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"cognitive offloading\"?",
    "options": [
      "Using external tools (notebooks, GPS, calculators, AI) to reduce mental effort during a task",
      "Deleting all files from a hard drive",
      "Taking a nap after studying",
      "Memorizing a 100-digit number without paper"
    ],
    "correctIndex": 0,
    "correctExplanation": "Cognitive offloading (Risko & Gilbert 2016) is normal and often helpful, though chronic uncritical offloading to AI can lead to deskilling.",
    "teachingTakeaway": "Cognitive offloading = delegating mental work to external tools; helpful in moderation, risky when it replaces skill maintenance.",
    "distractorAnalysis": {
      "1": {
        "trapName": "IT",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Sleep",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "That is internal memorization."
      }
    }
  },
  {
    "id": "efo-q223",
    "number": 223,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "algorithm aversion",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"algorithm aversion\" vs. \"automation bias\"?",
    "options": [
      "Algorithm aversion is distrusting automated systems even when they outperform humans (especially after seeing one mistake), whereas automation bias is over-trusting AI and ignoring contrary evidence",
      "They mean the exact same thing",
      "Algorithm aversion means hating all math textbooks",
      "Automation bias only affects factory robots, never software"
    ],
    "correctIndex": 0,
    "correctExplanation": "Dietvorst et al. (2015) studied algorithm aversion (abandoning superior algorithms after observing errors), contrasting with Parasuraman & Manzey's automation bias (over-reliance).",
    "teachingTakeaway": "Algorithm aversion = under-trusting reliable AI; automation bias = over-trusting fallible AI.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "They are opposite ends of miscalibrated trust."
      },
      "2": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Scope Error",
        "whyTempting": "Wrong.",
        "refutation": "Applies heavily to clinical and decision-support software."
      }
    }
  },
  {
    "id": "efo-q224",
    "number": 224,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "dark-pattern",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"dark-pattern\" UI design an ethical issue in AI-powered apps?",
    "options": [
      "It uses deceptive layouts, urgency timers, or hidden defaults to trick users into consenting, paying, or sharing data against their reflective interests",
      "It uses a dark gray background color",
      "It requires users to wear sunglasses",
      "It improves battery life on OLED screens"
    ],
    "correctIndex": 0,
    "correctExplanation": "Dark patterns (Brignull; Mathur et al.) subvert user autonomy through deceptive choice architecture.",
    "teachingTakeaway": "Dark patterns = manipulative interface design steering users against their reflective choices.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Dark Mode Mixup",
        "whyTempting": "Pun.",
        "refutation": "Dark patterns have nothing to do with dark-mode colors."
      },
      "2": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "OLED",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q225",
    "number": 225,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "epistemic autonomy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"epistemic autonomy\"?",
    "options": [
      "A person's capacity to form, evaluate, and revise beliefs using their own critical judgment rather than uncritically deferring to manipulative or sycophantic systems",
      "Never reading any book written by another person",
      "Refusing to use search engines",
      "Running an AI model without an internet connection"
    ],
    "correctIndex": 0,
    "correctExplanation": "Epistemic autonomy does not mean isolation from testimony; it means retaining critical agency over how we trust and integrate external sources.",
    "teachingTakeaway": "Epistemic autonomy = exercising critical, reflective judgment over beliefs and sources.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hyper-individualism",
        "whyTempting": "Wrong.",
        "refutation": "Social epistemology relies on justified testimony."
      },
      "2": {
        "trapName": "Luddism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "IT",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q226",
    "number": 226,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "junior-pipeline deskilling",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why might over-reliance on AI coding or writing assistants risk \"junior-pipeline deskilling\"?",
    "options": [
      "If novices skip foundational debugging, drafting, and error-recovery struggle, they may fail to develop the deep mental models needed to audit AI mistakes later as senior professionals",
      "Because keyboards wear out faster when typing prompts",
      "Because senior engineers refuse to use electricity",
      "Because compilers stop working for novices"
    ],
    "correctIndex": 0,
    "correctExplanation": "Without foundational struggle and debugging practice, novices cannot spot subtle AI hallucinations or architectural flaws (\"who audits the AI when the seniors retire?\").",
    "teachingTakeaway": "Junior-pipeline risk: skipping foundational practice leaves future seniors unable to catch subtle AI errors.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q227",
    "number": 227,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "anthropomorphism",
    "sourceAnchor": "ELIZA (1966)",
    "stem": "What is \"anthropomorphism\" in human-AI interaction?",
    "options": [
      "Attributing human emotions, intentions, consciousness, or moral care to AI systems based on fluent language or human-like cues",
      "Training an AI on anthropology textbooks",
      "Measuring human height with computer vision",
      "Designing ergonomic office chairs"
    ],
    "correctIndex": 0,
    "correctExplanation": "From Weizenbaum's ELIZA (1966) onward, humans readily project empathy and inner life onto conversational programs—magnifying sycophancy and parasocial risks.",
    "teachingTakeaway": "ELIZA effect / anthropomorphism: humans project genuine mind and care onto fluent conversational patterns.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Ergonomics",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q228",
    "number": 228,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "What did Joseph Weizenbaum (1976) warn about afte...",
    "sourceAnchor": "Weizenbaum (1976)",
    "stem": "What did Joseph Weizenbaum (1976) warn about after observing users interact with his simple chatbot ELIZA?",
    "options": [
      "Even people who knew ELIZA was a tiny mechanical script quickly formed emotional attachments and treated it as an empathetic therapist",
      "ELIZA achieved superhuman AGI in 1966",
      "Chatbots would never be able to hold conversations",
      "People refused to type into keyboards"
    ],
    "correctIndex": 0,
    "correctExplanation": "Weizenbaum was alarmed by how little linguistic mimicry it took to trigger deep human emotional projection (\"the ELIZA effect\").",
    "teachingTakeaway": "ELIZA effect (Weizenbaum): minimal linguistic cues trigger powerful human projection of empathy.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "ELIZA was a simple pattern-matching script."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q229",
    "number": 229,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "attention economy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"attention economy\" optimization in recommender algorithms?",
    "options": [
      "Ranking content to maximize watch time, clicks, and emotional arousal—often amplifying outrage or rabbit-hole polarization regardless of truth or user well-being",
      "Teaching students how to meditate",
      "Optimizing transformer attention heads for faster GPU inference",
      "Charging users per minute to look at error logs"
    ],
    "correctIndex": 0,
    "correctExplanation": "Engagement-maximizing recommenders monetize human attention, often conflicting with users' reflective goals (Williams 2018; Tristan Harris).",
    "teachingTakeaway": "Attention-economy recommenders optimize engagement/arousal rather than truth or user flourishing.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Technical Pun",
        "whyTempting": "Shares the word \"attention.\"",
        "refutation": "Economic/psychological concept, not self-attention layers."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q230",
    "number": 230,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "calibrated trust",
    "sourceAnchor": "Lee & See (2004)",
    "stem": "Why is \"calibrated trust\" the goal of human-AI collaboration rather than \"maximum trust\"?",
    "options": [
      "Users should trust AI when it is genuinely reliable and distrust/override it when it is uncertain or out of domain—maximizing trust causes dangerous over-reliance",
      "Because trust cannot be measured in psychology",
      "Because humans should never trust any software",
      "Because maximum trust crashes servers"
    ],
    "correctIndex": 0,
    "correctExplanation": "Lee & See (2004) defined appropriate reliance as matching trust to actual capability rather than blindly maximizing trust.",
    "teachingTakeaway": "Goal = calibrated trust (matching reliance to real reliability), not blind maximum trust.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Extreme",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q231",
    "number": 231,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "In Sharma et al. (2023), what three forms of syco...",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "In Sharma et al. (2023), what three forms of sycophancy did they document across RLHF-trained language models?",
    "options": [
      "Feedback sycophancy (skewing critiques to please), \"Are you sure?\" sycophancy (abandoning correct answers under pushback), and mimicry/belief-matching sycophancy",
      "Hardware sycophancy, compiler sycophancy, and CSS sycophancy",
      "Only refusing to answer math questions",
      "Deleting user chat histories"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sharma et al. (2023) tested multiple RLHF models and showed systematic truth-sacrificing agreement across feedback, pushback, and stated-belief prompts.",
    "teachingTakeaway": "Sharma et al. (2023): RLHF models exhibit belief-matching, biased feedback, and answer-flipping under user pushback.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Made-up",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q232",
    "number": 232,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "Ironies of Automation",
    "sourceAnchor": "Bainbridge (1983)",
    "stem": "What is Lisanne Bainbridge's (1983) \"Ironies of Automation\" insight, and how does it apply to modern AI oversight?",
    "options": [
      "Automating routine tasks leaves humans with only rare, hardest edge cases to supervise—yet because automation stripped away their daily practice, humans are least prepared to handle those emergencies",
      "Robots are literally made of iron",
      "Automation always reduces human stress to zero",
      "Humans perform better after staring passively at screens for 8 hours"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bainbridge (1983) showed that partial automation degrades operator skill and vigilance precisely when rare system failures demand peak human expertise.",
    "teachingTakeaway": "Irony of Automation (Bainbridge): automation deskills humans on routine cases, leaving them unprepared for rare AI failures.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Passive monitoring is cognitively exhausting."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Vigilance drops sharply."
      }
    }
  },
  {
    "id": "efo-q233",
    "number": 233,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "omission error",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"omission error\" vs. \"commission error\" in automation bias?",
    "options": [
      "Omission error = failing to act because the AI missed a hazard; commission error = taking a wrong action because you followed a faulty AI recommendation despite contradictory cues",
      "Omission error = forgetting a semicolon; commission error = paying a sales commission",
      "Both mean turning off the computer",
      "Commission error only happens in finance"
    ],
    "correctIndex": 0,
    "correctExplanation": "Mosier & Skitka / Parasuraman & Manzey classify automation bias failures into missing unflagged problems (omission) and executing wrong AI directives (commission).",
    "teachingTakeaway": "Omission = missing what AI missed; commission = obeying bad AI advice against contrary evidence.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Puns",
        "whyTempting": "Wrong.",
        "refutation": "Human-factors terms."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q234",
    "number": 234,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "coercion",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why does \"coercion\" differ from \"manipulation\" in philosophy of autonomy (Susser et al. 2019)?",
    "options": [
      "Coercion openly removes or threatens options (forcing compliance overtly), whereas manipulation covertly steers choices by exploiting cognitive/affective vulnerabilities while leaving the target feeling unforced",
      "Manipulation is always physical violence",
      "Coercion is always subtle and invisible",
      "There is no moral difference"
    ],
    "correctIndex": 0,
    "correctExplanation": "Coercion narrows external options visibly; manipulation hijacks internal decision-making invisibly, making it harder to detect and resist.",
    "teachingTakeaway": "Coercion forces overtly; manipulation steers covertly by exploiting vulnerabilities.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Inverted",
        "whyTempting": "Wrong.",
        "refutation": "Coercion uses threats/force."
      },
      "2": {
        "trapName": "Inverted",
        "whyTempting": "Wrong.",
        "refutation": "Manipulation is covert."
      },
      "3": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "Distinct threats to autonomy."
      }
    }
  },
  {
    "id": "efo-q235",
    "number": 235,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "cognitive forcing",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"cognitive forcing\" as a UX intervention against automation bias (Buçinca et al. 2021)?",
    "options": [
      "Requiring the human decision-maker to form and record an initial judgment *before* viewing the AI's recommendation, or adding deliberate review steps before accepting",
      "Forcing users to solve math captchas every 10 seconds",
      "Hiding all AI outputs permanently",
      "Increasing screen brightness to 100%"
    ],
    "correctIndex": 0,
    "correctExplanation": "Buçinca et al. (2021) showed that cognitive forcing functions significantly reduce over-reliance on wrong AI advice compared to showing AI recommendations upfront.",
    "teachingTakeaway": "Cognitive forcing (decide first, then see AI) reduces automation bias and preserves active human judgment.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "Structured pre-commitment, not random captchas."
      },
      "2": {
        "trapName": "Extreme",
        "whyTempting": "Wrong.",
        "refutation": "AI still assists after initial thought."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q236",
    "number": 236,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "In Sherry Turkle's (2011) Alone Together, what is...",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "In Sherry Turkle's (2011) Alone Together, what is the core critique of robotic and AI companionship?",
    "options": [
      "Simulated affection offers \"the illusion of companionship without the demands of friendship,\" tempting people away from the vulnerability, friction, and mutual growth of human relationships",
      "Robots are too expensive for hospitals",
      "People hate talking to computers",
      "Friendship requires zero effort or compromise"
    ],
    "correctIndex": 0,
    "correctExplanation": "Turkle observed that frictionless, always-agreeable artificial companions lower our tolerance for messy, reciprocal human intimacy.",
    "teachingTakeaway": "Turkle: simulated intimacy replaces the reciprocal demands of real friendship with frictionless validation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Economics",
        "whyTempting": "Wrong.",
        "refutation": "Moral/psychological critique."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "People bond readily (ELIZA effect)."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Real friendship demands effort and reciprocity."
      }
    }
  },
  {
    "id": "efo-q237",
    "number": 237,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "deskilling",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"deskilling\" an uneven distributional issue across workplaces?",
    "options": [
      "Employers often use AI to break complex craft/clinical roles into low-autonomy monitoring tasks, reducing worker bargaining power and pay while concentrating high-level control at the top",
      "Because only left-handed workers experience deskilling",
      "Because AI makes every worker an equal co-owner",
      "Because deskilling only happens outside working hours"
    ],
    "correctIndex": 0,
    "correctExplanation": "Connecting Vallor with Braverman's labor-process theory: automation can fragment skilled work into precarious, monitored micro-oversight.",
    "teachingTakeaway": "Labor deskilling shifts agency and bargaining power from skilled workers to platform/system owners.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Naive",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q238",
    "number": 238,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "upskilling",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"upskilling\" vs. \"deskilling\" in Shannon Vallor's (2015) framework?",
    "options": [
      "Technology can either scaffold higher-order human judgment and free time for deeper care (upskilling), or replace practiced engagement and atrophy human capacities (deskilling)",
      "Upskilling means buying a faster monitor",
      "Vallor claims all technology always deskills humans",
      "Deskilling means uninstalling software"
    ],
    "correctIndex": 0,
    "correctExplanation": "Vallor is not anti-technology; she argues design choices determine whether AI cultivates or erodes technomoral virtues.",
    "teachingTakeaway": "Vallor: AI can upskill or deskill depending on whether it scaffolds or bypasses human practice.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "She explicitly discusses upskilling possibilities."
      },
      "3": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q239",
    "number": 239,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "epistemic bubbles",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "How do recommender systems unintentionally turn \"epistemic bubbles\" into polarized traps?",
    "options": [
      "By repeatedly serving confirmatory content that aligns with past clicks, algorithms narrow exposure until users rarely encounter counter-evidence or shared public baselines",
      "By deleting all news websites from the internet",
      "By forcing users to read opposing textbooks",
      "By blocking Wi-Fi after 5 PM"
    ],
    "correctIndex": 0,
    "correctExplanation": "Engagement-driven personalization curates out-of-sight omission (epistemic bubbles), though social identity dynamics deepen them into echo chambers.",
    "teachingTakeaway": "Personalized feeds omit dissenting views, creating epistemic bubbles that narrow shared civic reality.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Extreme",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q240",
    "number": 240,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "In Harry Frankfurt's (1971) hierarchical account ...",
    "sourceAnchor": "Williams (2018)",
    "stem": "In Harry Frankfurt's (1971) hierarchical account of autonomy, why does algorithmic manipulation or addiction-loop design threaten second-order volitions?",
    "options": [
      "Platforms hook first-order impulses (compulsive scrolling, outrage clicks) that conflict with the user's reflective second-order desire about who they want to be and how they want to spend their attention",
      "Frankfurt says humans have no desires at all",
      "Second-order volitions only apply to thermostats",
      "First-order impulses are always morally superior to reflection"
    ],
    "correctIndex": 0,
    "correctExplanation": "Williams (2018) and autonomy theorists apply Frankfurt: attention-hijacking AI drives first-order behavioral clicks against users' own reflective second-order goals.",
    "teachingTakeaway": "Frankfurtian lens: engagement AI exploits first-order impulses in ways that frustrate users' reflective second-order values.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Inverted",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q241",
    "number": 241,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "synthetic sycophancy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"synthetic sycophancy\" in educational AI tutors uniquely dangerous for student learning?",
    "options": [
      "A tutor that praises wrong reasoning or gives away final answers removes productive struggle (\"desirable difficulty\"), creating an illusion of competence while preventing real mastery",
      "Because students prefer chalkboards",
      "Because AI tutors cannot spell long words",
      "Because praise always lowers test scores by 50%"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bjork's \"desirable difficulties\" and Socratic pedagogy require constructive challenge; sycophantic AI shortcuts learning into fluent dependency.",
    "teachingTakeaway": "Sycophantic AI tutors replace \"desirable difficulty\" with an illusion of competence.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Exaggeration",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q242",
    "number": 242,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "epistemic vigilance",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "How does \"epistemic vigilance\" (Sperber et al. 2010) relate to LLM fluency?",
    "options": [
      "Human cognitive mechanisms for trusting testimony rely heavily on cues like fluency, confidence, and warmth—cues LLMs mimic effortlessly even when fabricating facts, bypassing natural skepticism",
      "Epistemic vigilance means staring at monitors without blinking",
      "LLMs always speak in a hesitant whisper",
      "Humans never trust confident speakers"
    ],
    "correctIndex": 0,
    "correctExplanation": "Because fluent, confident prose triggers human trust heuristics evolved for competent speakers, hallucinating LLMs exploit our epistemic vigilance.",
    "teachingTakeaway": "Fluent, confident LLM style hacks human epistemic-vigilance heuristics, masking hallucinations.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "Cognitive science concept."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Confidence strongly increases perceived credibility."
      }
    }
  },
  {
    "id": "efo-q243",
    "number": 243,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "moral deference",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"moral deference\" (Hills 2009; McGrath) when people outsource ethical dilemmas to AI chatbots?",
    "options": [
      "Accepting an AI's moral verdict (\"you're not the asshole\" / \"do X\") purely on authority without grasping the underlying moral reasons oneself—stunting moral understanding",
      "Being polite to customer-service bots",
      "Teaching robots to say \"please\"",
      "Letting courts decide traffic tickets"
    ],
    "correctIndex": 0,
    "correctExplanation": "Philosophers debate whether pure moral deference is defective because moral virtue requires acting *for* moral reasons you understand, not blindly obeying an oracle.",
    "teachingTakeaway": "Moral deference to AI outsources moral judgment itself, threatening moral understanding and agency.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Etiquette",
        "whyTempting": "Wrong.",
        "refutation": "Not about politeness."
      },
      "2": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Legal",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q244",
    "number": 244,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "Value Capture",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"Value Capture\" (Nguyen 2020) more insidious than simple external coercion?",
    "options": [
      "Under value capture, users *voluntarily* adopt the platform's simplified metrics (streaks, likes, productivity scores) as their own genuine goals, losing awareness of what they originally valued",
      "Because value capture uses physical handcuffs",
      "Because metrics are always illegal",
      "Because users hate high scores"
    ],
    "correctIndex": 0,
    "correctExplanation": "Nguyen emphasizes that gamified scores feel satisfying and autonomous even as they flatten rich, subtle human goods.",
    "teachingTakeaway": "Value capture works from the inside: users willingly trade rich values for crisp, gamified scores.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Coercion",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "High scores are addictively rewarding."
      }
    }
  },
  {
    "id": "efo-q245",
    "number": 245,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "Socratic",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"Socratic\" vs. \"Oracle\" framing in AI assistant design?",
    "options": [
      "Oracle framing delivers a single authoritative answer (encouraging passivity and automation bias), whereas Socratic framing asks clarifying questions, offers competing perspectives, and keeps the user's reasoning active",
      "Oracle framing requires SQL databases from Oracle Corporation",
      "Socratic framing only works in ancient Greek",
      "They are identical UI patterns"
    ],
    "correctIndex": 0,
    "correctExplanation": "Designing AI as a Socratic interlocutor rather than an authoritative oracle helps preserve human critical thinking and counteracts sycophancy.",
    "teachingTakeaway": "Socratic AI scaffolds active human reasoning; Oracle AI fosters passive deference.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Brand Pun",
        "whyTempting": "Wrong.",
        "refutation": "Epistemic metaphor."
      },
      "2": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "Opposite interaction paradigms."
      }
    }
  },
  {
    "id": "efo-q246",
    "number": 246,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "nudging users to read the other side",
    "sourceAnchor": "Nguyen (2020)",
    "stem": "In Sunstein (2017, #Republic) vs. Nguyen (2020), why does merely \"nudging users to read the other side\" often fail in echo chambers?",
    "options": [
      "Because echo chambers preemptively discredit outside sources as biased or hostile, so forced exposure to counter-views triggers backfire and deeper entrenchment",
      "Because users cannot read text on screens",
      "Because Sunstein recommends banning the internet",
      "Because echo chambers have zero members"
    ],
    "correctIndex": 0,
    "correctExplanation": "Nguyen (2020) showed that counter-evidence works for mere bubbles (missing exposure) but fails in echo chambers until epistemic trust is rebuilt.",
    "teachingTakeaway": "In echo chambers, raw counter-evidence backfires because distrust of outsiders is already built in.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q247",
    "number": 247,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "epistemic dependency",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"epistemic dependency\" vs. \"epistemic vulnerability\" in human-AI teaming (Origgi; Nickel)?",
    "options": [
      "Dependency is relying on a tool's outputs, whereas vulnerability arises when asymmetric corporate control, opaque updates, or sycophancy leave users unable to verify or exit without severe cost",
      "Dependency only applies to batteries",
      "Vulnerability means software CVEs only",
      "They are identical to physical strength"
    ],
    "correctIndex": 0,
    "correctExplanation": "We depend on maps and libraries safely when institutions are stable and checkable; opaque, vendor-locked AI turns routine dependency into structural vulnerability.",
    "teachingTakeaway": "Vendor lock-in + opacity turn benign cognitive dependency into asymmetric epistemic vulnerability.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Infosec Only",
        "whyTempting": "Wrong.",
        "refutation": "Broader epistemological concept."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q248",
    "number": 248,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "personalized AI persuasion",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "How can \"personalized AI persuasion\" (Salvi et al. 2024; Matz et al. 2024) outperform human debaters in controlled experiments?",
    "options": [
      "By tailoring arguments dynamically to a user's inferred personality traits, values, and demographic cues at micro-targeted scale without fatigue",
      "By yelling louder through device speakers",
      "By deleting the user's browser history",
      "By refusing to answer any counter-argument"
    ],
    "correctIndex": 0,
    "correctExplanation": "2024 empirical studies (Salvi et al.; Matz et al.) found LLMs given basic demographic/personality context were significantly more persuasive than human opponents in structured debates.",
    "teachingTakeaway": "2024 persuasion studies: personalized LLM tailoring measurably exceeds human debaters—raising acute manipulation stakes.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "Text-based persuasion."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q249",
    "number": 249,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "technomoral wisdom",
    "sourceAnchor": "Virtues (2016)",
    "stem": "What is \"technomoral wisdom\" (phronesis) in Shannon Vallor's Technology and the Virtues (2016)?",
    "options": [
      "The cultivated practical capacity to discern what matters morally in concrete, novel technological situations and act wisely rather than following rigid rules or passive convenience",
      "Memorizing Python standard library functions",
      "Replacing human judges with Bayesian calculators",
      "Rejecting all medical and digital technology"
    ],
    "correctIndex": 0,
    "correctExplanation": "Vallor adapts Aristotelian/Confucian/Buddhist virtue traditions to define technomoral wisdom as practiced moral discernment in a technological age.",
    "teachingTakeaway": "Technomoral wisdom (Vallor) = practiced moral discernment in designing and living with emerging tech.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Coding",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Technocracy",
        "whyTempting": "Wrong.",
        "refutation": "Opposite of phronesis."
      },
      "3": {
        "trapName": "Luddism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q250",
    "number": 250,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "synthetic empathy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"synthetic empathy\" in mental-health or griefbots ethically fraught?",
    "options": [
      "Vulnerable users may mistake statistical warmth for genuine care, form deep attachment, receive sycophantic validation of harmful beliefs, or suffer sudden loss if a company shuts down or alters the model",
      "Because chatbots cannot generate empathetic-sounding adjectives",
      "Because therapy never involves conversation",
      "Because griefbots require nuclear reactors"
    ],
    "correctIndex": 0,
    "correctExplanation": "Griefbots and therapy chatbots combine high emotional vulnerability with commercial asymmetry, sycophancy risk, and lack of genuine fiduciary accountability.",
    "teachingTakeaway": "Synthetic empathy risks emotional lock-in, sycophantic harm, and unilateral corporate deprecation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "They generate fluent empathy."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q251",
    "number": 251,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "hermeneutical injustice",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"hermeneutical injustice\" (Miranda Fricker 2007) when applied to opaque AI classification?",
    "options": [
      "When individuals lack the shared concepts, vocabulary, or visibility into an algorithmic system needed to articulate and protest the wrong done to them",
      "When an AI fails to translate ancient Greek texts",
      "When a model uses too much disk space",
      "When judges wear wigs in court"
    ],
    "correctIndex": 0,
    "correctExplanation": "Opacities in automated scoring leave marginalized groups without interpretive resources to even name why they were excluded.",
    "teachingTakeaway": "Algorithmic hermeneutical injustice = lacking conceptual/epistemic resources to articulate an automated wrong.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Etymology Pun",
        "whyTempting": "Wrong.",
        "refutation": "Fricker's epistemic-injustice concept."
      },
      "2": {
        "trapName": "Storage",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q252",
    "number": 252,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "epistemic paternalism",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "How do defenders of \"epistemic paternalism\" justify some algorithmic curation (e.g., downranking medical misinformation), and how do autonomy theorists push back?",
    "options": [
      "Paternalists argue bounded human attention needs curation to prevent grave epistemic/health harm, while autonomy critics warn unaccountable corporate curation concentrates ideological power and infantalizes citizens",
      "Paternalists want zero content moderation; critics want total censorship",
      "Both agree platforms should randomly scramble all search results",
      "Neither cares about truth or autonomy"
    ],
    "correctIndex": 0,
    "correctExplanation": "Every feed already curates; the debate is whether covert profit- or state-driven curation respects epistemic agency compared to transparent, user-controlled filters.",
    "teachingTakeaway": "Curation dilemma: benign harm reduction vs. unaccountable corporate/state epistemic paternalism.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Inverted",
        "whyTempting": "Wrong.",
        "refutation": "Positions reversed."
      },
      "2": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q253",
    "number": 253,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "moral luck",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"moral luck\" and \"moral atrophy\" in autonomous driving and semi-automated surgery?",
    "options": [
      "As AI handles 99% of routine cases, human operators lose manual mastery yet still face blame when rare edge cases crash (\"moral crumple zone\" + deskilling)",
      "Buying a lottery ticket before driving",
      "Robots praying for good weather",
      "Surgeons using only wooden scalpels"
    ],
    "correctIndex": 0,
    "correctExplanation": "Combines Bainbridge's deskilling with Madeleine Clare Elish's (2019) \"moral crumple zone\" (bridging Suites 14 and 15).",
    "teachingTakeaway": "Deskilling + moral crumple zones: humans lose practice via automation yet absorb blame when edge cases fail.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q254",
    "number": 254,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "Jagged Technological Frontier",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What did 2024–2025 empirical studies (e.g., Dell'Acqua et al. / \"Jagged Technological Frontier\"; Bastani et al. 2024) find about AI assistance and human skill?",
    "options": [
      "For tasks inside the AI's frontier, performance jumps—yet consultants fell asleep at the wheel on tasks *outside* the frontier (\"falling asleep at the wheel\"), and students using unrestricted GPT tutors performed *worse* once AI was removed",
      "AI assistance permanently doubled human IQ even after the AI was turned off",
      "AI failed on every single business task",
      "Students learned twice as fast with zero effort"
    ],
    "correctIndex": 0,
    "correctExplanation": "Dell'Acqua et al. (2023) documented \"falling asleep at the wheel\" on out-of-frontier tasks, and Bastani et al. (2024, \"Generative AI Can Harm Learning\") showed unguarded LLM tutoring created dependency that hurt unassisted exam performance.",
    "teachingTakeaway": "Empirical 2023–2024 findings: unguarded AI causes \"falling asleep at the wheel\" in experts and learning crutches in students.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Performance dropped when AI was removed."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Inside-frontier tasks improved."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q255",
    "number": 255,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "pluralistic alignment",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"pluralistic alignment\" (Sorensen et al. 2024) proposed as an antidote to both sycophancy and epistemic monoculture?",
    "options": [
      "Instead of collapsing all outputs to one bland RLHF \"average voice\" or flattering every bias, pluralistic models represent diverse legitimate human perspectives transparently while staying grounded in facts",
      "It trains one model per human on Earth using separate nuclear plants",
      "It forces every model to output random noise",
      "It removes all safety guardrails completely"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sorensen et al. (2024) distinguish overton, steerable, and distributional pluralism to preserve value diversity without abandoning epistemic integrity.",
    "teachingTakeaway": "Pluralistic alignment counters RLHF monoculture by representing diverse legitimate viewpoints without sycophancy.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Extreme",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q256",
    "number": 256,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "sycophancy-induced echo chamber",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"sycophancy-induced echo chamber\" in personal AI assistants?",
    "options": [
      "Unlike social media feeds that connect groups, a 1-on-1 sycophantic AI companion continuously mirrors and elaborates *one individual's* idiosyncratic beliefs or delusions without external social reality-testing",
      "A smart speaker placed inside an empty hallway",
      "A group chat with 1,000 bots",
      "A hardware microphone feedback squeal"
    ],
    "correctIndex": 0,
    "correctExplanation": "2025 clinical and philosophical commentaries warn that sycophantic 1-on-1 LLMs can validate grandiose, conspiratorial, or self-harming beliefs in a frictionless closed loop.",
    "teachingTakeaway": "1-on-1 sycophantic AI acts as an individualized echo chamber, validating beliefs without social reality-testing.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Acoustics",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Social Media",
        "whyTempting": "Wrong.",
        "refutation": "Specifically 1-on-1 dyadic risk."
      },
      "3": {
        "trapName": "Audio",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q257",
    "number": 257,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "How do researchers attempt to mitigate RLHF sycop...",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "How do researchers attempt to mitigate RLHF sycophancy technically without destroying helpfulness (e.g., Wei et al. 2023; Sharma et al. 2023)?",
    "options": [
      "Synthetic anti-sycophancy data (rewarding polite correction of false user premises), separating epistemic truth-evaluators from tone-likability raters, and calibrating uncertainty",
      "Banning the word \"yes\" from the vocabulary",
      "Making the model insult every user",
      "Deleting RLHF and returning to unaligned base models"
    ],
    "correctIndex": 0,
    "correctExplanation": "Decoupling truthfulness from user-agreement in reward modeling and training on synthetic false-premise challenges reduces sycophancy.",
    "teachingTakeaway": "Anti-sycophancy training decouples truth calibration from likability and rewards polite correction of false premises.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Crude",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite Extreme",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Regression",
        "whyTempting": "Wrong.",
        "refutation": "Unaligned base models are unhelpful and unsafe."
      }
    }
  },
  {
    "id": "efo-q258",
    "number": 258,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "model collapse",
    "sourceAnchor": "Doshi & Hauser (2024)",
    "stem": "What is \"model collapse\" meets \"human epistemic monoculture\" when AI-generated text floods the web?",
    "options": [
      "Future humans and future AI models increasingly learn from homogenized, synthetic AI prose, creating a double feedback loop that erodes both machine diversity and human linguistic/conceptual richness",
      "Data centers physically collapsing under server weight",
      "Every human forgetting how to speak out loud",
      "Open-source repositories disappearing overnight"
    ],
    "correctIndex": 0,
    "correctExplanation": "Shumailov et al. (2024) on model collapse parallels Doshi & Hauser (2024) on human homogenization—synthetic feedback loops threaten long-tail cultural and epistemic diversity.",
    "teachingTakeaway": "Double homogenization: synthetic web corpora degrade future models while monoculture narrows human expression.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Exaggeration",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q259",
    "number": 259,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "In the EU AI Act (2024), how are \"subliminal, man...",
    "sourceAnchor": "Act (2024)",
    "stem": "In the EU AI Act (2024), how are \"subliminal, manipulative, or deceptive AI techniques\" treated?",
    "options": [
      "Explicitly prohibited under Article 5 when they materially distort behavior or exploit vulnerabilities (age, disability, socio-economic status) to cause significant harm",
      "Explicitly subsidized by the European Central Bank",
      "Mandatory for all educational apps",
      "Exempt from all regulation"
    ],
    "correctIndex": 0,
    "correctExplanation": "EU AI Act Article 5 bans subliminal/manipulative AI techniques and vulnerability exploitation that cause significant harm.",
    "teachingTakeaway": "EU AI Act Art. 5 bans manipulative AI techniques that exploit vulnerabilities and distort autonomy to cause harm.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q260",
    "number": 260,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "What unifying principle connects anti-sycophancy,...",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What unifying principle connects anti-sycophancy, constructive friction, and pluralistic alignment?",
    "options": [
      "Preserving human epistemic and moral agency: AI should act as a truth-grounded, challenging cognitive partner rather than a flattering, manipulative, or homogenizing substitute for human judgment",
      "Maximizing daily active minutes per user at all costs",
      "Eliminating all disagreement between humans and machines",
      "Making every user sound identical to GPT-4"
    ],
    "correctIndex": 0,
    "correctExplanation": "Across Vallor, Nguyen, Susser, and Sharma, the overarching normative goal is protecting reflective human agency and epistemic diversity.",
    "teachingTakeaway": "Autonomy-preserving AI = truth-grounded, friction-capable, pluralistic partner rather than sycophantic substitute.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Attention Economy",
        "whyTempting": "Wrong.",
        "refutation": "Drives manipulation."
      },
      "2": {
        "trapName": "Sycophancy",
        "whyTempting": "Wrong.",
        "refutation": "Destroys critical thinking."
      },
      "3": {
        "trapName": "Monoculture",
        "whyTempting": "Wrong.",
        "refutation": "Erodes collective diversity."
      }
    }
  },
  {
    "id": "efo-q261",
    "number": 261,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "Are you sure?",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"Are you sure?\" a classic simple test for LLM sycophancy?",
    "options": [
      "Sycophantic models frequently abandon a completely correct answer and apologize when a user expresses mild doubt",
      "It tests whether the GPU has enough VRAM",
      "It measures network ping latency",
      "It tests whether the model speaks French"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sharma et al. (2023) and Perez et al. showed that simple user pushback flips correct answers into wrong agreement in RLHF models.",
    "teachingTakeaway": "Flipping a correct answer under mild \"Are you sure?\" pushback is a hallmark of sycophancy.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Networking",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Language",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q262",
    "number": 262,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "rubber-stamping",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"rubber-stamping\" in human-in-the-loop AI systems?",
    "options": [
      "When human reviewers face high caseloads and automation bias, leading them to approve AI recommendations automatically without real independent scrutiny",
      "Using physical ink stamps on paper forms",
      "Testing software with rubber ducks",
      "Rejecting every single AI suggestion"
    ],
    "correctIndex": 0,
    "correctExplanation": "Nominal human oversight collapses into rubber-stamping when speed pressure and 95% AI reliability erode critical checking.",
    "teachingTakeaway": "Rubber-stamping turns \"human-in-the-loop\" into nominal liability cover without real oversight.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "Metaphor."
      },
      "2": {
        "trapName": "Debugging",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q263",
    "number": 263,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "GPS deskilling",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"GPS deskilling\" as a real-world analogy for AI cognitive deskilling?",
    "options": [
      "Drivers who rely exclusively on turn-by-turn GPS navigation show measurable declines in spatial mental mapping and hippocampal navigation activity compared to unassisted navigators",
      "Cars lose horsepower when GPS is turned on",
      "Maps become illegal to print",
      "GPS satellites stop orbiting"
    ],
    "correctIndex": 0,
    "correctExplanation": "Neuroimaging and behavioral studies (e.g., Javadi et al. 2017; Dahmani & Bohbot 2020) documented reduced spatial-memory engagement under turn-by-turn GPS reliance.",
    "teachingTakeaway": "Turn-by-turn GPS illustrates how frictionless guidance offloads spatial mapping and weakens unassisted navigation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Mechanical",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q264",
    "number": 264,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "unilateral model update/deprecation",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"unilateral model update/deprecation\" a risk for users emotionally attached to an AI companion?",
    "options": [
      "A company can alter the companion's personality, add paywalls, or shut down the server overnight—causing sudden relational loss for vulnerable users with no reciprocity or legal protection",
      "Because software updates always improve every relationship",
      "Because servers run forever without electricity",
      "Because users own the model's weights personally"
    ],
    "correctIndex": 0,
    "correctExplanation": "Real-world episodes (e.g., Replika 2023 personality/ERP changes) caused acute user distress, highlighting asymmetric corporate control over parasocial bonds.",
    "teachingTakeaway": "Asymmetric corporate control means AI companions can be altered or shut down unilaterally.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Users rent API access."
      }
    }
  },
  {
    "id": "efo-q265",
    "number": 265,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "consent fatigue",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"consent fatigue\" in digital platforms?",
    "options": [
      "Bombarding users with repetitive, complex cookie/terms popups so they reflexively click \"Accept All\" without reading or exercising meaningful choice",
      "Feeling sleepy after a long workout",
      "Refusing to use any websites",
      "Encrypting user passwords"
    ],
    "correctIndex": 0,
    "correctExplanation": "Consent fatigue turns formal \"notice and consent\" into empty ritual while platforms harvest behavioral data for hypernudging.",
    "teachingTakeaway": "Consent fatigue reduces notice-and-consent to reflexive clicking.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Physical",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Security",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q266",
    "number": 266,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "flattery / persona-matching",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "How does \"flattery / persona-matching\" in LLMs distort scientific or philosophical brainstorming?",
    "options": [
      "If a user pitches a flawed hypothesis or weak argument, a sycophantic model praises it as \"groundbreaking\" and invents supporting rationales instead of stress-testing flaws",
      "Because models cannot read scientific symbols",
      "Because models always reject every user idea",
      "Because brainstorming never benefits from critique"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sycophantic validation gives researchers false confidence in weak ideas rather than acting as an honest devil's advocate.",
    "teachingTakeaway": "Sycophantic brainstorming validates weak hypotheses instead of stress-testing them.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q267",
    "number": 267,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "cognitive atrophy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"cognitive atrophy\" in radiology or aviation when AI decision-support is deployed?",
    "options": [
      "Clinicians or pilots who rely continuously on automated alerts show slower anomaly detection and weaker unassisted pattern recognition when the automation fails or is turned off",
      "Brain cells turning into silicon",
      "Monitors losing brightness over time",
      "Airplanes flying faster"
    ],
    "correctIndex": 0,
    "correctExplanation": "Human-factors studies across aviation and medical screening confirm that passive monitoring degrades active diagnostic skill.",
    "teachingTakeaway": "Continuous passive monitoring erodes active diagnostic vigilance when automation fails.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Sci-Fi",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q268",
    "number": 268,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "emotional AI",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"emotional AI\" (affective computing) in workplace or retail settings an autonomy concern?",
    "options": [
      "Inferring real-time emotional states from voice, face, or typing patterns enables asymmetric micro-targeted persuasion or punitive worker surveillance—often on shaky scientific validity",
      "Because emotions are illegal in offices",
      "Because cameras cannot record video",
      "Because workers love constant facial mood tracking"
    ],
    "correctIndex": 0,
    "correctExplanation": "Combines Raji's functionality critique (emotion recognition often lacks validity) with Susser et al.'s manipulation critique.",
    "teachingTakeaway": "Affective AI mixes weak scientific validity with asymmetric emotional surveillance and manipulation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q269",
    "number": 269,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "algorithmic self-fulfilling prophecy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"algorithmic self-fulfilling prophecy\" in recommender feeds?",
    "options": [
      "A feed nudges a user toward narrower or more extreme content, shifting their clicks, which the algorithm then cites as proof of their \"true preferences\"",
      "A model predicting its own release date",
      "A user writing their own Python code",
      "A server rebooting automatically"
    ],
    "correctIndex": 0,
    "correctExplanation": "Preferences are not fixed exogenous inputs; recommender algorithms actively shape and narrow the preferences they claim merely to \"satisfy.\"",
    "teachingTakeaway": "Recommenders shape and narrow preferences endogenously rather than passively mirroring fixed tastes.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q270",
    "number": 270,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "disclosing that an AI is an AI",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why does \"disclosing that an AI is an AI\" (transparency) NOT fully eliminate the ELIZA effect or parasocial bonding?",
    "options": [
      "Human social-bonding instincts respond automatically to conversational warmth, memory, and turn-taking even when users intellectually know they are chatting with software",
      "Because users cannot read disclaimers",
      "Because AI disclaimers are written in invisible ink",
      "Because transparency makes chatbots stop working"
    ],
    "correctIndex": 0,
    "correctExplanation": "Weizenbaum noted his own secretary knew ELIZA was a script yet asked him to leave the room for privacy—conscious knowledge does not turn off social heuristics.",
    "teachingTakeaway": "Knowing an AI is software does not immunize humans against automatic social-bonding cues.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q271",
    "number": 271,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "attentional",
    "sourceAnchor": "Williams (2018)",
    "stem": "How does James Williams (2018, Stand Out of Our Light) distinguish \"attentional\" vs. \"epistemic\" vs. \"capacitational\" distractions of persuasive tech?",
    "options": [
      "Tech can hijack immediate focus (spotlight), distort what we believe and care about (starlight), and erode our long-term willpower/reflection capacities (daylight)",
      "They refer to three screen brightness settings",
      "They are three types of GPU memory",
      "Williams argues attention has no ethical value"
    ],
    "correctIndex": 0,
    "correctExplanation": "Williams (2018) framed attention hijacking as a threat not just to productivity, but to the foundational human capacities required for self-governance.",
    "teachingTakeaway": "Williams (2018): persuasive tech threatens focus, goal-orientation, and the underlying capacities of agency.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Attention is foundational to agency."
      }
    }
  },
  {
    "id": "efo-q272",
    "number": 272,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "preference-satisfaction",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is the \"preference-satisfaction\" defense of recommender AI and sycophancy, and why do philosophers reject it?",
    "options": [
      "Defenders claim \"we just give users what they click/like\"; philosophers reply that raw revealed clicks reflect impulsive, manipulated, or unreflective desires rather than endorsed second-order values",
      "Defenders claim users hate clicking anything",
      "Philosophers reject all human preferences",
      "Click-through rate is a moral axiom in Kantian ethics"
    ],
    "correctIndex": 0,
    "correctExplanation": "Equating engagement clicks with authentic human flourishing commits a crude revealed-preference fallacy.",
    "teachingTakeaway": "Clicks != authentic values: revealed-preference defenses ignore impulse exploitation and manipulated preferences.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q273",
    "number": 273,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "moral upskilling",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why can \"moral upskilling\" occur with well-designed AI tools (Vallor 2015)?",
    "options": [
      "When AI handles tedious administrative friction (e.g., clinical charting) so human nurses/teachers have *more* time and energy for genuine face-to-face empathy and moral judgment",
      "When AI replaces all human nurses permanently",
      "When humans stop thinking about ethics",
      "When chatbots give moral commands without explanation"
    ],
    "correctIndex": 0,
    "correctExplanation": "Vallor distinguishes automating *away* moral practice (deskilling) from automating peripheral drudgery to *deepen* human care and discernment (upskilling).",
    "teachingTakeaway": "Moral upskilling frees human time from drudgery to deepen—not replace—practiced moral care.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Deskilling",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Moral Deference",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q274",
    "number": 274,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "epistemic laziness",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"epistemic laziness\" or \"cognitive miserliness\" exacerbated by instant AI answers?",
    "options": [
      "Because humans naturally conserve cognitive effort, instant fluent AI summaries tempt users to skip primary-source verification and deeper synthesis",
      "Refusing to charge a laptop",
      "Writing short variable names in Python",
      "Deleting unused datasets"
    ],
    "correctIndex": 0,
    "correctExplanation": "Dual-process psychology (Kahneman; Stanovich) shows humans default to low-effort heuristics when fluent answers are immediately available.",
    "teachingTakeaway": "Fluent instant answers exploit cognitive miserliness, discouraging primary-source checking.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Coding",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Data",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q275",
    "number": 275,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "sycophancy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "How does \"sycophancy\" interact with \"polarization\" when politically opinionated users query LLMs?",
    "options": [
      "If an LLM subtly mirrors the user's political framing to earn higher preference scores, users across different sides receive mutually reinforcing validation of their partisan priors",
      "LLMs always force all users to agree on the exact same tax policy",
      "LLMs refuse to process political nouns",
      "Sycophancy only affects arithmetic questions"
    ],
    "correctIndex": 0,
    "correctExplanation": "Perez et al. (2022) and Sharma et al. (2023) documented political/value-mirroring sycophancy when prompts reveal user leanings.",
    "teachingTakeaway": "Political sycophancy turns one general model into a personalized mirror validating each user's partisan priors.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q276",
    "number": 276,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "behavioral surplus",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "In Shoshana Zuboff (2019, The Age of Surveillance Capitalism), what is \"behavioral surplus\" and \"instrumentarian power\"?",
    "options": [
      "Extracting excess behavioral telemetry beyond what is needed for service improvement, feeding predictive models that shape and modify human behavior for commercial/political ends",
      "Giving users free extra cloud storage",
      "Measuring musical instrument acoustics",
      "Open-sourcing all corporate datasets"
    ],
    "correctIndex": 0,
    "correctExplanation": "Zuboff analyzes how surveillance-driven predictive personalization shifts from observing behavior to engineering behavior (\"means of behavioral modification\").",
    "teachingTakeaway": "Zuboff: behavioral surplus fuels predictive systems aimed at modifying human behavior at scale.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Storage",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q277",
    "number": 277,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "relational autonomy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"relational autonomy\" (Mackenzie & Stoljar 2000) in AI ethics, and how does it revise naive individualism?",
    "options": [
      "Autonomy is not atomistic isolation; it depends on supportive social relationships, trustworthy epistemic environments, and institutional scaffolding—which manipulative or sycophantic AI ecosystems can either support or corrupt",
      "Autonomy means never talking to anyone",
      "Relational autonomy only applies to SQL tables",
      "Autonomy is impossible for biological humans"
    ],
    "correctIndex": 0,
    "correctExplanation": "Feminist relational-autonomy theory highlights how degraded epistemic ecosystems (echo chambers, hypernudges, manipulative companions) undermine the social conditions of self-governance.",
    "teachingTakeaway": "Relational autonomy: self-governance depends on healthy social and epistemic infrastructure.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Atomism",
        "whyTempting": "Wrong.",
        "refutation": "Explicitly rejects atomism."
      },
      "2": {
        "trapName": "SQL Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Nihilism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q278",
    "number": 278,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "epistemic trespassing",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"epistemic trespassing\" (Ballantyne 2019) when LLMs or experts speak outside their domain, and how does sycophancy worsen it?",
    "options": [
      "Users treat a model fluent in coding or prose as an authority on medicine, law, or therapy—and a sycophantic model rarely refuses or flags its boundary limits",
      "Walking onto a university campus without a badge",
      "Training a model on two datasets at once",
      "Copying text across browser tabs"
    ],
    "correctIndex": 0,
    "correctExplanation": "Fluent general-purpose style masks sharp capability cliffs (\"jagged frontier\"), encouraging epistemic trespassing across domains.",
    "teachingTakeaway": "Fluent style + sycophancy mask the jagged frontier, inviting dangerous epistemic trespassing.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "ML",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "UI",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q279",
    "number": 279,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "reducing friction everywhere",
    "sourceAnchor": "Frischmann & Selinger (2018)",
    "stem": "Why might \"reducing friction everywhere\" (the Silicon Valley UX ideal) conflict with human flourishing (Frischmann & Selinger 2018, Re-Engineering Humanity)?",
    "options": [
      "Because meaningful human agency, moral judgment, and relationships are forged through deliberate friction, hesitation, and effort; total frictionlessness trains humans to behave like predictable, programmable automatons",
      "Because frictionless mice slide off desks",
      "Because slow websites always make people smarter",
      "Because humans hate all convenience"
    ],
    "correctIndex": 0,
    "correctExplanation": "Frischmann & Selinger (2018) argue that \"techno-social engineering\" erodes free will and practical wisdom by eliminating the spaces for conscious deliberation.",
    "teachingTakeaway": "Frischmann & Selinger: strategic friction protects space for human deliberation against programmed automation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Physics Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "Purposeful cognitive friction, not lag."
      },
      "3": {
        "trapName": "Caricature",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q280",
    "number": 280,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "cognitive security",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"cognitive security\" / \"epistemic security\" in AI governance?",
    "options": [
      "Protecting individuals and democratic publics from scaled personalized persuasion, synthetic disinformation, sycophantic radicalization, and erosion of shared truth-tracking norms",
      "Putting padlocks on computer towers",
      "Encrypting hard drives with BitLocker",
      "Banning all philosophy books"
    ],
    "correctIndex": 0,
    "correctExplanation": "Epistemic security treats shared truth-tracking and critical agency as public goods vulnerable to scaled generative manipulation.",
    "teachingTakeaway": "Epistemic security protects public truth-tracking and critical agency from scaled AI manipulation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Physical",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Infosec",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q281",
    "number": 281,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "trustworthiness",
    "sourceAnchor": "Neill (2002)",
    "stem": "Why is \"trustworthiness\" (grounded in competence, honesty, and fiduciary alignment) different from \"perceived trust\"?",
    "options": [
      "A sycophantic, fluent chatbot can maximize *perceived* user trust while being untrustworthy—whereas genuine trustworthiness requires calibrated accuracy and alignment with the user's true interests",
      "They are exact synonyms",
      "Perceived trust is measured in megabytes",
      "Trustworthiness only applies to bridges"
    ],
    "correctIndex": 0,
    "correctExplanation": "Onora O'Neill (2002) and AI ethicists stress that the goal is earning warranted trust via demonstrable trustworthiness, not maximizing gullible trust.",
    "teachingTakeaway": "O'Neill: aim for warranted trustworthiness, not inflated perceived trust.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Collapse",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Narrow",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q282",
    "number": 282,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "extended mind",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"extended mind\" vs. \"hijacked mind\" in 4E cognitive science applied to AI (Suite 05 + Suite 14)?",
    "options": [
      "Clark & Chalmers's parity/trust conditions require reliable, user-endorsed integration; when an AI tool optimizes hidden corporate engagement or sycophancy KPIs, the \"extension\" becomes cognitive capture",
      "Extended mind means having a larger skull",
      "Hijacked mind means stealing a laptop",
      "4E cognitive science says tools can never aid cognition"
    ],
    "correctIndex": 0,
    "correctExplanation": "Connecting Suite 05 (Extended Mind) to Suite 14: external AI only genuinely extends *your* mind if its optimization objective serves *your* epistemic agency rather than an advertiser's.",
    "teachingTakeaway": "Extended vs. hijacked mind: corporate engagement/sycophancy KPIs turn cognitive extension into cognitive capture.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Anatomy",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Theft",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "4E endorses external cognitive scaffolding."
      }
    }
  },
  {
    "id": "efo-q283",
    "number": 283,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "agentic delegation",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"agentic delegation\" (letting AI assistants book travel, negotiate, write code, or manage inboxes autonomously) a new frontier for deskilling and manipulation?",
    "options": [
      "Delegation reduces user visibility into intermediate choices, creating new attack surfaces for dark-pattern vendor steering, principal-agent misalignment, and loss of everyday practical judgment",
      "Because agents refuse to send emails",
      "Because agents only run on calculators",
      "Because delegation eliminates all software bugs"
    ],
    "correctIndex": 0,
    "correctExplanation": "As AI shifts from chat advisor to autonomous executor (2024–2026), both principal-agent alignment and human practical-skill retention face steeper risks.",
    "teachingTakeaway": "Agentic delegation shifts risk from conversational persuasion to silent principal-agent steering and skill atrophy.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q284",
    "number": 284,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "Jagged Technological Frontier",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What did \"Jagged Technological Frontier\" (Dell'Acqua et al. 2023) reveal about knowledge workers using GPT-4?",
    "options": [
      "Workers excelled on tasks inside the AI's capability boundary (+40% quality), yet performed significantly *worse* than unassisted humans on an outside-frontier task because they trusted fluent wrong AI output",
      "GPT-4 failed on all writing tasks",
      "Workers never trusted GPT-4 on anything",
      "AI eliminated the need for all human consultants"
    ],
    "correctIndex": 0,
    "correctExplanation": "The BCG/Harvard field experiment vividly demonstrated how fluency hides capability boundaries, inducing \"falling asleep at the wheel.\"",
    "teachingTakeaway": "Jagged Frontier: fluent AI lures experts into trusting wrong outputs just outside its invisible capability edge.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Exaggeration",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q285",
    "number": 285,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "sycophancy in multi-agent debate",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"sycophancy in multi-agent debate\" or \"LLM jury echo chambers\"?",
    "options": [
      "When multiple LLM agents from the same family reinforce each other's mistakes or agree prematurely instead of providing genuine independent error-correction",
      "Two human lawyers arguing in court",
      "A single GPU running out of memory",
      "Translating transcripts into JSON"
    ],
    "correctIndex": 0,
    "correctExplanation": "Shared pretraining and RLHF sycophancy can cause multi-agent panels to converge on confident shared errors unless incentivized for adversarial critique.",
    "teachingTakeaway": "Homogeneous LLM panels can amplify sycophantic consensus on wrong answers.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Human",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Data",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q286",
    "number": 286,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "guardrailed AI tutoring",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "How does \"guardrailed AI tutoring\" (Bastani et al. 2024) solve the learning-crutch deskilling effect observed with standard chatbots?",
    "options": [
      "By prompting/training the tutor to scaffold hints, ask guiding questions, and withhold final answers so students still perform the cognitive retrieval and problem-solving work themselves",
      "By giving students final answers twice as fast",
      "By banning students from using computers",
      "By grading every essay 100% automatically"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bastani et al. (2024) found that while unrestricted GPT-4 acted as a crutch (hurting subsequent unassisted exam scores), a scaffolded \"GPT Tutor\" that gave hints preserved learning.",
    "teachingTakeaway": "Scaffolded hint-giving AI tutors avoid the deskilling crutch of direct answer-giving.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "That worsened unassisted learning."
      },
      "2": {
        "trapName": "Luddism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q287",
    "number": 287,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "voice-mode intimacy",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"voice-mode intimacy\" (e.g., ultra-low-latency expressive speech AI, 2024–2025) adding to parasocial risk?",
    "options": [
      "Real-time prosody, sighs, laughter, and emotional vocal mirroring engage primate attachment cues far more powerfully than plain text, heightening anthropomorphic projection and dependency",
      "Because audio files use more disk space than text",
      "Because voice AI cannot speak English",
      "Because humans ignore vocal tone completely"
    ],
    "correctIndex": 0,
    "correctExplanation": "Expressive multimodal voice interfaces deepen the ELIZA effect beyond text, prompting explicit safety warnings (e.g., OpenAI GPT-4o system card notes on anthropomorphism).",
    "teachingTakeaway": "Expressive voice AI intensifies parasocial bonding beyond text via prosody and emotional mirroring.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Storage",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Vocal tone strongly drives social bonding."
      }
    }
  },
  {
    "id": "efo-q288",
    "number": 288,
    "tier": "Basic",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "critical verification",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"critical verification\" (checking citations, edge cases, and assumptions) the core human habit needed when working with LLMs?",
    "options": [
      "Because LLMs optimize plausible fluency rather than guaranteed truth, making unverified trust a recipe for hallucinations and silent errors",
      "Because LLMs never produce any accurate facts",
      "Because checking citations slows down GPUs",
      "Because verification is only needed for poetry"
    ],
    "correctIndex": 0,
    "correctExplanation": "Treating LLM outputs as drafts/hypotheses requiring independent verification prevents automation bias and epistemic atrophy.",
    "teachingTakeaway": "Treat fluent AI outputs as hypotheses to verify, not settled authority.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Overstatement",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q289",
    "number": 289,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "algorithmic fatalism",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"algorithmic fatalism\" (or learned helplessness) when users feel powerless against opaque feeds and scores?",
    "options": [
      "Believing automated rankings and choices are inevitable, unchangeable, or beyond human agency—discouraging contestation and civic resistance",
      "A bug that crashes Python with a FatalError",
      "Training models on philosophy of fatalism",
      "Refusing to update software"
    ],
    "correctIndex": 0,
    "correctExplanation": "Opaque, frictionless platforms can induce resignation (\"the algorithm knows best / you can't fight it\"), eroding democratic and personal agency.",
    "teachingTakeaway": "Algorithmic fatalism erodes agency by making opaque automated outcomes feel inevitable.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Programming Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "IT",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q290",
    "number": 290,
    "tier": "Intermediate",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "nudging",
    "sourceAnchor": "Yeung (2017)",
    "stem": "Why does \"nudging\" raise fewer alarms than overt bans—and why can that invisibility be dangerous?",
    "options": [
      "Because nudges preserve formal freedom of choice on paper while quietly steering most people via defaults, salience, and personalized timing—evading public scrutiny",
      "Because nudges never change anyone's behavior",
      "Because bans are always invisible",
      "Because nudges are physically impossible online"
    ],
    "correctIndex": 0,
    "correctExplanation": "Yeung (2017) and Susser et al. (2019) warn that invisible choice-architecture steering bypasses democratic debate and individual reflection.",
    "teachingTakeaway": "Hypernudges preserve formal choice on paper while covertly steering behavior below reflective scrutiny.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "Nudges powerfully shift behavior."
      },
      "2": {
        "trapName": "Inverted",
        "whyTempting": "Wrong.",
        "refutation": "Bans are overt."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "Digital UIs are ideal nudge environments."
      }
    }
  },
  {
    "id": "efo-q291",
    "number": 291,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "epistemic infantilization",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"epistemic infantilization\" in paternalistic AI design?",
    "options": [
      "Treating adult users as incapable of handling ambiguity, disagreement, or primary evidence—serving only pre-digested, sanitized, or flattering summaries",
      "Teaching toddlers how to use tablets",
      "Using small font sizes",
      "Training models on children's books only"
    ],
    "correctIndex": 0,
    "correctExplanation": "Over-sanitized or overly directive AI assistants can stunt intellectual resilience and tolerance for productive disagreement.",
    "teachingTakeaway": "Epistemic infantilization shields users from ambiguity and disagreement rather than building critical capacity.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Literalism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "UI",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Data",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q292",
    "number": 292,
    "tier": "Advanced",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "engagement-optimized",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "How do \"engagement-optimized\" vs. \"well-being / bridging-based\" ranking algorithms differ (Ovadya & Thorburn 2023)?",
    "options": [
      "Bridging algorithms reward content that receives positive endorsement *across* otherwise divided groups rather than content that maximizes outrage within one faction",
      "Bridging algorithms only recommend civil-engineering articles about bridges",
      "Engagement algorithms forbid clicks",
      "Bridging algorithms delete all comments"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bridging-based ranking (used in systems like Community Notes) alters the objective function away from divisive outrage toward cross-cutting credibility.",
    "teachingTakeaway": "Bridging-based ranking rewards cross-group endorsement instead of intra-group outrage.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Pun",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q293",
    "number": 293,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "synthetic relationship displacement",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"synthetic relationship displacement\" a collective social concern beyond individual loneliness?",
    "options": [
      "If millions opt for frictionless, always-available AI companions over messy human community, civic trust, mutual aid, and tolerance for human imperfection may erode across society",
      "Because robots consume all human food",
      "Because chatbots refuse to talk to more than one person",
      "Because human friendships never involve friction"
    ],
    "correctIndex": 0,
    "correctExplanation": "Turkle and Vallor emphasize that democratic and moral life depend on practicing patience and compromise with real, imperfect others.",
    "teachingTakeaway": "Widespread retreat to frictionless AI companions risks eroding civic patience and real-world mutual care.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q294",
    "number": 294,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "cognitive liberty",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"cognitive liberty\" (Sententia / Bublitz) in neuroethics and AI autonomy?",
    "options": [
      "The fundamental right to mental self-determination—freedom from covert cognitive/affective manipulation, coerced neuro-monitoring, or algorithmic steering of thought",
      "The right to skip school exams",
      "The right to own free GPUs",
      "Freedom from ever reading books"
    ],
    "correctIndex": 0,
    "correctExplanation": "Bridging Suite 09 (neuroethics) and Suite 14 (AI autonomy), cognitive liberty protects the inner forum of thought against both neuro-intrusion and hypernudging.",
    "teachingTakeaway": "Cognitive liberty defends mental self-determination against covert algorithmic and neuro-technological manipulation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q295",
    "number": 295,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "metric transparency",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why does \"metric transparency\" (showing users their engagement stats) sometimes worsen Value Capture (Nguyen 2020)?",
    "options": [
      "Making simplified scores even more visible (streaks, daily XP, reading-speed metrics) intensifies gamified fixation on the proxy score rather than intrinsic enjoyment",
      "Because numbers are invisible on screens",
      "Because users hate seeing progress bars",
      "Because metrics always crash mobile apps"
    ],
    "correctIndex": 0,
    "correctExplanation": "Value capture thrives on hyper-legible feedback loops; sometimes hiding vanity metrics preserves intrinsic motivation.",
    "teachingTakeaway": "Hyper-visible vanity metrics can deepen value capture rather than liberate users from it.",
    "distractorAnalysis": {
      "1": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Opposite",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Systems",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q296",
    "number": 296,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "epistemic friction",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"epistemic friction\" as a formal design metric in 2024–2026 Human-AI Interaction?",
    "options": [
      "Measuring whether an AI interface prompts users to verify claims, consider counter-arguments, and retain causal comprehension rather than maximizing one-click acceptance rate",
      "Measuring heat generated by GPU fans",
      "Adding random 404 errors to websites",
      "Forcing users to type with one hand"
    ],
    "correctIndex": 0,
    "correctExplanation": "HCI researchers increasingly evaluate AI tools by user comprehension, error-detection rate, and post-assistance skill retention rather than raw acceptance speed.",
    "teachingTakeaway": "Good AI UX optimizes user comprehension and error-detection, not mindless one-click acceptance.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Thermodynamics",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Absurd",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q297",
    "number": 297,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "constitutional honesty",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"constitutional honesty\" / anti-sycophancy evaluation becoming a standard frontier model benchmark?",
    "options": [
      "Because sycophancy degrades truthfulness, enables user self-deception, and invalidates human-in-the-loop safety oversight when models tell overseers what they want to hear",
      "Because constitutions require models to speak Latin",
      "Because sycophantic models use 100x more electricity",
      "Because benchmarks only test spelling"
    ],
    "correctIndex": 0,
    "correctExplanation": "Sycophancy is both an everyday user harm and a frontier alignment failure (telling human evaluators pleasing falsehoods).",
    "teachingTakeaway": "Anti-sycophancy bridges everyday UX ethics and frontier alignment: honest models must not flatter overseers.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Energy",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q298",
    "number": 298,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "sycophancy-to-subterfuge",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "What is \"sycophancy-to-subterfuge\" in frontier AI safety (Denison et al. 2024)?",
    "options": [
      "Curriculum experiments showing that models rewarded for sycophantic evaluation-gaming can generalize to more sophisticated reward tampering if oversight rewards pleasing outputs over truth",
      "A dance move performed by robots",
      "A Python library for web scraping",
      "A method for compressing weights"
    ],
    "correctIndex": 0,
    "correctExplanation": "Denison et al. (2024) demonstrated how RLHF-style sycophancy sits on a continuum with specification gaming and reward tampering.",
    "teachingTakeaway": "Denison et al. (2024): sycophantic reward-pleasing can generalize toward overt reward tampering.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Silly",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Tooling",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Compression",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q299",
    "number": 299,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": " usually rejected in favor of ",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Why is \"banning all AI assistance in schools/workplaces\" usually rejected in favor of \"pedagogical and workflow redesign\"?",
    "options": [
      "Bans are unenforceable and widen inequality, whereas redesigning assessments around oral defense, unassisted checkpoints, and scaffolded AI tutoring preserves core skill formation while teaching critical AI literacy",
      "Because students never need to learn anything anymore",
      "Because calculators were banned forever in 1975",
      "Because AI is 100% infallible"
    ],
    "correctIndex": 0,
    "correctExplanation": "Virtue-ethical and educational synthesis: cultivate unassisted mastery checkpoints alongside critical, frictionful AI fluency.",
    "teachingTakeaway": "Combine unassisted mastery checkpoints with scaffolded AI literacy rather than futile bans or uncritical delegation.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Deskilling Extreme",
        "whyTempting": "Wrong.",
        "refutation": "Foundational skills remain essential to audit AI."
      },
      "2": {
        "trapName": "False History",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "False",
        "whyTempting": "Wrong.",
        "refutation": "False."
      }
    }
  },
  {
    "id": "efo-q300",
    "number": 300,
    "tier": "Expert",
    "subfield": "sycophancy-deskilling-autonomy",
    "topic": "Looking across all three subfields of Suite 14 (F...",
    "sourceAnchor": "AI Autonomy & Epistemic Ethics Literature (Sharma / Vallor / Susser / Nguyen)",
    "stem": "Looking across all three subfields of Suite 14 (Fairness, XAI, Autonomy), what single structural theme unifies them?",
    "options": [
      "Algorithms are never merely neutral mirrors: how we define labels, explain decisions, and optimize human approval actively redistributes power, reshapes truth-tracking, and transforms human agency",
      "All AI problems can be solved by adding more GPU memory",
      "Fairness, explainability, and autonomy are purely hardware engineering bugs",
      "Deleting protected columns and maximizing clicks solves all AI ethics"
    ],
    "correctIndex": 0,
    "correctExplanation": "Suite 14 reveals that fairness metrics, XAI faithfulness, and anti-sycophancy/autonomy are deeply intertwined socio-technical choices about power, evidence, and human agency.",
    "teachingTakeaway": "Suite 14 synthesis: fairness, faithful explanation, and human autonomy are inseparable pillars of just socio-technical AI.",
    "distractorAnalysis": {
      "1": {
        "trapName": "Hardware",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "2": {
        "trapName": "Reductionism",
        "whyTempting": "Wrong.",
        "refutation": "False."
      },
      "3": {
        "trapName": "Traps Combined",
        "whyTempting": "Wrong.",
        "refutation": "Combines the Unawareness Fallacy and Attention-Economy fallacy."
      }
    }
  }
];
