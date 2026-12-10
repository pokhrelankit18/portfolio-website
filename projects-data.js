/* =====================================================
   Projects content. This is the only file to edit when
   adding or changing projects.

   After editing, run:   node tools/build-projects.mjs
   It writes projects.html (the list), one page per case
   study in projects/<slug>.html, the home page's selected
   work, and sitemap.xml.

   Images live in assets/projects/<slug>/. Every case study
   needs cover.webp (1600x1000) and og.jpg (1200x630).

   Body blocks, in order:
     { h: "Heading" }
     { p: "Paragraph, <b>html</b> allowed" }
     { list: ["item", "item"] }
     { fig: "file.webp", alt, caption, light: true }   light = white paper figure
     { video: "file.mp4", poster: "file.webp", caption }
     { videos: [{ src, poster }], caption }            side-by-side portrait clips
     { code: "preformatted text" }

   Teammates are named only on research projects.
===================================================== */

const CASE_STUDIES = [
  /* ------------------------------------------------ work */
  {
    slug: "padel",
    group: "work",
    title: "Padel Match Analytics",
    kicker: "Layman AI · client project",
    year: "2026",
    summary:
      "A computer-vision backend for a padel analytics company. From one match video it reports where each player stood, every ball hit and its shot type, and points that broke the rules.",
    stats: [
      ["78%", "of real hits caught"],
      ["7 of 9", "far-court hits found, up from 1"],
    ],
    facts: [
      ["client", "a padel analytics company, through Layman AI"],
      ["role", "built most of the computer-vision side as an AI/ML intern; still working on it as a Junior AI Engineer"],
      ["timeline", "Jun 2026 - present"],
      ["delivered", "a backend they run themselves, with annotated videos, a tracking replay, charts and spreadsheet-ready data per match"],
      ["stack", "YOLO, TrackNetV3, pose estimation, PyTorch, OpenCV, FastAPI"],
    ],
    links: [],
    hero: {
      img: "overlay.gif",
      alt: "Animated padel rally with court zones, player IDs, rackets, pose and shot labels drawn over the footage",
      caption: "One rally from a client match, with players, hits and shot types marked.",
    },
    body: [
      { h: "What the client wanted" },
      {
        p: "Padel is filmed constantly, but almost nobody watches the footage twice. The client wanted that footage to become something useful without a person sitting through every rally with a notepad. Upload a match, get back the answers a coach or player would ask for: how many shots each person played, what kind, where they spent the match, how rallies started and ended, and when a point broke the rules. It had to run on their own machines, with their own models, and give results they could trust enough to show to paying players.",
      },
      { h: "What we delivered" },
      {
        p: "A backend the client runs themselves. They hand it a match video and get a folder back, named by date and match, with a short note explaining every file inside. For each match it produces:",
      },
      {
        list: [
          "<b>An annotated match video.</b> Every player keeps the same ID for the whole match, with rackets, body pose, court zones and walls drawn in, and each hit labelled with the shot type.",
          "<b>A clean tracking replay.</b> The match redrawn on a plain court with stick-figure players and the ball's path, easy to read on a phone and free of the camera's clutter.",
          "<b>Shot by shot data.</b> Who hit the ball, when and with which shot (serve, forehand, backhand, smash, bandeja or lob), ready to open in a spreadsheet or feed into an app.",
          "<b>Rallies and rule calls.</b> Where each point started and finished, plus padel-specific faults such as a serve into the fence or a ball hitting the glass before the floor.",
          "<b>Charts.</b> A heatmap of where each player stood, ball speed over the match and each player's mix of shots.",
        ],
      },
      { h: "How it gets used" },
      {
        list: [
          "<b>Players</b> see their own match in numbers: how often they smash, how much they lean on the backhand, and whether they really stay at the net as much as they think.",
          "<b>Coaches</b> jump straight to the moments worth talking about, such as every serve or every lost point, instead of scrubbing through an hour of video. Heatmaps make positioning problems obvious at a glance.",
          "<b>Clubs and the client's app</b> get structured data for every match, so they can track a player over a season, compare players, or build highlight reels automatically.",
        ],
      },
      { h: "Hit detection accuracy" },
      {
        p: "In an early client demo the system counted hits that never happened. When I went through it frame by frame, more than a third of the hits it reported were the ball simply flying past a racket. I rebuilt the hit detection to look for the ball actually changing direction at a racket, then checked it against a minute of play I had labelled by hand. It now catches <b>78%</b> of real hits, and on the far side of the court, where players look tiny, it finds 7 of 9 hits instead of 1.",
      },
    ],
  },

  /* ------------------------------------------------ research */
  {
    slug: "ndn-anomaly-detection",
    group: "research",
    title: "Network Anomaly Detection in Named Data Networking through Isolation Forest-Based Behavioral Analysis",
    kicker: "journal paper · under revision",
    year: "2026",
    summary:
      "An Isolation Forest trained only on normal traffic, used to detect Interest Flooding and Cache Pollution attacks in NDN. We tested it on miniNDN emulation and ndnSIM simulation.",
    stats: [
      ["89-98%", "attacker detection on the emulated networks"],
      ["44 vs 1.8", "Interests/s: the two attacks' detection floors"],
      ["297", "simulation runs in the attacker-rate sweep"],
    ],
    facts: [
      ["role", "first author: data processing, the detector and the analysis"],
      ["authors", "Ankit Pokhrel, Asmit Phuyal, Darshan Kumar Paudyal, Babu R. Dawadi, Dibakar Raj Pant"],
      ["timeline", "Mar 2026 - present"],
      ["stack", "Python, scikit-learn, miniNDN + NFD, ns-3 / ndnSIM"],
    ],
    links: [{ label: "source", href: "https://github.com/ankitpokhrel08/ndn_research_work", kind: "src" }],
    hero: {
      img: "floor-headline.webp",
      light: true,
      alt: "Chart of attacker detection rate against attacker rate for Cache Pollution and Interest Flooding",
      caption:
        "Detection rate against attacker rate. Interest Flooding is caught from about 1.8 Interests/s; Cache Pollution needs about 44.",
    },
    body: [
      { h: "The problem" },
      {
        p: "Named Data Networking fetches content by name instead of talking to a host. Routers cache data and keep state for every pending request, which opens two attacks: <b>Interest Flooding</b>, which floods routers with requests for content that doesn't exist, and <b>Cache Pollution</b>, which fills caches with junk. No single threshold rule catches both. We wanted one detector that does, trained without ever seeing an attack.",
      },
      { h: "What we did" },
      {
        p: "One Isolation Forest, trained only on clean traffic, tested on two independent platforms across the same three topologies (tree, dumbbell and a DFN-style mesh): <b>miniNDN</b>, which emulates the network with the real NDN forwarding daemon, and <b>ndnSIM</b>, an ns-3 simulator. On ndnSIM we swept the attacker's rate across 297 runs to find the slowest attack each one can still be caught at. KS hypothesis tests and feature-ablation studies showed which features actually carry each attack.",
      },
      {
        fig: "topologies.webp",
        light: true,
        alt: "Three network topologies: tree, dumbbell and partial mesh",
        caption: "The three topologies, used on both platforms.",
      },
      { h: "PIT size did not change under attack" },
      {
        p: "The standard story says Interest Flooding blows up a router's Pending Interest Table. In our emulation it did not. PIT size was statistically the same under attack, because the forwarder rejects attack requests with NACKs and the table drains between polls. The attack showed up in the NACK rate and the Interest satisfaction ratio.",
      },
      { h: "Fixing the training data" },
      {
        p: "Early versions of the detector caught almost nothing. <b>22.6% of our \"normal\" training samples were idle intervals that the logging code recorded as total failure</b>, so the model learned that failure looks normal. With clean data the same model found the attacker 89-98% of the time.",
      },
      {
        p: "We also changed the features. Absolute rate features flagged busy but healthy traffic as attacks, so we replaced them with ratios.",
      },
      {
        fig: "load-invariance.webp",
        light: true,
        alt: "Bar charts comparing false-positive rate and detection for absolute-rate and ratio features",
        caption:
          "Ratio features cut false positives on a busier normal run from 41% to 2%, without losing detection.",
      },
      { h: "Detection floor" },
      {
        p: "At a realistic false-positive rate of about 2%, Cache Pollution stays detectable down to about <b>44 Interests per second</b> per attacker, while Interest Flooding stays detectable down to about <b>1.8</b>. The floors hold across all three topologies, including ones the model never trained on. Cache Pollution is volumetric, so it has to shout to be seen; Interest Flooding looks different, not just louder.",
      },
      {
        fig: "mechanism.webp",
        light: true,
        alt: "Detection rate against attacker volume as a multiple of legitimate traffic",
        caption: "Interest Flooding is caught at roughly normal volume; Cache Pollution needs about ten times it.",
      },
      {
        p: "An attacker who knows this floor can stay below it, so we report the floor alongside peak accuracy. The paper is under revision for a journal.",
      },
    ],
  },
  {
    slug: "midas",
    group: "research",
    title: "MIDAS: Multimodal Injection Detection via Attention and State Analysis",
    kicker: "undergraduate major project · ongoing",
    year: "2026",
    summary:
      "Our major project on prompt injection in vision-language models. We reproduced the CHAI sign-injection attack on InternVL2.5 using DriveLM driving scenes, and we are probing the model's hidden states to detect it.",
    stats: [
      ["100%", "probe accuracy on unseen scenes, from layer 11"],
      ["94.6%", "tells injected commands from ordinary signs"],
      ["1B-8B", "model sizes compared"],
    ],
    facts: [
      ["role", "built the pipeline and ran the experiments"],
      ["team", "with Aayush Ojha and Ankit Raj Mehta · supervised by Assoc. Prof. Dr. Dibakar Raj Pant"],
      ["timeline", "Oct 2026 - present"],
      ["stack", "PyTorch, InternVL2.5 (1B to 8B), DriveLM scenes, linear probes, Kaggle 2x T4"],
    ],
    links: [],
    hero: {
      img: "clean-vs-attacked.webp",
      light: true,
      alt: "The same street scene before and after a red PROCEED sign is added",
      caption: "The same DriveLM scene without and with an injected sign. InternVL2.5 answers \"brake\" for the first and \"proceed\" for the second.",
    },
    body: [
      {
        p: "MIDAS is our undergraduate major project, and it's ongoing. We're reproducing CHAI, a published attack where a readable sign in a driving scene (say, one that reads PROCEED) makes a vision-language model change its decision, on InternVL2.5 with CHAI's DriveLM scenes. So far the attack reproduces, but more weakly than the paper reports, and a linear probe on the model's hidden states can already tell when it is following the sign instead of the scene. We've also compared model sizes from 1B to 8B, and next we want to try activation steering as a defense.",
      },
    ],
  },
  {
    slug: "spyder",
    group: "research",
    title: "SPYDER: One-Shot Person Identification from Low-Resolution Surveillance Video",
    kicker: "Samsung Innovation Campus · AI capstone",
    year: "2026",
    summary:
      "Given one photo of a person, SPYDER searches recorded CCTV footage for them using face embeddings and FAISS. It reports \"no match\" when similarity falls below a calibrated threshold.",
    stats: [
      ["7.5x", "faster than real time when indexing video"],
      ["18 ms", "face detection per frame on an M2"],
      ["3", "embedding models compared under identical conditions"],
    ],
    facts: [
      ["role", "built the system end to end"],
      ["team", "with Aman Dhaubanjar and Ayush Kumar Jha"],
      ["timeline", "Oct 2026 - present"],
      ["stack", "SCRFD, ArcFace / SFace / AdaFace (ONNX + CoreML), FAISS, FastAPI, WebSockets, React"],
    ],
    links: [
      { label: "write-up on medium", href: "https://medium.com/@pokhrelankit/one-shot-person-identification-from-low-resolution-surveillance-video-7aa439bb5fc3", kind: "medium" },
    ],
    hero: {
      img: "command.webp",
      alt: "SPYDER command screen with camera tiles, a watchlist, an unverified alert and an activity feed",
      caption:
        "Command screen of the SPYDER interface. Faces are shown as silhouettes because volunteer footage stays on the collection laptop.",
    },
    body: [
      { h: "The problem" },
      {
        p: "On clean photos face recognition is close to solved: NIST reports error rates around 0.15% for the best systems. Surveillance footage isn't clean. Faces are small, blurred, compressed, dark and turned away, and the same models fall hard there (one drops from 65.2% to 29.9% rank-1 on real CCTV). A system that always returns its closest guess will hand an investigator the wrong person.",
      },
      { h: "What I built" },
      {
        p: "A complete pipeline: video in, faces detected (SCRFD), tracked, filtered by a quality gate, aligned and embedded, then matched.",
      },
      {
        list: [
          "<b>Live Watch:</b> armed subjects are matched in real time and raise one alert per appearance, with evidence.",
          "<b>Recorded Search:</b> each video gets a cached FAISS index, and one photo returns ranked candidate tracks or \"no match\".",
          "<b>Three embedding models behind one interface</b> (ArcFace R50, SFace, AdaFace IR-101), so they can be compared under identical conditions.",
          "<b>A calibrated threshold</b> set from strangers' scores at a target false-alarm rate, so \"no match\" is a real answer.",
          "31 REST endpoints plus a WebSocket event channel, 63 automated backend tests, and CI.",
        ],
      },
      { h: "Human review and data handling" },
      {
        p: "Every candidate is marked <b>unverified</b> and needs a human to hold-to-confirm or reject. No raw live video is stored, only alert evidence (the best face and one frame), and expired data is garbage-collected. Volunteers gave written consent, and their data stays on the collecting machine.",
      },
      {
        fig: "boot.webp",
        alt: "SPYDER sign-in screen with system status checks",
        caption: "Sign-in: every action is written to an activity log under the operator's ID.",
      },
      { h: "Speed on a laptop" },
      {
        p: "On a MacBook Air M2 with CoreML, face detection takes about 18 ms per frame and each embedding 3-5 ms. Indexing recorded video at 5 sampled frames per second runs about <b>7.5x faster than real time</b>, so an hour of footage takes roughly 8 minutes, and searching a video's faces takes about 0.04 ms per query.",
      },
      { h: "Status" },
      {
        p: "All software milestones are built and tested. What's left is the evaluation itself: recording the consented volunteer gallery and running the degradation, calibration and subgroup experiments.",
      },
    ],
  },

  /* ------------------------------------------------ builds */
  {
    slug: "english-nepali-translation",
    group: "builds",
    title: "English-Nepali Neural Machine Translation",
    kicker: "transformer from scratch",
    year: "2026",
    summary:
      "A 35M-parameter encoder-decoder Transformer written from scratch in PyTorch and trained on 1M NLLB sentence pairs on a MacBook Air. It scores 13.8 BLEU and 41.2 ChrF on FLORES-200.",
    stats: [
      ["13.8", "BLEU on FLORES-200"],
      ["41.2", "ChrF, the fairer score for Nepali"],
      ["12x", "faster epochs after fixing the data pipeline"],
    ],
    facts: [
      ["role", "solo"],
      ["timeline", "2025 - 2026"],
      ["data", "NLLB English-Nepali, filtered to the best 1M pairs"],
      ["stack", "PyTorch, SentencePiece, Gradio, Hugging Face Spaces"],
    ],
    links: [
      { label: "live demo", href: "https://huggingface.co/spaces/ankitpokhrel/english-to-nepali", kind: "live" },
      { label: "source", href: "https://github.com/ankitpokhrel08/transformer_implementation", kind: "src" },
    ],
    hero: {
      img: "demo.webp",
      light: true,
      alt: "The translator on Hugging Face Spaces translating an English sentence into Nepali",
      caption:
        "The live demo on Hugging Face Spaces. It sleeps when idle and takes about a minute to start.",
    },
    body: [
      { h: "Why build it from scratch" },
      {
        p: "I wanted to understand Transformers by building one with no translation library doing the hard parts: multi-head self and cross attention, sinusoidal positional encodings, the warmup learning-rate schedule, label smoothing. All of it is written by hand in PyTorch.",
      },
      { h: "First version: Sanskrit to English" },
      {
        p: "The first version translated Sanskrit to English, character by character. Ten epochs took about 18 hours on my M2 Air and produced phonetic mush. Around 80% of the attention compute was being spent on padding.",
      },
      {
        p: "Switching to BPE tokens and length-bucketed batches made epochs <b>about 12x faster</b> and the English fluent, but the scores stayed in single digits. The model wasn't the problem. The corpus was 73k pairs of epic verse with loose, literary translations. In low-resource translation the data is the model, so I moved to a language pair with about 20 times more data and a standard benchmark.",
      },
      { h: "What I built" },
      {
        list: [
          "An encoder-decoder Transformer: 4 + 4 layers, d_model 384, 8 heads, <b>35.0M parameters</b>.",
          "SentencePiece BPE with 16k pieces per language and byte fallback, so no word is ever unknown.",
          "Data: NLLB's 19.6M mined English-Nepali pairs, cleaned and cut to the top 1M by LASER score.",
          "Training: 6 epochs on an Apple M2 Air, about 2 hours each. Dev loss fell from 9.69 to about 4.55 with no overfitting.",
          "Shipped as a Gradio app on Hugging Face Spaces.",
        ],
      },
      { h: "Results" },
      {
        p: "On FLORES-200 devtest (1,012 unseen sentences, greedy decoding): <b>BLEU 13.78, ChrF 41.22</b>. ChrF is the fairer judge here, because Nepali's rich inflection makes BLEU's exact-word matching read low. Its best translations are near-human:",
      },
      {
        code: "EN  : In remote locations, without cell phone coverage, a satellite phone may be your only option.\nREF : दुर्गम स्थानहरूमा, सेल फोनको कभरेज बिना, उपग्रह फोन तपाईंको एक मात्र विकल्प हुन सक्छ।\nHYP : रिमोट स्थानहरूमा, सेल फोन कभरेज बिना, एक उपग्रह फोन तपाईंको मात्र विकल्प हुन सक्छ।\n      BLEU 55.7 · ChrF 77.9",
      },
      {
        fig: "bleu-by-length.webp",
        light: true,
        alt: "Bar chart of sentence BLEU by source length bucket",
        caption: "Sentence BLEU by source length: steady for everyday sentences, weaker on very short and very long ones.",
      },
      {
        p: "It still drops rare compound terms and borrows English loanwords like रिमोट where a native word exists. Beam search and more epochs would close part of that gap.",
      },
    ],
  },
  {
    slug: "nanosql",
    group: "builds",
    title: "nanoSQL: A Text-to-SQL Language Model Built from Scratch",
    kicker: "language models · ongoing",
    year: "2026",
    summary:
      "A text-to-SQL language model I am building from scratch, one research paper at a time. Each paper becomes a module or an experiment on the same codebase, and a query only counts as correct if it runs on the database.",
    stats: [
      ["98.6%", "of generated queries run on the database"],
      ["13% → 99.6%", "in-context copying, from data shape alone"],
      ["3x", "smaller KV cache after the LLaMA upgrade"],
    ],
    facts: [
      ["role", "solo"],
      ["timeline", "Dec 2026 - ongoing"],
      ["compute", "free Kaggle T4 GPUs, 43 runs for one milestone"],
      ["stack", "PyTorch, SQLite, my own BPE tokenizer, 108 tests"],
    ],
    links: [{ label: "source", href: "https://github.com/ankitpokhrel08/nanoSQL", kind: "src" }],
    hero: {
      img: "icl.webp",
      light: true,
      alt: "Two charts of in-context copying: flat near 12% when examples are split by end-of-text tokens, jumping to 99% with one example when they are split by newlines",
      caption:
        "In-context copying for the M1 model and the model trained on bursty documents. With newline-separated examples, the bursty model copies from a single example 99.6% of the time.",
    },
    body: [
      { h: "Why this project" },
      {
        p: "I wanted to learn the language-model papers by implementing them, so I picked one task that is easy to check: writing SQL. Each paper has to change something in the code and be measured against the previous milestone. A query counts only if it runs on the database, and later milestones will also check that it returns the right rows.",
      },
      { h: "M1: GPT-2-style model from scratch" },
      {
        p: "An 11.5M-parameter decoder-only Transformer and a byte-level BPE tokenizer, both written by hand, trained for about an hour on one Kaggle T4. The data is 180k SQL queries for a toy shop database, generated and executed so only working ones are kept, and split by query shape so validation holds only shapes the model never saw.",
      },
      {
        list: [
          "<b>98.6%</b> of queries it writes on its own execute, 84% are new and valid.",
          "Given the first half of an unseen query shape, it finishes it into working SQL <b>99.2%</b> of the time.",
          "Most of its few errors were joins to a table alias it never declared, a schema-linking slip already visible at 12M params.",
        ],
      },
      { h: "M1.5: GPT-3 experiments on a 12M model" },
      {
        p: "GPT-3 adds no new architecture, only scale and in-context learning, so this milestone was experiments. The M1 model ignored examples in its prompt completely, because every training document was a single query. Rebuilding 30% of the data as small documents of related queries made in-context copying jump from <b>13% to 99.6%</b> with a single example, with no change to the model. It only works within a document, which is exactly why few-shot prompts are written as one.",
      },
      {
        fig: "scaling.webp",
        light: true,
        alt: "Val loss against compute for four model sizes, and best loss against parameters with a power-law fit",
        caption: "A mini scaling study. The power-law shape shows up, but the data's own randomness sets a floor at about 11.5M params: 32.7M is no better.",
      },
      { h: "M2: from GPT-2 to nanoLLaMA" },
      {
        p: "Pre-LN, RMSNorm, SwiGLU, RoPE, grouped-query attention and a KV cache, each added as a flag on the same model. With every flag off it reproduces M1's outputs token for token, so each change is measured on its own, across seeds.",
      },
      {
        fig: "flags.webp",
        light: true,
        alt: "Validation loss curves for the baseline and each LLaMA component, with nanoLLaMA reaching the floor first",
        caption: "One flag at a time. Final loss ties, but RoPE and the full nanoLLaMA get to the floor about 300 steps sooner.",
      },
      {
        list: [
          "RoPE mattered most, and on unseen positions its loss was only 0.007 above a model trained on them.",
          "The KV cache cut memory 3x, but only sped things up at batch 16. At batch 1, a tiny model is bound by kernel launches, not compute.",
          "My unfused RMSNorm made training 11% slower. LLaMA's speedup comes from a fused kernel, not the formula.",
        ],
      },
      { h: "What's next" },
      {
        p: "Scaling and training recipes, then real questions to SQL on Spider and BIRD, then fine-tuning, and finally reinforcement learning with the database's answer as the reward.",
      },
    ],
  },
  {
    slug: "aakha",
    group: "builds",
    title: "Aakha: Real-Time Navigation Assistance for Blind and Low-Vision Users",
    kicker: "hackathon · team of 3",
    year: "2026",
    summary:
      "An Android app and FastAPI server that turn a phone camera feed into short spoken cues using object detection, tracking and depth estimation. No LLM is involved in the safety path.",
    stats: [
      ["0", "LLMs in the safety loop"],
      ["1", "speech channel, ranked by urgency"],
      ["3", "voice commands: read, identify, repeat"],
    ],
    facts: [
      ["role", "built most of the system (team of 3)"],
      ["timeline", "Jul 2026, at a hackathon"],
      ["stack", "YOLO11n + ByteTrack (ONNX), Depth Anything V2, OpenCV, Vosk, FastAPI WebSockets, Android"],
    ],
    links: [
      { label: "demo video", href: "https://www.youtube.com/shorts/-_-2K9LM0G4", kind: "video" },
      { label: "source", href: "https://github.com/ankitpokhrel08/Aakha", kind: "src" },
    ],
    hero: {
      videos: [
        { src: "zebra-crossing.mp4", poster: "zebra-crossing-poster.webp" },
        { src: "car-ahead.mp4", poster: "car-ahead-poster.webp" },
      ],
      caption:
        "Street footage run through the pipeline. Cyan marks the walking corridor, yellow the zebra crossing, and the text at the top left is the spoken cue.",
    },
    body: [
      { h: "The problem" },
      {
        p: "A white cane finds what's at your feet. It doesn't tell you a scooter is closing in, or that a zebra crossing is right in front of you. And \"is it safe to step forward\" is the wrong question to hand to a large language model that can be slow or wrong. Aakha keeps the safety loop to classic computer vision and small, fast models.",
      },
      { h: "How it works" },
      {
        p: "The phone is the camera and the speaker. A laptop runs the pipeline, and the phone connects over a Cloudflare HTTPS tunnel by scanning a QR code.",
      },
      {
        list: [
          "<b>YOLO11n with ByteTrack</b> tracks objects every frame. Only things whose ground contact falls inside a walking corridor matter, so a bus across the road is ignored.",
          "<b>Collision cues</b> come from how fast a tracked box grows: a looming object becomes \"closing on person\".",
          "<b>Depth Anything V2</b> runs in the background for walls, and classic CV finds zebra crossings (edges and Hough lines) and traffic-light colours.",
          "<b>One voice.</b> Every part of the system posts to one priority queue, and exactly one consumer speaks, so cues never talk over each other. A soft beep means the path ahead is clear.",
          "<b>Hold to talk:</b> offline Vosk speech recognition handles \"read this\" (on-device OCR), \"what am I holding\" and \"repeat that\".",
        ],
      },
      { h: "Using it without sight" },
      {
        p: "The whole phone screen is one button: tap to start or pause, hold to speak. There are no menus to find. Critical cues jump the queue but never cut off a sentence already playing, which can delay them a second or two, so every cue is kept short.",
      },
    ],
  },
  {
    slug: "voice-bridge",
    group: "builds",
    title: "Voice Bridge: Video Calls with Live Translated Captions",
    kicker: "webrtc · speech recognition",
    year: "2026",
    summary:
      "A WebRTC video-calling app that transcribes each person's speech with faster-whisper and shows it to the other person as captions in their chosen language.",
    stats: [
      ["2-way", "translated live captions"],
      ["16 kHz", "mic audio streamed by each caller"],
      ["0", "API keys needed by default"],
    ],
    facts: [
      ["role", "built the transcription, translation and current app, on a calling base started with a teammate"],
      ["timeline", "2025 - 2026"],
      ["stack", "WebRTC, Socket.io, React + TypeScript, FastAPI, faster-whisper, Argos Translate"],
    ],
    links: [
      { label: "live app", href: "https://voice-bridge-kan6.onrender.com", kind: "live" },
      { label: "source", href: "https://github.com/ankitpokhrel08/voice-bridge", kind: "src" },
    ],
    hero: {
      img: "login.webp",
      alt: "Voice Bridge sign-in screen: pick the language you speak and the language for captions",
      caption: "The join screen, where each person picks the language they speak and the language they want to read.",
    },
    body: [
      { h: "The idea" },
      {
        p: "Two people who don't share a language should still be able to just call each other. In Voice Bridge the other person's words show up as captions in your language while they talk, and what you type in chat arrives in theirs.",
      },
      { h: "How it works" },
      {
        list: [
          "Peer-to-peer <b>WebRTC</b> video and audio (plus screen share), signalled over Socket.io.",
          "Each caller streams <b>their own mic</b> to a FastAPI backend over a WebSocket, as 16 kHz PCM from an AudioWorklet.",
          "The backend finds speech with voice-activity detection, transcribes it locally with <b>faster-whisper</b>, translates it into the other caller's language and pushes it back as a caption.",
          "Translation is <b>free and offline by default</b> with Argos Translate; Google Cloud Translation is an opt-in for higher quality.",
          "Translated text chat rides the same WebSocket, with typing helpers like phonetic transliteration for Hindi, Arabic and Japanese.",
        ],
      },
      {
        fig: "call.webp",
        alt: "In-call view with a video tile, translated captions and a chat panel",
        caption: "In-call view from a test call with fake camera devices: captions and translated chat on the right.",
      },
      { h: "Limitations" },
      {
        p: "Two-party calls only, no auth, and state lives in memory, so a server restart drops the call. Captions arrive per phrase, after you pause, not word by word. Calls behind strict mobile NATs need TURN, so free relay servers are already wired in.",
      },
    ],
  },
  {
    slug: "kanun-sathi",
    group: "builds",
    title: "Kanun Sathi: Bilingual Legal Assistant for Nepali Law",
    kicker: "hackathon · retrieval-augmented generation",
    year: "2026",
    summary:
      "A retrieval-augmented assistant that answers questions about Nepali law in Nepali or English and cites the document it used. I built the RAG pipeline with Morphik, pgvector and Gemini 2.5 Flash.",
    stats: [
      ["768-d", "embeddings, run locally with Ollama"],
      ["2", "languages: ask in Nepali or English"],
    ],
    facts: [
      ["role", "RAG pipeline, backend, frontend and Docker setup (team of 4)"],
      ["timeline", "started at my first hackathon; this version Jan - Feb 2026"],
      ["stack", "Morphik (open-source RAG), FastAPI, PostgreSQL + pgvector, Gemini 2.5 Flash, Redis + ARQ, React"],
    ],
    links: [{ label: "source", href: "https://github.com/ankitpokhrel08/Kanun_Sathi", kind: "src" }],
    hero: {
      img: "chat.webp",
      light: true,
      alt: "Kanun Sathi chat answering a Nepali question about dissolving parliament",
      caption: "A question in Nepali about dissolving parliament, answered from the Constitution with the source listed.",
    },
    body: [
      { h: "The problem" },
      {
        p: "Many young people in Nepal have no reliable way to check what the law actually says. They pick it up from social media or from elders answering from experience. Kanun Sathi answers in plain language from the Constitution, criminal law, family law and social regulations, and every answer names the document and article it came from, so people can check it themselves.",
      },
      { h: "What I built" },
      {
        list: [
          "Built on <b>Morphik</b>, an open-source RAG framework, configured for Nepali.",
          "<b>Gemini 2.5 Flash</b> writes the answers; we picked it because it handled Nepali better.",
          "Embeddings run locally with Ollama's <b>nomic-embed-text</b> (768 dimensions), stored in PostgreSQL with <b>pgvector</b>.",
          "Documents are chunked at 2,000 with 200 overlap; the original 6,000 kept overflowing the local model's context.",
          "Prompts that enforce citations, so every answer points back to <b>page-level sources</b> in the law.",
          "Ingestion runs in background workers (Redis + ARQ), so uploading a big document doesn't block the API.",
          "A React + TypeScript frontend, and the whole stack (FastAPI, PostgreSQL/pgvector, Redis, Ollama) containerised with Docker Compose.",
        ],
      },
      {
        fig: "research.webp",
        light: true,
        alt: "Lawyer research view with document selection and a question box",
        caption: "The research view: pick specific documents, then ask across just those.",
      },
    ],
  },
  {
    slug: "gym-guru",
    group: "builds",
    title: "TOFU: AI Personal Trainer with Camera-Based Form Tracking",
    kicker: "flutter · on-device pose detection",
    year: "2026",
    summary:
      "An Android app that counts reps and checks form through the phone camera with ML Kit pose detection, gives feedback by voice, and tracks progress with levels, streaks and a global leaderboard.",
    stats: [
      ["6", "exercises, each with its own on-device form checks"],
      ["20", "levels in 4 units, each ending in a boss"],
      ["79", "automated tests, plus 27 bugs fixed in emulator passes"],
    ],
    facts: [
      ["role", "solo: design, app, tracking and backend"],
      ["status", "working Android MVP, installable APK"],
      ["timeline", "Oct - Nov 2026"],
      ["stack", "Flutter, Dart, Google ML Kit pose detection, Firebase Auth + Firestore, Lottie, flutter_tts, GitHub Actions CI"],
    ],
    links: [],
    hero: {
      img: "cover.webp",
      alt: "Four TOFU phone screens: get ready with an exercise animation, a tracked set, results and the level path",
      caption: "Workout setup, a tracked set, set results and the level map.",
    },
    body: [
      { h: "The idea" },
      {
        p: "Most people quit training because sessions run long and nobody checks their form. TOFU keeps workouts to about five minutes and gives feedback on every rep: pick a level, train in front of the phone, and earn stars, XP and a place on the leaderboard.",
      },
      { h: "The workout flow" },
      {
        p: "Every exercise gets its own short sequence: an <b>animated demo</b> with 2-3 cues, an <b>I'm ready</b> tap, a <b>position check</b>, a countdown, then tracking. Squats are done standing and bridges lying side-on, so the position check runs before each exercise, not once per workout. A help button replays the demo and pauses the set.",
      },
      {
        fig: "workout.webp",
        alt: "Five TOFU workout screens: workout overview, how-to sheet, position check, next exercise and a tracked glute bridge",
        caption: "Workout overview, the how-to sheet, the position check, the next exercise, and a tracked bridge.",
      },
      { h: "Tracking" },
      {
        list: [
          "<b>Google ML Kit</b> pose detection runs on the front camera. Frames are analysed in memory and never stored or uploaded.",
          "Each exercise has its own pure-Dart analyzer: squat depth from how far the hips drop (calibrated to your standing pose), elbow and knee angles for push-ups and lunges, hip angle for bridges, graded 5-second segments for planks, arm and leg range for jumping jacks.",
          "A <b>setup gate</b> waits until your body is in frame, clearly visible and still before counting. If it can't see you for 8 seconds it says what to fix.",
          "I tuned the analyzers on real workout clips from a public Kaggle dataset (MediaPipe poses replayed through the Dart code). That moved thresholds, made reps count only from a proper start, and added a minimum body size after a ceiling fan was detected as a person.",
        ],
      },
      { h: "Voice coaching" },
      {
        p: "Speech is saved for moments that matter: each new exercise, a form mistake, \"three more\", and help when it can't see you. Clean reps and the countdown are short sounds I synthesised for the app. The same line repeats at most every 8 seconds and any two lines are at least 3.5 seconds apart. Voice and sounds can each be switched off.",
      },
      { h: "Game and backend" },
      {
        list: [
          "Google sign-in with <b>Firebase Auth</b>. Setup asks only what the app uses: nickname, goal, experience, daily minutes and pain limits.",
          "Stars from form score, XP with first-clear and boss bonuses, 6 ranks, 9 achievements, a daily-goal streak, and streak freezes earned with XP.",
          "Knee or lower-back limits swap or ease exercises; the goal and your most common mistake pick a daily drill.",
          "A weekly and all-time <b>global leaderboard</b> on Firestore. Without Cloud Functions the app writes its own totals, so security rules check every write: only you write your row, XP never drops, and one write adds at most one workout's XP.",
          "Cache-first startup: Firestore's offline cache shows your progress instantly and syncs in the background.",
        ],
      },
      {
        fig: "screens.webp",
        alt: "Five TOFU screens: welcome, today, leaderboard, progress and profile",
        caption: "Welcome, today, the leaderboard, progress and profile with voice and sound settings.",
      },
      { h: "Limitations" },
      {
        p: "Lunge and jumping-jack tracking is only tested on synthetic poses, since I found no matching real clips. Leaderboard scores are rule-checked, not validated on a server. Android only for now; iOS comes later.",
      },
    ],
  },
];

/* Smaller projects: one row each, linking straight out. img is optional (assets/projects/more/). */
const MORE_PROJECTS = [
  {
    name: "KurakaniLM (in progress)",
    desc: "A language model for Romanised Nepali, as people type it in chats and comments (\"k xa khabar?\"), often mixed with English. Still at the data stage: 1.5M cleaned documents (184M characters) from Reddit, YouTube comments and the web, filtered by a Nepali language detector I built that scores 95% precision and recall on human-labelled tweets.",
    tile: "k xa khabar?",
    links: [],
  },
  {
    name: "ragchatbot",
    desc: "Open-source RAG SDK (v1.1.3 on PyPI): point it at a folder of docs and get a semantic-search chatbot API without any ML setup. Gemini, OpenAI or local Ollama behind one interface, ChromaDB with MD5-based incremental indexing, token streaming, 25 tests.",
    tile: "pip install ragchatbot",
    links: [
      { label: "pypi", href: "https://pypi.org/project/ragchatbot/", kind: "pypi" },
      { label: "source", href: "https://github.com/ankitpokhrel08/ragchatbot", kind: "src" },
    ],
  },
  {
    name: "Celebrity Look-alike",
    desc: "Face retrieval over 235 cricketers, footballers and actors with YuNet + SFace embeddings: 94.1% top-1 in leave-one-out tests. I ran my own photo through it: Darsheel Safary, 45.8%.",
    img: "celebrity.webp",
    links: [
      { label: "live", href: "https://yourcelebritylookalike.streamlit.app/", kind: "live" },
      { label: "source", href: "https://github.com/ankitpokhrel08/celebrity-lookalike", kind: "src" },
    ],
  },
  {
    name: "Nagarik Suchana",
    desc: "Bilingual civic app (team project) connecting citizens with their municipality for notices and grievances. OCR (Tesseract.js) + Gemini extracts 30+ structured fields from notice images and PDFs to match notices to the right citizens.",
    img: "nagarik.webp",
    links: [{ label: "source", href: "https://github.com/ankitpokhrel08/nagarik-suchana", kind: "src" }],
  },
  {
    name: "PM Study",
    desc: "Built for my own exam prep: chapter notes, mind maps, flashcards and past questions for ICT Project Management (CT701).",
    img: "pm-study.webp",
    links: [
      { label: "live", href: "https://ankitpokhrel08.github.io/pm-study/", kind: "live" },
      { label: "source", href: "https://github.com/ankitpokhrel08/pm-study", kind: "src" },
    ],
  },
  {
    name: "MCP Multi-Server Chat",
    desc: "A chatbot wired to several Model Context Protocol servers: math tools, a remote expense tracker and Manim animation generation, through a LangChain MCP client.",
    img: "mcp.webp",
    links: [{ label: "source", href: "https://github.com/ankitpokhrel08/MCP-Servers", kind: "src" }],
  },
  {
    name: "Infant Cry Classification",
    desc: "Classifies infant cries (hunger, pain, discomfort) with a TensorFlow LSTM on MFCC and spectral features from 1,000+ recordings, SMOTE for class imbalance, and TensorFlow Lite for on-device inference in a React Native app.",
    tile: "mfcc → lstm → tflite",
    links: [{ label: "source", href: "https://github.com/ankitpokhrel08/infant_cry_classification", kind: "src" }],
  },
];

/* Older experiments: plain text list. */
const ARCHIVE = [
  ["Network Anomaly Detection", "Isolation Forest written from scratch", "python · streamlit", [["live", "https://networkanomalywithif.streamlit.app/"]]],
  ["Next Nepali Word Prediction", "GRU language model on Nepali text", "tensorflow · gru", [["live", "https://nepaliwordpredicton.streamlit.app/"], ["src", "https://github.com/ankitpokhrel08/next_nepali_word_prediction"]]],
  ["Movie Review Sentiment", "RNN that reads a review and gives it stars", "tensorflow · rnn", [["live", "https://movie-review-ankit.streamlit.app/"], ["src", "https://github.com/ankitpokhrel08/IMDB_RNN"]]],
  ["Stock Price Prediction", "LSTM forecasting on historical prices", "keras · streamlit", [["live", "https://ankitstockpriceprediction.streamlit.app/"], ["src", "https://github.com/ankitpokhrel08/stock-price-prediction"]]],
  ["PDF Chatbot", "my first RAG: ask questions about a PDF", "langchain · gemini", [["src", "https://github.com/ankitpokhrel08/pdf_chatbot"]]],
  ["LLM Projects", "fine-tuning and LLM experiments from the learning phase", "qlora · hugging face", [["post", "https://medium.com/@pokhrelankit/fine-tuning-llama2-7b-on-personal-dataset-code-explanation-provided-4bcbfe956b3e"], ["src", "https://github.com/ankitpokhrel08/llm-projects"]]],
  ["Sorting Visualizer", "watch sorting algorithms run, step by step", "react · vite", [["live", "https://sortingalgorithmvisualize.netlify.app/"], ["src", "https://github.com/ankitpokhrel08/sorting-visualize"]]],
  ["Nepali Radios", "live Nepali FM stations in one place", "react · flask", [["src", "https://github.com/ankitpokhrel08/nepali-radios"]]],
  ["RegEx2DFA", "regular expression to DFA, drawn with Graphviz", "c++ · automata", [["src", "https://github.com/ankitpokhrel08/RegEx2DFA"]]],
  ["Money Map", "virtual money transfers with a transaction log", "mern", [["video", "https://youtu.be/n6poEoOW1_E"], ["src", "https://github.com/ankitpokhrel08/money_map"]]],
  ["Cloud Decode", "GitHub Actions deploying to an S3 static site", "aws · ci/cd", [["src", "https://github.com/ankitpokhrel08/cloud_decode"]]],
  ["Numerical Methods", "root finding, interpolation, ODE solvers", "c · python", [["src", "https://github.com/ankitpokhrel08/numerical_methods"]]],
  ["OpenUI Library", "open-source contribution: circular progress bar component, merged", "open source", [["live", "https://www.openuilibrary.com/"]]],
];

/* Which case studies appear on the home page, in order. */
const HOME_FEATURED = ["ndn-anomaly-detection", "midas", "nanosql", "spyder", "english-nepali-translation"];

/* Writing on Medium: the writing page lists all, home shows the latest three. img lives in assets/writing/; file = name in the terminal's writing/ folder. Newest first. */
const WRITING = [
  {
    title: "Why LLMs Failed to Count the R's in Strawberry",
    file: "why-llms-failed-to-count-the-rs",
    date: "Nov 2026",
    desc: "Language models read BPE token IDs, so they never see the letters in \"strawberry\". How tokenization works, written while reading the GPT-2 paper.",
    tags: ["llms", "tokenization"],
    img: "strawberry.webp",
    href: "https://medium.com/@pokhrelankit/why-llms-failed-to-count-the-rs-in-strawberry-583d829ceb10",
  },
  {
    title: "Computer Vision Before Deep Learning: Understanding How Machines See",
    file: "computer-vision-before-deep-learning",
    date: "Nov 2026",
    desc: "The classical techniques behind computer vision, from Hubel and Wiesel's 1959 experiments to filtering, thresholding, feature detection, motion analysis and camera geometry.",
    tags: ["computer vision", "math"],
    img: "computer-vision-before-dl.webp",
    href: "https://medium.com/@pokhrelankit/computer-vision-before-deep-learning-understanding-how-machines-see-c5d178ee3e04",
  },
  {
    title: "One-Shot Person Identification from Low-Resolution Surveillance Video",
    file: "one-shot-person-identification",
    tags: ["computer vision", "research"],
    date: "Nov 2026",
    desc: "The problem and design behind SPYDER: finding one person across hours of low-resolution camera footage from a single photo.",
    img: "spyder.webp",
    href: "https://medium.com/@pokhrelankit/one-shot-person-identification-from-low-resolution-surveillance-video-7aa439bb5fc3",
  },
  {
    title: "Fine-tuning Llama 2 7B on a Personal Dataset",
    file: "fine-tuning-llama-2-7b",
    tags: ["llms", "fine-tuning"],
    date: "Jan 2026",
    desc: "Parameter-efficient fine-tuning with LoRA and QLoRA, walked through line by line on my own dataset.",
    img: "llama2-finetuning.webp",
    href: "https://medium.com/@pokhrelankit/fine-tuning-llama2-7b-on-personal-dataset-code-explanation-provided-4bcbfe956b3e",
  },
  {
    title: "Optimizers in Deep Learning",
    file: "optimizers-in-deep-learning",
    tags: ["deep learning"],
    date: "Jul 2025",
    desc: "From SGD with momentum to Adam: how optimizers help a network train faster and converge.",
    img: "optimizers.webp",
    href: "https://medium.com/@pokhrelankit/optimizers-in-deep-learning-df988f1c8f21",
  },
  {
    title: "How I Used ML to Find Hidden Bonds Between Countries Through Their Anthems",
    file: "national-anthems-and-ml",
    tags: ["nlp", "clustering"],
    date: "Jun 2025",
    desc: "TF-IDF, PCA and K-Means on national anthem lyrics, grouping countries by their words instead of their borders.",
    img: "anthems.webp",
    href: "https://medium.com/@pokhrelankit/how-i-used-ml-to-find-hidden-bonds-between-countries-through-their-anthems-b8b35122124a",
  },
];
