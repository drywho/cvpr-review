window.CONFERENCES = window.CONFERENCES || {};
window.CONFERENCES["iccv2025"] = {
  "id": "iccv2025",
  "shortTitle": "ICCV 2025",
  "fullTitle": "IEEE/CVF International Conference on Computer Vision (ICCV 2025)",
  "badgeText": "ICCV 2025 • HONOLULU, HAWAII • OCT 19–23, 2025",
  "year": "2025",
  "mainSubject": {
    "headline": "Physically Grounded Generation, Self-Supervised 3D & Multimodal Reasoning",
    "summary": "ICCV 2025 in Honolulu marked a decisive transition from purely digital visual synthesis to **physically buildable 3D structures**, **self-supervised 3D view synthesis** without pose labels, and structured step-by-step **multimodal reasoning**. Across 11,239 submissions and ~2,700 accepted papers, the community converged on **unified world models**, **inversion-free flow editing**, and real-time **streaming and optical vision systems**.",
    "tags": [
      "Physically Buildable 3D",
      "Flow Matching & World Models",
      "Self-Supervised View Synthesis",
      "Multimodal CoT Reasoning"
    ]
  },
  "kpis": [
    {
      "label": "Submissions",
      "value": "11,239",
      "sub": "Record ICCV volume (+39% vs 2023)",
      "accent": "emerald"
    },
    {
      "label": "Accepted Papers",
      "value": "2,698",
      "sub": "~24.0% acceptance rate",
      "accent": "secondary"
    },
    {
      "label": "Venue & Cycle",
      "value": "Honolulu, HI",
      "sub": "Biennial Odd-Year Flagship",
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
    "title": "Structural Shift at ICCV 2025",
    "paragraphs": [
      "Compared to ICCV 2023—when NeRFs, early 3D Gaussian Splatting, and first-generation diffusion models dominated—ICCV 2025 demonstrated a sharp maturation toward physical feasibility, geometric self-supervision, and long-horizon world modeling. Rather than treating 3D reconstruction, video generation, and embodied planning as siloed tracks, flagship papers unified them through plain Transformer architectures, state-space temporal memory, and geometry-informed action spaces.",
      "The awards roster crystallized this shift: CMU's BrickGPT won the Marr Prize (Best Paper) by coupling autoregressive LLM-style generation with physics-aware structural rollback so text-to-3D creations can be physically assembled by humans or robots. FlowEdit earned Best Student Paper by eliminating brittle noise inversion in pre-trained flow models like FLUX and SD3, while Honorable Mentions went to RayZer (pose-free, self-supervised large view synthesis) and Spatially-Varying Autofocus (programmable computational optics for real-time non-planar focus)."
    ],
    "trendTitle": "Research Momentum & Topic Shift",
    "trendUnit": "Relative Track / Highlight Share",
    "trendBars": [
      {
        "label": "World Models & Video Generation",
        "deltaText": "+105%",
        "prevWidth": 42,
        "currWidth": 86,
        "color": "blue"
      },
      {
        "label": "Multimodal CoT & Explainable VLMs",
        "deltaText": "+134%",
        "prevWidth": 35,
        "currWidth": 82,
        "color": "purple"
      },
      {
        "label": "Pose-Free 3D/4D & Physical 3D Gen",
        "deltaText": "+100%",
        "prevWidth": 38,
        "currWidth": 76,
        "color": "emerald"
      },
      {
        "label": "Per-Scene NeRF & Inversion-Heavy Editing",
        "deltaText": "-61%",
        "prevWidth": 46,
        "currWidth": 18,
        "color": "rose"
      }
    ],
    "trendFootnote": "Gray bar: ICCV 2023 baseline · Colored bar: ICCV 2025 momentum."
  },
  "highlights": [
    {
      "paperKey": "brickgpt",
      "award": "★ Marr Prize (Best Paper)",
      "title": "BrickGPT: Physically Stable & Buildable Brick Structures from Text",
      "oneLiner": "Reframes text-to-3D as **autoregressive next-brick prediction** with real-time **physics rollback** so generated models are actually buildable by humans and robots."
    },
    {
      "paperKey": "flowedit",
      "award": "★ Best Student Paper",
      "title": "FlowEdit: Inversion-Free Text-Based Editing for Flow Models",
      "oneLiner": "Constructs a **direct ODE trajectory** between source and target distributions in **FLUX** and **SD3**, eliminating **noise inversion** and per-image optimization."
    },
    {
      "paperKey": "rayzer",
      "award": "✦ Best Paper Honorable Mention",
      "title": "RayZer: Self-Supervised Large View Synthesis Without 3D Labels",
      "oneLiner": "Learns **novel view synthesis** purely from **unposed multi-view images** via **ray-structured Transformers**, rivaling or surpassing pose-supervised oracle models."
    },
    {
      "paperKey": "svaf",
      "award": "✦ Best Paper Honorable Mention",
      "title": "Spatially-Varying Autofocus via Programmable Optics",
      "oneLiner": "Combines **Lohmann lenses** with a **phase-only SLM** to focus each pixel region at independent depths simultaneously for real-time **all-in-focus imaging**."
    },
    {
      "paperKey": "llava-cot",
      "award": "◆ VLM Reasoning Spotlight",
      "title": "LLaVA-CoT: Structured Step-by-Step Multimodal Reasoning",
      "oneLiner": "Introduces **4-stage visual reasoning** and **stage-wise retracing search (SWIRES)**, boosting an 11B VLM by +9.4% to rival much larger frontier models."
    }
  ],
  "takeaways": [
    {
      "num": "01",
      "color": "blue",
      "title": "Physical Grounding Over Pure Pixels",
      "desc": "From **BrickGPT**'s **structural stability checks** to **VLN-PE**'s **physical embodiment disparities** and **Spatially-Varying Autofocus optics**, ICCV 2025 rewarded models anchored in real-world physics and hardware."
    },
    {
      "num": "02",
      "color": "emerald",
      "title": "Self-Supervised & Feed-Forward 3D/4D",
      "desc": "**RayZer**, **Aether**, and **MVTracker** show that **pose-free, feed-forward Transformers** can replace brittle **COLMAP pipelines** and **per-scene optimization** while scaling cleanly across views and dynamic scenes."
    },
    {
      "num": "03",
      "color": "amber",
      "title": "Flow Matching & Long-Context World Models",
      "desc": "**FlowEdit** eliminates **inversion bottlenecks** in modern **flow models**, while **State-Space Video World Models** and **DrivingGPT** unify **long-horizon temporal memory** with **action-conditioned planning**."
    },
    {
      "num": "04",
      "color": "rose",
      "title": "Structured & Interpretable Multimodal Reasoning",
      "desc": "VLMs moved beyond single-pass captions toward explicit **multi-stage reasoning** with **test-time search** (**LLaVA-CoT**) and **causal token-level visual attribution** (**TAM**)."
    }
  ],
  "fieldSummaries": {
    "3d4d": "From pose-dependent **COLMAP preprocessing** and fragmented 3D/4D specialists → to **self-supervised, pose-free view synthesis** (**RayZer**) and **unified geometry-aware 4D world models** (**Aether**) trained cleanly in **feed-forward Transformers**.",
    "3dgen": "From purely digital, physically floating **3D meshes** and view-inconsistent 2D lifts → to structurally verified, robot-buildable **interlocking assemblies** (**BrickGPT**) and **video-diffusion-guided explicit 3D Gaussian scenes** (**GGS**).",
    "genvid": "From error-prone **noise-inversion image editing** and quadratic-memory short-horizon video models → to direct **inversion-free ODE flow transport** (**FlowEdit**) and **linear-time causal state-space world memory** (**SSM Video World Models**).",
    "vlm": "From opaque single-pass visual answers and context-polluted **attention maps** → to **structured 4-stage multimodal reasoning** with **test-time retracing** (**LLaVA-CoT**) and **causal token-level visual attribution** (**TAM**).",
    "embodied": "From decoupled **perception-planning stacks** and idealized frictionless simulators → to **unified autoregressive driving world-model planners** (**DrivingGPT**) and physically grounded **cross-embodiment navigation benchmarks** (**VLN-PE**).",
    "classic": "From slow per-video optimization or **monocular depth ambiguity** and offline lookahead video encoders → to real-time feed-forward **multi-view 3D point tracking** (**MVTracker**) and **causal KV-cached streaming video backbones** (**StreamFormer**).",
    "medical": "From **single-plane optical lenses** and annotation-starved rare MRI pipelines → to **programmable per-pixel non-planar autofocus optics** (**Spatially-Varying Autofocus**) and **mask-conditioned synthetic MRI data engines** (**MRGen**)."
  },
  "papers": [
    {
      "id": 1,
      "key": "brickgpt",
      "field": "3dgen",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "BrickGPT",
      "title": "Generating Physically Stable and Buildable Brick Structures from Text",
      "badge": "★ Best Paper (Marr Prize)",
      "badgeType": "award",
      "authors": "Ava Pun, Kangle Deng, Ruixuan Liu, Deva Ramanan, Changliu Liu, Jun-Yan Zhu (CMU)",
      "arxivId": "2505.05469",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2505.05469v3/dataset_brickgpt.png",
        "https://arxiv.org/html/2505.05469v3/overview_brickgpt.png",
        "https://arxiv.org/html/2505.05469v3/force_model.png",
        "https://arxiv.org/html/2505.05469v3/results.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2505.05469",
        "pdf": "https://arxiv.org/pdf/2505.05469",
        "html": "https://arxiv.org/html/2505.05469v1",
        "project": "https://avalovelace1.github.io/BrickGPT/",
        "code": "https://github.com/AvaLovelace1/BrickGPT"
      },
      "simpleConcept": "Instead of generating floating digital 3D meshes, BrickGPT uses an LLM to predict interlocking bricks one by one and rolls back any step that would make the real-world structure collapse.",
      "priorParadigm": {
        "tag": "Unconstrained Digital Mesh Generation",
        "limitations": "Previous text-to-3D pipelines (e.g., **SDS-based NeRFs**, **3D diffusion**, and **mesh/voxel generators** like **LGM** or **MeshGPT**) optimized purely for visual appearance without modeling **gravity**, **load-bearing connectivity**, or discrete part tolerances. As a result, generated shapes routinely contained floating components, thin cantilevered overhangs, or non-interlocking geometry that collapsed immediately if converted into physical bricks or handed to assembly robots."
      },
      "achievedBreakthrough": {
        "tag": "Physics-Verified Autoregressive Brick Assembly",
        "mechanism": "**BrickGPT** reframes text-to-3D as **autoregressive next-brick prediction** using a fine-tuned **Llama-3.2-1B-Instruct** model trained on 47,000+ structurally validated assemblies (**StableText2Brick**). During decoding, an **inline physics verifier** checks **collision constraints** and **static equilibrium** at every step, rejecting invalid placements and rolling back unstable token sequences before they propagate.",
        "comparedGains": "Reaches near-100% **physical stability** across 28,000+ unique 3D object types—eliminating the structural collapse failure mode of **voxelized mesh-to-brick baselines**—and demonstrates end-to-end real-world assembly by both human builders and **dual-arm robotic manipulators**."
      },
      "breakthrough": "Formulates text-to-3D generation as autoregressive next-brick prediction (fine-tuned from Llama-3.2-1B-Instruct) paired with real-time physics-aware stability verification and token-level rollback, trained on the 47,000-structure StableText2Brick dataset.",
      "metrics": "Trained on 47,000+ physically stable brick assemblies across 28,000+ unique 3D objects; achieves near-100% physical stability and demonstrated real-world assembly by both humans and dual-arm robots.",
      "caption": "BrickGPT sequentially outputs brick dimensions and 3D coordinates from a text prompt while an inline physics verifier prunes invalid placements and triggers rollback upon structural instability.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Text Prompt",
          "mono": "Natural Language",
          "sub": "Object + style description",
          "color": "slate",
          "desc": "User specifies a desired 3D object structure and optional color/texture theme."
        },
        {
          "tag": "Core",
          "title": "Next-Brick LLM",
          "mono": "Llama-3.2-1B-Instruct",
          "sub": "Autoregressive sequence",
          "color": "blue",
          "desc": "Predicts brick size, 3D grid position, and orientation token-by-token."
        },
        {
          "tag": "Method",
          "title": "Physics Rollback",
          "mono": "Validity + Stability",
          "sub": "Real-time pruning",
          "color": "purple",
          "desc": "Checks collision and static equilibrium; rolls back unstable tokens during decoding."
        },
        {
          "tag": "Output",
          "title": "Buildable 3D Assembly",
          "mono": "Human & Robot Ready",
          "sub": "Textured interlocking bricks",
          "color": "emerald",
          "desc": "Produces physically stable brick blueprints ready for manual or robotic construction."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 2,
      "key": "flowedit",
      "field": "genvid",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "FlowEdit",
      "title": "FlowEdit: Inversion-Free Text-Based Editing Using Pre-Trained Flow Models",
      "badge": "★ Best Student Paper",
      "badgeType": "award",
      "authors": "Vladimir Kulikov, Matan Kleiner, Inbar Huberman-Spiegelglas, Tomer Michaeli (Technion)",
      "arxivId": "2412.08629",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2412.08629v2/method_reinterp.png",
        "https://arxiv.org/html/2412.08629v2/cats_dogs.png",
        "https://arxiv.org/html/2412.08629v2/results.png",
        "https://arxiv.org/html/2412.08629v2/comparisons.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2412.08629",
        "pdf": "https://arxiv.org/pdf/2412.08629",
        "html": "https://arxiv.org/html/2412.08629v1",
        "project": "https://matankleiner.github.io/flowedit/",
        "code": "https://github.com/fallenshock/FlowEdit"
      },
      "simpleConcept": "FlowEdit edits real images using text prompts by steering directly from the source image distribution to the target distribution, skipping the error-prone detour through pure Gaussian noise.",
      "priorParadigm": {
        "tag": "Noise-Inversion Diffusion & Flow Editing",
        "limitations": "Prior text-driven real-image editors (such as **DDIM inversion**, **Null-Text Inversion**, and **RF-Inversion**) first mapped the input image all the way back into **pure Gaussian noise** before re-denoising under the target prompt. This two-stage detour accumulates **discretization and inversion drift**, distorts unedited background structure, or demands slow **per-image latent optimization** and architecture-specific attention hooks."
      },
      "achievedBreakthrough": {
        "tag": "Direct Inversion-Free ODE Flow Transport",
        "mechanism": "**FlowEdit** constructs a **direct ODE trajectory** between the source-text and target-text distributions by integrating the **velocity difference** between target-conditioned and source-conditioned flow predictions at shared noise levels. Because it bypasses the intermediate Gaussian noise endpoint entirely, it works out-of-the-box on pre-trained **flow-matching models** like **FLUX** and **Stable Diffusion 3** without inversion or fine-tuning.",
        "comparedGains": "Eliminates per-image optimization and inversion error while achieving strictly lower **transport cost** than inversion-based baselines, outperforming **DDIM** and **RF-Inversion** editors on both unedited structure preservation and target prompt alignment across **FLUX** and **SD3**."
      },
      "breakthrough": "Constructs an inversion-free, optimization-free, and model-agnostic ODE trajectory directly linking source-text and target-text distributions using velocity differences from pre-trained flow-matching models (FLUX and Stable Diffusion 3).",
      "metrics": "Zero per-image optimization and lower transport cost than inversion-based baselines; outperforms DDIM/RF-inversion editors in structure preservation and text alignment on FLUX and SD3.",
      "caption": "Direct ODE transport in FlowEdit bypasses intermediate noise inversion by integrating the velocity difference between target-conditioned and source-conditioned flow paths.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Source Image & Prompts",
          "mono": "X_src, c_src, c_tar",
          "sub": "Real image + text edit",
          "color": "slate",
          "desc": "Takes an unedited real image alongside source and target text descriptions."
        },
        {
          "tag": "Core",
          "title": "Direct ODE Path",
          "mono": "v_tar - v_src",
          "sub": "No noise inversion",
          "color": "blue",
          "desc": "Computes velocity difference between target and source flow trajectories at shared noise."
        },
        {
          "tag": "Method",
          "title": "Model-Agnostic Flow",
          "mono": "FLUX / SD3",
          "sub": "Zero optimization",
          "color": "purple",
          "desc": "Works out-of-the-box on pre-trained text-to-image flow models without architectural hacks."
        },
        {
          "tag": "Output",
          "title": "Faithful Edited Image",
          "mono": "Lower Transport Cost",
          "sub": "Structure preserved",
          "color": "emerald",
          "desc": "Delivers sharp semantic edits while retaining unedited background and layout fidelity."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 3,
      "key": "rayzer",
      "field": "3d4d",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "RayZer",
      "title": "RayZer: A Self-supervised Large View Synthesis Model",
      "badge": "✦ Best Paper Honorable Mention",
      "badgeType": "hm",
      "authors": "Hanwen Jiang, Hao Tan, Peng Wang, Haian Jin, Yue Zhao, Sai Bi, Kai Zhang, Fujun Luan, Kalyan Sunkavalli, Qixing Huang, Georgios Pavlakos (UT Austin, Adobe, Cornell)",
      "arxivId": "2505.00702",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2505.00702v1/framework3.png",
        "https://arxiv.org/html/2505.00702v1/model3.png",
        "https://arxiv.org/html/2505.00702v1/vis_main1.png",
        "https://arxiv.org/html/2505.00702v1/vis_main2.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2505.00702",
        "pdf": "https://arxiv.org/pdf/2505.00702",
        "html": "https://arxiv.org/html/2505.00702v1",
        "project": "https://hwjiang1510.github.io/RayZer/",
        "code": "https://github.com/hwjiang1510/RayZer"
      },
      "simpleConcept": "RayZer learns to synthesize novel 3D camera views purely from raw unposed multi-view photos—no COLMAP camera poses or 3D geometry labels required.",
      "priorParadigm": {
        "tag": "COLMAP-Supervised Pose-Dependent NVS",
        "limitations": "Large feed-forward novel view synthesis models (such as **GS-LRM** and **LVSM**) and traditional **NeRF/3DGS pipelines** relied heavily on ground-truth or **COLMAP-estimated camera poses** and 3D geometry labels during both training and inference. Running **SfM preprocessing** on large-scale internet video is computationally expensive, brittle on textureless or low-overlap scenes, and imposes a hard data-scaling bottleneck."
      },
      "achievedBreakthrough": {
        "tag": "Self-Supervised Pose-Free Ray Transformers",
        "mechanism": "**RayZer** trains a plain **Transformer** end-to-end from uncalibrated multi-view images with zero 3D or pose supervision by splitting inputs into context and target sets. A **ray estimator** predicts **relative camera rays** across all views, a reconstructor encodes context views into **ray-aligned latent scene tokens**, and a renderer synthesizes target views supervised purely by **RGB photometric reconstruction loss**.",
        "comparedGains": "Eliminates **COLMAP preprocessing** failures and 3D annotation requirements while matching or surpassing fully pose-supervised oracle models (**GS-LRM** and **LVSM**) on **novel view synthesis** benchmarks."
      },
      "breakthrough": "Splits uncalibrated input views into context and target sets, jointly estimating camera rays and latent scene tokens with plain Transformers trained end-to-end via photometric reconstruction loss alone.",
      "metrics": "Matches or surpasses fully pose-supervised oracle baselines (GS-LRM and LVSM) on novel view synthesis while eliminating COLMAP preprocessing failures.",
      "caption": "RayZer performs 3D-aware self-supervised auto-encoding by disentangling predicted camera rays from latent scene tokens using plain self-attention Transformers.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Unposed Views",
          "mono": "I_A & I_B Split",
          "sub": "Zero 3D labels",
          "color": "slate",
          "desc": "Ingests uncalibrated multi-view images without COLMAP poses or depth maps."
        },
        {
          "tag": "Core",
          "title": "Ray Estimator",
          "mono": "Plain Transformer",
          "sub": "Self-supervised poses",
          "color": "blue",
          "desc": "Predicts relative camera ray parameters jointly across all input views."
        },
        {
          "tag": "Method",
          "title": "Scene Reconstructor",
          "mono": "Latent 3D Tokens",
          "sub": "Minimal 3D bias",
          "color": "purple",
          "desc": "Encodes context views I_A into a compact ray-aligned latent scene representation."
        },
        {
          "tag": "Output",
          "title": "Novel View Rendering",
          "mono": "Photometric Loss",
          "sub": "Rivals oracle NVS",
          "color": "emerald",
          "desc": "Renders target views I_B from predicted rays, supervising the entire model via RGB loss."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 4,
      "key": "svaf",
      "field": "medical",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "Spatially-Varying Autofocus",
      "title": "Spatially-Varying Autofocus",
      "badge": "✦ Best Paper Honorable Mention",
      "badgeType": "hm",
      "authors": "Yingsi Qin, Aswin C. Sankaranarayanan, Matthew O'Toole (Carnegie Mellon University)",
      "arxivId": null,
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [],
      "links": {
        "paper": "https://openaccess.thecvf.com/content/ICCV2025/html/Qin_Spatially-Varying_Autofocus_ICCV_2025_paper.html",
        "project": "https://imaging.cs.cmu.edu/svaf/"
      },
      "simpleConcept": "Traditional camera lenses can only focus on one flat plane at a time; this computational camera focuses every pixel region onto its own custom depth simultaneously for sharp, non-planar imaging.",
      "priorParadigm": {
        "tag": "Planar Lenses & Multi-Shot Focus Stacking",
        "limitations": "Conventional camera optics enforce a **single flat focal plane**, forcing wide-aperture captures of tilted or multi-depth 3D scenes to blur foreground or background subjects. Existing workarounds either sacrifice light efficiency via tiny apertures, lose spatial resolution in **microlens light-field cameras**, or introduce motion ghosting through sequential **multi-shot focus stacking**."
      },
      "achievedBreakthrough": {
        "tag": "Programmable Non-Planar Optical Autofocus",
        "mechanism": "**Spatially-Varying Autofocus** pairs focus-tunable **Lohmann lenses** with a **phase-only spatial light modulator (SLM)** so different pixel regions receive independent **optical focal power** simultaneously. An iterative **contrast- and disparity-based autofocus loop** estimates scene depth online and dynamically bends the **curved focal surface** to conform to arbitrary 3D scene geometry.",
        "comparedGains": "Captures full-resolution, wide-aperture, optically **all-in-focus images** of complex non-planar 3D scenes in a single shot—avoiding both the resolution penalty of **light-field sensors** and the motion blur of **multi-frame focus stacking**."
      },
      "breakthrough": "Pairs programmable Lohmann lenses with a phase-only spatial light modulator (SLM) and an iterative contrast/disparity autofocus algorithm to optically bend the focal surface to match complex 3D scene geometry in real time.",
      "metrics": "Captures optically all-in-focus non-planar scenes in a single shot without the spatial resolution loss of light-field cameras or the motion blur of multi-shot focus stacking.",
      "caption": "The programmable optical stack modulates focal power per pixel region using Lohmann lenses and a phase-only SLM driven by iterative depth-map estimation.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Non-Planar 3D Scene",
          "mono": "Varying Depths",
          "sub": "Wide-aperture light",
          "color": "slate",
          "desc": "Light from objects at drastically different depths enters the full camera aperture."
        },
        {
          "tag": "Core",
          "title": "Programmable Optics",
          "mono": "Lohmann + Phase SLM",
          "sub": "Per-pixel focal power",
          "color": "blue",
          "desc": "Phase-only SLM and focus-tunable lenses assign independent focal depths across the sensor."
        },
        {
          "tag": "Method",
          "title": "Iterative SVAF Loop",
          "mono": "Contrast & Disparity",
          "sub": "Freeform DoF shaping",
          "color": "purple",
          "desc": "Estimates scene depth online and adapts the curved focal surface to conform to objects."
        },
        {
          "tag": "Output",
          "title": "All-in-Focus Capture",
          "mono": "Full Resolution",
          "sub": "Real-time optical focus",
          "color": "emerald",
          "desc": "Produces sharp, full-aperture images across arbitrary non-planar geometries."
        }
      ],
      "hasOriginalFigure": false
    },
    {
      "id": 5,
      "key": "aether",
      "field": "3d4d",
      "track": [
        "oral"
      ],
      "shortName": "Aether",
      "title": "Aether: Geometric-Aware Unified World Modeling",
      "badge": "◆ Unified 4D World Model",
      "badgeType": "oral",
      "authors": "Haoyi Zhu, Yifan Wang, Jianjun Zhou, Wenzheng Chang, Yang Zhou, Zizun Li, Junyi Chen, Chunhua Shen, Jiangmiao Pang, Tong He (Shanghai AI Lab, USTC, SJTU, ZJU)",
      "arxivId": "2503.18945",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2503.18945v3/data_example.png",
        "https://arxiv.org/html/2503.18945v3/data_pipeline.png",
        "https://arxiv.org/html/2503.18945v3/model_pipeline.png",
        "https://arxiv.org/html/2503.18945v3/more_vis.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2503.18945",
        "pdf": "https://arxiv.org/pdf/2503.18945",
        "html": "https://arxiv.org/html/2503.18945v1",
        "code": "https://github.com/OpenRobotLab/Aether"
      },
      "simpleConcept": "Aether is a single geometry-aware world model that simultaneously reconstructs 4D dynamic scenes, predicts future video from camera actions, and plans visual paths to a goal.",
      "priorParadigm": {
        "tag": "Siloed Reconstruction, Video & Planning Models",
        "limitations": "Previous spatial AI stacks trained separate specialized models for **4D dynamic reconstruction**, **action-conditioned video generation**, and **goal-directed visual planning**. Purely **2D video generators** lacked explicit 3D geometric consistency, while 4D reconstruction models could not imagine future camera rollouts or plan trajectories—and real-world 4D ground-truth supervision remained severely scarce."
      },
      "achievedBreakthrough": {
        "tag": "Geometry-Aware Unified 4D World Model",
        "mechanism": "**Aether** unifies **4D dynamic reconstruction**, **camera-conditioned video prediction**, and **goal-conditioned visual planning** inside a single **task-interleaved Diffusion Transformer**. By encoding camera trajectories as a shared **geometric action space** alongside interleaved RGB and **depth/ray latents**, the model learns transferable 4D physics purely from synthetic training data.",
        "comparedGains": "Achieves strong **zero-shot synthetic-to-real transfer** across real-world **4D reconstruction**, **camera-controlled video generation**, and **visual path planning** within one unified backbone—earning the ICCV 2025 RIWM Outstanding Paper Award."
      },
      "breakthrough": "Unifies 4D dynamic reconstruction, action-conditioned video prediction, and goal-conditioned visual planning via task-interleaved feature learning and geometry-informed camera-trajectory action spaces, trained purely on synthetic data.",
      "metrics": "Achieves strong zero-shot synthetic-to-real generalization across real-world 4D reconstruction, camera-controlled video generation, and visual planning; won the ICCV 2025 RIWM Outstanding Paper Award.",
      "caption": "Aether interleaves RGB, depth/ray geometry, and camera-trajectory actions within a shared latent video diffusion backbone to jointly solve reconstruction, prediction, and planning.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Obs / Goal / Actions",
          "mono": "RGB + Camera Poses",
          "sub": "Flexible task conditioning",
          "color": "slate",
          "desc": "Accepts monocular video, initial frame + camera trajectory, or start-and-goal image pairs."
        },
        {
          "tag": "Core",
          "title": "Task-Interleaved DiT",
          "mono": "Unified World Model",
          "sub": "Shared 4D latent space",
          "color": "blue",
          "desc": "Jointly models visual appearance and dense 4D geometry within one diffusion transformer."
        },
        {
          "tag": "Method",
          "title": "Synthetic-to-Real",
          "mono": "Geometry Action Space",
          "sub": "Zero real training data",
          "color": "purple",
          "desc": "Uses camera trajectories as geometric actions for synergistic multi-task transfer."
        },
        {
          "tag": "Output",
          "title": "4D Recon & Planning",
          "mono": "Video + Depth + Path",
          "sub": "Zero-shot real scenes",
          "color": "emerald",
          "desc": "Outputs dynamic 4D point clouds, action-conditioned rollouts, or goal-reaching plans."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 6,
      "key": "ggs",
      "field": "3dgen",
      "track": [
        "main"
      ],
      "shortName": "Generative Gaussian Splatting",
      "title": "Generative Gaussian Splatting: Generating 3D Scenes with Video Diffusion Priors",
      "badge": "ICCV 2025",
      "badgeType": "main",
      "authors": "Katja Schwarz, Norman Müller, Peter Kontschieder (Meta Reality Labs)",
      "arxivId": "2503.13272",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2503.13272v1/assets/system.png",
        "https://arxiv.org/html/2503.13272v1/assets/baselinecomp.jpg",
        "https://arxiv.org/html/2503.13272v1/assets/baselinecomp_2.jpg",
        "https://arxiv.org/html/2503.13272v1/assets/distillation.jpg"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2503.13272",
        "pdf": "https://arxiv.org/pdf/2503.13272",
        "html": "https://arxiv.org/html/2503.13272v1"
      },
      "simpleConcept": "Instead of generating inconsistent 2D video frames and hoping they form a 3D world, GGS couples a pre-trained video diffusion model directly with 3D Gaussian primitives to synthesize coherent 3D scenes.",
      "priorParadigm": {
        "tag": "View-Inconsistent 2D Video & Slow SDS Lifting",
        "limitations": "Prior 3D scene generators either optimized neural fields slowly per scene via **2D Score Distillation Sampling** (producing over-saturated, **Janus-artifact geometry**) or generated multi-view 2D video frames that drifted geometrically when reconstructed into 3D. Conversely, purely 3D-trained native generators lacked the photorealistic texture diversity of large-scale **video diffusion models**."
      },
      "achievedBreakthrough": {
        "tag": "Video-Diffusion-Guided Explicit 3DGS Generation",
        "mechanism": "**Generative Gaussian Splatting** embeds explicit **3D Gaussian Splatting primitives** directly into a **latent video diffusion** denoising pipeline. By coupling **multi-frame video priors** with a **3DGS decoder**, every denoising step simultaneously inherits rich visual synthesis from pre-trained video models while enforcing strict multi-view 3D geometric consistency.",
        "comparedGains": "Delivers substantial gains in **FID** and **multi-view geometric consistency** over prior 3D scene generation baselines across both indoor and outdoor benchmarks, outputting real-time renderable **3D Gaussian scenes** directly from sparse views or prompts."
      },
      "breakthrough": "Integrates explicit 3D Gaussian Splatting scene representations into a latent video diffusion pipeline, leveraging rich multi-frame video priors to generate photorealistic, geometrically consistent 3D scenes from sparse views or text/image prompts.",
      "metrics": "Significantly improves FID and multi-view geometric consistency over prior 3D scene generation baselines across indoor and outdoor benchmarks.",
      "caption": "GGS bridges pre-trained video diffusion priors with a 3D Gaussian Splatting decoder to iteratively denoise and lift consistent multi-view scenes into explicit 3D Gaussians.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Sparse Image / Text",
          "mono": "Scene Conditioning",
          "sub": "Camera trajectory",
          "color": "slate",
          "desc": "Takes a single or sparse set of input views or text prompt with target camera paths."
        },
        {
          "tag": "Core",
          "title": "Video Diffusion Prior",
          "mono": "Latent Video Model",
          "sub": "Multi-frame coherence",
          "color": "blue",
          "desc": "Synthesizes rich, temporally aligned multi-view appearances along the scene trajectory."
        },
        {
          "tag": "Method",
          "title": "3DGS Integration",
          "mono": "Gaussian Primitives",
          "sub": "Explicit 3D geometry",
          "color": "purple",
          "desc": "Maps diffusion outputs into explicit 3D Gaussians to enforce strict multi-view consistency."
        },
        {
          "tag": "Output",
          "title": "Explorable 3D Scene",
          "mono": "Real-Time Rendering",
          "sub": "Photorealistic 3DGS",
          "color": "emerald",
          "desc": "Yields a coherent, free-viewpoint 3D Gaussian scene renderable in real time."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 7,
      "key": "ssm-wm",
      "field": "genvid",
      "track": [
        "main"
      ],
      "shortName": "SSM Video World Models",
      "title": "Long-Context State-Space Video World Models",
      "badge": "ICCV 2025",
      "badgeType": "main",
      "authors": "Ryan Po, Yotam Nitzan, Richard Zhang, Berlin Chen, Tri Dao, Eli Shechtman, Gordon Wetzstein, Xun Huang (Stanford, Princeton, Adobe Research)",
      "arxivId": "2505.20171",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2505.20171v1/teaser.png",
        "https://arxiv.org/html/2505.20171v1/mc_results.png",
        "https://arxiv.org/html/2505.20171v1/architecture.png",
        "https://arxiv.org/html/2505.20171v1/results_retrieval.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2505.20171",
        "pdf": "https://arxiv.org/pdf/2505.20171",
        "html": "https://arxiv.org/html/2505.20171v1",
        "project": "https://ryanpo.com/ssm_wm/"
      },
      "simpleConcept": "Video world models usually forget rooms they visited seconds ago because attention is too expensive over long histories; this model uses causal State-Space Models to remember long trajectories efficiently.",
      "priorParadigm": {
        "tag": "Quadratic-Attention Short-Horizon Video Models",
        "limitations": "**Transformer-based video diffusion world models** suffered from **quadratic memory and compute scaling** over sequence length, forcing them to truncate **temporal context windows** to just a few seconds. As a result, agents exploring 3D environments quickly experienced **spatial drift and amnesia**—forgetting room layouts or objects visited moments earlier when turning back."
      },
      "achievedBreakthrough": {
        "tag": "Causal Block-Wise SSM Long-Context Memory",
        "mechanism": "This work replaces expensive long-range **temporal self-attention** with a linear-time, block-wise **causal State-Space Model (SSM)** scanning backbone paired with **dense local attention**. The **recurrent SSM state** compresses extended spatial histories without quadratic blowup, while local attention preserves crisp short-range frame transitions and physical dynamics.",
        "comparedGains": "Significantly outperforms **video-diffusion world model** baselines on long-horizon spatial retrieval and layout consistency in **Memory Maze** and **TECO Minecraft** benchmarks while sustaining practical interactive inference speeds."
      },
      "breakthrough": "Replaces quadratic long-range temporal attention with a block-wise causal State-Space Model (SSM) scanning scheme paired with dense local attention, unlocking extended temporal memory at practical interactive inference speeds.",
      "metrics": "Outperforms video-diffusion world model baselines on long-horizon spatial retrieval and memory consistency in Memory Maze and TECO Minecraft while maintaining interactive generation speed.",
      "caption": "Hybrid architecture combining causal block-wise SSM scanning for long-horizon world memory with dense local attention for crisp frame-to-frame visual fidelity.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "History + Actions",
          "mono": "Long Video Stream",
          "sub": "Action-conditioned",
          "color": "slate",
          "desc": "Processes extended sequences of past visual observations and agent actions."
        },
        {
          "tag": "Core",
          "title": "Causal Block SSM",
          "mono": "Linear-Time Memory",
          "sub": "Block-wise scan",
          "color": "blue",
          "desc": "Compresses long-range spatial history into recurrent state without quadratic attention cost."
        },
        {
          "tag": "Method",
          "title": "Dense Local Attention",
          "mono": "Short-Range Fidelity",
          "sub": "Sharp frame transitions",
          "color": "purple",
          "desc": "Preserves fine-grained visual coherence and physics between consecutive frames."
        },
        {
          "tag": "Output",
          "title": "Drift-Free Rollouts",
          "mono": "Long-Horizon World",
          "sub": "Interactive speed",
          "color": "emerald",
          "desc": "Generates consistent long-term video rollouts that remember previously visited locations."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 8,
      "key": "llava-cot",
      "field": "vlm",
      "track": [
        "oral"
      ],
      "shortName": "LLaVA-CoT",
      "title": "LLaVA-CoT: Let Vision Language Models Reason Step-by-Step",
      "badge": "◆ VLM Reasoning",
      "badgeType": "oral",
      "authors": "Guowei Xu, Peng Jin, Ziang Wu, Hao Li, Yibing Song, Lichao Sun, Li Yuan (Tsinghua, PKU, Alibaba, Lehigh)",
      "arxivId": "2411.10440",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2411.10440v6/result.png",
        "https://arxiv.org/html/2411.10440v6/teaser.png",
        "https://arxiv.org/html/2411.10440v6/generation.png",
        "https://arxiv.org/html/2411.10440v6/inference.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2411.10440",
        "pdf": "https://arxiv.org/pdf/2411.10440",
        "html": "https://arxiv.org/html/2411.10440v1",
        "code": "https://github.com/PKU-YuanGroup/LLaVA-CoT"
      },
      "simpleConcept": "LLaVA-CoT teaches vision-language models to think in four structured stages—summarize, caption, reason, conclude—and backtrack at test time if an intermediate step looks weak.",
      "priorParadigm": {
        "tag": "Single-Pass Unstructured VLM Decoding",
        "limitations": "Standard vision-language models (such as **LLaVA** and base **Llama-3.2-Vision**) generated answers in a single unconstrained forward pass or relied on **free-form chain-of-thought prompting** that frequently skipped **visual grounding**, hallucinated object attributes, or compounded early logic errors with no mechanism to verify or revise intermediate reasoning steps at test time."
      },
      "achievedBreakthrough": {
        "tag": "4-Stage Reasoning with Test-Time Retracing",
        "mechanism": "**LLaVA-CoT** trains models on the **LLaVA-CoT-100k** dataset to decompose every visual query into four explicit stages—**Summary, Caption, Reasoning, and Conclusion**—anchoring logic in grounded image descriptions. At inference, **Stage-Wise Retracing Search (SWIRES)** evaluates multiple candidate completions per stage and backtracks whenever confidence drops.",
        "comparedGains": "Boosts **Llama-3.2-11B-Vision-Instruct** by +9.4% across six multimodal reasoning benchmarks, enabling an 11B open model to match or outperform much larger systems including **Llama-3.2-90B-Vision**, **GPT-4o-mini**, and **Gemini-1.5-Pro**."
      },
      "breakthrough": "Introduces a 4-stage structured visual reasoning framework trained on the LLaVA-CoT-100k dataset, paired with Stage-Wise Retracing Search (SWIRES) for efficient test-time scaling that backtracks when candidate stages fail reward thresholds.",
      "metrics": "Improves Llama-3.2-11B-Vision-Instruct by +9.4% across six multimodal reasoning benchmarks, matching or outperforming Gemini-1.5-Pro, GPT-4o-mini, and Llama-3.2-90B-Vision.",
      "caption": "LLaVA-CoT decomposes complex visual reasoning into explicit Summary, Caption, Reasoning, and Conclusion stages, enabling SWIRES to verify and backtrack per stage.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Image + Complex Query",
          "mono": "Multimodal Prompt",
          "sub": "Visual math / logic",
          "color": "slate",
          "desc": "Receives a visual question requiring multi-step perception and logical deduction."
        },
        {
          "tag": "Core",
          "title": "4-Stage Reasoning",
          "mono": "Sum → Cap → Reason",
          "sub": "LLaVA-CoT-100k",
          "color": "blue",
          "desc": "Autonomously structures output into task summary, grounded caption, and logical steps."
        },
        {
          "tag": "Method",
          "title": "SWIRES Search",
          "mono": "Stage-Wise Retracing",
          "sub": "Test-time scaling",
          "color": "purple",
          "desc": "Scores multiple candidates per stage and backtracks to prior stages if confidence drops."
        },
        {
          "tag": "Output",
          "title": "Verified Conclusion",
          "mono": "+9.4% vs Base 11B",
          "sub": "Rivals 90B / Frontier",
          "color": "emerald",
          "desc": "Delivers accurate, hallucination-resistant answers across multimodal reasoning benchmarks."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 9,
      "key": "tam",
      "field": "vlm",
      "track": [
        "oral"
      ],
      "shortName": "TAM",
      "title": "Token Activation Map to Visually Explain Multimodal LLMs",
      "badge": "◆ Oral Presentation",
      "badgeType": "oral",
      "authors": "Yi Li, Hualiang Wang, Xinpeng Ding, Haonan Wang, Xiaomeng Li (HKUST)",
      "arxivId": "2506.23270",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2506.23270v1/intro.png",
        "https://arxiv.org/html/2506.23270v1/meth.png",
        "https://arxiv.org/html/2506.23270v1/vis_methods.png",
        "https://arxiv.org/html/2506.23270v1/vis_datasets.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2506.23270",
        "pdf": "https://arxiv.org/pdf/2506.23270",
        "html": "https://arxiv.org/html/2506.23270v1",
        "code": "https://github.com/xmed-lab/TAM"
      },
      "simpleConcept": "TAM reveals exactly which image pixels caused a multimodal LLM to generate each specific word in its answer by filtering out interference from earlier conversation tokens.",
      "priorParadigm": {
        "tag": "Context-Polluted Attention & Grad-CAM Maps",
        "limitations": "Conventional visual explainability tools (raw **cross-attention maps**, **Grad-CAM**, and **relevancy propagation**) break down on autoregressive multimodal LLMs because **visual token activations** accumulate heavy interference from previously generated text tokens. Consequently, attribution heatmaps smear across irrelevant background regions, failing to pinpoint which pixels caused a specific word or hallucination."
      },
      "achievedBreakthrough": {
        "tag": "Causal De-Biased Token Activation Maps",
        "mechanism": "**TAM** introduces **Estimated Causal Inference (ECI)** to mathematically subtract redundant prior-token context correlations from each generated token's **visual activation**, isolating its true pixel-level evidence. A **Rank Gaussian Filter (RGF)** then suppresses residual noise to produce crisp, high-resolution **attribution maps** without retraining the underlying MLLM.",
        "comparedGains": "Substantially improves per-word **visual grounding**, **object localization**, and **hallucination diagnosis** across image, video, and multi-turn MLLM conversations compared to raw attention and gradient-based explainability baselines."
      },
      "breakthrough": "Solves autoregressive context interference in MLLM attribution by combining Estimated Causal Inference (ECI) to subtract redundant prior-token correlations with a Rank Gaussian Filter (RGF) for clean, high-resolution token-level heatmaps.",
      "metrics": "Substantially improves visual grounding, object localization, and hallucination failure analysis across multi-token image, video, and multi-turn MLLM conversations without model retraining.",
      "caption": "TAM isolates the true visual evidence behind each generated token by applying Estimated Causal Inference to remove context noise, followed by Rank Gaussian Filtering.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "MLLM Token Stream",
          "mono": "Image/Video + Tokens",
          "sub": "Autoregressive output",
          "color": "slate",
          "desc": "Inspects token activations from any pre-trained multimodal LLM during generation."
        },
        {
          "tag": "Core",
          "title": "Causal Interference Fix",
          "mono": "Estimated Causal Inf.",
          "sub": "Context de-biasing",
          "color": "blue",
          "desc": "Separates visual evidence for the target token from accumulated prior-context noise."
        },
        {
          "tag": "Method",
          "title": "Rank Gaussian Filter",
          "mono": "RGF Denoising",
          "sub": "High-res heatmaps",
          "color": "purple",
          "desc": "Suppresses residual activation artifacts to sharpen spatial localization boundaries."
        },
        {
          "tag": "Output",
          "title": "Token Visual Maps",
          "mono": "Per-Word Grounding",
          "sub": "Image & Video XAI",
          "color": "emerald",
          "desc": "Pinpoints exact visual regions driving counting, reasoning, or hallucination failures."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 10,
      "key": "drivinggpt",
      "field": "embodied",
      "track": [
        "main"
      ],
      "shortName": "DrivingGPT",
      "title": "DrivingGPT: Unifying Driving World Modeling and Planning with Multi-modal Autoregressive Transformers",
      "badge": "ICCV 2025",
      "badgeType": "main",
      "authors": "Yuntao Chen, Yuqi Wang, Zhaoxiang Zhang (CASIA, UCAS, CAIR)",
      "arxivId": "2412.18607",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2412.18607v1/drivinggpt_framework_v1.4.png",
        "https://arxiv.org/html/2412.18607v1/longvideo.png",
        "https://arxiv.org/html/2412.18607v1/obj.png",
        "https://arxiv.org/html/2412.18607v1/figures/unprotect_left_turn.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2412.18607",
        "pdf": "https://arxiv.org/pdf/2412.18607",
        "html": "https://arxiv.org/html/2412.18607v1"
      },
      "simpleConcept": "DrivingGPT treats future driving video frames and vehicle trajectory waypoints as a single interleaved token stream, letting one autoregressive Transformer both imagine the road ahead and plan how to drive.",
      "priorParadigm": {
        "tag": "Decoupled Video World Models & Planners",
        "limitations": "Previous autonomous driving stacks separated **video world simulation** (typically slow diffusion models like **SVD**) from **trajectory planning modules**, preventing future scene rollouts and ego-motion decisions from mutually constraining each other. Diffusion-based driving simulators also struggled with **long-horizon temporal drift** and lacked native closed-loop **action-state autoregression**."
      },
      "achievedBreakthrough": {
        "tag": "Interleaved Multimodal Autoregressive Driving",
        "mechanism": "**DrivingGPT** discretizes both multi-frame road observations and **ego-vehicle kinematics** into a single **interleaved visual-and-action token stream** processed by one **autoregressive Transformer**. By predicting future traffic frames and vehicle waypoints jointly as **next-token prediction**, world simulation and driving policy reinforce each other end-to-end.",
        "comparedGains": "Achieves lower **FID** and **FVD** on long-horizon **navtest** driving simulation than video diffusion baselines such as **SVD** while delivering competitive closed-loop planning scores (**PDMS**, collision rate, and **L2 error**) across **nuPlan** and **NAVSIM**."
      },
      "breakthrough": "Unifies action-conditioned driving world modeling and end-to-end trajectory planning inside a single multi-modal autoregressive Transformer by discretizing visual frames and ego-motion actions into a joint sequence.",
      "metrics": "Achieves lower FID and FVD on long-horizon navtest driving simulation than video diffusion baselines like SVD while delivering competitive closed-loop planning scores (PDMS, collision rate, L2) on nuPlan and NAVSIM.",
      "caption": "DrivingGPT interleaves tokenized multi-frame driving observations with discrete ego-trajectory tokens for unified next-token world simulation and planning.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Road Video + Ego State",
          "mono": "Visual + Action Tokens",
          "sub": "Interleaved sequence",
          "color": "slate",
          "desc": "Tokenizes historical camera frames and ego-vehicle kinematics into a unified stream."
        },
        {
          "tag": "Core",
          "title": "Multimodal AR Model",
          "mono": "Next-Token Transformer",
          "sub": "Joint world & policy",
          "color": "blue",
          "desc": "Predicts alternating future visual tokens and trajectory waypoints autoregressively."
        },
        {
          "tag": "Method",
          "title": "Unified Rollout",
          "mono": "nuPlan & NAVSIM",
          "sub": "Closed-loop simulation",
          "color": "purple",
          "desc": "Couples future traffic scene forecasting directly with safe ego-motion decision making."
        },
        {
          "tag": "Output",
          "title": "Video + Driving Plan",
          "mono": "Better FID/FVD & PDMS",
          "sub": "End-to-end autonomy",
          "color": "emerald",
          "desc": "Generates physically plausible driving rollouts alongside collision-free trajectories."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 11,
      "key": "vln-pe",
      "field": "embodied",
      "track": [
        "main"
      ],
      "shortName": "VLN-PE",
      "title": "Rethinking the Embodied Gap in Vision-and-Language Navigation: A Holistic Study of Physical and Visual Disparities",
      "badge": "ICCV 2025",
      "badgeType": "main",
      "authors": "Liuyi Wang, Xinyuan Xia, Hui Zhao, Hanqing Wang, Tai Wang, Yilun Chen, Chengju Liu, Qijun Chen, Jiangmiao Pang (Shanghai AI Lab, Tongji)",
      "arxivId": "2507.13019",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2507.13019v2/fig1_vlnpr.png",
        "https://arxiv.org/html/2507.13019v2/overview4.png",
        "https://arxiv.org/html/2507.13019v2/RDP_1.png",
        "https://arxiv.org/html/2507.13019v2/transfer_performance_drop1.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2507.13019",
        "pdf": "https://arxiv.org/pdf/2507.13019",
        "html": "https://arxiv.org/html/2507.13019v1"
      },
      "simpleConcept": "Navigation agents that excel in idealized simulators often fail on real robots due to camera height, locomotion wobble, and lighting; VLN-PE systematically benchmarks and bridges these physical gaps across humanoids, quadrupeds, and wheeled robots.",
      "priorParadigm": {
        "tag": "Idealized Teleporting VLN Simulators",
        "limitations": "Existing **Vision-and-Language Navigation** benchmarks (like discrete **MP3D graphs** or idealized continuous **Habitat** setups) assumed **frictionless motion**, fixed eye-level pinhole cameras, and clean synthetic lighting. Policies tuned under these abstractions suffered severe **sim-to-real collapse** when deployed on physical robots with varying heights, locomotion wobble, collision dynamics, and lighting shifts."
      },
      "achievedBreakthrough": {
        "tag": "Physically Realistic Multi-Embodiment VLN Suite",
        "mechanism": "**VLN-PE** builds a physically grounded evaluation platform spanning **humanoid, quadruped, and wheeled robot embodiments** with realistic **kinematics**, **gait-induced camera oscillation**, **collision physics**, and visual perturbations. Its **diagnostic protocol** systematically isolates **physical control disparities** from **visual domain shifts** across robot morphologies.",
        "comparedGains": "Exposes sharp accuracy drops in state-of-the-art **VLN policies** under realistic **embodiment dynamics** and lighting, establishing the first standardized **cross-embodiment benchmark** and concrete mitigation strategies for real-world robot transfer."
      },
      "breakthrough": "Introduces VLN-PE, a physically realistic evaluation platform spanning multiple robot embodiments (humanoid, quadruped, wheeled) to dissect visual, kinematic, and control disparities between idealized VLN simulators and physical deployment.",
      "metrics": "Quantifies sharp performance drops of state-of-the-art VLN policies under realistic embodiment dynamics and lighting, providing cross-embodiment benchmarks and mitigation strategies for physical transfer.",
      "caption": "VLN-PE evaluates vision-and-language navigation policies across humanoid, quadruped, and wheeled robot embodiments under realistic physics, camera viewpoints, and visual perturbations.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Language Instruction",
          "mono": "Embodied VLN Task",
          "sub": "Multi-robot platforms",
          "color": "slate",
          "desc": "Pairs natural-language navigation goals with realistic physical robot sensor streams."
        },
        {
          "tag": "Core",
          "title": "VLN-PE Simulator",
          "mono": "Humanoid / Quad / Wheel",
          "sub": "Physics & visual realism",
          "color": "blue",
          "desc": "Models real camera viewpoints, gait oscillation, collision physics, and lighting shifts."
        },
        {
          "tag": "Method",
          "title": "Disparity Diagnosis",
          "mono": "Physical vs Visual Gap",
          "sub": "Holistic ablation",
          "color": "purple",
          "desc": "Isolates how embodiment kinematics and visual domain shifts degrade navigation policies."
        },
        {
          "tag": "Output",
          "title": "Sim-to-Real Insights",
          "mono": "Cross-Embodiment",
          "sub": "Robust VLN deployment",
          "color": "emerald",
          "desc": "Establishes standardized metrics and guidelines for deployable real-world robot navigation."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 12,
      "key": "mvtracker",
      "field": "classic",
      "track": [
        "oral"
      ],
      "shortName": "MVTracker",
      "title": "Multi-View 3D Point Tracking",
      "badge": "◆ Oral Presentation",
      "badgeType": "oral",
      "authors": "Frano Rajič, Haofei Xu, Marko Mihajlovic, Siyuan Li, Irem Demir, Emircan Gündoğdu, Lei Ke, Sergey Prokudin, Marc Pollefeys, Siyu Tang (ETH Zurich, CMU, Microsoft)",
      "arxivId": "2508.21060",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2508.21060v1/teaser__july_25.optimized-prepress.png",
        "https://arxiv.org/html/2508.21060v1/pipeline_july_v3.optimized-prepress.png",
        "https://arxiv.org/html/2508.21060v1/qualitative_comparison.optimized-printer.png",
        "https://arxiv.org/html/2508.21060v1/depth-sources.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2508.21060",
        "pdf": "https://arxiv.org/pdf/2508.21060",
        "html": "https://arxiv.org/html/2508.21060v1"
      },
      "simpleConcept": "MVTracker is the first feed-forward multi-view 3D point tracker that follows arbitrary moving 3D points across a handful of cameras in real time without slow per-video optimization.",
      "priorParadigm": {
        "tag": "Monocular Trackers & Slow Per-Scene Optimization",
        "limitations": "Prior 3D point trackers fell into two limiting regimes: feed-forward **monocular trackers** (like **SpatialTracker**) suffered from severe **depth ambiguity** and lost targets behind occlusions, while multi-view 3D/4D tracking approaches required minutes of slow **per-video test-time optimization** (e.g., **Dynamic 3D Gaussians**), preventing real-time multi-camera deployment."
      },
      "achievedBreakthrough": {
        "tag": "Feed-Forward Multi-View 3D Point Tracking",
        "mechanism": "**MVTracker** lifts synchronized multi-camera visual features into a unified **3D point-cloud correlation space** and iteratively refines arbitrary **3D trajectories** and visibility states via **kNN-based spatio-temporal Transformer** updates. Because views are fused natively in 3D during a single feed-forward pass, occluded points in one camera remain locked via alternate viewpoints.",
        "comparedGains": "Reaches 3.1 cm **Median Trajectory Error** (**AJ** ~86.0) on **Panoptic Studio** and 2.0 cm MTE (AJ ~71.6) on **DexYCB** with 4 cameras—beating the strongest monocular tracker by 63.6% while scaling smoothly from 1 to 8 views (AJ 64.0 → 79.2) with zero per-scene optimization."
      },
      "breakthrough": "Fuses multi-view visual features into a unified 3D point-cloud correlation space with kNN-based spatio-temporal transformer updates, resolving monocular depth ambiguity and heavy occlusions in a single feed-forward pass.",
      "metrics": "Achieves 3.1 cm Median Trajectory Error (AJ ~86.0) on Panoptic Studio and 2.0 cm MTE (AJ ~71.6) on DexYCB with 4 cameras—outperforming the strongest monocular tracker by 63.6% and scaling smoothly from 1 to 8 views (AJ 64.0 → 79.2).",
      "caption": "MVTracker lifts multi-camera features into 3D space and iteratively refines arbitrary 3D point trajectories and visibility through occlusion-aware multi-view correlation.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Multi-View Video",
          "mono": "1–8 Calibrated Views",
          "sub": "Query 3D points",
          "color": "slate",
          "desc": "Takes synchronized multi-camera video streams and arbitrary target points to track."
        },
        {
          "tag": "Core",
          "title": "3D Feature Lifting",
          "mono": "Multi-View Fusion",
          "sub": "Resolves depth & occlusion",
          "color": "blue",
          "desc": "Aggregates multi-view appearance features into a shared 3D geometric representation."
        },
        {
          "tag": "Method",
          "title": "Feed-Forward Tracker",
          "mono": "kNN 3D Correlation",
          "sub": "Zero per-scene opt.",
          "color": "purple",
          "desc": "Iteratively updates 3D point trajectories and occlusion visibility across time."
        },
        {
          "tag": "Output",
          "title": "Dense 3D Trajectories",
          "mono": "2.0–3.1 cm MTE",
          "sub": "+63.6% vs monocular",
          "color": "emerald",
          "desc": "Outputs accurate, occlusion-resilient 3D motion tracks across dynamic multi-view scenes."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 13,
      "key": "streamformer",
      "field": "classic",
      "track": [
        "oral"
      ],
      "shortName": "StreamFormer",
      "title": "Learning Streaming Video Representation via Multitask Training",
      "badge": "◆ Oral Presentation",
      "badgeType": "oral",
      "authors": "Yibin Yan, Jilan Xu, Shangzhe Di, Yikun Liu, Yudi Shi, Qirui Chen, Zeqian Li, Yifei Huang, Weidi Xie (SJTU, Shanghai AI Lab)",
      "arxivId": "2504.20041",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2504.20041v2/model.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2504.20041",
        "pdf": "https://arxiv.org/pdf/2504.20041",
        "html": "https://arxiv.org/html/2504.20041v1",
        "code": "https://github.com/Go2Heart/StreamFormer"
      },
      "simpleConcept": "StreamFormer upgrades pre-trained Vision Transformers with causal temporal attention so they can understand live video frame-by-frame—supporting online action detection, segmentation, and VideoQA without waiting for future frames.",
      "priorParadigm": {
        "tag": "Offline Bidirectional Lookahead Video Encoders",
        "limitations": "Standard **video Transformers** (such as **ViViT** and **TimeSformer**) rely on **bidirectional temporal attention** over full clips, requiring future frames before producing representations and re-computing features redundantly across **sliding windows**. Meanwhile, existing online encoders were trained narrowly for a single task, lacking unified global, temporal, and dense spatial patch semantics."
      },
      "achievedBreakthrough": {
        "tag": "Causal KV-Cached Multitask Streaming ViT",
        "mechanism": "**StreamFormer** equips pre-trained **Vision Transformers** (**SigLIP/TimeSformer**) with **causal temporal attention** and **KV-caching** so each incoming video frame is encoded once with zero future lookahead. Unified **multitask visual-language alignment** jointly trains global, per-frame temporal, and dense spatial patch heads within one streaming backbone.",
        "comparedGains": "Delivers low-latency frame-by-frame inference across diverse online video tasks—including **Online Action Detection** (**THUMOS14**), **Online Video Instance Segmentation** (**YouTube-VIS/OVIS**), and long-video QA (55.0 on **Video-MME** without subtitles)—replacing task-specific offline encoders."
      },
      "breakthrough": "Integrates causal temporal attention and KV-cache streaming inference into pre-trained ViTs (SigLIP/TimeSformer) trained via unified multi-granularity multitask visual-language alignment across global, temporal, and spatial patch levels.",
      "metrics": "Delivers strong low-latency frame-by-frame performance across Online Action Detection (THUMOS14), Online Video Instance Segmentation (YouTube-VIS/OVIS), and long-video QA (55.0 on Video-MME without subtitles).",
      "caption": "StreamFormer processes live video streams causally with KV-caching to emit global, per-frame temporal, and per-patch spatial representations simultaneously.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Live Video Stream",
          "mono": "Frame-by-Frame",
          "sub": "Zero future lookahead",
          "color": "slate",
          "desc": "Ingests incoming video frames sequentially for real-time online perception."
        },
        {
          "tag": "Core",
          "title": "Causal ViT Backbone",
          "mono": "Causal Temp. Attention",
          "sub": "Streaming KV-Cache",
          "color": "blue",
          "desc": "Extends pre-trained vision backbones with causal temporal attention over past frames."
        },
        {
          "tag": "Method",
          "title": "Multitask Alignment",
          "mono": "Global / Temp / Spatial",
          "sub": "Multi-granularity heads",
          "color": "purple",
          "desc": "Jointly trains visual-language, temporal action, and dense spatial patch representations."
        },
        {
          "tag": "Output",
          "title": "Online Video Tasks",
          "mono": "OAD, OVIS & VideoQA",
          "sub": "55.0 Video-MME (w/o sub)",
          "color": "emerald",
          "desc": "Powers real-time action detection, instance segmentation, and streaming video QA."
        }
      ],
      "hasOriginalFigure": true
    },
    {
      "id": 14,
      "key": "mrgen",
      "field": "medical",
      "track": [
        "main"
      ],
      "shortName": "MRGen",
      "title": "MRGen: Segmentation Data Engine for Underrepresented MRI Modalities",
      "badge": "ICCV 2025",
      "badgeType": "main",
      "authors": "Haoning Wu, Ziheng Zhao, Ya Zhang, Yanfeng Wang, Weidi Xie (SJTU, Shanghai AI Lab)",
      "arxivId": "2412.04106",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [],
      "links": {
        "paper": "https://arxiv.org/abs/2412.04106",
        "pdf": "https://arxiv.org/pdf/2412.04106",
        "html": "https://arxiv.org/html/2412.04106v1",
        "project": "https://haoningwu3639.github.io/MRGen/"
      },
      "simpleConcept": "Rare MRI scan types rarely have enough labeled training data for medical AI; MRGen is a controllable diffusion data engine that generates realistic MRI scans matching exact anatomical masks and clinical text prompts.",
      "priorParadigm": {
        "tag": "Annotation-Starved Rare MRI Segmentation",
        "limitations": "Medical segmentation models rely heavily on manual **voxel-wise labels** that exist primarily for common **MRI sequences** (e.g., **T1/T2 brain scans**), leaving rare organs and underrepresented clinical MRI modalities with little or no annotated training data. Generic synthetic augmentation or **style-transfer models** frequently hallucinate **anatomical boundaries**, corrupting mask-image alignment needed for clinical segmentation."
      },
      "achievedBreakthrough": {
        "tag": "Mask- & Modality-Conditioned MRI Data Engine",
        "mechanism": "**MRGen** pairs a curated radiology corpus rich in modality and organ metadata (**MRGen-DB**) with a **controllable diffusion data engine** conditioned jointly on **anatomical segmentation masks** and structured **clinical text prompts**. This enables synthesizing photorealistic, boundary-faithful paired MRI scans and masks for underrepresented sequences without manual pixel labeling.",
        "comparedGains": "Substantially boosts **zero-shot** and **low-resource segmentation** accuracy on underrepresented **clinical MRI modalities** where manual annotations are completely absent, overcoming the clinical data-scarcity bottleneck."
      },
      "breakthrough": "Curates the large-scale MRGen-DB radiology dataset with rich modality/organ metadata and trains a text- and mask-conditioned diffusion engine capable of synthesizing paired training data for unannotated, underrepresented MRI modalities.",
      "metrics": "Substantially boosts zero-shot and low-resource segmentation accuracy on underrepresented clinical MRI modalities where manual pixel-wise annotations are absent.",
      "caption": "MRGen conditions a medical diffusion backbone on anatomical segmentation masks and structured modality/organ text metadata to synthesize realistic paired MRI training data.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Mask + Modality Text",
          "mono": "Anatomy + MRI Prompt",
          "sub": "MRGen-DB metadata",
          "color": "slate",
          "desc": "Specifies target anatomical mask alongside desired rare MRI sequence and organ attributes."
        },
        {
          "tag": "Core",
          "title": "Controllable Diffusion",
          "mono": "MRGen Engine",
          "sub": "Mask-aligned synthesis",
          "color": "blue",
          "desc": "Synthesizes realistic MRI contrast and tissue appearance strictly adhering to mask boundaries."
        },
        {
          "tag": "Method",
          "title": "Synthetic Data Engine",
          "mono": "Cross-Modality Scale",
          "sub": "Zero manual labeling",
          "color": "purple",
          "desc": "Generates abundant paired image-mask data for annotation-scarce clinical MRI domains."
        },
        {
          "tag": "Output",
          "title": "Zero-Shot MRI Seg",
          "mono": "Rare Modality Gains",
          "sub": "Clinical generalization",
          "color": "emerald",
          "desc": "Trains downstream segmentation models to generalize accurately to underrepresented MRI scans."
        }
      ],
      "hasOriginalFigure": false
    }
  ]
};
