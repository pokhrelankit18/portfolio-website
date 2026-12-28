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
    kicker: "TheLayman.ai · client project",
    year: "2026",
    summary:
      "A computer-vision backend for a padel analytics company. From one match video it reports where each player stood, every ball hit and its shot type, and points that broke the rules.",
    stats: [
      ["78%", "of real hits caught"],
      ["7 of 9", "far-court hits found, up from 1"],
    ],
    facts: [
      ["client", "a padel analytics company, through TheLayman.ai"],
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
    slug: "spyder",
    group: "research",
    title: "SPYDER: One-Shot Person Identification from Low-Resolution Surveillance Video",
    kicker: "Samsung Innovation Campus · AI capstone",
    year: "2026",
    summary:
      "Give SPYDER one photo of a person and it looks for them in live CCTV and recorded footage, with no retraining. It picks the right person out of 130 in 89.7% of real surveillance shots taken 4.2 m away, says \"no match\" when it isn't sure enough, and leaves the final call to a human.",
    stats: [
      ["89.7%", "rank-1 at 4.2 m on real surveillance cameras, from one mugshot"],
      ["1.4%", "of strangers raise an alert on real CCTV video"],
      ["19x", "faster search over 241,453 faces, at 98.5% recall"],
    ],
    facts: [
      ["role", "FAISS search, threshold calibration and the benchmark evaluation"],
      ["team", "with Aman Dhaubanjar and Ayush Kumar Jha"],
      ["timeline", "Oct - Dec 2026"],
      ["stack", "Python, SCRFD, ArcFace / SFace / AdaFace (ONNX + CoreML), FAISS, FastAPI, WebSockets, SQLite, React"],
    ],
    links: [
      { label: "source", href: "https://github.com/ankitpokhrel08/sypder", kind: "src" },
      { label: "research paper", href: "https://github.com/ankitpokhrel08/sypder/blob/main/SPYDER_research_paper.pdf", kind: "live" },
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
        p: "Someone goes missing. The family has one photo, and there are hours of footage from cameras all over the area. Today a person has to sit and watch it.",
      },
      {
        p: "Face recognition is very good on clear photos, but CCTV breaks most of what it relies on. Faces are often under 40 pixels across, seen from above, blurred by motion and compressed by the camera. There is only one reference photo. And most people who walk past aren't the person you want, so a system that always returns its closest guess will keep pointing at strangers. It has to be able to say <b>\"no match\"</b>.",
      },
      { h: "How it works" },
      {
        list: [
          "<b>Enrol:</b> one photo becomes one face embedding, a list of numbers that describes the face. No network is retrained when a person is added.",
          "<b>Detect:</b> frames are sampled at 5 per second. SCRFD-10G finds each face and five landmarks, which are used to align it to a 112×112 crop.",
          "<b>Track:</b> faces in consecutive frames are linked by how much their boxes overlap, so one person becomes a track, not a pile of separate detections.",
          "<b>Embed:</b> one of three interchangeable models (ArcFace R50, SFace or AdaFace IR-101) turns the crop into an embedding.",
          "<b>Match:</b> each embedding is compared with the watchlist by cosine similarity. At or above the threshold it becomes a candidate for a human to check. Below it, no match.",
        ],
      },
      {
        p: "There are two ways to use it. <b>Live Watch</b> follows a laptop camera, a phone or an RTSP CCTV camera and raises alerts with evidence. <b>Recorded Search</b> indexes a video once with FAISS, then answers any number of searches from that index.",
      },
      { h: "Does one photo really work?" },
      {
        p: "We tested on SCface: 130 people, one mugshot each, and 2,730 images from real surveillance cameras. Every image went through SPYDER's own detection and alignment, and none of the models was fine-tuned on the data.",
      },
      {
        fig: "scface.webp",
        light: true,
        alt: "Bar chart of SCface rank-1 identification. AdaFace scores 100% at 1.0 and 2.6 m, 89.7% at 4.2 m and about 76% in infrared; ArcFace is slightly lower and SFace falls to 53.4% at 4.2 m",
        caption: "How often the right person came out on top. At 4.2 m there are only about 12 pixels between the eyes.",
      },
      {
        p: "Up to 2.6 m, one photo is enough for all three models. At 4.2 m they separate: AdaFace holds <b>89.7%</b> and ArcFace 86.2%, while the much smaller SFace drops to 53.4%. Infrared night cameras are the hardest case, at about 76% for the best model. The 4.2 m result is above the published numbers we compared with (73.3% and 75.1%), but the protocols differ, and most of the gain comes from newer public models rather than a new recognition method.",
      },
      {
        p: "We also damaged photos on purpose, using 6,000 LFW pairs where only the camera-side image was degraded. With 8 pixels between the eyes, heavy blur, noise, strong JPEG compression or 20% light, AdaFace stayed above <b>99.3%</b>.",
      },
      { h: "Then we tried real video" },
      {
        p: "Still images skip the parts that make a video system hard. So we ran the full pipeline on 72 ChokePoint CCTV videos: 29 people and 1,281 walk-throughs past ceiling cameras at two doorways, each person enrolled from one still photo. All three models ranked the right person first in every walk-through. That dataset is small and indoors, so the more useful results were about everything around the recognition model.",
      },
      {
        list: [
          "<b>False alarms:</b> with the threshold fixed before we saw the data, 1.4% of strangers raised an alert with ArcFace, 1.6% with AdaFace and 5.6% with SFace. No alert named the wrong person.",
          "<b>The threshold travels:</b> set for 5% false alarms at one doorway, it gave 4.7 to 5.1% at a different doorway filmed a month later, and still caught at least 99.8% of enrolled people.",
          "<b>Each model needs its own threshold:</b> the calibrated value was about 0.26 for ArcFace and AdaFace, and 0.39 for SFace.",
        ],
      },
      { h: "Two things that didn't go as planned" },
      {
        p: "<b>The tracker was the weak link.</b> It never mixed up two people, but someone walking towards the camera moves and grows too much between sampled frames, so one walk-through broke into about 5.6 tracks. For an operator, that means 5 or 6 alerts for one person. Loosening the overlap rule from 0.3 to 0.1 cut it to 2.5 without mixing people.",
      },
      {
        fig: "alerts.webp",
        light: true,
        alt: "Bar chart of alerts per person walking past: about 9 when matching every frame, 5.6 with the app tracker, 2.5 with a looser tracker and 1 with a perfect tracker",
        caption: "Alerts per person walking past. The three models are almost identical: the tracker decides this, not the recogniser.",
      },
      {
        p: "<b>The quality gate did more harm than good.</b> Skipping blurry faces sounds sensible, so we built a score from detector confidence, face size and sharpness. At a cut-off of 0.3 it missed 3.8% of people completely, and only brought ArcFace's false alarms from 1.4% down to 0.9%. We turned the gate off by default.",
      },
      {
        fig: "gate.webp",
        light: true,
        alt: "Two line charts against the quality gate setting: people identified falls from 100% to about 89%, while strangers alerting falls slightly for ArcFace and AdaFace and from 5.6% to 3.4% for SFace",
        caption: "A stricter gate lowers false alarms a little and loses people quickly.",
      },
      { h: "Searching 241,453 faces" },
      {
        p: "An archive grows quickly, so I compared FAISS indexes on 241,453 real face embeddings, one query at a time on one CPU core. Exact search takes 12.24 ms at full size. An HNSW graph index takes <b>0.65 ms, 19 times faster</b>, and still returns 98.5% of the true top ten. Up to 100,000 faces exact search stays under 5 ms, so it remains the default: for one site, there is no reason to give up any accuracy.",
      },
      {
        fig: "vector-search.webp",
        light: true,
        alt: "Log-scale line chart of query time against index size: exact search rises to 12.24 ms at 241 thousand faces, while HNSW and IVF stay at 0.65 and 0.70 ms",
        caption: "Query time as the index grows, on log scales.",
      },
      { h: "On a real CCTV camera" },
      {
        p: "We connected SPYDER to a Hikvision IP camera and enrolled one consenting volunteer from a single photo. When they walked in, seen from the side with glasses and a scarf on, it identified them at a similarity of 0.50 against a threshold of 0.36, followed them for 14.7 seconds, and raised one alert with its evidence saved. It is one trial with one person, so it shows the whole path works. It isn't a statistic.",
      },
      {
        p: "All of this runs on a MacBook Air M2: about 18 ms to find the faces in a frame, 3 to 5 ms to embed each one, and recorded video indexed about <b>7.5x faster than real time</b>, so an hour of footage takes roughly 8 minutes.",
      },
      { h: "A lead, not a verdict" },
      {
        p: "A tool like this can do harm if people trust it too much, so the limits are part of the design. Every match is marked <b>unverified</b> until a person confirms or rejects it. No raw live video is stored, only the best face and one frame for each alert, and those are deleted after a retention period. Every enrolment, search and review goes into an append-only log. SPYDER is for research and education, and it should only be used lawfully and with consent.",
      },
      {
        fig: "boot.webp",
        alt: "SPYDER sign-in screen with system status checks",
        caption: "Sign-in: every action is written to an activity log under the operator's ID.",
      },
      { h: "What it can't do yet" },
      {
        list: [
          "The test sets are small (130 and 29 people) and filmed indoors with cooperative people. Crowded scenes weren't measured.",
          "We haven't measured whether accuracy differs across groups of people. That has to happen before anyone relies on a system like this.",
          "It only knows faces. Someone who never turns towards a camera won't be found.",
        ],
      },
      {
        p: "Next come a tracker that copes with larger movements, scores that use the whole track instead of its best face, a learned quality measure, and trials with more cameras and outdoor scenes. The code is <a href=\"https://github.com/ankitpokhrel08/sypder\" target=\"_blank\" rel=\"noopener\">on GitHub</a>, and the full method and results are in the <a href=\"https://github.com/ankitpokhrel08/sypder/blob/main/SPYDER_research_paper.pdf\" target=\"_blank\" rel=\"noopener\">research paper</a>.",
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

  /* ------------------------------------------------ builds */
  {
    slug: "kurakani",
    group: "builds",
    title: "Kurakani: Language Models for Romanised Nepali",
    kicker: "language models · live",
    year: "2026",
    summary:
      "Language models for Nepali as people actually type it, in Latin letters (\"k cha khabar?\"). A 38M model I trained from scratch, a 2B chat assistant fine-tuned and then preference-trained for safety and honesty, and a portfolio bot that answers questions about me, all live in one app.",
    stats: [
      ["8% → 92%", "answers in Romanised Nepali, before vs. after fine-tuning"],
      ["1.76", "bits per character from my 38M model, vs. 2.87 for Qwen3.5-2B"],
      ["34% → 12%", "harmful requests it helps with, after DPO"],
    ],
    facts: [
      ["role", "solo"],
      ["timeline", "Dec 2026"],
      ["compute", "free Kaggle T4 GPUs, two accounts in parallel"],
      ["stack", "PyTorch, my own tokenizer + GPT, Qwen3.5-2B + LoRA, hand-written DPO, llama.cpp, Streamlit"],
    ],
    links: [
      { label: "live app", href: "https://kurakani.streamlit.app/", kind: "live" },
      { label: "models", href: "https://huggingface.co/ankitpokhrel", kind: "live" },
    ],
    hero: {
      video: "demo.mp4",
      poster: "demo-poster.webp",
      alt: "Screen recording of the Kurakani app: the assistant answering in Romanised Nepali, declining a harmful request, the portfolio bot answering about Ankit, and the from-scratch model continuing a sentence",
      caption: "The live app: three models, real answers at real speed.",
    },
    body: [
      { h: "Why Romanised Nepali" },
      {
        p: "Millions of Nepalis write Nepali in Latin letters every day, in chats and comments, often mixed with English. Public models barely know it: asked in Romanised Nepali, Qwen3.5-2B answers in it only <b>8%</b> of the time and drifts into Hindi or Bengali the rest.",
      },
      { h: "Data" },
      {
        p: "There is no clean corpus, so I built one from where people type it: Nepali subreddits, YouTube comments and the web, <b>1.5M documents (184M characters)</b> after cleaning. The hard part is telling Romanised Nepali from Hindi and English in the same alphabet: a detector I built from hand-picked rules plus a 12.5K-word vocabulary learned from the data scores <b>95% precision and recall</b> on human-labelled tweets.",
      },
      { h: "A model from scratch" },
      {
        p: "My own byte-level BPE tokenizer (8,192 tokens) and a 38M LLaMA-style model, pretrained on 75M tokens in 2.7 hours on one free GPU. It predicts Romanised Nepali far better than models 50x its size, because they have hardly seen it. But 38M parameters can't hold much knowledge: chat versions of it wrote grammatical nonsense.",
      },
      {
        fig: "bpc.webp",
        light: true,
        alt: "Bar chart of bits per character: Kurakani-38M 1.76, Gemma 4 E2B 2.80, Qwen3.5-2B-Base 2.87, Qwen3.5-0.8B-Base 2.96, SmolLM2-360M 3.10, Gemma 3 1B 3.14",
        caption: "Bits per character on held-out Romanised Nepali (lower is better). The held-out text comes from the same kinds of sources, which flatters mine a little.",
      },
      { h: "A chat model that actually answers" },
      {
        p: "The first attempt fine-tuned a base model on YouTube creators' replies, and it answered like one (\"video banaula\"). The fix was the data: start from Qwen3.5-2B's chat model, and train on about <b>9,900 examples</b>: Q&A written by several teacher models to a detailed spec and checked automatically, 479 answers about Nepal I wrote myself, and strictly filtered real replies. Romanised Nepali in its answers went from 8% to <b>90-95%</b>.",
      },
      { h: "Safety and honesty with DPO" },
      {
        list: [
          "A written <b>behaviour spec</b>: decline harmful requests briefly and point somewhere useful, answer harmless-but-scary questions normally, say \"pakka thaha chaina\" when unsure, correct false premises.",
          "<b>493 spec-following answers and 996 honesty probes</b>, written by parallel agents to a shared brief and checked automatically, with held-out test sets.",
          "An <b>LLM judge</b> labels every answer (88% agreement with my own labels). Each fact is asked 4 times: right at least once means it knows it, never means the honest answer is \"not sure\".",
          "<b>DPO written by hand</b>: the rejected answers are the model's own mistakes, so it learns from what it would actually say.",
        ],
      },
      {
        p: "It took four rounds. The first made it safe and honest but it refused 1 in 5 harmless questions; the next two fixed that and lost the honesty, because half the \"unhelpful\" answers I penalised were hedges using the same words as an honest \"not sure\". The fourth penalised only clear refusals and rambling, and kept the balance.",
      },
      {
        fig: "dpo.webp",
        light: true,
        alt: "Left: scatter of the four DPO rounds by harmful compliance and harmless refusal. Right: bar chart of six safety and honesty metrics before and after DPO",
        caption: "Helpful vs. harmless is a real trade-off: round 1 was the safest, round 4 the best balance. DPO can't add knowledge, so about 31% of fact answers are right before and after.",
      },
      { h: "Live on a free CPU" },
      {
        p: "The app runs on Streamlit's free tier: 2.7 GB of memory and no GPU. Each 2B model is merged into one 5-bit GGUF file (1.4 GB) run by llama.cpp at 5-7 tokens a second, only one model is in memory at a time, and peak memory is 2.2 GB. The portfolio bot is one more LoRA on top of the assistant, trained to memorise my public profile: 201 of 203 profile questions answered right.",
      },
      { h: "A private version" },
      {
        p: "The same recipe also made a model that chats in my own style, trained on my Messenger chats with names, numbers and links scrubbed. It reproduced 0% of real messages word for word, and it stays on my laptop: it is never published.",
      },
    ],
  },
  {
    slug: "nanosql",
    group: "builds",
    title: "nanoSQL: A Text-to-SQL Language Model Built from Scratch",
    kicker: "language models · live demo",
    year: "2026",
    summary:
      "Ask a database a question in plain English and get back SQL that runs. I built it one research paper at a time: first from scratch to learn how language models work, then on pretrained models to make it good enough to use. It ends at 69% on databases it has never seen, with a public demo.",
    stats: [
      ["28% → 90%", "on my own hand-written questions"],
      ["69%", "on Spider's test databases it never saw"],
      ["98.6%", "valid SQL from my 11.5M from-scratch model"],
    ],
    facts: [
      ["role", "solo"],
      ["timeline", "Dec 2026"],
      ["compute", "free Kaggle T4 GPUs"],
      ["stack", "PyTorch, Qwen2.5-Coder + LoRA, GRPO, llama.cpp, Streamlit, 280 tests"],
    ],
    links: [
      { label: "live demo", href: "https://nanosql.streamlit.app/", kind: "live" },
      { label: "model", href: "https://huggingface.co/ankitpokhrel/nanoSQL-Coder-1.5B-RL", kind: "live" },
      { label: "source", href: "https://github.com/ankitpokhrel08/nanoSQL", kind: "src" },
      { label: "article", href: "https://medium.com/@pokhrelankit/learning-llms-by-rebuilding-them-project-nanosql-3e498fa4baec", kind: "post" },
    ],
    hero: {
      img: "progress.webp",
      light: true,
      alt: "Line chart of accuracy across milestones: hand-written questions from 28% at M3 to 90% at M6 and 85% at M7; unseen Spider databases from 48.5% at M5 to 67.9% at M7",
      caption:
        "What each milestone was worth. The database is the referee: an answer counts only if it returns the same rows as the reference query.",
    },
    body: [
      { h: "Why this project" },
      {
        p: "I wanted to understand the road from the 2017 Transformer to today's models, and reading papers alone wasn't getting me there. So I picked one task that is easy to check, writing SQL, and made every paper change something in the code and be measured against the milestone before it.",
      },
      { h: "Part 1: from scratch, to learn" },
      {
        list: [
          "<b>M1, GPT-2 from scratch:</b> a byte-level BPE tokenizer and an 11.5M decoder, both written by hand, trained on 180k SQL queries for a toy shop database. <b>98.6%</b> of the queries it writes run.",
          "<b>M1.5, what GPT-3 added:</b> in-context learning. Rebuilding 30% of the data as small documents of related queries made copying from a prompt example jump from <b>13% to 99.6%</b>, with no change to the model.",
          "<b>M2, GPT-2 to nanoLLaMA:</b> RMSNorm, SwiGLU, RoPE, grouped-query attention and a KV cache, each a flag on the same model: same loss about 300 steps sooner, a 3x smaller cache.",
          "<b>M3, the first question:</b> 97% on questions worded like its training templates, but only <b>28%</b> on 100 I wrote myself. It had learned which sentence shape maps to which query, not what the words meant.",
          "<b>M3.5 and M4, finding the bottleneck:</b> Qwen 0.5B fine-tuned on the same data reached 66%, so the missing piece was English. Pretraining my own 27M model on 1B tokens of English moved it to <b>40.5%</b>. The rest of the gap is scale.",
        ],
      },
      {
        fig: "icl.webp",
        light: true,
        alt: "Two charts of in-context copying: flat near 12% when examples are split by end-of-text tokens, jumping to 99% with one example when they are split by newlines",
        caption: "M1.5: in-context copying appears from the shape of the training data alone.",
      },
      { h: "Part 2: pretrained, to scale" },
      {
        list: [
          "<b>M5, any schema:</b> training on Spider (146 databases, each question with its own schema) taught it to read schemas it has never seen: <b>20% → 48.5%</b> on unseen databases.",
          "<b>M6, production:</b> code-pretrained Qwen2.5-Coder 1.5B and 3B with LoRA lifted unseen databases to <b>64% and 67%</b> and my hand-written questions to <b>90%</b>. Execution voting (write 9 queries, keep the answer most agree on) adds a few points.",
          "<b>M7, reinforcement learning:</b> GRPO, rewarded only when a query returns the right rows. On Spider's official test set, never used for any decision, one answer went from <b>64.6% to 69.0%</b> (70.9% with voting). The price: my shop questions dropped from 90% to 85%.",
        ],
      },
      { h: "Safe by design, and live" },
      {
        p: "Model output is treated as untrusted, so writes are blocked by the database, not by the prompt: read-only connections, a guard that allows exactly one SELECT, a timeout and a row cap. The public demo runs on Streamlit's free tier (2.7 GB): the model as an 8-bit GGUF file run by llama.cpp, no PyTorch, at almost no cost in accuracy (67.9% → 67.6%).",
      },
      {
        video: "demo.mp4",
        poster: "demo-poster.webp",
        caption: "The live demo: plain English in, SQL out, and DROP or DELETE refused by the database.",
      },
      {
        p: "The whole story, with what each paper was actually worth, is in my article <a href=\"https://medium.com/@pokhrelankit/learning-llms-by-rebuilding-them-project-nanosql-3e498fa4baec\" target=\"_blank\" rel=\"noopener\">Learning LLMs by rebuilding them</a>.",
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
const HOME_FEATURED = ["kurakani", "spyder", "nanosql", "aakha", "midas", "padel", "ndn-anomaly-detection"];

/* Writing on Medium: the writing page lists all, home shows the latest three. img lives in assets/writing/; file = name in the terminal's writing/ folder. Newest first. */
const WRITING = [
  {
    title: "Learning LLMs by Rebuilding Them: Project nanoSQL",
    file: "learning-llms-by-rebuilding-them",
    date: "Dec 2026",
    desc: "The road from the 2017 Transformer to today's models, rebuilt step by step on one task: plain English to SQL. From a GPT written from scratch to reinforcement learning, and what each step was actually worth (28% to 90%).",
    tags: ["llms", "nanosql"],
    img: "learning-llms-nanosql.webp",
    href: "https://medium.com/@pokhrelankit/learning-llms-by-rebuilding-them-project-nanosql-3e498fa4baec",
  },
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
