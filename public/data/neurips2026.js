window.CONFERENCES = window.CONFERENCES || {};
window.CONFERENCES["neurips2026"] = {
  "id": "neurips2026",
  "shortTitle": "NeurIPS 2026",
  "fullTitle": "40th Conference on Neural Information Processing Systems (NeurIPS 2026)",
  "badgeText": "NEURIPS 2026 • SYDNEY / ATLANTA / PARIS • DEC 2026",
  "year": "2026",
  "mainSubject": {
    "headline": "One-Step Generative Paradigms, Asynchronous Physical VLAs & Native 4D World Representations",
    "summary": "Held concurrently across Sydney, Atlanta, and Paris with over 30,700 submissions, NeurIPS 2026 redefined core vision and multimodal foundations: shifting generative iteration from inference to training (**Drifting Models**), decoupling sensor rates in physical **Vision-Language-Action** control (**DAM-VLA**), unifying native **3D/4D geometry** with **continuous diffusion**, and scaling open multimodal data and long-context **clinical video benchmarks**.",
    "tags": [
      "One-Step Drifting Generators",
      "Asynchronous VLA & World Models",
      "Native 3D/4D Representations",
      "Open Multimodal & Scientific Vision"
    ]
  },
  "kpis": [
    {
      "label": "Submissions",
      "value": "30,709",
      "sub": "Record 40th-edition volume",
      "accent": "emerald"
    },
    {
      "label": "Accepted Papers",
      "value": "~7,900",
      "sub": "~25.7% accept · +88 Journal Track",
      "accent": "secondary"
    },
    {
      "label": "Venues",
      "value": "Multi-Site",
      "sub": "Sydney · Atlanta · Paris",
      "accent": "secondary"
    },
    {
      "label": "Indexed Breakthroughs",
      "value": "AUTO",
      "sub": "Across all 7 CV domains",
      "accent": "blue"
    }
  ],
  "overallReview": {
    "title": "Vision, Generative & World-Model Shifts at NeurIPS 2026",
    "paragraphs": [
      "Across its three concurrent hubs in Sydney, Atlanta, and Paris, NeurIPS 2026 signaled a decisive pivot in computer vision and generative AI: moving past brute-force multi-step sampling and synchronous perception-action loops toward <strong style=\"color: var(--text-primary);\">training-time distribution equilibrium</strong>, <strong style=\"color: var(--text-primary);\">native continuous 3D/4D representations</strong>, and <strong style=\"color: var(--text-primary);\">decoupled embodied world models</strong>. Vision research at NeurIPS increasingly treats geometry, video dynamics, language reasoning, and robotic control as coupled inference problems rather than isolated benchmarks.",
      "<strong style=\"color: var(--text-primary);\">The Oral &amp; Spotlight Signal:</strong> Flagship selections rewarded first-principles reformulations—<strong style=\"color: var(--text-primary);\">Generative Modeling via Drifting</strong> (Oral: native 1-NFE generation via training-time drifting fields), <strong style=\"color: var(--text-primary);\">DAM-VLA</strong> (Oral: 100 Hz decoupled asynchronous multimodal robotics), and <strong style=\"color: var(--text-primary);\">Mesh BDF</strong> (Spotlight: continuous barycentric surface fields for native 3D mesh diffusion)—alongside foundational open-data and evaluation milestones like <strong style=\"color: var(--text-primary);\">FineVision</strong> (24M curated VLM samples) and <strong style=\"color: var(--text-primary);\">MedHorizon</strong> (759-hour long-context clinical video)."
    ],
    "trendTitle": "CV & Multimodal Momentum at NeurIPS 2026",
    "trendUnit": "Relative Oral / Spotlight Emphasis",
    "trendBars": [
      {
        "label": "Embodied VLAs & Action World Models",
        "deltaText": "Surge in Physical AI & Driving (+2.1×)",
        "prevWidth": 42,
        "currWidth": 88,
        "color": "blue"
      },
      {
        "label": "One-Step Generation & Video Dynamics",
        "deltaText": "Beyond Multi-Step Diffusion (+2.2×)",
        "prevWidth": 38,
        "currWidth": 84,
        "color": "purple"
      },
      {
        "label": "Feed-Forward 4D & Native 3D Diffusion",
        "deltaText": "Pose-Free 4DGS & Mesh Fields (+2.2×)",
        "prevWidth": 35,
        "currWidth": 78,
        "color": "emerald"
      },
      {
        "label": "Fixed-Patch & Single-Modality Backbones",
        "deltaText": "Displaced by Universal & Agnostic ViTs",
        "prevWidth": 45,
        "currWidth": 20,
        "color": "rose"
      }
    ],
    "trendFootnote": "Gray bar: NeurIPS 2025 baseline · Colored bar: NeurIPS 2026 vision & multimodal momentum."
  },
  "highlights": [
    {
      "paperKey": "drifting",
      "award": "★ Oral Presentation",
      "title": "Generative Modeling via Drifting — Native One-Step Generation",
      "oneLiner": "Shifts **pushforward distribution** evolution from inference to training via an equilibrium **drifting field**, reaching **1.54 FID** on **ImageNet 256×256** in a single forward pass."
    },
    {
      "paperKey": "damvla",
      "award": "★ Oral Presentation",
      "title": "DAM-VLA — Decoupled Asynchronous Multimodal Control",
      "oneLiner": "Decouples sensor frequencies via **per-modality latent buffers**, sustaining **100 Hz control** and 95.2% real-world manipulation success (more than 2× **synchronous VLAs**)."
    },
    {
      "paperKey": "meshbdf",
      "award": "★ Spotlight",
      "title": "Mesh BDF — Continuous Barycentric Fields for Native 3D Meshes",
      "oneLiner": "Encodes discrete **triangle-mesh topology** into a continuous **Barycentric Dominance Field** so standard **diffusion backbones** scale cleanly to 40k-face **native meshes**."
    },
    {
      "paperKey": "finevision",
      "award": "Flagship Open Data",
      "title": "FineVision — 24M Unified Open VLM Corpus",
      "oneLiner": "Unifies 200+ fragmented sources into 185 cleanly validated subsets spanning perception, reasoning, and **GUI agents**—proving open **data curation** drives **VLM** gains."
    },
    {
      "paperKey": "nopo4d",
      "award": "4D Geometry Highlight",
      "title": "NoPo4D — Pose-Free Feed-Forward Dynamic Gaussians",
      "oneLiner": "Reconstructs **dynamic 4D Gaussian** scenes directly from **unposed multi-view videos** in a single forward pass (29.15 PSNR on **ExoRecon**, +9 dB over prior **feed-forward** baselines)."
    }
  ],
  "takeaways": [
    {
      "num": "01",
      "color": "blue",
      "title": "Generative Iteration Moves From Inference to Training",
      "desc": "**Drifting Models** prove that multi-step **ODE/SDE chains** are not mandatory at sampling time: evolving distributions via a zero-equilibrium **drifting field** during training unlocks **1-NFE synthesis** competitive with heavy **diffusion samplers**."
    },
    {
      "num": "02",
      "color": "emerald",
      "title": "Physical AI Breaks the Synchronous Clock",
      "desc": "From **DAM-VLA**'s 100 Hz **asynchronous latent buffers** to **WorldVLA**'s unified **action-world modeling** and **AutoVLA-D**'s discrete **geometric trajectory conditions**, embodied agents now align compute cadence with physical dynamics."
    },
    {
      "num": "03",
      "color": "amber",
      "title": "Native 3D/4D Geometry Embraces Continuous & Interactive Priors",
      "desc": "**Mesh BDF** maps discrete **mesh connectivity** into **continuous diffusion fields**, **NoPo4D** and **World from Motion** unify feed-forward/generative **4DGS**, and **CLICK3R** restores human-in-the-loop **sparse-click** steerability."
    },
    {
      "num": "04",
      "color": "rose",
      "title": "Open Data & Extreme-Sparsity Benchmarks Expose Real Bottlenecks",
      "desc": "**FineVision** standardizes 24M open **VLM** samples, **UniverSat** removes sensor-specific **ViT** assumptions for **Earth Observation**, and **MedHorizon** shows top **MLLMs** still score just 41.1% on 0.166%-sparsity **clinical videos**."
    }
  ],
  "fieldSummaries": {
    "3d4d": "From pose-dependent per-scene **4DGS** and unsteerable black-box **stereo backbones** → to **pose-free feed-forward dynamic Gaussians** and **sparse-click interactive 3D adapters**.",
    "3dgen": "From sequence-capped **autoregressive mesh tokenizers** and view-inconsistent monocular **4D lifts** → to continuous **barycentric mesh diffusion fields** and **G-buffer-distilled 4DGS worlds**.",
    "genvid": "From multi-step **diffusion inference chains** and frozen, reference-dominated **I2V** clips → to native **1-NFE** training-time **drifting equilibrium** and training-free **attention-rebalanced video motion**.",
    "vlm": "From fragmented noisy open datasets and slow multi-turn **crop-and-zoom loops** → to 24M **HITL-validated** unified corpora and single-turn implicit **KV-cache visual thinking**.",
    "embodied": "From synchronous single-clock **VLAs**, decoupled policies, and ungrounded **waypoint regression** → to 100 Hz **asynchronous latent buffers**, unified **action-world models**, and discrete **trajectory-geometric bridges**.",
    "classic": "From brittle visual-only **6DoF trackers** that fail under **hand occlusion** or grasp slip → to selective **hand-object trust gating** that tracks smoothly through **contact transitions**.",
    "medical": "From short-clip **medical benchmarks** and fixed-patch sensor-specific **satellite ViTs** → to 759-hour extreme-sparsity **clinical video evaluation** and resolution/modality-agnostic **Earth Observation transformers**."
  },
  "papers": [
    {
      "id": 1,
      "key": "drifting",
      "field": "genvid",
      "track": [
        "oral"
      ],
      "shortName": "Drifting Models",
      "title": "Generative Modeling via Drifting",
      "badge": "★ Oral",
      "badgeType": "oral",
      "authors": "Mingyang Deng, He Li, Tianhong Li, Yilun Du, Kaiming He (MIT, Harvard University)",
      "arxivId": "2602.04770",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2602.04770v3/figures/drift_field.png",
        "https://arxiv.org/html/2602.04770v3/figures/dynamics_comparison.png",
        "https://arxiv.org/html/2602.04770v3/figures/toy_checkerboard_progression.png",
        "https://arxiv.org/html/2602.04770v3/figures/toy_swiss_progression.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2602.04770",
        "pdf": "https://arxiv.org/pdf/2602.04770",
        "html": "https://arxiv.org/html/2602.04770",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Instead of running dozens of denoising steps every time you generate an image, Drifting Models move the iterative distribution refinement into training—so the trained network produces crisp images in a single forward pass.",
      "breakthrough": "Introduces a kernel-based attraction–repulsion drifting field V that governs pushforward sample evolution during training and mathematically vanishes at equilibrium precisely when the generated distribution matches the real data distribution, enabling native 1-NFE synthesis without diffusion distillation.",
      "metrics": "State-of-the-art 1-NFE ImageNet 256×256 generation: 1.54 FID in latent space and 1.61 FID in pixel space with a single network evaluation.",
      "caption": "Overview of Drifting Models: a generator maps prior noise directly to data in one pass; during training, a contrastive-style drifting field attracts generated samples toward real positives and repels them from model negatives until equilibrium (V = 0).",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Prior Noise z",
          "mono": "z ~ p_prior",
          "sub": "Single-Pass Seed",
          "color": "slate",
          "desc": "Gaussian noise vector sampled once for direct single-step generation."
        },
        {
          "tag": "Core",
          "title": "1-Step Generator f_θ",
          "mono": "x = f_θ(z)",
          "sub": "1-NFE Pushforward",
          "color": "blue",
          "desc": "Neural generator directly maps noise to latent or pixel space without iterative inference."
        },
        {
          "tag": "Method",
          "title": "Drifting Field V",
          "mono": "V(x) = Attract − Repel",
          "sub": "Equilibrium V → 0",
          "color": "purple",
          "desc": "Kernel attraction toward real data and repulsion from generated samples drives distribution matching during training."
        },
        {
          "tag": "Output",
          "title": "1-NFE High-Fi Sample",
          "mono": "FID 1.54 (Latent)",
          "sub": "1.61 FID (Pixel)",
          "color": "emerald",
          "desc": "Single-pass ImageNet 256×256 generation matching multi-step diffusion quality."
        }
      ],
      "priorParadigm": {
        "tag": "Multi-Step Diffusion & Flow Samplers",
        "limitations": "**Diffusion** and **flow-matching models** rely on iterative **ODE/SDE denoising chains** at inference time, forcing dozens of sequential network evaluations per image. Fast one-step alternatives typically require fragile adversarial (**GAN**) training or multi-stage **distillation** from a heavy pretrained diffusion teacher, inheriting teacher bias and extra training pipelines."
      },
      "achievedBreakthrough": {
        "tag": "Training-Time Equilibrium Drifting Fields",
        "mechanism": "Moves iterative **distribution evolution** entirely into training via a kernel-based **attraction–repulsion drifting field V** that pulls **pushforward samples** toward real data positives and pushes them away from generated negatives. Because **V** mathematically vanishes at **equilibrium** precisely when the generated and real distributions match, the trained generator maps noise directly to data in a single forward pass.",
        "comparedGains": "Eliminates multi-step **inference chains** and **teacher distillation** altogether, achieving state-of-the-art native **1-NFE** **ImageNet 256×256** generation at 1.54 FID in latent space and 1.61 FID in pixel space."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 2,
      "key": "dymos",
      "field": "genvid",
      "track": [
        "main"
      ],
      "shortName": "DyMoS",
      "title": "Rebalancing Reference Frame Dominance to Improve Motion in Image-to-Video Models",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Wooseok Jeon, Seungho Park, Seunghyun Shin, Sangeyl Lee, Hyeonho Jeong, Hae-Gon Jeon (Yonsei Univ., GIST, Adobe Research)",
      "arxivId": "2605.19398",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2605.19398v6/Fig1_Teaser.png",
        "https://arxiv.org/html/2605.19398v6/Fig2_Observation.png",
        "https://arxiv.org/html/2605.19398v6/Fig4_Qualitative.png",
        "https://arxiv.org/html/2605.19398v6/x1.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2605.19398",
        "pdf": "https://arxiv.org/pdf/2605.19398",
        "html": "https://arxiv.org/html/2605.19398",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Image-to-video models often produce stiff, frozen clips because later frames pay too much attention to the starting photo; DyMoS adds a simple, training-free slider that dials back that attention bias to unlock lively, natural motion.",
      "breakthrough": "Diagnoses 'reference-frame dominance' in I2V self-attention logits—where non-reference queries over-attend to first-frame keys—and introduces Dynamic Motion Slider (DyMoS), a single-scalar (γ) logit-rebalancing intervention applied during early denoising steps with zero retraining.",
      "metrics": "Substantially boosts VBench Dynamic Degree on CogVideoX and Wan 2.2 while preserving VideoQuality and reference identity, adding only ~1.2% inference overhead on Wan 2.2.",
      "caption": "DyMoS attention rebalancing: modulating attention logits directed from non-reference frames to reference-frame keys during early denoising steps smoothly controls motion magnitude without degrading visual fidelity.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Ref Image + Prompt",
          "mono": "I_ref, text",
          "sub": "I2V Conditioning",
          "color": "slate",
          "desc": "Starting reference frame and motion prompt fed into a pretrained I2V diffusion transformer."
        },
        {
          "tag": "Core",
          "title": "Attention Diagnosis",
          "mono": "Attn(Q_t, K_0) ↑↑",
          "sub": "Ref-Frame Dominance",
          "color": "blue",
          "desc": "Identifies excessive self-attention weight assigned to reference-frame keys that suppresses motion."
        },
        {
          "tag": "Method",
          "title": "DyMoS Logit Slider",
          "mono": "Scalar γ (Early Steps)",
          "sub": "Training-Free (~1.2%)",
          "color": "purple",
          "desc": "Rebalances reference vs. temporal attention logits via a single continuous control parameter."
        },
        {
          "tag": "Output",
          "title": "Dynamic I2V Video",
          "mono": "High Dynamic Degree",
          "sub": "Identity Preserved",
          "color": "emerald",
          "desc": "Smooth, controllable motion amplitude across CogVideoX and Wan 2.2 backbones."
        }
      ],
      "priorParadigm": {
        "tag": "Unbalanced I2V Self-Attention & Fine-Tuning",
        "limitations": "Pretrained **image-to-video diffusion transformers** suffer from severe **reference-frame dominance**, where queries from later frames overwhelmingly attend to keys from the initial image, freezing scene dynamics into stiff, static clips. Existing remedies require costly motion-specific **fine-tuning**, auxiliary **motion adapters**, or complex trajectory controls that degrade visual quality or break reference identity."
      },
      "achievedBreakthrough": {
        "tag": "Training-Free Attention Logit Rebalancing",
        "mechanism": "Diagnoses the exact **attention-logit imbalance** between non-reference queries and **reference-frame keys** during early **denoising steps** and introduces **Dynamic Motion Slider (DyMoS)**. A single continuous scalar **γ** directly rebalances reference versus **temporal attention logits** at inference time with zero retraining or architectural changes.",
        "comparedGains": "Substantially boosts **VBench Dynamic Degree** across **CogVideoX** and **Wan 2.2** while preserving VideoQuality and reference identity, adding only ~1.2% inference overhead on Wan 2.2 with no fine-tuning."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 3,
      "key": "click3r",
      "field": "3d4d",
      "track": [
        "main"
      ],
      "shortName": "CLICK3R",
      "title": "CLICK3R: Interactive Stereo 3D Reconstruction with Sparse Correspondence Clicks",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Hao Gu, Jin Yao, Zezhou Cheng (University of Virginia)",
      "arxivId": "2611.12875",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2611.12875v1/teaser.png",
        "https://arxiv.org/html/2611.12875v1/click3r.png",
        "https://arxiv.org/html/2611.12875v1/benchmark.png",
        "https://arxiv.org/html/2611.12875v1/qualitative_v6.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2611.12875",
        "pdf": "https://arxiv.org/pdf/2611.12875",
        "html": "https://arxiv.org/html/2611.12875",
        "project": "",
        "code": "https://github.com/UVA-Computer-Vision-Lab/click3r"
      },
      "simpleConcept": "When feed-forward 3D reconstruction models get confused by symmetries, blank walls, or extreme camera angles, CLICK3R lets a user click just a few matching points across two photos to immediately snap the 3D geometry into place.",
      "breakthrough": "Augments DUSt3R-style feed-forward 3D reconstruction backbones with a lightweight Point Correspondence Adapter that injects sparse cross-view user clicks as geometric constraints, resolving severe structural ambiguities without per-scene optimization or retraining; also introduces Hard3DBench.",
      "metrics": "Dramatically reduces geometric reconstruction errors on ambiguous stereo pairs and Hard3DBench failure cases using only a handful of sparse correspondence clicks.",
      "caption": "CLICK3R architecture: sparse cross-view correspondence clicks are encoded by a lightweight Point Correspondence Adapter and fused into a feed-forward stereo 3D backbone to correct local and global pointmap geometry.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Ambiguous Stereo Pair",
          "mono": "I_1, I_2 + Clicks",
          "sub": "Sparse 2D Matches",
          "color": "slate",
          "desc": "Two challenging views (repetitive/symmetric/wide-baseline) plus a few user-clicked correspondences."
        },
        {
          "tag": "Core",
          "title": "Correspondence Adapter",
          "mono": "Lightweight Module",
          "sub": "Geometric Prompting",
          "color": "blue",
          "desc": "Encodes cross-view matching clicks into spatial tokens injected into the reconstruction transformer."
        },
        {
          "tag": "Method",
          "title": "Constrained 3D Fusion",
          "mono": "Feed-Forward Backbone",
          "sub": "No Per-Scene Opt.",
          "color": "purple",
          "desc": "Propagates sparse click constraints across the full scene to disambiguate pose and depth."
        },
        {
          "tag": "Output",
          "title": "Corrected 3D Pointmap",
          "mono": "Hard3DBench Gains",
          "sub": "Steerable Geometry",
          "color": "emerald",
          "desc": "Geometrically accurate 3D reconstruction resolving symmetry and extreme-viewpoint failures."
        }
      ],
      "priorParadigm": {
        "tag": "Unsteerable Feed-Forward Stereo Backbones",
        "limitations": "Feed-forward **stereo 3D reconstruction** models like **DUSt3R** predict dense **pointmaps** in one shot, but fail catastrophically on wide-baseline viewpoints, textureless surfaces, and symmetric or repetitive structures. Because they are black-box single-pass networks, users cannot inject simple geometric corrections without falling back to slow per-scene **bundle adjustment** or model retraining."
      },
      "achievedBreakthrough": {
        "tag": "Sparse-Click Point Correspondence Adapter",
        "mechanism": "Augments pretrained feed-forward 3D backbones with a lightweight **Point Correspondence Adapter** that encodes a handful of user-clicked **cross-view matches** into **spatial geometric tokens**. These sparse constraints propagate globally through the **reconstruction transformer** in a single forward pass to disambiguate **camera pose and depth**.",
        "comparedGains": "Dramatically cuts geometric reconstruction error on ambiguous stereo pairs and the new **Hard3DBench** failure suite using just a few clicks, eliminating **per-scene optimization** while keeping feed-forward speed."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 4,
      "key": "nopo4d",
      "field": "3d4d",
      "track": [
        "main"
      ],
      "shortName": "NoPo4D",
      "title": "No Pose, No Problem in 4D: Feed-Forward Dynamic Gaussians from Unposed Multi-View Videos",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Matteo Balice, Yanik Künzi, Chenyangguang Zhang, Matteo Matteucci, Marc Pollefeys, Sungwhan Hong (Politecnico di Milano, ETH Zürich)",
      "arxivId": "2605.22190",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2605.22190v2/pipeline.png",
        "https://arxiv.org/html/2605.22190v2/vis.png",
        "https://arxiv.org/html/2605.22190v2/vis_ext.png",
        "https://arxiv.org/html/2605.22190v2/basket_failure.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2605.22190",
        "pdf": "https://arxiv.org/pdf/2605.22190",
        "html": "https://arxiv.org/html/2605.22190",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Reconstructs a moving 3D scene directly from multiple uncalibrated videos—without needing camera poses first—in a single fast neural pass.",
      "breakthrough": "Introduces a pose-free feed-forward 4D Gaussian Splatting framework combining velocity decomposition with a bidirectional motion encoder, directly predicting canonical Gaussians and dynamic motion trajectories from unposed multi-view video streams.",
      "metrics": "29.15 PSNR / 0.886 SSIM / 0.125 LPIPS on ExoRecon (+9.1 dB over NeoVerse's ~20.03 PSNR); optional <5 s post-optimization reaches 31.95 PSNR; ~+4 dB zero-shot PSNR lead on N3DV.",
      "caption": "NoPo4D pipeline: unposed multi-view video frames pass through a bidirectional motion encoder and velocity-decomposed Gaussian decoder to synthesize dynamic 4DGS scenes in one feed-forward pass.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Unposed Multi-View Video",
          "mono": "V_1..K (No Poses)",
          "sub": "Uncalibrated Streams",
          "color": "slate",
          "desc": "Dynamic multi-camera videos with unknown camera extrinsics or calibration."
        },
        {
          "tag": "Core",
          "title": "Bidirectional Motion Enc.",
          "mono": "Spatio-Temporal Attn",
          "sub": "Joint Geometry+Flow",
          "color": "blue",
          "desc": "Extracts cross-view correspondence and forward/backward temporal motion cues simultaneously."
        },
        {
          "tag": "Method",
          "title": "Velocity Decomposition",
          "mono": "Canonical + Δv(t)",
          "sub": "Feed-Forward 4DGS",
          "color": "purple",
          "desc": "Predicts canonical 3D Gaussians paired with decomposed dynamic velocity trajectories."
        },
        {
          "tag": "Output",
          "title": "Dynamic 4D Gaussians",
          "mono": "29.15 → 31.95 PSNR",
          "sub": "<5s Optional Refine",
          "color": "emerald",
          "desc": "Real-time renderable 4D scene generalizing zero-shot to N3DV and Immersive Light Field."
        }
      ],
      "priorParadigm": {
        "tag": "Pose-Dependent & Per-Scene 4DGS Pipelines",
        "limitations": "Dynamic **4D Gaussian Splatting** pipelines typically require pre-computed **camera extrinsics** via brittle **SfM/COLMAP** calibration and minutes-to-hours of **per-scene optimization**. Prior feed-forward dynamic baselines such as **NeoVerse** still struggle to recover coherent geometry and temporal motion simultaneously when camera poses are unknown."
      },
      "achievedBreakthrough": {
        "tag": "Pose-Free Velocity-Decomposed 4DGS",
        "mechanism": "Couples a **bidirectional spatio-temporal motion encoder** with a **velocity-decomposed Gaussian decoder** to jointly infer **cross-view correspondence**, **canonical 3D Gaussians**, and **dynamic velocity trajectories** directly from unposed multi-view videos in one feed-forward pass.",
        "comparedGains": "Reaches 29.15 PSNR / 0.886 SSIM / 0.125 LPIPS on **ExoRecon** (+9.1 dB over **NeoVerse**’s ~20.03 PSNR), climbs to 31.95 PSNR with optional <5 s refinement, and achieves a ~+4 dB zero-shot PSNR lead on **N3DV**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 5,
      "key": "meshbdf",
      "field": "3dgen",
      "track": [
        "oral"
      ],
      "shortName": "Mesh BDF",
      "title": "Mesh BDF: Barycentric Dominance Field for 3D Native Mesh Generation",
      "badge": "★ Spotlight",
      "badgeType": "oral",
      "authors": "Gaochao Song, Haohan Weng, Luo Zhang, Zibo Zhao, Shenghua Gao",
      "arxivId": "2606.31777",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2606.31777v1/teaser.png",
        "https://arxiv.org/html/2606.31777v1/bdf_encdec.png",
        "https://arxiv.org/html/2606.31777v1/vaeflow.png",
        "https://arxiv.org/html/2606.31777v1/compexp.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2606.31777",
        "pdf": "https://arxiv.org/pdf/2606.31777",
        "html": "https://arxiv.org/html/2606.31777",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Turns a jagged, discrete triangle mesh into a smooth continuous surface field—like a texture map for topology—so standard 3D diffusion models can generate complex, high-poly native meshes without slow token-by-token autoregression.",
      "breakthrough": "Proposes the Barycentric Dominance Field (BDF), a continuous surface representation encoding discrete vertex-face topological connectivity compatible with O-voxel latents; decoded cleanly into artist-grade meshes via extended quad-style marching cubes and BDF-guided flood-fill.",
      "metrics": "Maintains strong Chamfer Distance, Normal Consistency, and Hausdorff Distance across low-poly (0–10k) to high-poly (0–40k faces) Toys4k and ShapeNet benchmarks where autoregressive mesh generators collapse.",
      "caption": "Mesh BDF representation: discrete triangle connectivity is mapped onto a continuous Barycentric Dominance Field over the surface, enabling unmodified continuous 3D diffusion pipelines to synthesize complex native meshes.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "3D Conditioning",
          "mono": "Image / Latent Prior",
          "sub": "Continuous Diffusion",
          "color": "slate",
          "desc": "Visual or latent prompt driving native 3D asset generation without discrete sequence caps."
        },
        {
          "tag": "Core",
          "title": "Barycentric Dominance Field",
          "mono": "Continuous Topology",
          "sub": "Surface Signal",
          "color": "blue",
          "desc": "Encodes vertex-to-face topological connectivity as a smooth continuous field on the surface."
        },
        {
          "tag": "Method",
          "title": "3D Field Diffusion",
          "mono": "O-Voxel Compatible",
          "sub": "No AR Bottleneck",
          "color": "purple",
          "desc": "Generates the continuous BDF in parallel using standard continuous diffusion backbones."
        },
        {
          "tag": "Output",
          "title": "Native 3D Mesh",
          "mono": "Up to 40k+ Faces",
          "sub": "Flood-Fill Decode",
          "color": "emerald",
          "desc": "Clean, high-resolution native triangle mesh extracted via BDF-guided flood-fill decoding."
        }
      ],
      "priorParadigm": {
        "tag": "Autoregressive Discrete Mesh Tokenization",
        "limitations": "Native 3D mesh generators serialize vertices and faces into long **discrete token sequences** for **autoregressive transformers**, hitting severe **quadratic context bottlenecks** and structural collapse as polygon counts grow. Conversely, standard **continuous 3D diffusion models** output implicit **SDFs** or **voxels** whose iso-surface extraction yields overly dense, non-artist-grade triangulation."
      },
      "achievedBreakthrough": {
        "tag": "Continuous Barycentric Dominance Fields",
        "mechanism": "Encodes discrete **vertex-to-face topological connectivity** as a smooth continuous **Barycentric Dominance Field (BDF)** directly compatible with **O-voxel** continuous 3D diffusion backbones. Extended **quad-style marching cubes** and **BDF-guided flood-fill** then decode the generated field cleanly back into native triangle meshes.",
        "comparedGains": "Breaks the autoregressive sequence-length wall to scale cleanly from low-poly (0–10k) to high-poly (0–40k faces) native meshes, maintaining strong **Chamfer Distance**, **Normal Consistency**, and **Hausdorff Distance** on **Toys4k** and **ShapeNet** where autoregressive generators collapse."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 6,
      "key": "worldfrommotion",
      "field": "3dgen",
      "track": [
        "main"
      ],
      "shortName": "World from Motion",
      "title": "World from Motion: Generative Dynamic Gaussian Reconstruction from Monocular Video",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Liyuan Zhu, Shengyu Huang, Amrita Mazumdar, Tianye Li, Zan Gojcic, Gordon Wetzstein, Iro Armeni, Shalini De Mello, Alex Trevithick (Stanford University, NVIDIA)",
      "arxivId": "2607.01202",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2607.01202v2/teaser_v9.png",
        "https://arxiv.org/html/2607.01202v2/in_the_wild.png",
        "https://arxiv.org/html/2607.01202v2/overview.png",
        "https://arxiv.org/html/2607.01202v2/qual.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2607.01202",
        "pdf": "https://arxiv.org/pdf/2607.01202",
        "html": "https://arxiv.org/html/2607.01202",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Turns a single everyday smartphone video into a complete, freely explorable 4D world by using a video diffusion model to hallucinate unseen angles and baking them back into persistent moving 3D Gaussians.",
      "breakthrough": "Couples dynamic 3D Gaussian Splatting with a video diffusion prior conditioned on pixel-aligned 3D geometry, appearance, and scene-flow G-buffers, iteratively distilling multi-view generative completions into a geometrically consistent 4DGS world.",
      "metrics": "Outperforms Vista4D, CAT4D, CogNVS, and NeoVerse on novel-view synthesis (PSNR/SSIM/LPIPS) and 3D motion tracking (PCK@0.05) across DyCheck, MultiCamVideo, and NVIDIA-LS.",
      "caption": "World from Motion loop: monocular video initializes dynamic 3D Gaussians; rendered geometry and scene-flow G-buffers condition a video diffusion model to synthesize novel views that refine the persistent 4D world.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Monocular Video",
          "mono": "Single-Cam RGB(t)",
          "sub": "In-the-Wild Motion",
          "color": "slate",
          "desc": "Single-camera real-world dynamic video with large unseen occluded regions."
        },
        {
          "tag": "Core",
          "title": "3D G-Buffer & Flow",
          "mono": "Geom + Scene Flow",
          "sub": "Pixel-Aligned Cues",
          "color": "blue",
          "desc": "Renders current dynamic 3DGS geometry, appearance, and 3D motion buffers from novel viewpoints."
        },
        {
          "tag": "Method",
          "title": "Conditioned Video Diff.",
          "mono": "Generative NVS Prior",
          "sub": "4DGS Distillation",
          "color": "purple",
          "desc": "Video diffusion fills occluded regions consistently across time and distills back into 4DGS."
        },
        {
          "tag": "Output",
          "title": "Persistent 4D World",
          "mono": "DyCheck / MultiCam",
          "sub": "Free-Viewpoint 4DGS",
          "color": "emerald",
          "desc": "Freely renderable dynamic 3D Gaussian world with accurate 3D motion tracks."
        }
      ],
      "priorParadigm": {
        "tag": "Monocular 4DGS & Unconstrained Video NVS",
        "limitations": "Monocular dynamic **3D Gaussian Splatting** methods cannot hallucinate large occluded regions outside the narrow camera path, leaving severe holes and floaters at novel viewpoints. Pure **video-diffusion novel-view synthesizers** such as **CAT4D** or **CogNVS** generate plausible frames but lack a persistent, geometrically consistent **3D representation** across arbitrary camera trajectories."
      },
      "achievedBreakthrough": {
        "tag": "G-Buffer Conditioned 4DGS World Distillation",
        "mechanism": "Renders pixel-aligned 3D geometry, appearance, and **scene-flow G-buffers** from **dynamic 3D Gaussians** to condition a **video diffusion prior**, which synthesizes temporally consistent novel views of occluded regions and iteratively distills them back into a persistent **4DGS world**.",
        "comparedGains": "Outperforms **Vista4D**, **CAT4D**, **CogNVS**, and **NeoVerse** on both novel-view synthesis (PSNR/SSIM/LPIPS) and **3D motion tracking** (PCK@0.05) across **DyCheck**, **MultiCamVideo**, and **NVIDIA-LS**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 7,
      "key": "finevision",
      "field": "vlm",
      "track": [
        "main"
      ],
      "shortName": "FineVision",
      "title": "FineVision: Open Data Is All You Need",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Luis Wiedmann, Orr Zohar, Amir Mahla, Xiaohan Wang, Rui Li, Thibaud Frere, Leandro Von Werra, Aritra Roy Gosthipaty, Andrés Marafioti (Hugging Face)",
      "arxivId": "2510.17269",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2510.17269v2/finevision_pipline_poll.png",
        "https://arxiv.org/html/2510.17269v2/contamination_heatmap_asterix_tr95_relative.png",
        "https://arxiv.org/html/2510.17269v2/contamination_heatmap_combined_relative.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2510.17269",
        "pdf": "https://arxiv.org/pdf/2510.17269",
        "html": "https://arxiv.org/html/2510.17269",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Replaces the messy patchwork of overlapping, noisy public image-text datasets with one cleanly curated, 24-million-sample open training corpus that covers everything from visual QA to GUI agent control.",
      "breakthrough": "Constructs the largest unified open VLM training corpus—24M samples harmonized from 200+ disparate sources into 185 validated subsets—via a semi-automated human-in-the-loop schema validation, deduplication, and decontamination pipeline that also unifies GUI agent action spaces.",
      "metrics": "VLMs trained on FineVision consistently outperform competing open data mixtures across comprehensive multimodal perception, reasoning, OCR, and GUI agent evaluation suites.",
      "caption": "FineVision curation pipeline: 200+ raw multimodal datasets undergo automated ingestion, schema harmonization, decontamination, and human-in-the-loop verification into 185 clean subsets (24M samples).",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "200+ Raw Sources",
          "mono": "Fragmented Web/QA",
          "sub": "Noisy & Overlapping",
          "color": "slate",
          "desc": "Heterogeneous public vision-language, document, chart, and GUI agent datasets."
        },
        {
          "tag": "Core",
          "title": "HITL Curation Pipeline",
          "mono": "Auto + Human Audit",
          "sub": "Schema & Decontam",
          "color": "blue",
          "desc": "Automated bulk ingestion and quality filtering paired with human-in-the-loop auditing."
        },
        {
          "tag": "Method",
          "title": "Unified Multimodal Space",
          "mono": "185 Subsets · GUI",
          "sub": "Unified Action Space",
          "color": "purple",
          "desc": "Standardizes visual QA, reasoning chains, and agentic GUI actions under one clean schema."
        },
        {
          "tag": "Output",
          "title": "FineVision (24M)",
          "mono": "Open VLM Corpus",
          "sub": "Consistent SOTA Lift",
          "color": "emerald",
          "desc": "Reproducible open dataset accelerating data-centric VLM training across benchmarks."
        }
      ],
      "priorParadigm": {
        "tag": "Fragmented, Noisy Public VLM Mixtures",
        "limitations": "Open-source **vision-language models** have lagged proprietary systems largely because public training corpora are ad-hoc patchworks of 200+ overlapping datasets with inconsistent schemas, **label noise**, **benchmark contamination**, and incompatible **GUI agent action formats**."
      },
      "achievedBreakthrough": {
        "tag": "HITL-Validated 24M Unified Open Corpus",
        "mechanism": "Applies a semi-automated ingestion, **schema harmonization**, **deduplication**, and **decontamination pipeline** paired with **human-in-the-loop auditing** to consolidate 200+ raw sources into 185 cleanly validated subsets spanning perception, OCR, reasoning, and a unified **GUI agent action space**.",
        "comparedGains": "Delivers 24M rigorously curated open training samples; **VLMs** trained on **FineVision** consistently outperform models trained on competing open data mixtures across multimodal perception, reasoning, **OCR**, and **GUI agent** suites."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 8,
      "key": "lore",
      "field": "vlm",
      "track": [
        "main"
      ],
      "shortName": "LoRe",
      "title": "Look Before You Reason: Implicit Visual Thinking for Efficient Multimodal Reasoning",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Zerui Chen, Changrui Chen, Fei Ni, Jiankang Deng (Imperial College London)",
      "arxivId": "2610.27341",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2610.27341v1/overview.png",
        "https://arxiv.org/html/2610.27341v1/method.png",
        "https://arxiv.org/html/2610.27341v1/data.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2610.27341",
        "pdf": "https://arxiv.org/pdf/2610.27341",
        "html": "https://arxiv.org/html/2610.27341",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Instead of forcing a VLM to call slow external cropping and zooming tools over multiple turns to read tiny details, LoRe teaches the model to silently focus on the right image patches inside its KV cache in a single pass.",
      "breakthrough": "Introduces LoRe (Look Before You Reason), an implicit visual thinking framework that predicts query-relevant regions, aligns high-resolution patch features, and boosts their KV-cache salience in one turn—further refined via Reinforcement Learning—alongside the 8,537-QA COCO-ObjQA benchmark.",
      "metrics": "On Qwen2.5-VL-7B: V* 72.4% → 82.6% (+10.2 pp), HR-Bench 66.0% → 73.6% (+7.6 pp), COCO-ObjQA Small Objects 72.3% → 83.1% (+10.8 pp); reaches 88.6% V* and 80.2% HR-Bench on Qwen3-VL-8B.",
      "caption": "LoRe implicit visual thinking: the VLM identifies informative regions internally, aligns fine-grained patch features into its key-value cache, and answers small-object queries in a single forward pass.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "High-Res Image + Query",
          "mono": "Small-Object VQA",
          "sub": "Single-Turn Input",
          "color": "slate",
          "desc": "High-resolution visual scene containing fine-grained or small-scale (<1% area) target objects."
        },
        {
          "tag": "Core",
          "title": "Implicit Region Look",
          "mono": "Patch Prediction",
          "sub": "No External Crop Tool",
          "color": "blue",
          "desc": "Predicts query-relevant image regions internally without multi-turn code or zoom loops."
        },
        {
          "tag": "Method",
          "title": "KV-Cache Boosting + RL",
          "mono": "Align Patch → KV",
          "sub": "Policy Refinement",
          "color": "purple",
          "desc": "Injects aligned fine-grained patch features into KV cache and optimizes region selection via RL."
        },
        {
          "tag": "Output",
          "title": "Accurate Fast Answer",
          "mono": "88.6% V* · 80.2% HR",
          "sub": "+10.8 pp Small Obj",
          "color": "emerald",
          "desc": "Large fine-grained reasoning gains on V*, HR-Bench, and COCO-ObjQA with single-turn latency."
        }
      ],
      "priorParadigm": {
        "tag": "Multi-Turn External Crop & Zoom Loops",
        "limitations": "When answering fine-grained queries on high-resolution images with tiny (<1% area) objects, standard **VLMs** miss critical visual details, while agentic **think-with-images** pipelines rely on brittle **multi-turn tool calls** to crop, zoom, and re-encode patches—multiplying latency and token cost."
      },
      "achievedBreakthrough": {
        "tag": "Single-Turn Implicit KV-Cache Boosting",
        "mechanism": "Teaches the VLM to internally predict **query-relevant image regions**, align **high-resolution patch features**, and boost their salience directly inside the model’s **KV cache** within a single forward pass—refined via **Reinforcement Learning** and evaluated on the new 8,537-QA **COCO-ObjQA** benchmark.",
        "comparedGains": "Eliminates multi-turn cropping overhead while lifting **Qwen2.5-VL-7B** by +10.2 pp on V* (72.4% → 82.6%), +7.6 pp on **HR-Bench** (66.0% → 73.6%), and +10.8 pp on **COCO-ObjQA** Small Objects (72.3% → 83.1%), reaching 88.6% V* and 80.2% HR-Bench on **Qwen3-VL-8B**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 9,
      "key": "damvla",
      "field": "embodied",
      "track": [
        "oral"
      ],
      "shortName": "DAM-VLA",
      "title": "DAM-VLA: Decoupled Asynchronous Multimodal Vision Language Action Model",
      "badge": "★ Oral",
      "badgeType": "oral",
      "authors": "Pankhuri Vanjani, Zhuoyue Li, Jakub Suliga, Moritz Reuss, Gianluca Geraci, Xinkai Jiang, Rudolf Lioutikov",
      "arxivId": "2606.12105",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2606.12105v1/figures/concept_figure.png",
        "https://arxiv.org/html/2606.12105v1/figures/architect_mod.png",
        "https://arxiv.org/html/2606.12105v1/figures/qual_eval_extended.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2606.12105",
        "pdf": "https://arxiv.org/pdf/2606.12105",
        "html": "https://arxiv.org/html/2606.12105",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Standard robot VLAs stall because fast touch and joint sensors have to wait for slow vision-language models; DAM-VLA gives each sensor its own asynchronous memory buffer so the robot reacts smoothly at 100 Hz.",
      "breakthrough": "Eliminates the shared synchronous clock bottleneck in multimodal robotics by maintaining decoupled per-modality latent buffers refreshed at each sensor's native frequency, fusing slow semantic vision-language context with high-frequency proprioceptive and tactile feedback.",
      "metrics": "95.2% average success rate across 7 contact-rich real-world robotic manipulation tasks (more than 2× the 40.95% best synchronous VLA baseline) at 100 Hz reactive control.",
      "caption": "DAM-VLA architecture: vision, language, proprioception, and tactile streams update independent latent buffers at their native rates, feeding a high-frequency 100 Hz asynchronous action decoder.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Multi-Rate Sensors",
          "mono": "Vision · Lang · Tactile",
          "sub": "Native Sensor Rates",
          "color": "slate",
          "desc": "Slow semantic vision/language streams paired with high-frequency tactile and joint sensors."
        },
        {
          "tag": "Core",
          "title": "Decoupled Latent Buffers",
          "mono": "Async Per-Modality",
          "sub": "No Sync Stall",
          "color": "blue",
          "desc": "Each modality refreshes its latent state asynchronously at its own native cadence."
        },
        {
          "tag": "Method",
          "title": "Async Multimodal Fusion",
          "mono": "100 Hz Control Loop",
          "sub": "Contact-Rich Policy",
          "color": "purple",
          "desc": "Action head reads latest latent buffers continuously without waiting on slow VLM ticks."
        },
        {
          "tag": "Output",
          "title": "Reactive Robot Control",
          "mono": "95.2% Real Success",
          "sub": "vs 40.95% Sync VLA",
          "color": "emerald",
          "desc": "Smooth, compliant manipulation across seven contact-rich real-world robotic tasks."
        }
      ],
      "priorParadigm": {
        "tag": "Synchronous Single-Clock Robot VLAs",
        "limitations": "Conventional multimodal **Vision-Language-Action** models lock all sensors to a single **synchronous control clock**, forcing fast **tactile and proprioceptive feedback loops** to stall behind slow **vision-language backbone** inference. This latency causes jerky trajectories, delayed contact responses, and frequent failures on contact-rich manipulation tasks."
      },
      "achievedBreakthrough": {
        "tag": "100 Hz Decoupled Asynchronous Latent Buffers",
        "mechanism": "Assigns each modality an independent **latent buffer** refreshed asynchronously at its native sensor rate, allowing a continuous **100 Hz action decoder** to fuse fresh **tactile and joint states** with the latest semantic **vision-language context** without ever waiting on slow VLM ticks.",
        "comparedGains": "Achieves 95.2% average success across 7 contact-rich real-world **robotic manipulation** tasks at **100 Hz**—more than 2× the 40.95% success rate of the best **synchronous VLA** baseline."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 10,
      "key": "worldvla",
      "field": "embodied",
      "track": [
        "main"
      ],
      "shortName": "WorldVLA",
      "title": "WorldVLA: Towards Autoregressive Action World Model",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Jun Cen, Chaohui Yu, Hangjie Yuan, Yuming Jiang, Siteng Huang, Jiayan Guo, Xin Li, Yibing Song, Hao Luo, Fan Wang, Deli Zhao, Hao Chen (Alibaba DAMO Academy, Zhejiang Univ.)",
      "arxivId": "2506.21539",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2506.21539v1/fig_1_3.png",
        "https://arxiv.org/html/2506.21539v1/vis_action_model.png",
        "https://arxiv.org/html/2506.21539v1/ck_7.png",
        "https://arxiv.org/html/2506.21539v1/video_model_2.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2506.21539",
        "pdf": "https://arxiv.org/pdf/2506.21539",
        "html": "https://arxiv.org/html/2506.21539",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Combines a robot action policy and a future-predicting video world model into a single autoregressive transformer—so imagining how the world responds directly improves the robot's physical actions.",
      "breakthrough": "Unifies Vision-Language-Action control and action-conditioned image world modeling in one autoregressive sequence model, introducing a specialized action-chunk attention mask that prevents compounding error during multi-step autoregressive action generation.",
      "metrics": "Achieves 97.4% success rate on the LIBERO simulation benchmark without external action pretraining, alongside strong real-world LeRobot manipulation gains.",
      "caption": "WorldVLA unified autoregressive architecture: jointly models image-to-action prediction and action-to-future-image world transitions using a selective attention mask for stable multi-step action chunks.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Observation + Goal",
          "mono": "RGB + Instruction",
          "sub": "Unified Token Stream",
          "color": "slate",
          "desc": "Visual observations and language task instructions tokenized into a shared vocabulary."
        },
        {
          "tag": "Core",
          "title": "Autoregressive WorldVLA",
          "mono": "VLA ⇄ World Model",
          "sub": "Mutual Enhancement",
          "color": "blue",
          "desc": "Single backbone jointly learns physical environment dynamics (future frames) and action policies."
        },
        {
          "tag": "Method",
          "title": "Action Attention Mask",
          "mono": "Mask Prior Actions",
          "sub": "Stops Error Drift",
          "color": "purple",
          "desc": "Selectively masks prior action tokens during chunk generation to curb autoregressive drift."
        },
        {
          "tag": "Output",
          "title": "Actions + Future Frames",
          "mono": "97.4% LIBERO",
          "sub": "Real LeRobot Ready",
          "color": "emerald",
          "desc": "High-precision robotic action chunks grounded in learned physical world transitions."
        }
      ],
      "priorParadigm": {
        "tag": "Decoupled Policies & Drifting AR Chunks",
        "limitations": "Standard **VLA policies** predict robot actions directly from observations without explicitly modeling **environment physics**, missing the predictive grounding of **world models**. Meanwhile, naïvely generating multi-step **action chunks** autoregressively suffers from **compounding prediction drift** because each action token attends to earlier imperfect action predictions."
      },
      "achievedBreakthrough": {
        "tag": "Unified Action-World Autoregressive Model",
        "mechanism": "Unifies **image-to-action control** and **action-to-future-image world modeling** inside a single **autoregressive transformer** so physical dynamics directly strengthen policy learning, paired with a selective **action-chunk attention mask** that blocks prior action tokens from propagating compounding drift.",
        "comparedGains": "Reaches 97.4% success rate on the **LIBERO** simulation benchmark without external **action pretraining**, alongside strong real-world **LeRobot** manipulation improvements."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 11,
      "key": "autovlad",
      "field": "embodied",
      "track": [
        "main"
      ],
      "shortName": "AutoVLA-D",
      "title": "AutoVLA-D: Learn a Trajectory-Geometric Condition from Reasoning for Autonomous Driving VLA",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Yuguang Yang, Zhewen Tan, Canyu Chen, Linlin Yang, Cheng Chi, Chunyang Liu, Kehua Sheng, Jinyu Yang, Baochang Zhang, Bo Zhang, Yan Wang, Xianbin Cao (Beihang Univ., Tsinghua AIR, Didi)",
      "arxivId": "2611.12382",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2611.12382v1/pipeline.png",
        "https://arxiv.org/html/2611.12382v1/nc_dac_collision_four_panel.png",
        "https://arxiv.org/html/2611.12382v1/tsne_speed_only_concat_cache.png",
        "https://arxiv.org/html/2611.12382v1/nc_dac_collision_supp_grid.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2611.12382",
        "pdf": "https://arxiv.org/pdf/2611.12382",
        "html": "https://arxiv.org/html/2611.12382",
        "project": "",
        "code": "https://github.com/ShivaTeam/AutoVLA-D"
      },
      "simpleConcept": "Bridges the gap between high-level driving thoughts ('slow down and merge left') and exact meter-level steering coordinates by inserting a discrete differential action bridge between language reasoning and final waypoints.",
      "breakthrough": "Introduces TrajCond—an intermediate discrete 1D differential action trajectory condition—inside a unified autoregressive driving VLA, resolving the semantic-to-coordinate mismatch between natural language reasoning and continuous ego-trajectory planning.",
      "metrics": "Consistently improves both closed-loop and open-loop autonomous driving planning scores across NAVSIM, nuScenes, and NeuroNCAP over direct continuous-waypoint VLA baselines.",
      "caption": "AutoVLA-D two-stage autoregressive decoding: visual scene reasoning first generates discrete differential action tokens (TrajCond) that explicitly condition the final continuous driving trajectory.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Multi-Cam + Ego State",
          "mono": "Surround View + Nav",
          "sub": "Driving Context",
          "color": "slate",
          "desc": "Multi-view driving camera feeds and navigation commands entering the VLA backbone."
        },
        {
          "tag": "Core",
          "title": "Driving Reasoning",
          "mono": "CoT Scene Semantics",
          "sub": "Action-Level Intent",
          "color": "blue",
          "desc": "Produces high-level semantic driving decisions (yield, lane change, decelerate)."
        },
        {
          "tag": "Method",
          "title": "TrajCond Action Bridge",
          "mono": "1D Diff Action Tokens",
          "sub": "Geometric Condition",
          "color": "purple",
          "desc": "Learns discrete differential motion tokens as an intermediate geometric bridge."
        },
        {
          "tag": "Output",
          "title": "Continuous Trajectory",
          "mono": "NAVSIM / NeuroNCAP",
          "sub": "Closed-Loop Planning",
          "color": "emerald",
          "desc": "Accurate continuous future waypoints conditioned on discrete geometric intent."
        }
      ],
      "priorParadigm": {
        "tag": "Direct Language-to-Waypoint Driving VLAs",
        "limitations": "End-to-end **driving VLAs** typically regress continuous meter-level **ego waypoints** directly from high-level **chain-of-thought** text, creating a sharp **semantic-to-coordinate mismatch**. High-level intents lack explicit geometric grounding, causing unstable trajectories and closed-loop planning errors."
      },
      "achievedBreakthrough": {
        "tag": "Discrete Differential Action Condition (TrajCond)",
        "mechanism": "Inserts **TrajCond**—an intermediate sequence of discrete **1D differential action tokens**—between **semantic scene reasoning** and **continuous waypoint decoding** inside a unified **autoregressive VLA**, explicitly bridging linguistic intent and geometric vehicle kinematics.",
        "comparedGains": "Consistently outperforms direct **continuous-waypoint** driving VLA baselines on both closed-loop and open-loop planning benchmarks across **NAVSIM**, **nuScenes**, and **NeuroNCAP**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 12,
      "key": "compose",
      "field": "classic",
      "track": [
        "main"
      ],
      "shortName": "ComPose",
      "title": "ComPose: When to Trust Hands for Object Pose Tracking",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Jisu Shin, Junoh Lee, JunGyu Lee, Inhwan Bae, Dohyeon Lee, Hokyun Im, Youngwoon Lee, Hae-Gon Jeon",
      "arxivId": "2605.23523",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2605.23523v1/x1.png",
        "https://arxiv.org/html/2605.23523v1/framework_v2.png",
        "https://arxiv.org/html/2605.23523v1/quali.png",
        "https://arxiv.org/html/2605.23523v1/joint.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2605.23523",
        "pdf": "https://arxiv.org/pdf/2605.23523",
        "html": "https://arxiv.org/html/2605.23523",
        "project": "",
        "code": ""
      },
      "simpleConcept": "When a person's hand wraps around a mug or tool, normal 6D object trackers lose sight of the object; ComPose learns exactly when to trust the hand's motion to keep tracking smoothly through heavy occlusion.",
      "breakthrough": "Proposes a 6DoF video object pose tracking framework that dynamically weights human hand-pose kinematics as complementary structural cues—trusting rigid hand-object coupling during firm grasps while disengaging during in-hand re-grasping or slip.",
      "metrics": "Delivers superior Absolute/Relative Trajectory Error (ATE, ARE, RTE, RRE) and temporal consistency (TCCR, TCCT) under severe hand occlusion, boosting downstream robot manipulation trajectory transfer.",
      "caption": "ComPose tracking architecture: fuses visual object cues with hand kinematic motion via a learned trust gate that activates during rigid grasp occlusion and releases during hand-object slip.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Hand-Object Video",
          "mono": "RGB(t) + Occlusion",
          "sub": "Manipulation Stream",
          "color": "slate",
          "desc": "Video sequence of human hand interacting with and heavily occluding a target object."
        },
        {
          "tag": "Core",
          "title": "Dual Visual & Hand Cues",
          "mono": "Object + Hand Pose",
          "sub": "Complementary Streams",
          "color": "blue",
          "desc": "Tracks both visible object appearance features and 3D articulated hand kinematics."
        },
        {
          "tag": "Method",
          "title": "Selective Trust Gating",
          "mono": "When to Trust Hands",
          "sub": "Contact vs. Slip",
          "color": "purple",
          "desc": "Dynamically determines whether hand-object motion is rigidly coupled or slipping."
        },
        {
          "tag": "Output",
          "title": "Smooth 6DoF Trajectory",
          "mono": "Low ATE/RTE · High TC",
          "sub": "Robot Transfer Ready",
          "color": "emerald",
          "desc": "Temporally consistent 6DoF object poses resilient to severe manipulation occlusion."
        }
      ],
      "priorParadigm": {
        "tag": "Visual-Only or Rigid-Assumption 6DoF Trackers",
        "limitations": "Appearance-based **6DoF object pose trackers** lose lock whenever human fingers wrap around and heavily occlude a manipulated object. Conversely, trackers that naïvely bind object pose to **hand kinematics** fail whenever the object slips, rotates in-hand, or undergoes **re-grasping transitions**."
      },
      "achievedBreakthrough": {
        "tag": "Selective Hand-Object Trust Gating",
        "mechanism": "Fuses visible **object appearance cues** with **3D articulated hand-pose kinematics** through a learned **trust gate** that dynamically detects **rigid grasp coupling** versus **in-hand slip**—leaning on hand motion during heavy occlusion and disengaging during contact transitions.",
        "comparedGains": "Achieves lower **Absolute/Relative Trajectory Error (ATE, ARE, RTE, RRE)** and higher **temporal consistency (TCCR, TCCT)** under severe hand occlusion, directly improving downstream **robot manipulation** trajectory transfer."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 13,
      "key": "medhorizon",
      "field": "medical",
      "track": [
        "main"
      ],
      "shortName": "MedHorizon",
      "title": "MedHorizon: Towards Long-context Medical Video Understanding in the Wild",
      "badge": "Evaluations & Datasets",
      "badgeType": "main",
      "authors": "Bodong Du, Bowen Liu, Yang Yu, Xinpeng Ding, Zhiheng Wu, Shuning Wang, Shuo Nie, Naiming Liu, Qifeng Chen, Yangqiu Song, Xiaomeng Li (HKUST)",
      "arxivId": "2605.06537",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2605.06537v2/into_fig_0505_cropped.png",
        "https://arxiv.org/html/2605.06537v2/pipeline.png",
        "https://arxiv.org/html/2605.06537v2/mlvbench_demo_0506_cropped.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2605.06537",
        "pdf": "https://arxiv.org/pdf/2605.06537",
        "html": "https://arxiv.org/html/2605.06537",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Real surgeries and endoscopies last hours, yet the critical clinical clue may appear for only a split second; MedHorizon benchmarks whether multimodal AI can actually find and reason over those needle-in-a-haystack medical moments.",
      "breakthrough": "Introduces a 759-hour in-the-wild clinical video benchmark paired with 1,253 evidence-grounded questions exhibiting extreme temporal sparsity (0.166% evidence frames per video), exposing why naïve uniform frame scaling fails due to visual redundancy and attention drift.",
      "metrics": "759 hours of full-length clinical procedures, 1,253 QA pairs, 0.166% mean evidence sparsity; top general, medical, and long-video MLLMs peak at just 41.1% accuracy.",
      "caption": "MedHorizon benchmark anatomy: full-length surgical, endoscopic, and ultrasound videos contain overwhelming anatomical redundancy punctuated by 0.166% decisive clinical frames requiring retrieval-before-reasoning.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "759h Clinical Videos",
          "mono": "Surgery · Endoscopy",
          "sub": "Full-Length In-the-Wild",
          "color": "slate",
          "desc": "Unedited long-horizon clinical procedures with extensive repetitive anatomical views."
        },
        {
          "tag": "Core",
          "title": "Extreme Sparsity",
          "mono": "0.166% Evidence",
          "sub": "Subtle Clinical Cues",
          "color": "blue",
          "desc": "Decisive diagnostic or procedural events occupy a tiny fraction of total runtime."
        },
        {
          "tag": "Method",
          "title": "Retrieval-Before-Reason",
          "mono": "1,253 Grounded QAs",
          "sub": "Anti-Drift Eval",
          "color": "purple",
          "desc": "Evaluates whether MLLMs balance local clinical detail with global workflow tracking."
        },
        {
          "tag": "Output",
          "title": "Frontier MLLM Gap",
          "mono": "Best Model: 41.1%",
          "sub": "Scaling Ceiling Exposed",
          "color": "emerald",
          "desc": "Demonstrates that naïvely feeding more frames fails without targeted clinical retrieval."
        }
      ],
      "priorParadigm": {
        "tag": "Short-Clip Benchmarks & Uniform Frame Scaling",
        "limitations": "Existing **medical video benchmarks** evaluate short, pre-trimmed clips that hide the true difficulty of real clinical procedures lasting hours. Under **long-context video**, standard **MLLMs** rely on naïve **uniform frame sampling** that drowns decisive split-second clinical events in overwhelming anatomical redundancy and triggers severe **attention drift**."
      },
      "achievedBreakthrough": {
        "tag": "Extreme-Sparsity 759h Clinical Benchmark",
        "mechanism": "Introduces 759 hours of unedited **surgical, endoscopic, and ultrasound procedures** with 1,253 **evidence-grounded questions** averaging just 0.166% decisive **evidence frames** per video, establishing a rigorous testbed for **retrieval-before-reasoning** clinical video understanding.",
        "comparedGains": "Exposes a massive capability ceiling across frontier general, medical, and **long-video MLLMs**—with the top model peaking at just 41.1% accuracy—proving that scaling frame counts alone fails without targeted **clinical retrieval**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 14,
      "key": "universat",
      "field": "medical",
      "track": [
        "main"
      ],
      "shortName": "UniverSat",
      "title": "UniverSat: Resolution- and Modality-Agnostic Transformers for Earth Observation",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Yohann Perron, Guillaume Astruc, Nicolas Gonthier, Clement Mallet, Loic Landrieu (Univ. Gustave Eiffel, IGN, CNES, ENPC)",
      "arxivId": "2606.23503",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2606.23503v2/images/s2naip_aerial.png",
        "https://arxiv.org/html/2606.23503v2/images/s2naip_s2.png",
        "https://arxiv.org/html/2606.23503v2/images/s2naip_l7.png",
        "https://arxiv.org/html/2606.23503v2/images/crop.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2606.23503",
        "pdf": "https://arxiv.org/pdf/2606.23503",
        "html": "https://arxiv.org/html/2606.23503",
        "project": "",
        "code": "https://github.com/gastruc/UniverSat"
      },
      "simpleConcept": "Satellites capture Earth in wildly different formats—optical, radar, hyperspectral, elevation, and varying pixel sizes; UniverSat lets a single Vision Transformer read any satellite sensor directly without resizing or sensor-specific adapters.",
      "breakthrough": "Replaces rigid fixed-patch ViT projectors with a Universal Patch Encoder (UPE) using one shared set of weights to map arbitrary spatial, spectral, and temporal patches (optical, SAR radar, hyperspectral, elevation) into a unified latent space while decoupling output feature resolution from input patch size.",
      "metrics": "Strong unified classification and dense segmentation performance across GeoBench, PANGEABench, and SpectralEarth with zero image resampling or sensor-specific encoders.",
      "caption": "UniverSat Universal Patch Encoder: ingests heterogeneous Earth Observation modalities (optical, SAR, hyperspectral, elevation) at arbitrary ground-sampling distances into shared ViT tokens for multi-scale dense prediction.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Heterogeneous EO Data",
          "mono": "Optical · SAR · Hyper",
          "sub": "Arbitrary GSD & Bands",
          "color": "slate",
          "desc": "Multi-sensor satellite imagery spanning differing spatial, spectral, and temporal resolutions."
        },
        {
          "tag": "Core",
          "title": "Universal Patch Encoder",
          "mono": "Shared Weights (UPE)",
          "sub": "Zero Resampling",
          "color": "blue",
          "desc": "Projects variable-channel, variable-resolution patches into a common latent token space."
        },
        {
          "tag": "Method",
          "title": "Decoupled-Scale ViT",
          "mono": "Joint Self-Supervision",
          "sub": "Coarse or Pixel-Dense",
          "color": "purple",
          "desc": "Decouples output spatial granularity from input patch size within a single forward pass."
        },
        {
          "tag": "Output",
          "title": "Unified EO Features",
          "mono": "GeoBench / PANGEA",
          "sub": "SpectralEarth Ready",
          "color": "emerald",
          "desc": "Generalist Earth Observation backbone for classification and pixel-level segmentation."
        }
      ],
      "priorParadigm": {
        "tag": "Fixed-Patch, Sensor-Specific EO ViTs",
        "limitations": "Standard **Vision Transformers** assume fixed **RGB channel counts** and uniform pixel scales, forcing **Earth Observation** pipelines to either train separate encoders for optical, **SAR radar**, **hyperspectral**, and elevation sensors or destructively resample imagery to a fixed **ground-sampling distance**."
      },
      "achievedBreakthrough": {
        "tag": "Universal Shared-Weight Patch Encoder",
        "mechanism": "Replaces rigid patch projectors with a **Universal Patch Encoder (UPE)** using one shared set of weights to map arbitrary **spatial, spectral, and temporal satellite patches** into a unified **latent token space**, while decoupling **output feature resolution** from **input patch size** in a single forward pass.",
        "comparedGains": "Eliminates image resampling and sensor-specific adapters while achieving strong unified classification and pixel-dense segmentation across **GeoBench**, **PANGEABench**, and **SpectralEarth**."
      },
      "hasOriginalFigure": true
    }
  ]
};
