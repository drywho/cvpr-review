window.CONFERENCES = window.CONFERENCES || {};
window.CONFERENCES["eccv2026"] = {
  "id": "eccv2026",
  "shortTitle": "ECCV 2026",
  "fullTitle": "18th European Conference on Computer Vision (ECCV 2026)",
  "badgeText": "ECCV 2026 • MALMÖ, SWEDEN • SEPT 8–13, 2026",
  "year": "2026",
  "mainSubject": {
    "headline": "Intrinsic 3D Geometry, Generative Perception & Physical-World Intelligence",
    "summary": "ECCV 2026 in Malmö marks a decisive convergence between physically grounded geometry, scaled **feed-forward 3D/4D transformers**, and **video-pretrained generalist vision models**. Across 2,883 accepted papers, the community is moving beyond brittle **UV atlases**, slow **per-scene optimization**, and isolated task specialists toward **intrinsic surface representations**, unified **4D scene flow**, and **steerable multimodal agents**.",
    "tags": [
      "Intrinsic 3D & UV-Free Surfaces",
      "Scaled Feed-Forward 3D/4D",
      "Video-Pretrained Perception",
      "Steerable Embodied & Medical VLMs"
    ]
  },
  "kpis": [
    {
      "label": "Submissions",
      "value": "10,473",
      "sub": "Record biennial volume",
      "accent": "emerald"
    },
    {
      "label": "Accepted Papers",
      "value": "2,883",
      "sub": "~27.5% acceptance rate",
      "accent": "secondary"
    },
    {
      "label": "Venue & Cycle",
      "value": "Malmö, SE",
      "sub": "Biennial European Flagship",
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
    "title": "Structural Shift at ECCV 2026",
    "paragraphs": [
      "At ECCV 2026, two long-standing trade-offs in computer vision visibly collapsed. First, in 3D and 4D vision, feed-forward architectures like LSRM and Flow4R showed that scaling sparse geometric context windows and unifying structure with camera-space scene flow can rival dense-view optimization in a single pass—while HKTex replaced decades-old 2D UV texture mapping with intrinsic anisotropic heat kernels living directly on mesh manifolds.",
      "Second, the awards and flagship tracks highlighted a pragmatic turn toward physics-guided inference and generalist pre-training. Best Paper Honorable Mention Poppy proved that single-shot polarization physics can refine any frozen monocular normal estimator with zero retraining, while GenCeption demonstrated that large-scale text-to-video diffusion backbones act as remarkably data-efficient general-purpose perception learners—echoed by episodic memory VLMs (MERIT), interactive VLAs (GTA-VLA), and one-step block-diffusion radiology models (ECHO)."
    ],
    "trendTitle": "Research Momentum & Topic Shift",
    "trendUnit": "Relative Track / Highlight Share",
    "trendBars": [
      {
        "label": "Intrinsic 3D, 4D Flow & Scaled Context",
        "deltaText": "+92% vs ECCV '24",
        "prevWidth": 44,
        "currWidth": 88,
        "color": "blue"
      },
      {
        "label": "Video-Pretrained & MoE Generative Models",
        "deltaText": "+105% vs ECCV '24",
        "prevWidth": 38,
        "currWidth": 80,
        "color": "purple"
      },
      {
        "label": "Long-Video VLMs & Steerable Embodied VLAs",
        "deltaText": "+110% vs ECCV '24",
        "prevWidth": 34,
        "currWidth": 76,
        "color": "emerald"
      },
      {
        "label": "Isolated Per-Scene NeRFs & Narrow Specialists",
        "deltaText": "-60% vs ECCV '24",
        "prevWidth": 48,
        "currWidth": 19,
        "color": "rose"
      }
    ],
    "trendFootnote": "Gray bar: ECCV 2024 baseline · Colored bar: ECCV 2026 momentum."
  },
  "highlights": [
    {
      "paperKey": "hktex",
      "award": "★ Best Paper Award",
      "title": "HKTex: Geodesic Gaussians That Do Not Splat",
      "oneLiner": "Replaces **2D UV mapping** with intrinsic **anisotropic heat kernels** defined directly on **triangular mesh manifolds** via the **Laplace-Beltrami operator**."
    },
    {
      "paperKey": "lsrm",
      "award": "★ Best Paper Honorable Mention",
      "title": "LSRM: Scaled Context Windows for 3D Reconstruction",
      "oneLiner": "Scales **feed-forward transformers** to 20× more **object tokens** via **3D-aware spatial routing**, beating prior SOTA by +2.4 dB **PSNR**."
    },
    {
      "paperKey": "poppy",
      "award": "★ Best Paper Honorable Mention",
      "title": "Poppy: Polarization Plug-and-Play Normal Guidance",
      "oneLiner": "Uses a single-shot **polarization capture** and **differentiable rendering** to cut **monocular surface normal** error by up to 26% with zero retraining."
    },
    {
      "paperKey": "merit",
      "award": "Oral Presentation",
      "title": "MERIT: Multi-Key Episodic Memory for Ultra-Long Video",
      "oneLiner": "Replaces rigid build-time **video graphs** with simple **4-key episodic memory** and inference-time **neighbor expansion** for hour-to-day **video QA**."
    },
    {
      "paperKey": "genception",
      "award": "Flagship Paradigm Shift",
      "title": "GenCeption: Video Generation as General Vision Pre-Training",
      "oneLiner": "Converts a **text-to-video diffusion transformer** into a **single-step feed-forward generalist** that rivals **SAM 3** and **Depth Anything 3** with up to 500× less data."
    }
  ],
  "takeaways": [
    {
      "num": "01",
      "color": "blue",
      "title": "Intrinsic & Sparse Geometry Wins",
      "desc": "Whether placing **anisotropic heat kernels** natively on **mesh manifolds** (**HKTex**) or scaling **3D-routed sparse context windows** (**LSRM**), respecting underlying 3D geometry eliminates **UV distortion** and unlocks optimization-grade fidelity."
    },
    {
      "num": "02",
      "color": "emerald",
      "title": "Generative Pre-Training Becomes Perception",
      "desc": "**Text-to-video diffusion backbones** encode rich 3D physics and object permanence; repurposing them into **single-step rectified-flow perception models** (**GenCeption**) bridges generation and classical vision."
    },
    {
      "num": "03",
      "color": "amber",
      "title": "Test-Time Physics & Steerable Reasoning",
      "desc": "Instead of retraining massive backbones for every edge case, **test-time guidance**—from **polarization physics** (**Poppy**) to interactive **spatial affordances** (**GTA-VLA**) and on-demand **episodic retrieval** (**MERIT**)—delivers robust generalization."
    },
    {
      "num": "04",
      "color": "rose",
      "title": "Zero-Overhead & One-Step Clinical/Edge Speed",
      "desc": "Production readiness took center stage: training-only **VFM distillation** (**RT-DETRv4**), **fast-slow dual-path video segmentation** (**SegFS**), and **one-step block diffusion** (**ECHO**) deliver 8×–14× speedups without sacrificing accuracy."
    }
  ],
  "fieldSummaries": {
    "3d4d": "From dense **per-scene optimization** and fragmented pose/tracking pipelines → to 20× scaled **sparse feed-forward 3D context windows** (**LSRM**) and unified single-pass **camera-space 4D scene flow** (**Flow4R**).",
    "3dgen": "From distorted **2D UV texture atlases** and heuristic virtual-view **4DGS** patching → to intrinsic **Riemannian heat kernels** living natively on **mesh manifolds** (**HKTex**) and motion-aware **active viewpoint-time completion** (**FillGS**).",
    "genvid": "From narrow task-specific perception backbones and noise-blind **Diffusion MoE routing** → to single-step text-steered **video-pretrained generalists** rivaling specialists with up to 500× less data (**GenCeption**) and **clean-latent saliency routing** for **Diffusion MoEs** (**SharpMoE**).",
    "vlm": "From rigid build-time **video graphs** and reactive present-frame segmentation → to simple **4-key episodic memory** with on-demand **temporal expansion** for day-long videos (**MERIT**) and RL-aligned **foresight reasoning** that segments upcoming object interactions before they occur (**FeVOS-R1**).",
    "embodied": "From unsteerable black-box **VLA policies** and passive assumption-driven manipulation → to mid-episode human-steerable **spatial-visual Chain-of-Thought** control (**GTA-VLA**) and **active open-world exploration** with clarifying dialogue on real **dual-arm mobile robots** (**REAL**).",
    "classic": "From semantically bottlenecked lightweight detectors and prohibitively slow per-frame **open-vocabulary video segmentation** → to zero-latency training-only **VFM distillation** into real-time **DETR encoders** (**RT-DETRv4**) and **dual-path fast-slow OV-VIS** running up to 14× faster on mobile edge hardware (**SegFS**).",
    "medical": "From **RGB-only normal estimators** that fail on shiny/dark surfaces and slow **autoregressive radiology decoding** → to training-free single-shot **polarization physics guidance** (**Poppy**) and **one-step block diffusion** that accelerates **chest X-ray report generation** by 8× with higher clinical accuracy (**ECHO**)."
  },
  "papers": [
    {
      "id": 1,
      "key": "hktex",
      "field": "3dgen",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "HKTex",
      "title": "Heat Kernel Textures: the Geodesic Gaussians That Do Not Splat",
      "badge": "★ Best Paper",
      "badgeType": "award",
      "authors": "Simone Foti, Caner Korkmaz, Stefanos Zafeiriou, Tolga Birdal (Imperial College London)",
      "arxivId": "2609.07557",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2609.07557v1/teaser.png",
        "https://arxiv.org/html/2609.07557v1/qualitative_comparison.png",
        "https://arxiv.org/html/2609.07557v1/vsVTex.png",
        "https://arxiv.org/html/2609.07557v1/img_fit.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2609.07557",
        "pdf": "https://arxiv.org/pdf/2609.07557",
        "html": "https://arxiv.org/html/2609.07557v1",
        "project": "https://circle-group.github.io/research/HeatKernelTextures",
        "code": "https://github.com/circle-group/hktex"
      },
      "simpleConcept": "Instead of flattening a 3D mesh into a distorted 2D UV texture sheet, HKTex paints appearance directly onto the curved surface using geodesic heat kernels that naturally follow the mesh geometry.",
      "breakthrough": "Introduces an intrinsic, UV-free surface appearance representation grounded in discrete Riemannian geometry. By defining anisotropic heat kernels directly on triangular meshes via the Laplace-Beltrami operator—paired with surface-native optimization, importance pruning, and adaptive densification—HKTex eliminates UV seams, atlas waste, and vertex duplication while integrating natively into differentiable physically based rendering (PBR).",
      "metrics": "Eliminates UV unwrapping artifacts entirely with a substantially lower memory footprint than traditional 2D texture atlases; supports direct fitting from multi-view images or existing texture maps inside differentiable PBR ray tracers.",
      "caption": "Overview of HKTex placing anisotropic geodesic heat kernels directly on a 3D mesh manifold for seam-free, UV-free physically based rendering.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "3D Mesh & Views",
          "mono": "M=(V,F) + RGB",
          "sub": "No UV unwrap",
          "color": "slate",
          "desc": "Takes raw triangular mesh geometry and multi-view observations or reference maps."
        },
        {
          "tag": "Geometry",
          "title": "Laplace-Beltrami",
          "mono": "Anisotropic Heat",
          "sub": "Riemannian manifold",
          "color": "blue",
          "desc": "Computes geodesic heat kernels directly on the discrete surface without 2D projection."
        },
        {
          "tag": "Optimize",
          "title": "Surface Densify",
          "mono": "Prune & Split",
          "sub": "Intrinsic control",
          "color": "purple",
          "desc": "Adapts kernel density and orientation natively on the mesh via differentiable ray tracing."
        },
        {
          "tag": "Output",
          "title": "UV-Free PBR",
          "mono": "Seam-Free Texture",
          "sub": "Compact memory",
          "color": "emerald",
          "desc": "Renders distortion-free, high-fidelity material appearance directly in PBR pipelines."
        }
      ],
      "priorParadigm": {
        "tag": "2D UV Atlases & Extrinsic Splatting",
        "limitations": "For decades, mesh texturing relied on cutting 3D surfaces into flattened **2D UV charts**, which inevitably introduces **seam discontinuities**, metric stretching, wasted atlas space, and duplicated seam vertices. Recent **3D Gaussian Splatting** alternatives bypass UV unwrapping by placing volumetric blobs in ambient 3D space, but those extrinsic primitives float off the surface and break compatibility with standard mesh-based **PBR ray tracing**."
      },
      "achievedBreakthrough": {
        "tag": "Intrinsic Riemannian Heat Kernel Textures",
        "mechanism": "HKTex defines **anisotropic heat kernels** natively on the **triangular mesh manifold** via the discrete **Laplace-Beltrami operator**, so appearance propagates along true **geodesic distances** rather than flat 2D planes. Paired with surface-native importance pruning, adaptive densification, and **differentiable ray tracing**, it optimizes material fields directly on curved geometry.",
        "comparedGains": "Completely eliminates **UV unwrapping**, seam artifacts, and vertex duplication while requiring a substantially smaller memory footprint than traditional **2D texture atlases**, and integrates directly into **differentiable PBR pipelines** from either multi-view images or existing texture maps."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 2,
      "key": "fillgs",
      "field": "3dgen",
      "track": [],
      "shortName": "FillGS",
      "title": "FillGS: Filling Observation Gaps in 4D Gaussian Splatting via Viewpoint-Time Selection and Generative Refinement",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Takashi Otonari, Toshihiko Yamasaki (The University of Tokyo)",
      "arxivId": "2607.29284",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2607.29284v1/figures/4/res/1/1_0000.png",
        "https://arxiv.org/html/2607.29284v1/figures/4/res/1/5_0000.png",
        "https://arxiv.org/html/2607.29284v1/figures/4/res/2/1_0050.png",
        "https://arxiv.org/html/2607.29284v1/figures/4/res/13/1_0140.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2607.29284",
        "pdf": "https://arxiv.org/pdf/2607.29284",
        "html": "https://arxiv.org/html/2607.29284v1",
        "project": "",
        "code": ""
      },
      "simpleConcept": "When filming a fast-moving 3D scene from limited angles, FillGS automatically finds the exact times and viewpoints where 4D Gaussians lack data and uses a diffusion model to safely fill in the missing details.",
      "breakthrough": "Replaces heuristic virtual camera placement in 4D Gaussian Splatting refinement with an active spatiotemporal selection criterion driven by rendering sensitivity and motion-aware observation density. Generated views are then filtered against real multi-view observations to discard diffusion hallucinations before fine-tuning the 4DGS representation.",
      "metrics": "Substantially reduces spatiotemporal artifacts and floater blur in rapidly moving dynamic scenes under sparse camera coverage, outperforming heuristic virtual-view 4DGS refinement baselines.",
      "caption": "FillGS pipeline illustrating motion-aware observation density scoring, targeted virtual viewpoint-time selection, generative refinement, and consistency filtering.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Sparse 4DGS",
          "mono": "Dynamic Multi-View",
          "sub": "Observation gaps",
          "color": "slate",
          "desc": "Initial 4D Gaussian Splatting scene with under-constrained fast-motion regions."
        },
        {
          "tag": "Select",
          "title": "View-Time Score",
          "mono": "Sensitivity + Density",
          "sub": "Motion-aware",
          "color": "blue",
          "desc": "Actively locates spatiotemporal viewpoints with lowest observation density."
        },
        {
          "tag": "Refine",
          "title": "Diffusion + Filter",
          "mono": "Consistency Mask",
          "sub": "Artifact rejection",
          "color": "purple",
          "desc": "Enhances rendered views via diffusion and masks out regions conflicting with real frames."
        },
        {
          "tag": "Output",
          "title": "Complete 4DGS",
          "mono": "Verified Fine-Tune",
          "sub": "Sharp dynamics",
          "color": "emerald",
          "desc": "Updates 4D Gaussians solely on verified regions for clean novel-view dynamic rendering."
        }
      ],
      "priorParadigm": {
        "tag": "Heuristic Virtual-View 4DGS Patching",
        "limitations": "Dynamic **4D Gaussian Splatting** pipelines suffer severe floater blur and spatiotemporal holes whenever fast-moving scenes are captured from **sparse camera arrays**. Prior **generative refinement** baselines sample virtual viewpoints along hand-crafted or uniform trajectories and blindly distill diffusion outputs, wasting compute on well-observed regions while baking diffusion hallucinations into the 4D scene."
      },
      "achievedBreakthrough": {
        "tag": "Active Spatiotemporal Selection & Filtering",
        "mechanism": "FillGS replaces heuristic virtual camera placement with an **active viewpoint-time selection** score combining **rendering sensitivity** and **motion-aware observation density** to pinpoint the exact under-constrained moments and angles. After diffusion refinement, a **consistency filter** cross-checks generated views against real multi-view observations so only verified pixels update the 4D Gaussians.",
        "comparedGains": "Substantially reduces spatiotemporal artifacts and floater blur in rapidly moving dynamic scenes under **sparse camera coverage**, consistently outperforming heuristic virtual-view **4DGS refinement baselines** without introducing generative drift."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 3,
      "key": "lsrm",
      "field": "3d4d",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "LSRM",
      "title": "LSRM: High-Fidelity Object-Centric Reconstruction via Scaled Context Windows",
      "badge": "★ Honorable Mention",
      "badgeType": "hm",
      "authors": "Zhengqin Li, Cheng Zhang, Jakob Engel, Zhao Dong (Meta Reality Labs Research)",
      "arxivId": "2604.05182",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2604.05182v3/teaser.png",
        "https://arxiv.org/html/2604.05182v3/network.png",
        "https://arxiv.org/html/2604.05182v3/attn_vs_3daware.png",
        "https://arxiv.org/html/2604.05182v3/figures/time_token_dist.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2604.05182",
        "pdf": "https://arxiv.org/pdf/2604.05182",
        "html": "https://arxiv.org/html/2604.05182v1",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Fast single-pass 3D reconstruction models usually look blurry compared to slow per-object optimization; LSRM fixes this by massively expanding the transformer's 3D context window with geometry-guided sparse attention.",
      "breakthrough": "Introduces the Large Sparse Reconstruction Model (LSRM), scaling feed-forward 3D transformers to 20× more object tokens and >2× more image tokens via three co-designed mechanisms: a coarse-to-fine sparse residual pipeline, a 3D-aware spatial routing mechanism using explicit geometric distances for 2D-to-3D correspondence, and a block-aware All-gather-KV sequence-parallel strategy across GPUs.",
      "metrics": "Handles 20× more object tokens and >2× more image tokens than prior SOTA; achieves >2.4 dB higher PSNR and >40% lower LPIPS on novel-view synthesis, matching dense-view optimization in feed-forward inverse rendering.",
      "caption": "LSRM coarse-to-fine sparse transformer architecture with 3D-aware spatial routing and multi-GPU block-aware sequence parallelism.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Multi-View Tokens",
          "mono": ">2x Image Tokens",
          "sub": "Calibrated views",
          "color": "slate",
          "desc": "Encodes dense multi-view image patches for object-centric 3D reconstruction."
        },
        {
          "tag": "Route",
          "title": "3D Spatial Routing",
          "mono": "Explicit Geometry",
          "sub": "2D-3D matching",
          "color": "blue",
          "desc": "Routes attention via explicit 3D geometric distances instead of unconstrained dot products."
        },
        {
          "tag": "Scale",
          "title": "Sparse Residuals",
          "mono": "20x Object Tokens",
          "sub": "All-gather-KV",
          "color": "purple",
          "desc": "Predicts high-resolution sparse residuals balanced across GPUs with sequence parallelism."
        },
        {
          "tag": "Output",
          "title": "Relightable 3D",
          "mono": "+2.4 dB PSNR",
          "sub": "-40% LPIPS",
          "color": "emerald",
          "desc": "Produces optimization-grade geometry, texture, and BRDF maps in one feed-forward pass."
        }
      ],
      "priorParadigm": {
        "tag": "Small-Context Feed-Forward 3D Transformers",
        "limitations": "Existing **feed-forward 3D reconstruction transformers** (such as **LRM-family models**) suffer a sharp fidelity gap compared to slow per-object optimization, producing over-smoothed geometry and blurry textures. Scaling them up hits a **quadratic attention** and memory wall because unconstrained **all-to-all dot-product attention** cannot afford high-resolution image tokens and dense 3D object tokens simultaneously."
      },
      "achievedBreakthrough": {
        "tag": "3D-Routed Scaled Sparse Context",
        "mechanism": "LSRM breaks the context bottleneck by combining a **coarse-to-fine sparse residual pipeline** with **3D-aware spatial routing** that guides attention using explicit geometric distances for 2D-to-3D correspondence. A block-aware **All-gather-KV sequence-parallel** strategy distributes the expanded token context evenly across GPUs during training and inference.",
        "comparedGains": "Scales to 20× more **object tokens** and >2× more image tokens than prior SOTA feed-forward models, delivering >2.4 dB higher **PSNR** and >40% lower **LPIPS** on novel-view synthesis while matching dense-view per-scene optimization quality in a single feed-forward inverse-rendering pass."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 4,
      "key": "flow4r",
      "field": "3d4d",
      "track": [],
      "shortName": "Flow4R",
      "title": "Flow4R: Unifying 4D Reconstruction and Tracking with Scene Flow",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Shenhan Qian, Ganlin Zhang, Shangzhe Wu, Daniel Cremers (TU Munich, MCML, University of Cambridge)",
      "arxivId": "2602.14021",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2602.14021v2/teaser.png",
        "https://arxiv.org/html/2602.14021v2/pipeline.png",
        "https://arxiv.org/html/2602.14021v2/visual3d.png",
        "https://arxiv.org/html/2602.14021v2/visual2d.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2602.14021",
        "pdf": "https://arxiv.org/pdf/2602.14021",
        "html": "https://arxiv.org/html/2602.14021v1",
        "project": "https://shenhanqian.github.io/flow4r",
        "code": ""
      },
      "simpleConcept": "Instead of running separate pipelines for 3D reconstruction, camera pose, and moving-object tracking, Flow4R predicts pixel-aligned 3D points and camera-space scene flow together in one feed-forward ViT pass.",
      "breakthrough": "Unifies static multi-view geometry, camera ego-motion, and dynamic 3D object tracking around a single flow-centric representation. From a two-view input, a shared Vision Transformer jointly predicts 3D pointmaps, camera-space scene flow vectors, pose weights, and confidence maps—cleanly separating camera motion from object motion without bundle adjustment or separate pose heads.",
      "metrics": "Achieves state-of-the-art accuracy across dynamic 4D reconstruction and 3D point tracking benchmarks via joint static-and-dynamic training in a single optimization-free feedforward pass.",
      "caption": "Flow4R unified ViT predicting pixel-aligned 3D points, camera-space scene flow, and pose weights to decompose ego-motion and dynamic object trajectories.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Two-View Frames",
          "mono": "I_t, I_{t+1}",
          "sub": "Static or dynamic",
          "color": "slate",
          "desc": "Takes raw consecutive or paired RGB frames from a moving camera in dynamic scenes."
        },
        {
          "tag": "Backbone",
          "title": "Shared ViT",
          "mono": "Single Pass",
          "sub": "No bundle adjust",
          "color": "blue",
          "desc": "Processes cross-view tokens jointly to reason over 3D structure and motion simultaneously."
        },
        {
          "tag": "Decompose",
          "title": "Scene Flow + Weights",
          "mono": "3D + Flow + w",
          "sub": "Ego vs object",
          "color": "purple",
          "desc": "Uses learned pose weights to factor camera ego-motion cleanly from non-rigid object motion."
        },
        {
          "tag": "Output",
          "title": "Unified 4D Scene",
          "mono": "Points + Tracks",
          "sub": "Feed-forward 4D",
          "color": "emerald",
          "desc": "Directly yields metric-consistent 4D reconstruction, camera poses, and 3D trajectories."
        }
      ],
      "priorParadigm": {
        "tag": "Fragmented Multi-Stage 4D & Tracking",
        "limitations": "Reconstructing dynamic 4D scenes traditionally chains separate modules for monocular/multi-view depth, **camera pose estimation**, **bundle adjustment**, and **2D/3D point tracking**. Because static **ego-motion** and non-rigid object motion are solved in decoupled stages, errors compound across modules and per-scene optimization prevents fast feed-forward inference."
      },
      "achievedBreakthrough": {
        "tag": "Unified Camera-Space Scene Flow ViT",
        "mechanism": "Flow4R unifies static geometry, camera ego-motion, and dynamic 3D tracking inside a single shared **Vision Transformer** that takes paired RGB frames and jointly predicts pixel-aligned **3D pointmaps**, **camera-space scene flow vectors**, **pose weights**, and confidence maps. Learned pose weights cleanly factor rigid camera motion from moving-object trajectories without external pose heads or bundle adjustment.",
        "comparedGains": "Eliminates separate tracking heads and iterative **bundle adjustment**, achieving state-of-the-art accuracy across both **dynamic 4D reconstruction** and **3D point tracking** benchmarks in a single optimization-free feed-forward pass via joint static-and-dynamic training."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 5,
      "key": "genception",
      "field": "genvid",
      "track": [],
      "shortName": "GenCeption",
      "title": "Video Generation Models are General-Purpose Vision Learners",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Letian Wang, Chuhan Zhang, Rishabh Kabra, Jasper Uijlings, Steven Waslander, Andrew Zisserman, Joao Carreira, Kaiming He, et al. (Google DeepMind, UToronto, Oxford, MIT, UCL, Lund)",
      "arxivId": "2607.09024",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2607.09024v1/methodology.png",
        "https://arxiv.org/html/2607.09024v1/figure/results_combined.png",
        "https://arxiv.org/html/2607.09024v1/figure/teaser_06.png",
        "https://arxiv.org/html/2607.09024v1/architect3.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2607.09024",
        "pdf": "https://arxiv.org/pdf/2607.09024",
        "html": "https://arxiv.org/html/2607.09024v1",
        "project": "https://genception.github.io",
        "code": ""
      },
      "simpleConcept": "Large text-to-video generators already learn deep physics and 3D structure; GenCeption turns one into a fast, single-step generalist that solves depth, normals, pose, and segmentation via simple text prompts.",
      "breakthrough": "Demonstrates that large-scale text-to-video generative pre-training acts as vision's analogue to next-token prediction. GenCeption adapts a pre-trained Video Diffusion Transformer (WAN 2.1) into a single-step feed-forward perception model via Rectified Flow mechanics, sharing one set of weights steered by text instructions across dense and sparse vision tasks.",
      "metrics": "Matches or surpasses specialist leaders (Depth Anything 3, SAM 3, Sapiens, D4RT, VGGT-Omega) using 7× to 500× less training data; consistently outperforms V-JEPA and VideoMAE pre-training and generalizes zero-shot from synthetic humans to real animals and robots.",
      "caption": "GenCeption repurposing a pre-trained video Diffusion Transformer into a text-steered, single-step multi-task visual perception generalist.",
      "conceptDiagram": [
        {
          "tag": "Pretrain",
          "title": "Video DiT Prior",
          "mono": "WAN 2.1 Backbone",
          "sub": "Spatiotemporal world",
          "color": "slate",
          "desc": "Starts from a large-scale text-to-video diffusion backbone encoding 3D physics and semantics."
        },
        {
          "tag": "Steer",
          "title": "Text Task Prompt",
          "mono": "'output: depth'",
          "sub": "Shared weights",
          "color": "blue",
          "desc": "Conditions the unified backbone on natural-language task instructions for dense or sparse outputs."
        },
        {
          "tag": "Adapt",
          "title": "Rectified Flow",
          "mono": "1-Step Feed-Forward",
          "sub": "No slow denoising",
          "color": "purple",
          "desc": "Bypasses iterative diffusion sampling to map visual inputs directly to perception targets."
        },
        {
          "tag": "Output",
          "title": "Generalist Vision",
          "mono": "7x–500x Less Data",
          "sub": "Zero-shot OOD",
          "color": "emerald",
          "desc": "Outputs depth, normals, camera pose, 3D keypoints, and referring masks rivaling specialists."
        }
      ],
      "priorParadigm": {
        "tag": "Task-Specific & Discriminative Vision Pre-Training",
        "limitations": "Perception leaders like Depth Anything 3, SAM 3, and Sapiens rely on massive task-specific labeled datasets and bespoke **specialist decoders**, while **self-supervised video encoders** (such as **V-JEPA** and VideoMAE) still require heavy downstream adaptation and struggle with zero-shot out-of-distribution transfer. Meanwhile, earlier attempts to repurpose diffusion models for perception inherited slow **multi-step iterative denoising**."
      },
      "achievedBreakthrough": {
        "tag": "Single-Step Video-Pretrained Generalist",
        "mechanism": "GenCeption converts a pre-trained **text-to-video Diffusion Transformer** (**WAN 2.1**) into a unified, single-step feed-forward perception learner using **Rectified Flow** mechanics. One shared set of weights is steered by **natural-language task prompts** to predict depth, surface normals, camera pose, 3D keypoints, and referring masks without iterative denoising.",
        "comparedGains": "Matches or surpasses specialist leaders (**Depth Anything 3**, **SAM 3**, Sapiens, D4RT, VGGT-Omega) using 7× to 500× less training data, consistently outperforms **V-JEPA** and VideoMAE pre-training, and generalizes zero-shot from synthetic humans to real animals and robots."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 6,
      "key": "sharpmoe",
      "field": "genvid",
      "track": [],
      "shortName": "SharpMoE",
      "title": "Focusing on What Matters: Saliency-Harnessing Accurate Routing for Diffusion MoE",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Haoyou Deng, Keyu Yan, Chaojie Mao, Xiang Wang, Yu Liu, Changxin Gao, Nong Sang (HUST, Tongyi Lab / Alibaba Group)",
      "arxivId": "2606.26938",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2606.26938v1/main_result_vis.png",
        "https://arxiv.org/html/2606.26938v1/result_expert_sal.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2606.26938",
        "pdf": "https://arxiv.org/pdf/2606.26938",
        "html": "https://arxiv.org/html/2606.26938v1",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Mixture-of-Experts diffusion models waste compute because routers cannot tell what matters in noisy latents; SharpMoE guides routing using clean predicted previews from the previous step so experts focus on fine details.",
      "breakthrough": "Identifies noise-corrupted latent routing as the core bottleneck in Diffusion MoE transformers. SharpMoE introduces a plug-and-play post-training dual-router design that pairs the pretrained noisy-state router with a saliency router conditioned on clean latent predictions (x̂⁰), trained via recursive full-trajectory rollouts and a Laplacian saliency-aligned trajectory routing loss.",
      "metrics": "Acts as a drop-in post-training upgrade for pretrained Diffusion MoE backbones, significantly improving visual generation fidelity and expert compute utilization on salient image regions without increasing inference FLOPs.",
      "caption": "SharpMoE dual-router architecture leveraging clean latent predictions and trajectory-level saliency alignment across diffusion denoising steps.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Noisy & Clean Latent",
          "mono": "x_t + x̂⁰_{t-1}",
          "sub": "Step feedback",
          "color": "slate",
          "desc": "Combines the current noisy diffusion state with the clean latent preview from step t-1."
        },
        {
          "tag": "Route",
          "title": "Dual Saliency Router",
          "mono": "Pretrained + Saliency",
          "sub": "Noise-free cue",
          "color": "blue",
          "desc": "Uses clean semantic structure to accurately score token importance even at high noise."
        },
        {
          "tag": "Train",
          "title": "Trajectory Loss",
          "mono": "T-Step Rollout",
          "sub": "Laplacian budget",
          "color": "purple",
          "desc": "Aligns cumulative expert allocation across denoising steps with ground-truth visual saliency."
        },
        {
          "tag": "Output",
          "title": "Sharp MoE Gen",
          "mono": "Plug-and-Play",
          "sub": "Higher fidelity",
          "color": "emerald",
          "desc": "Concentrates expert capacity on fine textures and structures across pretrained DiT-MoEs."
        }
      ],
      "priorParadigm": {
        "tag": "Noise-Corrupted Token Routing in DiT-MoE",
        "limitations": "**Mixture-of-Experts Diffusion Transformers** route tokens directly from **noisy intermediate latents**, where high-frequency **Gaussian noise** obscures true object boundaries and semantic structure. As a result, **gating networks** misallocate expert capacity to uniform backgrounds instead of visually salient structures, capping generation fidelity."
      },
      "achievedBreakthrough": {
        "tag": "Clean-Latent Dual Saliency Routing",
        "mechanism": "SharpMoE adds a plug-and-play post-training **saliency router** conditioned on the **clean latent preview** (x̂⁰) predicted at the previous denoising step, running alongside the pretrained noisy-state router. **Recursive full-trajectory rollouts** supervised by a **Laplacian saliency-aligned routing loss** align cumulative expert compute with fine visual detail across the entire denoising schedule.",
        "comparedGains": "Serves as a drop-in post-training upgrade for pretrained **Diffusion MoE** backbones, measurably improving generation fidelity and concentrating **expert capacity** on salient textures and structures without increasing inference FLOPs."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 7,
      "key": "merit",
      "field": "vlm",
      "track": [
        "oral"
      ],
      "shortName": "MERIT",
      "title": "Keep It Simple: Multi-Key Episodic Memory Retrieval for Ultra-Long Video Understanding",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Yeeun Choi, Youngbeom Yoo, Joon-Young Lee, Hyolim Kang, Seon Joo Kim (Yonsei University, Adobe Research)",
      "arxivId": "2608.07663",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2608.07663v2/fig1_final.png",
        "https://arxiv.org/html/2608.07663v2/fig2_final.png",
        "https://arxiv.org/html/2608.07663v2/fig3_final.png",
        "https://arxiv.org/html/2608.07663v2/sup_fig1_final.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2608.07663",
        "pdf": "https://arxiv.org/pdf/2608.07663",
        "html": "https://arxiv.org/html/2608.07663v1",
        "project": "https://choi-yeeun.github.io/MERIT",
        "code": "https://github.com/choi-yeeun/MERIT"
      },
      "simpleConcept": "Instead of building complicated summaries or knowledge graphs over day-long videos before knowing the user's question, MERIT indexes simple 30-second clips with four search keys and expands context only around retrieved moments.",
      "breakthrough": "Challenges over-engineered build-time memory consolidation for ultra-long video MLLMs. MERIT maximizes retrieval recall by indexing fine-grained 30-second episodic clips with four complementary keys—Event/Action, Dialogue/Mention, Object, and Summary—and defers semantic composition to inference time via an agentic neighbor-filtering temporal expansion around retrieved anchors.",
      "metrics": "Achieves state-of-the-art accuracy across major hour-to-day long-video understanding benchmarks including EgoLifeQA, LVBench, and Video-MME (Long), while stripping away heavy build-time hierarchical graph construction.",
      "caption": "MERIT two-stage framework showing four-key episodic clip indexing and inference-time agentic neighbor filtering for ultra-long video QA.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Ultra-Long Video",
          "mono": "Hours to Days",
          "sub": "30-sec clips",
          "color": "slate",
          "desc": "Segments massive egocentric or continuous video streams into fine-grained episodic clips."
        },
        {
          "tag": "Index",
          "title": "4-Key Memory",
          "mono": "Event|Dialog|Obj|Sum",
          "sub": "High recall",
          "color": "blue",
          "desc": "Extracts four complementary dense-caption keys per clip without rigid global graphs."
        },
        {
          "tag": "Expand",
          "title": "Neighbor Filtering",
          "mono": "Key-Wise Max Sim",
          "sub": "On-demand scope",
          "color": "purple",
          "desc": "Retrieves top anchor clips and dynamically expands local temporal context for the query."
        },
        {
          "tag": "Output",
          "title": "Grounded QA",
          "mono": "SOTA EgoLife/LVBench",
          "sub": "Query-aligned",
          "color": "emerald",
          "desc": "Feeds compact, high-relevance video evidence to the MLLM for accurate long-horizon answers."
        }
      ],
      "priorParadigm": {
        "tag": "Build-Time Hierarchical Video Graphs",
        "limitations": "Ultra-long video **MLLMs** typically compress hour-to-day streams at build time into heavy **hierarchical summaries** or **static knowledge graphs** before the user's question is even known. This premature consolidation is expensive to construct and irreversibly discards fine-grained visual or dialogue details that later turn out to be essential for answering specific queries."
      },
      "achievedBreakthrough": {
        "tag": "4-Key Episodic Memory & Lazy Expansion",
        "mechanism": "MERIT strips away rigid global graphs in favor of indexing fine-grained **30-second episodic clips** under four complementary **dense-caption keys**—Event/Action, Dialogue/Mention, Object, and Summary—to maximize retrieval recall. Semantic composition is deferred to inference time, where an agentic **neighbor-filtering module** dynamically expands temporal context solely around top retrieved **anchor clips**.",
        "comparedGains": "Eliminates heavy build-time hierarchical graph construction while achieving state-of-the-art QA accuracy across hour-to-day long-video benchmarks including **EgoLifeQA**, **LVBench**, and **Video-MME (Long)**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 8,
      "key": "fevos",
      "field": "vlm",
      "track": [],
      "shortName": "FeVOS-R1",
      "title": "FeVOS: Foresight Expression Video Object Segmentation",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Kehan Lan, Kaining Ying, Henghui Ding (Fudan University)",
      "arxivId": "2606.25585",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2606.25585v1/teaser.png",
        "https://arxiv.org/html/2606.25585v1/examples_eccv.png",
        "https://arxiv.org/html/2606.25585v1/anno_ppl.png",
        "https://arxiv.org/html/2606.25585v1/method.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2606.25585",
        "pdf": "https://arxiv.org/pdf/2606.25585",
        "html": "https://arxiv.org/html/2606.25585v1",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Rather than segmenting an object being used right now, FeVOS asks a multimodal model to reason about what will happen next—such as highlighting the exact tool a chef is about to pick up—before the action occurs.",
      "breakthrough": "Introduces Foresight Expression Video Object Segmentation (FeVOS), a predictive spatio-temporal reasoning task and dataset (968 clips, 14,525 foresight expressions, 2,904 CoT annotations). Proposes FeVOS-R1, an MLLM trained via Chain-of-Thought SFT followed by IoU-rewarded Group Relative Policy Optimization (GRPO) to tightly align explicit predictive reasoning with SAM 2 pixel-level mask decoding.",
      "metrics": "Establishes state-of-the-art performance on the 14.5K-expression FeVOS benchmark while demonstrating strong zero-shot generalization to conventional Referring Video Object Segmentation (RVOS) benchmarks.",
      "caption": "FeVOS-R1 two-stage CoT-SFT and GRPO reinforcement learning pipeline coupling predictive multimodal reasoning with SAM 2 mask decoding.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Video + Foresight",
          "mono": "'What tool next?'",
          "sub": "Pre-decisive query",
          "color": "slate",
          "desc": "Receives observed video frames and a text query referring to an upcoming future event."
        },
        {
          "tag": "Reason",
          "title": "CoT-SFT MLLM",
          "mono": "Explicit Intent",
          "sub": "2,904 CoT traces",
          "color": "blue",
          "desc": "Articulates step-by-step causal cues explaining which object will be involved next."
        },
        {
          "tag": "Align",
          "title": "GRPO RL + SAM2",
          "mono": "IoU Reward",
          "sub": "Mask token",
          "color": "purple",
          "desc": "Optimizes reasoning policy via GRPO directly against pixel-level mask IoU accuracy."
        },
        {
          "tag": "Output",
          "title": "Foresight Mask",
          "mono": "Anticipatory VOS",
          "sub": "Zero-shot RVOS",
          "color": "emerald",
          "desc": "Segments the future-relevant target object in the current observed frames."
        }
      ],
      "priorParadigm": {
        "tag": "Reactive Present-Frame Referring VOS",
        "limitations": "Conventional **Referring Video Object Segmentation (RVOS)** models only segment objects actively performing an observed action in the present frames. When queried about an upcoming interaction before it happens, reactive **MLLMs** lack **causal anticipation** and fail to ground implicit predictive intent into accurate pixel-level masks."
      },
      "achievedBreakthrough": {
        "tag": "CoT-SFT + GRPO Foresight Segmentation",
        "mechanism": "FeVOS-R1 introduces the predictive **Foresight Expression VOS** task and dataset (968 clips, 14,525 foresight expressions, 2,904 CoT annotations), training an MLLM first with **Chain-of-Thought supervised fine-tuning** to articulate causal intent. It then applies IoU-rewarded **Group Relative Policy Optimization (GRPO)** to directly align explicit predictive reasoning tokens with **SAM 2** pixel-level mask decoding.",
        "comparedGains": "Establishes state-of-the-art accuracy on the 14.5K-expression **FeVOS** anticipatory segmentation benchmark while also demonstrating strong zero-shot transfer to conventional **Referring Video Object Segmentation (RVOS)** benchmarks."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 9,
      "key": "gtavla",
      "field": "embodied",
      "track": [],
      "shortName": "GTA-VLA",
      "title": "Guide, Think, Act: Interactive Embodied Reasoning in Vision-Language-Action Models",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Yiran Ling, Qing Lian, Jinghang Li, Qing Jiang, Tianming Zhang, Xiaoke Jiang, Chuanxiu Liu, Jie Liu, Lei Zhang (HIT, Futian Laboratory, IDEA)",
      "arxivId": "2605.13632",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2605.13632v3/framework.png",
        "https://arxiv.org/html/2605.13632v3/data_engine.png",
        "https://arxiv.org/html/2605.13632v3/fig3a.png",
        "https://arxiv.org/html/2605.13632v3/fig3_combined.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2605.13632",
        "pdf": "https://arxiv.org/pdf/2605.13632",
        "html": "https://arxiv.org/html/2605.13632v1",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Standard robot VLA models are black boxes that fail when scenes look unfamiliar; GTA-VLA lets a user click a point, draw a box, or trace a path mid-task to steer the robot's spatial reasoning and recover instantly.",
      "breakthrough": "Replaces rigid sense-to-act VLA mappings with spatially steerable embodied reasoning. GTA-VLA accepts optional visual spatial priors (affordance points, bounding boxes, or motion traces) upfront or mid-episode, fuses them into a unified spatial-visual Chain-of-Thought ('Think'), and pairs reasoning with a lightweight reactive action head ('Act') for fast closed-loop recovery.",
      "metrics": "Achieves 81.2% success rate on the in-domain SimplerEnv WidowX benchmark and delivers large recovery and task-success gains under out-of-domain shifts and spatial ambiguities from a single visual interaction.",
      "caption": "GTA-VLA interactive loop combining human spatial cues (points, boxes, traces) with spatial-visual Chain-of-Thought and a reactive robot action head.",
      "conceptDiagram": [
        {
          "tag": "Guide",
          "title": "Spatial Priors",
          "mono": "Point | Box | Trace",
          "sub": "Optional mid-task",
          "color": "slate",
          "desc": "Accepts human or safety-monitor visual cues to disambiguate targets or correct drift."
        },
        {
          "tag": "Think",
          "title": "Spatial-Visual CoT",
          "mono": "Grounded Plan",
          "sub": "VLM reasoning",
          "color": "blue",
          "desc": "Integrates external spatial guidance with internal scene understanding and subtask planning."
        },
        {
          "tag": "Act",
          "title": "Reactive Action Head",
          "mono": "Closed-Loop Ctrl",
          "sub": "Lightweight policy",
          "color": "purple",
          "desc": "Translates grounded reasoning tokens into smooth, low-latency continuous robot actions."
        },
        {
          "tag": "Output",
          "title": "Steerable Policy",
          "mono": "81.2% WidowX",
          "sub": "OOD recovery",
          "color": "emerald",
          "desc": "Executes robust manipulation with single-interaction recovery under distribution shift."
        }
      ],
      "priorParadigm": {
        "tag": "Unsteerable Black-Box Sense-to-Act VLAs",
        "limitations": "Standard **Vision-Language-Action policies** map raw observations and text instructions directly to **robot motor tokens** in an opaque **feed-forward loop**. When encountering cluttered layouts, spatial ambiguity, or out-of-distribution shifts, these policies cannot accept mid-episode human corrections and fail silently without structured recovery."
      },
      "achievedBreakthrough": {
        "tag": "Spatially Steerable CoT-VLA Control",
        "mechanism": "GTA-VLA accepts optional **visual spatial priors**—**affordance points**, bounding boxes, or motion traces—either upfront or mid-episode and fuses them into a unified **spatial-visual Chain-of-Thought** ('Think'). A lightweight **reactive action head** ('Act') then converts grounded reasoning tokens into low-latency continuous control for rapid closed-loop recovery.",
        "comparedGains": "Achieves an 81.2% task success rate on the in-domain **SimplerEnv WidowX** benchmark and delivers substantial recovery and success-rate gains under **out-of-distribution shifts** and spatial ambiguities from a single human visual interaction."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 10,
      "key": "real",
      "field": "embodied",
      "track": [],
      "shortName": "REAL",
      "title": "Exploratory, Communicative, and Deployable: Vision-Driven Embodied Agents for Open-World Mobile Manipulation",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Boyu Mi, Mengchen Ma, Yifei Yao, Xing Gao, Junting Chen, Yangzi Li, Zihou Zhu, Guohao Li, Zhenfei Yin, Tai Wang, Yao Mu, Jiangmiao Pang, Hanqing Wang",
      "arxivId": "2607.13653",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2607.13653v2/framework_comparison.png",
        "https://arxiv.org/html/2607.13653v2/real_world_deployment_trajectory.png",
        "https://arxiv.org/html/2607.13653v2/appendix/figures/scenes/training_scene_example_2.png",
        "https://arxiv.org/html/2607.13653v2/appendix/figures/scenes/object_placement_demo.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2607.13653",
        "pdf": "https://arxiv.org/pdf/2607.13653",
        "html": "https://arxiv.org/html/2607.13653v1",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Real-world robots face messy rooms and vague human instructions; REAL trains a vision-driven mobile manipulation agent that actively searches hidden spaces, asks clarifying questions, and deploys on physical dual-arm robots.",
      "breakthrough": "Introduces both the REAL embodied agent framework and REAL-Bench—a 241-task open-world mobile manipulation benchmark spanning active exploration, visual distraction, articulated manipulation, and interactive intent disambiguation. Built on an open 8B vision-language backbone (Qwen3-VL-8B), REAL unifies active search, user dialogue, and sim-to-real dual-arm execution.",
      "metrics": "Achieves 56.9% task success on REAL-Bench interactive exploration-and-communication splits using an 8B open VLM, outperforming leading proprietary zero-shot VLMs (53.8%) while transferring to real dual-arm mobile robots.",
      "caption": "REAL vision-driven mobile manipulation agent actively exploring cluttered rooms, querying users to resolve ambiguous intent, and executing dual-arm manipulation.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Vague Goal + RGB",
          "mono": "Open-World Scene",
          "sub": "241 REAL-Bench tasks",
          "color": "slate",
          "desc": "Receives underspecified user instructions and egocentric observations in cluttered rooms."
        },
        {
          "tag": "Explore",
          "title": "Active Search",
          "mono": "Articulated Nav",
          "sub": "Find hidden items",
          "color": "blue",
          "desc": "Navigates rooms and opens articulated containers to locate occluded target objects."
        },
        {
          "tag": "Clarify",
          "title": "User Dialogue",
          "mono": "Qwen3-VL-8B",
          "sub": "Intent disambig",
          "color": "purple",
          "desc": "Queries the user concisely when multiple plausible targets or goals remain ambiguous."
        },
        {
          "tag": "Deploy",
          "title": "Dual-Arm Action",
          "mono": "56.9% Interactive",
          "sub": "Sim-to-real ready",
          "color": "emerald",
          "desc": "Executes verified mobile manipulation skills directly on physical dual-arm hardware."
        }
      ],
      "priorParadigm": {
        "tag": "Passive Closed-World Single-Shot Manipulation",
        "limitations": "Prior **embodied manipulation systems** typically assume target objects are already visible and human instructions are fully specified, causing them to stall or guess blindly in messy open-world rooms. Many also rely on expensive **proprietary cloud VLMs** that lack tight **sim-to-real grounding** for articulated dual-arm mobile hardware."
      },
      "achievedBreakthrough": {
        "tag": "Active Exploratory & Communicative 8B Agent",
        "mechanism": "REAL unifies **active room exploration** (including opening articulated containers to locate hidden items), concise natural-language **clarifying dialogue** when user intent is ambiguous, and **dual-arm mobile execution** atop an open 8B vision-language backbone (**Qwen3-VL-8B**). Alongside the agent, **REAL-Bench** provides 241 open-world tasks evaluating exploration, visual distraction, articulated manipulation, and intent disambiguation.",
        "comparedGains": "Reaches 56.9% task success on **REAL-Bench** interactive exploration-and-communication splits with an open 8B VLM—surpassing leading **proprietary zero-shot VLMs** (53.8%)—while deploying reliably onto physical **dual-arm mobile robots**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 11,
      "key": "rtdetrv4",
      "field": "classic",
      "track": [],
      "shortName": "RT-DETRv4",
      "title": "RT-DETRv4: Painlessly Furthering Real-Time Object Detection with Vision Foundation Models",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Zijun Liao, Y. Zhao, X. Shan, et al. (Peking University, Tsinghua University)",
      "arxivId": "2510.25257",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2510.25257v2/overview.png",
        "https://arxiv.org/html/2510.25257v2/intuition.png",
        "https://arxiv.org/html/2510.25257v2/module_design.png",
        "https://arxiv.org/html/2510.25257v2/feature_map_comparison.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2510.25257",
        "pdf": "https://arxiv.org/pdf/2510.25257",
        "html": "https://arxiv.org/html/2510.25257v1",
        "project": "",
        "code": "https://github.com/RT-DETRs/RT-DETRv4"
      },
      "simpleConcept": "Lightweight real-time detectors miss rich semantics that huge Vision Foundation Models know; RT-DETRv4 distills DINOv3-level semantics into the detector only during training, boosting accuracy with zero extra inference latency.",
      "breakthrough": "Overcomes the semantic bottleneck of lightweight real-time DETR encoders without adding a single FLOP at deployment. Introduces a Deep Semantic Injector (DSI) that aligns the detector's highest-level hybrid encoder features with frozen Vision Foundation Models (e.g., DINOv3), stabilized by Gradient-guided Adaptive Modulation (GAM) to prevent negative transfer across mismatched architectures.",
      "metrics": "Sets new COCO real-time SOTA on NVIDIA T4 with zero runtime overhead: RT-DETRv4-S reaches 49.8 AP at 273 FPS, -M reaches 53.7 AP at 169 FPS, -L reaches 55.4 AP at 124 FPS, and -X reaches 57.0 AP at 78 FPS.",
      "caption": "RT-DETRv4 training-only distillation framework pairing Deep Semantic Injection (DSI) and Gradient-guided Adaptive Modulation (GAM) over a real-time hybrid encoder.",
      "conceptDiagram": [
        {
          "tag": "Teacher",
          "title": "Frozen VFM",
          "mono": "DINOv3 Semantics",
          "sub": "Training only",
          "color": "slate",
          "desc": "Extracts dense high-level semantic representations from a large Vision Foundation Model."
        },
        {
          "tag": "Inject",
          "title": "Deep Semantic Inj.",
          "mono": "DSI -> F5 Layer",
          "sub": "Lightweight proj",
          "color": "blue",
          "desc": "Aligns the student hybrid encoder's deepest feature map with rich VFM semantics."
        },
        {
          "tag": "Balance",
          "title": "Gradient Mod.",
          "mono": "GAM Norm Ratio",
          "sub": "No neg transfer",
          "color": "purple",
          "desc": "Dynamically scales distillation strength using gradient norm ratios for stable training."
        },
        {
          "tag": "Deploy",
          "title": "Zero-Cost DETR",
          "mono": "57.0 AP @ 78 FPS",
          "sub": "49.8 AP @ 273 FPS",
          "color": "emerald",
          "desc": "Discards teacher and projector at inference for pure real-time COCO SOTA performance."
        }
      ],
      "priorParadigm": {
        "tag": "Semantically Bottlenecked Lightweight DETRs",
        "limitations": "Real-time **DETR detectors** rely on compact **hybrid encoders** to hit strict edge latency budgets, which limits their high-level semantic understanding compared to massive **Vision Foundation Models**. Directly plugging a VFM backbone into the detector destroys real-time FPS, while naive **feature distillation** across mismatched architectures triggers gradient conflicts and negative transfer."
      },
      "achievedBreakthrough": {
        "tag": "Zero-Overhead Training-Only VFM Distillation",
        "mechanism": "RT-DETRv4 introduces a **Deep Semantic Injector (DSI)** that aligns the lightweight **hybrid encoder**'s deepest feature layer with frozen **Vision Foundation Models** (such as DINOv3) strictly during training. **Gradient-guided Adaptive Modulation (GAM)** dynamically balances distillation strength via **gradient norm ratios** to prevent negative transfer, and both teacher and projector are discarded at deployment.",
        "comparedGains": "Adds zero inference FLOPs or latency while setting new **COCO** real-time SOTA on **NVIDIA T4**: RT-DETRv4-S hits 49.8 AP at 273 FPS, -M hits 53.7 AP at 169 FPS, -L hits 55.4 AP at 124 FPS, and -X hits 57.0 AP at 78 FPS."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 12,
      "key": "segfs",
      "field": "classic",
      "track": [],
      "shortName": "SegFS",
      "title": "Segmenting, Fast and Slow: Real-Time Open-Vocabulary Video Instance Segmentation with Dual-Path Processing",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Luca Barsellotti, Martin Sundermeyer, Mattia Segu, Nikita Araslanov, Muhammad Ferjad Naeem, Marcella Cornia, Yongqin Xian, Maxim Berman (UNIMORE, Google, TU Munich)",
      "arxivId": "2607.00124",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2607.00124v1/fast_slow_overview_optimized_v3.png",
        "https://arxiv.org/html/2607.00124v1/Fig6.png",
        "https://arxiv.org/html/2607.00124v1/qualitative_grid_00210_chunk000.png",
        "https://arxiv.org/html/2607.00124v1/qualitative_grid_00257_chunk003.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2607.00124",
        "pdf": "https://arxiv.org/pdf/2607.00124",
        "html": "https://arxiv.org/html/2607.00124v1",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Open-vocabulary video segmentation is normally far too slow for phones; SegFS splits the job into a slow semantic path on sparse keyframes and a blazing-fast propagation path on every intermediate frame.",
      "breakthrough": "Introduces a dual-path fast-slow architecture for real-time Open-Vocabulary Video Instance Segmentation (OV-VIS). Heavy open-vocabulary vision-language object representations are computed only on sparse keyframes ('Slow'), then projected into a lightweight feature-space conditioning branch ('Fast') that rapidly propagates instance masks across intermediate frames on mobile-class hardware.",
      "metrics": "Fast branch delivers up to 14× lower latency than prior mobile-oriented architectures (such as MOBIUS) at 480×480 resolution and mobile edge targets (e.g., Galaxy S25 Ultra) while maintaining competitive base and novel Mask AP.",
      "caption": "SegFS dual-path architecture coupling sparse open-vocabulary keyframe encoding with rapid feature-space mask propagation across intermediate frames.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Video + Text Vocab",
          "mono": "480x480 Stream",
          "sub": "Open-vocabulary",
          "color": "slate",
          "desc": "Takes live video streams and arbitrary open-vocabulary category text queries."
        },
        {
          "tag": "Slow",
          "title": "Keyframe Semantics",
          "mono": "Sparse VLM Path",
          "sub": "Rich object IDs",
          "color": "blue",
          "desc": "Computes high-level open-vocabulary object embeddings only on sparse keyframes."
        },
        {
          "tag": "Fast",
          "title": "Feature-Space Prop",
          "mono": "Lightweight Branch",
          "sub": "Every frame",
          "color": "purple",
          "desc": "Projects slow semantic queries into a fast temporal aggregator for intermediate frames."
        },
        {
          "tag": "Output",
          "title": "Edge OV-VIS",
          "mono": "Up to 14x Faster",
          "sub": "Mobile real-time",
          "color": "emerald",
          "desc": "Outputs temporally consistent open-vocabulary instance masks at edge frame rates."
        }
      ],
      "priorParadigm": {
        "tag": "Heavy Per-Frame Open-Vocabulary Video Seg",
        "limitations": "**Open-Vocabulary Video Instance Segmentation (OV-VIS)** pipelines typically run heavyweight **vision-language encoders** on every video frame to match arbitrary text categories. Even mobile-oriented OV-VIS baselines like **MOBIUS** remain far too slow for real-time on-device smartphone execution due to redundant per-frame semantic computation."
      },
      "achievedBreakthrough": {
        "tag": "Dual-Path Fast-Slow Edge OV-VIS",
        "mechanism": "SegFS decouples semantic recognition from frame-rate tracking: a **'Slow' branch** computes rich **open-vocabulary vision-language object embeddings** only on sparse keyframes, then projects them into a lightweight **'Fast' feature-space conditioning branch**. The fast branch propagates temporally consistent **instance masks** across every intermediate frame at edge speeds.",
        "comparedGains": "Delivers up to 14× lower fast-branch latency than prior mobile-oriented architectures (such as **MOBIUS**) at 480×480 resolution on mobile edge targets (e.g., **Galaxy S25 Ultra**) while maintaining competitive base and novel-category **Mask AP**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 13,
      "key": "poppy",
      "field": "medical",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "Poppy",
      "title": "Poppy: Polarization-based Plug-and-Play Guidance for Enhancing Monocular Normal Estimation",
      "badge": "★ Honorable Mention",
      "badgeType": "hm",
      "authors": "Irene Kim, Sai Tanmay Reddy Chakkera, Alexandros Graikos, Dimitris Samaras, Akshat Dave (Stony Brook University)",
      "arxivId": "2603.27891",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2603.27891v1/teaser.png",
        "https://arxiv.org/html/2603.27891v1/radiance_decomposition.png",
        "https://arxiv.org/html/2603.27891v1/pipeline_rabbit.png",
        "https://arxiv.org/html/2603.27891v1/motivations.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2603.27891",
        "pdf": "https://arxiv.org/pdf/2603.27891",
        "html": "https://arxiv.org/html/2603.27891v1",
        "project": "https://irnkim.github.io/poppy/",
        "code": "https://github.com/irnkim/poppy"
      },
      "simpleConcept": "RGB surface normal models struggle on shiny, dark, or textureless objects; Poppy plugs a single polarized camera snapshot into any frozen normal estimator at test time to snap surface orientations to true physical geometry.",
      "breakthrough": "Introduces a training-free, plug-and-play computational imaging framework compatible with any frozen RGB monocular normal estimator (diffusion, flow, or feed-forward). Using a single-shot four-angle polarization capture (0°, 45°, 90°, 135°), Poppy optimizes per-pixel input/output offsets and a reflectance decomposition through a differentiable polarization rendering layer that enforces physical consistency.",
      "metrics": "Reduces mean angular error by 23–26% on synthetic benchmarks and 6–16% on real-world polarization datasets across multiple frozen RGB normal backbones without any model retraining.",
      "caption": "Poppy test-time optimization loop coupling any frozen monocular RGB normal estimator with a differentiable polarization rendering layer.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Single-Shot Polar",
          "mono": "0°|45°|90°|135°",
          "sub": "RGB + Stokes",
          "color": "slate",
          "desc": "Captures one polarization camera snapshot encoding albedo-independent orientation cues."
        },
        {
          "tag": "Backbone",
          "title": "Frozen RGB Model",
          "mono": "Any Normal Net",
          "sub": "Zero retraining",
          "color": "blue",
          "desc": "Runs any off-the-shelf diffusion, flow, or feed-forward monocular normal estimator."
        },
        {
          "tag": "Physics",
          "title": "Diff. Polar Render",
          "mono": "Reflectance + Δn",
          "sub": "Test-time opt",
          "color": "purple",
          "desc": "Optimizes per-pixel offsets and reflectance decomposition against observed polarization."
        },
        {
          "tag": "Output",
          "title": "Refined Normals",
          "mono": "-26% Synth / -16% Real",
          "sub": "Shiny & dark",
          "color": "emerald",
          "desc": "Recovers crisp physical surface geometry on reflective, dark, and textureless surfaces."
        }
      ],
      "priorParadigm": {
        "tag": "RGB-Only Monocular Normal Estimation",
        "limitations": "Off-the-shelf **RGB monocular normal estimators**—whether diffusion, flow, or feed-forward—rely purely on **appearance cues** and routinely fail on specular, dark, or textureless surfaces. Prior **polarization-based normal networks** required dedicated sensor-specific training datasets and locked users into a single retrained backbone."
      },
      "achievedBreakthrough": {
        "tag": "Training-Free Polarization Plug-and-Play Guidance",
        "mechanism": "Poppy pairs any frozen RGB normal estimator with a single-shot **four-angle polarization snapshot** (0°, 45°, 90°, 135°) that encodes albedo-independent **surface orientation physics**. At test time, it optimizes per-pixel input/output offsets and a **reflectance decomposition** through a **differentiable polarization rendering layer** to enforce physical consistency without touching model weights.",
        "comparedGains": "Requires zero model retraining and cuts **mean angular error** by 23–26% on synthetic benchmarks and 6–16% on real-world **polarization datasets** across multiple frozen diffusion, flow, and feed-forward RGB normal backbones."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 14,
      "key": "echo",
      "field": "medical",
      "track": [],
      "shortName": "ECHO",
      "title": "ECHO: Efficient Chest X-ray Report Generation with One-step Block Diffusion",
      "badge": "ECCV 2026",
      "badgeType": "main",
      "authors": "Lifeng Chen, Tianqi You, Hao Liu, Zhimin Bao, Jile Jiao, Xiao Han, Zhicai Ou, Tao Sun, Xiaofeng Mou, Xiaojie Jin, Yi Xu (BJTU, DUT, AIRC / Midea Group)",
      "arxivId": "2604.09450",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2604.09450v2/teaser.png",
        "https://arxiv.org/html/2604.09450v2/pipeline.png",
        "https://arxiv.org/html/2604.09450v2/rad_eos.png",
        "https://arxiv.org/html/2604.09450v2/kv_cache.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2604.09450",
        "pdf": "https://arxiv.org/pdf/2604.09450",
        "html": "https://arxiv.org/html/2604.09450v1",
        "project": "https://echo-midea-airc.github.io/",
        "code": ""
      },
      "simpleConcept": "Autoregressive medical VLMs write radiology reports slowly one word at a time, while naive parallel diffusion breaks grammar; ECHO distills teacher diffusion trajectories so whole text blocks decode coherently in a single step.",
      "breakthrough": "Solves the mean-field token independence bias that degrades one-step text diffusion in clinical report generation. Introduces Direct Conditional Distillation (DCD), which constructs unfactorized supervision targets from on-policy teacher diffusion trajectories to preserve inter-token dependencies, alongside Response-Asymmetric Diffusion (RAD) to eliminate redundant compute over long chest X-ray vision token sequences during AR-to-diffusion conversion.",
      "metrics": "Achieves up to an 8× inference speedup over sequential autoregressive medical VLMs while boosting clinical accuracy metrics by +64.33% RaTEScore and +60.58% SemScore over baseline AR models on public chest X-ray benchmarks.",
      "caption": "ECHO one-step block diffusion framework illustrating Direct Conditional Distillation (DCD) and Response-Asymmetric Diffusion (RAD) for fast radiology report generation.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Chest X-Ray + RAD",
          "mono": "Asymmetric Vision",
          "sub": "Low training cost",
          "color": "slate",
          "desc": "Encodes high-resolution chest radiographs while skipping redundant vision-token diffusion."
        },
        {
          "tag": "Distill",
          "title": "Direct Cond. Distill",
          "mono": "DCD On-Policy",
          "sub": "No mean-field bias",
          "color": "blue",
          "desc": "Supervises student with unfactorized teacher trajectories to preserve clinical coherence."
        },
        {
          "tag": "Decode",
          "title": "1-Step Block Diff",
          "mono": "Parallel Blocks",
          "sub": "Single iteration",
          "color": "purple",
          "desc": "Generates multi-token clinical report blocks in a single forward denoising step."
        },
        {
          "tag": "Output",
          "title": "Fast Clinical Report",
          "mono": "8x Faster | +64% RaTE",
          "sub": "Real-time clinical",
          "color": "emerald",
          "desc": "Produces accurate, coherent chest X-ray reports at real-time clinical throughput."
        }
      ],
      "priorParadigm": {
        "tag": "Slow Autoregressive & Naive Parallel Decoding",
        "limitations": "**Autoregressive medical VLMs** generate multi-sentence radiology reports one token at a time, creating severe clinical latency bottlenecks over long high-resolution **chest X-ray vision token sequences**. Conversely, naive one-step **parallel text diffusion** suffers from **mean-field token independence bias** that breaks grammar and drops critical clinical findings."
      },
      "achievedBreakthrough": {
        "tag": "One-Step Block Diffusion with DCD & RAD",
        "mechanism": "ECHO eliminates **mean-field independence bias** via **Direct Conditional Distillation (DCD)**, supervising the one-step student with **unfactorized targets** drawn from on-policy teacher diffusion trajectories to preserve inter-token clinical coherence. **Response-Asymmetric Diffusion (RAD)** further removes redundant diffusion compute over chest X-ray vision tokens during AR-to-diffusion conversion.",
        "comparedGains": "Delivers up to an 8× inference speedup over sequential **autoregressive medical VLMs** while simultaneously boosting clinical accuracy by +64.33% **RaTEScore** and +60.58% **SemScore** over baseline AR models on public chest X-ray benchmarks."
      },
      "hasOriginalFigure": true
    }
  ]
};
