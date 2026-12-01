window.CONFERENCES = window.CONFERENCES || {};
window.CONFERENCES["cvpr2026"] = {
  "id": "cvpr2026",
  "shortTitle": "CVPR 2026",
  "fullTitle": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2026)",
  "badgeText": "CVPR 2026 • DENVER, COLORADO • JUNE 3–7, 2026",
  "year": "2026",
  "mainSubject": {
    "headline": "From Static 2D Perception to Unified 4D Geometry & Physical World Models",
    "summary": "CVPR 2026 marked a structural transition away from **cascaded 2D perception pipelines** toward **single-pass 4D geometry transformers**, **native sparse 3D representations**, **multimodal spatial reasoning**, and **closed-loop physical world models**.",
    "tags": [
      "Feed-Forward 4D Geometry",
      "Native Sparse 3D Latents",
      "Spatial VLMs",
      "Closed-Loop World Models"
    ]
  },
  "kpis": [
    {
      "label": "Submissions",
      "value": "16,092",
      "sub": "+24% vs. CVPR 2025",
      "accent": "emerald"
    },
    {
      "label": "Accepted Papers",
      "value": "4,089",
      "sub": "~25.4% accept · +42.5% vol.",
      "accent": "secondary"
    },
    {
      "label": "Registrants",
      "value": "12,200",
      "sub": "84 countries · 1,717 Findings",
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
    "title": "Structural Shift at CVPR 2026",
    "paragraphs": [
      "CVPR 2026 marked a decisive structural transition away from isolated, static 2D recognition tasks toward <strong style=\"color: var(--text-primary);\">unified feed-forward 4D geometry</strong>, <strong style=\"color: var(--text-primary);\">multimodal spatial reasoning</strong>, and <strong style=\"color: var(--text-primary);\">closed-loop physical world models</strong>. Rather than cascading separate depth, pose, tracking, and rendering modules, leading works consolidated perception and synthesis into single-pass transformers, native sparse 3D latents, and test-time-trained memory blocks.",
      "<strong style=\"color: var(--text-primary);\">The Awards Signal:</strong> The Awards Committee consistently rewarded architectural unification and representation breakthroughs—<strong style=\"color: var(--text-primary);\">D4RT</strong> (Best Paper: single query-based 4D transformer), <strong style=\"color: var(--text-primary);\">O-Voxel / TRELLIS.2</strong> (Best Student Paper: native sparse 3D latents for arbitrary topology and PBR), <strong style=\"color: var(--text-primary);\">SAM 3D</strong> &amp; <strong style=\"color: var(--text-primary);\">NitroGen</strong> (Best Paper Honorable Mentions), and <strong style=\"color: var(--text-primary);\">ChordEdit</strong> (Best Student Paper Honorable Mention: one-step low-energy transport)."
    ],
    "trendTitle": "Highlight Share Shift (2025 → 2026)",
    "trendUnit": "% of Highlights",
    "trendBars": [
      {
        "label": "Vision-Language & Multimodal LLMs",
        "deltaText": "4.9% → 10.6% (+5.7 pp)",
        "prevWidth": 41,
        "currWidth": 88,
        "color": "blue"
      },
      {
        "label": "Video Generation & World Models",
        "deltaText": "3.8% → 8.8% (+5.0 pp · ~2.3×)",
        "prevWidth": 32,
        "currWidth": 73,
        "color": "purple"
      },
      {
        "label": "Classic Detection, Seg & Tracking",
        "deltaText": "3.8% → 1.2% (−2.6 pp)",
        "prevWidth": 32,
        "currWidth": 10,
        "color": "rose"
      },
      {
        "label": "Traditional Depth & Static Geometry",
        "deltaText": "2.5% → 1.2% (−1.3 pp)",
        "prevWidth": 21,
        "currWidth": 10,
        "color": "amber"
      }
    ],
    "trendFootnote": "Gray bar: CVPR 2025 · Colored bar: CVPR 2026. Embodied AI / VLA gained main-track prominence while low-level vision contracted in relative share."
  },
  "highlights": [
    {
      "paperKey": "d4rt",
      "award": "★ Best Paper Award",
      "title": "D4RT — Unified Query-Based 4D Transformer",
      "oneLiner": "Unifies **dynamic 4D tracking**, **depth**, **point clouds**, and >200 FPS **camera pose** via a single encoder and **independent parallel space-time queries**."
    },
    {
      "paperKey": "ovoxel",
      "award": "★ Best Student Paper",
      "title": "O-Voxel / TRELLIS.2 — Native Sparse 3D Latents",
      "oneLiner": "Breaks the **watertight mesh** bottleneck with **field-free sparse O-Voxels** encoding arbitrary **open topology** and **PBR materials**."
    },
    {
      "paperKey": "sam3d",
      "award": "Best Paper Honorable Mention",
      "title": "SAM 3D — Composable Single-Image 3D Lifting",
      "oneLiner": "Lifts masked objects from single cluttered photos into **3D meshes** and **3DGS assets** with **camera-space layout**."
    },
    {
      "paperKey": "nitrogen",
      "award": "Best Paper Honorable Mention",
      "title": "NitroGen — Open Generalist Gaming Policy",
      "oneLiner": "Mines 40,000 hours of **gameplay overlays** across 1,000+ games to train a 500M **pixel-to-gamepad Flow DiT** foundation agent."
    },
    {
      "paperKey": "chordedit",
      "award": "Oral / Honorable Mention",
      "title": "ChordEdit — One-Step Low-Energy Editing",
      "oneLiner": "Derives a time-weighted **Chord Control Field** enabling training-free, drift-free **1-NFE image editing** on **SD-Turbo**."
    }
  ],
  "takeaways": [
    {
      "num": "01",
      "color": "blue",
      "title": "Unification Supersedes Multi-Stage Pipelines",
      "desc": "Single **feed-forward transformers** with flexible **query** or **test-time-training interfaces** (**D4RT**, **tttLRM**, **KV-Tracker**) replace brittle cascades of separate depth, pose, and tracking networks."
    },
    {
      "num": "02",
      "color": "emerald",
      "title": "Native Representations & First-Principles Theory Drive Speed",
      "desc": "Gains in 3D and video generation stem from compact **topology-agnostic latents** (**O-Voxel**), returning diffusion objectives to direct **clean-data prediction** (**Back to Basics**), and **few-step/one-step transport & caching** (**ChordEdit**, **TMD**, **ARCache**)."
    },
    {
      "num": "03",
      "color": "amber",
      "title": "Vision-Language Is the Default Interface—Extending Into 3D/4D & Action",
      "desc": "**VLMs** have consolidated perception into language-grounded interfaces and are pushing into **hierarchical 3D/4D spatial reasoning** (**HiSpatial**, **4D-RGPT**) and deliberative **Vision-Language-Action control** (**SparseWorld-TC**, **HybridDriveVLA**, **AT-VLA**)."
    },
    {
      "num": "04",
      "color": "rose",
      "title": "The \"Perspective Gap\", Reliability & Evaluation Are the New Bottlenecks",
      "desc": "Scaling 3D/embodied world models is increasingly constrained by **3D data scarcity** rather than compute alone; meanwhile, training-free **statistical/Bayesian adaptation** (**R²-Seg**, **B³-Seg**) and auditable reasoning benchmarks define practical deployment reliability."
    }
  ],
  "fieldSummaries": {
    "3d4d": "From **fragmented multi-model 4D pipelines**, **quadratic O(L²) multi-view attention**, and **pose-supervised pretraining** → to **single-pass query transformers**, **linear-time test-time training**, **single-image 3D lifting**, and **self-supervised 3DGS spatial pretraining**.",
    "3dgen": "From **watertight signed-distance fields** and **iso-surface extraction** that collapse thin shells and ignore materials → to **field-free sparse structured latents (O-Voxels)** generating arbitrary **open/non-manifold topology** with **PBR materials** in seconds.",
    "genvid": "From **latent-VAE noise-prediction diffusion** and **50-step iterative denoising** → to **raw-pixel x-prediction transformers**, **one-step optimal-transport editing**, **decoupled few-step video distillation**, and **history-cached autoregressive generation**.",
    "vlm": "From **2D-centric vision-language models** blind to metric depth, 3D perspective, and dynamic motion → to **RGB-XYZ hierarchical spatial VLMs** and **distilled 4D region-level video reasoners**.",
    "embodied": "From **per-game policies**, **dense BEV occupancy grids**, **open-loop driving**, and **touch-blind VLA manipulation** → to **generalist gaming policies**, **sparse/4D physics-grounded world models**, **CoT/ToT driving VLAs**, and **closed-loop tactile feedback**.",
    "classic": "From **offline SfM/SLAM optimization**, **camera-dependent per-scene 3DGS segmentation**, and **paired-data highlight removal** → to **KV-cache real-time pose tracking**, **analytic Bayesian camera-free 3DGS segmentation**, and **synthetic specular supervision**.",
    "medical": "From **OOD tumor segmenters** requiring hospital-specific retraining and **collimated gamma detectors** → to **anatomical-reasoning + statistical-rejection pipelines** and **mirror-encoded SPAD computational 3D event imaging**."
  },
  "papers": [
    {
      "id": 1,
      "key": "d4rt",
      "field": "3d4d",
      "track": [
        "awards"
      ],
      "shortName": "D4RT",
      "title": "Efficiently Reconstructing Dynamic Scenes One D4RT at a Time",
      "badge": "★ Best Paper",
      "badgeType": "award",
      "authors": "Chuhan Zhang, Guillaume Le Moing, Skanda Koppula, Ignacio Rocco, ..., Andrew Zisserman, Junlin Zhang, Mehdi S. M. Sajjadi (Google DeepMind, UCL, Oxford)",
      "arxivId": "2512.08924v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.08924v2/teaser_v8.png",
        "https://arxiv.org/html/2512.08924v2/imgs/darts/orange_down.png",
        "https://arxiv.org/html/2512.08924v2/imgs/darts/blue_down.png",
        "https://arxiv.org/html/2512.08924v2/imgs/darts/pink_down.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.08924",
        "pdf": "https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Efficiently_Reconstructing_Dynamic_Scenes_One_D4RT_at_a_Time_CVPR_2026_paper.pdf",
        "html": "https://arxiv.org/html/2512.08924v1",
        "project": "https://d4rt-paper.github.io/",
        "code": ""
      },
      "simpleConcept": "Encodes an entire video once into a shared 4D scene memory, then answers any pixel-and-time query in parallel—producing 3D point tracks, depth maps, point clouds, and camera pose from one model.",
      "breakthrough": "Unifies dynamic 4D reconstruction, 3D point tracking, depth estimation, and camera pose/intrinsics into a single feed-forward encoder E(V)→F paired with an independent query decoder D(q, F)→ℝ³ that executes queries in parallel with zero inter-query self-attention.",
      "metrics": ">200 FPS pose estimation on A100 (9× faster than VGGT, 100× faster than MegaSaM); 18–300× higher 3D tracking throughput.",
      "caption": "Fig. 2 (x2) / Fig. 1 (x1): D4RT encodes a video into a latent Global Scene Representation F via interleaved local/global self-attention; a lightweight query decoder maps independent queries q = (u, v, t_src, t_tgt, t_cam) plus local patch embeddings to 3D point positions P ∈ R^3, unifying point clouds, 3D tracking, depth, and camera pose.",
      "schematicSvg": "<div class=\"flex flex-wrap items-center justify-between gap-2 mb-3\">\n                <span class=\"text-xs font-mono-tech font-semibold\" style=\"color: var(--text-secondary);\">Interactive 4-Mode Query Selector — Vary q = (u, v, t_src, t_tgt, t_cam)</span>\n                <div class=\"d4rt-modes flex flex-wrap gap-1.5\">\n                  <button class=\"pill-btn active px-2.5 py-1 rounded-md text-[11px] font-medium\" data-mode=\"tracks\">(a) 3D Point Track</button>\n                  <button class=\"pill-btn px-2.5 py-1 rounded-md text-[11px] font-medium\" data-mode=\"depth\">(b) Depth Map</button>\n                  <button class=\"pill-btn px-2.5 py-1 rounded-md text-[11px] font-medium\" data-mode=\"cloud\">(c) Point Cloud</button>\n                  <button class=\"pill-btn px-2.5 py-1 rounded-md text-[11px] font-medium\" data-mode=\"pose\">(d) Camera Pose</button>\n                </div>\n              </div>\n              <svg viewBox=\"0 0 860 270\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[320px]\">\n                <g class=\"svg-node\" data-title=\"Input Video V ∈ ℝ^(T×H×W×3)\" data-desc=\"Monocular dynamic RGB video sequence encoded once in a single forward pass.\">\n                  <rect x=\"14\" y=\"28\" width=\"120\" height=\"74\" rx=\"8\" class=\"box-slate\"/>\n                  <text x=\"74\" y=\"54\" text-anchor=\"middle\" class=\"svg-title\">Input Video V</text>\n                  <text x=\"74\" y=\"72\" text-anchor=\"middle\" class=\"svg-mono\">∈ ℝ^(T×H×W×3)</text>\n                  <text x=\"74\" y=\"88\" text-anchor=\"middle\" class=\"svg-sub\">Dynamic RGB</text>\n                </g>\n                <line x1=\"134\" y1=\"65\" x2=\"170\" y2=\"65\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n                <g class=\"svg-node\" data-title=\"ViT Scene Encoder E\" data-desc=\"Interleaved local/global self-attention encodes video V once into Global Scene Representation F.\">\n                  <rect x=\"172\" y=\"28\" width=\"130\" height=\"74\" rx=\"8\" class=\"box-blue\"/>\n                  <text x=\"237\" y=\"52\" text-anchor=\"middle\" class=\"svg-title\">ViT Encoder E</text>\n                  <text x=\"237\" y=\"70\" text-anchor=\"middle\" class=\"svg-sub\">Local/Global Attn</text>\n                  <text x=\"237\" y=\"86\" text-anchor=\"middle\" class=\"svg-mono\">Runs Once</text>\n                </g>\n                <line x1=\"302\" y1=\"65\" x2=\"338\" y2=\"65\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n                <g class=\"svg-node\" data-title=\"Global Scene Representation F\" data-desc=\"Frozen latent 4D scene representation shared across all independent downstream space-time queries.\">\n                  <rect x=\"340\" y=\"28\" width=\"146\" height=\"74\" rx=\"8\" class=\"box-purple\"/>\n                  <text x=\"413\" y=\"52\" text-anchor=\"middle\" class=\"svg-title\">Global Scene Rep F</text>\n                  <text x=\"413\" y=\"70\" text-anchor=\"middle\" class=\"svg-mono\">∈ ℝ^(N×C)</text>\n                  <text x=\"413\" y=\"86\" text-anchor=\"middle\" class=\"svg-sub\">Frozen Context</text>\n                </g>\n                <path d=\"M 486 65 L 526 65 L 526 122 L 546 122\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n                <g class=\"svg-node\" data-title=\"4D Space-Time Query q\" data-desc=\"Specifies pixel (u,v), source frame t_src, target frame t_tgt, and reference camera t_cam plus local RGB patch embedding.\">\n                  <rect x=\"172\" y=\"150\" width=\"314\" height=\"94\" rx=\"8\" class=\"box-amber\"/>\n                  <text x=\"329\" y=\"174\" text-anchor=\"middle\" class=\"svg-title\">Query q = (u, v, t_src, t_tgt, t_cam)</text>\n                  <text x=\"329\" y=\"192\" text-anchor=\"middle\" class=\"svg-sub\">+ Local RGB Patch Embedding</text>\n                  <text id=\"d4rtEq\" x=\"329\" y=\"216\" text-anchor=\"middle\" class=\"svg-mono-accent\">Fix (u,v,t_src), sweep t_tgt = t_cam ∈ {1..T}</text>\n                  <text id=\"d4rtSub\" x=\"329\" y=\"232\" text-anchor=\"middle\" class=\"svg-mono\">Independent parallel batching</text>\n                </g>\n                <path d=\"M 486 197 L 526 197 L 526 154 L 546 154\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n                <g class=\"svg-node\" data-title=\"Lightweight Cross-Attention Decoder D(q, F)\" data-desc=\"Decodes each query independently via cross-attention against F with zero inter-query attention (>200 FPS).\">\n                  <rect x=\"548\" y=\"90\" width=\"150\" height=\"94\" rx=\"8\" class=\"box-emerald\"/>\n                  <text x=\"623\" y=\"118\" text-anchor=\"middle\" class=\"svg-title\">Decoder D(q, F)</text>\n                  <text x=\"623\" y=\"138\" text-anchor=\"middle\" class=\"svg-sub\">Independent Cross-Attn</text>\n                  <text x=\"623\" y=\"158\" text-anchor=\"middle\" class=\"svg-mono\">O(1) / query</text>\n                </g>\n                <line x1=\"698\" y1=\"137\" x2=\"728\" y2=\"137\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n                <g class=\"svg-node\" data-title=\"3D Point Output P = (px, py, pz) ∈ ℝ³\" data-desc=\"3D coordinates in camera frame t_cam yielding tracks, depth, global clouds, or camera pose via Umeyama SVD.\">\n                  <rect x=\"730\" y=\"82\" width=\"116\" height=\"110\" rx=\"8\" class=\"box-rose\"/>\n                  <text x=\"788\" y=\"108\" text-anchor=\"middle\" class=\"svg-title\">3D Point P</text>\n                  <text x=\"788\" y=\"126\" text-anchor=\"middle\" class=\"svg-mono\">(px, py, pz)</text>\n                  <line x1=\"742\" y1=\"140\" x2=\"834\" y2=\"140\" stroke=\"var(--accent-rose-border)\"/>\n                  <text id=\"d4rtOutTitle\" x=\"788\" y=\"160\" text-anchor=\"middle\" class=\"svg-title\" style=\"font-size:11px;\">3D Point Tracks</text>\n                  <text id=\"d4rtOutEq\" x=\"788\" y=\"178\" text-anchor=\"middle\" class=\"svg-mono\" style=\"font-size:9.5px;\">Trajectories over T</text>\n                </g>\n              </svg>",
      "priorParadigm": {
        "tag": "Fragmented Multi-Model & Slow 4D Optimization",
        "limitations": "Previous dynamic 4D reconstruction methods either stitched together separate task-specific models (**depth estimators**, **2D/3D point trackers**, and **SfM/SLAM pose solvers**) or relied on slow **per-scene test-time optimization** such as **MegaSaM**. Even recent feed-forward multi-view transformers like **VGGT** coupled all output tokens through heavy **joint attention** and could not natively answer arbitrary cross-time 3D tracking, depth, and camera-pose queries from a single pass."
      },
      "achievedBreakthrough": {
        "tag": "Unified Single-Pass 4D Query Transformer",
        "mechanism": "D4RT encodes an entire video once into a shared **Global Scene Representation F** via **interleaved local/global attention**, then decodes arbitrary **spacetime queries** q = (u, v, t_src, t_tgt, t_cam) independently in parallel with zero inter-query self-attention. Because every geometric task reduces to evaluating **3D point coordinates** from the same scene memory, one feed-forward model unifies dynamic point clouds, 3D point tracking, depth maps, and camera pose/intrinsics.",
        "comparedGains": "Achieves >200 FPS **camera pose estimation** on an A100—9× faster than **VGGT** and 100× faster than **MegaSaM**—while delivering 18–300× higher **3D point-tracking** throughput in a single unified model."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 2,
      "key": "sam3d",
      "field": "3d4d",
      "track": [
        "awards"
      ],
      "shortName": "SAM 3D",
      "title": "SAM 3D: 3Dfy Anything in Images",
      "badge": "Best Paper Honorable Mention",
      "badgeType": "hm",
      "authors": "Meta AI Research",
      "arxivId": "2511.16624v2",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.16624v2/figures/fig_teaser.jpg",
        "https://arxiv.org/html/2511.16624v2/figures/sam3d_model.png",
        "https://arxiv.org/html/2511.16624v2/figures/sam3d_trainingdata_full.jpg",
        "https://arxiv.org/html/2511.16624v2/figures/sam3d_paradigm_new.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.16624",
        "pdf": "https://arxiv.org/pdf/2511.16624",
        "html": "https://arxiv.org/html/2511.16624v2",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Extends Segment Anything into 3D: give it a single photo and an object mask, and a two-stage flow model predicts the object’s 3D shape, texture, and exact placement in the scene.",
      "breakthrough": "Extends the Segment Anything paradigm to single-image composable 3D lifting using a two-stage Flow Matching pipeline (1.2B Geometry + Layout p(O,R,t,s|I,M) and 600M Sparse Latent Texture/Refinement p(S,T|I,M,O)) with dual Mesh and 3DGS decoders.",
      "metrics": "≥5:1 win rate in human preference evaluations on real-world objects/scenes; introduces SA-3DAO benchmark.",
      "caption": "Fig. 1 (x1) / Architecture (x2–x4): SAM 3D lifts a single RGB image and object mask (I, M) into a composable 3D scene by predicting per-object geometry (S), texture (T), and camera-space layout (R, t, s) via a two-stage Geometry + Texture & Refinement pipeline trained with an iterative Model-in-the-Loop (MITL) data engine.",
      "schematicSvg": "<svg viewBox=\"0 0 860 245\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[300px]\">\n              <g class=\"svg-node\" data-title=\"Input RGB Image I + Mask M\" data-desc=\"Single cluttered RGB image paired with an object mask M.\">\n                <rect x=\"14\" y=\"72\" width=\"110\" height=\"86\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"69\" y=\"106\" text-anchor=\"middle\" class=\"svg-title\">RGB Image I</text>\n                <text x=\"69\" y=\"124\" text-anchor=\"middle\" class=\"svg-title\">+ Mask M</text>\n                <text x=\"69\" y=\"144\" text-anchor=\"middle\" class=\"svg-mono\">Single View</text>\n              </g>\n              <line x1=\"124\" y1=\"115\" x2=\"152\" y2=\"115\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"DINOv2 4-Stream Conditioning\" data-desc=\"Extracts Cropped RGB/Mask and Full Image RGB/Mask tokens for local detail and global scene context.\">\n                <rect x=\"154\" y=\"56\" width=\"132\" height=\"118\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"220\" y=\"82\" text-anchor=\"middle\" class=\"svg-title\">DINOv2 Encoder</text>\n                <text x=\"220\" y=\"104\" text-anchor=\"middle\" class=\"svg-sub\">Crop RGB + Mask</text>\n                <text x=\"220\" y=\"122\" text-anchor=\"middle\" class=\"svg-sub\">Full RGB + Mask</text>\n                <text x=\"220\" y=\"148\" text-anchor=\"middle\" class=\"svg-mono\">4 Token Streams</text>\n              </g>\n              <line x1=\"286\" y1=\"115\" x2=\"314\" y2=\"115\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"Stage 1: Geometry + Layout Model\" data-desc=\"1.2B MoT Flow Matching predicting coarse 64³ shape O and camera-space layout (R, t, s).\">\n                <rect x=\"316\" y=\"46\" width=\"158\" height=\"138\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"395\" y=\"72\" text-anchor=\"middle\" class=\"svg-title\">Stage 1: Geometry</text>\n                <text x=\"395\" y=\"92\" text-anchor=\"middle\" class=\"svg-mono-accent\">p(O, R, t, s | I, M)</text>\n                <text x=\"395\" y=\"116\" text-anchor=\"middle\" class=\"svg-sub\">64³ Coarse Shape O</text>\n                <text x=\"395\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">Layout: 6D R, t, s</text>\n                <text x=\"395\" y=\"162\" text-anchor=\"middle\" class=\"svg-mono\">MITL Data Engine</text>\n              </g>\n              <line x1=\"474\" y1=\"115\" x2=\"502\" y2=\"115\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"Stage 2: Texture & Refinement\" data-desc=\"600M Sparse Latent Flow Matching predicting high-res geometry S and texture T over active voxels.\">\n                <rect x=\"504\" y=\"56\" width=\"154\" height=\"118\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"581\" y=\"82\" text-anchor=\"middle\" class=\"svg-title\">Stage 2: Refine</text>\n                <text x=\"581\" y=\"104\" text-anchor=\"middle\" class=\"svg-mono-accent\">p(S, T | I, M, O)</text>\n                <text x=\"581\" y=\"128\" text-anchor=\"middle\" class=\"svg-sub\">Sparse Latent Flow</text>\n                <text x=\"581\" y=\"150\" text-anchor=\"middle\" class=\"svg-mono\">Fine S + Texture T</text>\n              </g>\n              <path d=\"M 658 94 L 692 94 L 692 68 L 712 68\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <path d=\"M 658 136 L 692 136 L 692 162 L 712 162\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Mesh VAE Decoder\" data-desc=\"Decodes shared sparse latent into a textured 3D mesh positioned by (R, t, s).\">\n                <rect x=\"714\" y=\"34\" width=\"132\" height=\"68\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"780\" y=\"64\" text-anchor=\"middle\" class=\"svg-title\">Textured Mesh</text>\n                <text x=\"780\" y=\"84\" text-anchor=\"middle\" class=\"svg-mono\">Shared-Latent VAE</text>\n              </g>\n              <g class=\"svg-node\" data-title=\"3DGS VAE Decoder\" data-desc=\"Decodes the same sparse latent into composable 3D Gaussian Splats.\">\n                <rect x=\"714\" y=\"128\" width=\"132\" height=\"68\" rx=\"8\" class=\"box-rose\"/>\n                <text x=\"780\" y=\"158\" text-anchor=\"middle\" class=\"svg-title\">3D Gaussians</text>\n                <text x=\"780\" y=\"178\" text-anchor=\"middle\" class=\"svg-mono\">Composable Scene</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Isolated Synthetic-Trained 3D Object Lifting",
        "limitations": "Prior single-image 3D reconstruction methods (such as **Zero-1-to-3**, **LRM**, and **TripoSR**) were trained predominantly on clean, isolated synthetic assets like **Objaverse** and assumed unoccluded foregrounds. On cluttered real-world photos, they struggled with heavy occlusion, failed to recover true **camera-space 3D layout** (rotation, translation, scale), and could not compose multiple segmented objects coherently into the same scene."
      },
      "achievedBreakthrough": {
        "tag": "Composable Mask-Prompted 3D Scene Lifting",
        "mechanism": "SAM 3D extends the Segment Anything paradigm to 3D via a two-stage **Flow Matching** pipeline: a 1.2B **Geometry + Layout model** predicts coarse occupancy and **camera-space pose (R, t, s)** from an image and object mask, followed by a 600M **Sparse Latent Texture/Refinement model** with dual **Mesh** and **3DGS decoders**. An iterative **Model-in-the-Loop (MITL) data engine** scales training beyond synthetic catalogs to real-world occluded scenes.",
        "comparedGains": "Wins ≥5:1 in human preference evaluations over prior **single-image 3D lifting** baselines on real-world objects and scenes, and establishes the **SA-3DAO** benchmark for real-world **3D object/layout recovery**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 3,
      "key": "tttlrm",
      "field": "3d4d",
      "track": [],
      "shortName": "tttLRM",
      "title": "tttLRM: Test-Time Training for Long Context and Autoregressive 3D Reconstruction",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Chen Wang, Hao Tan, Wang Yifan, Zhiqin Chen, Yuheng Liu, Kalyan Sunkavalli, Sai Bi, Lingjie Liu, Yiwei Hu (UPenn, Adobe Research, UCI)",
      "arxivId": "2602.20160v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2602.20160v2/pipeline.png",
        "https://arxiv.org/html/2602.20160v2/sp.png",
        "https://arxiv.org/html/2602.20160v2/results-scene.png",
        "https://arxiv.org/html/2602.20160v2/object1024-new.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2602.20160",
        "pdf": "https://arxiv.org/pdf/2602.20160",
        "html": "https://arxiv.org/html/2602.20160v1",
        "project": "https://cwchenwang.github.io/tttLRM/",
        "code": ""
      },
      "simpleConcept": "Replaces quadratic multi-view attention with fast-weight Test-Time Training blocks that compress up to 1M tokens of camera views into a fixed 3D memory in linear time for streaming 3DGS.",
      "breakthrough": "Replaces quadratic O(L²) multi-view attention with 24 Large Chunk Test-Time Training (LaCT) blocks that update fast weights W online in O(L) linear complexity, enabling streaming autoregressive 3DGS reconstruction.",
      "metrics": "Linear complexity in context length (chunks up to 1M tokens); supports streaming autoregressive 3DGS refinement on Objaverse, GSO, DL3DV-10K.",
      "caption": "Pipeline (x2 / x1): Posed input images are patchified into tokens and passed through 24 Large Chunk Test-Time Training (LaCT) blocks that compress multi-view observations into fast weights W ← W − η∇L_MSE(f_W(k), v) in O(L) linear complexity; virtual query tokens read out W into explicit 3D Gaussian Splats (3DGS).",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"Streaming Posed Multi-View Images\" data-desc=\"Arbitrary-length multi-view image stream tokenized into 8×8 spatial patches.\">\n                <rect x=\"16\" y=\"62\" width=\"152\" height=\"96\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"92\" y=\"94\" text-anchor=\"middle\" class=\"svg-title\">Posed View Stream</text>\n                <text x=\"92\" y=\"114\" text-anchor=\"middle\" class=\"svg-mono\">8×8 Patch Tokens</text>\n                <text x=\"92\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">Up to 1M tokens</text>\n              </g>\n              <line x1=\"168\" y1=\"110\" x2=\"206\" y2=\"110\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"24 Large Chunk TTT (LaCT) Blocks\" data-desc=\"Updates fast weights W ← W − η∇L_MSE(f_W(k), v) in O(L) linear complexity, compressing views into a fixed-size 3D latent memory.\">\n                <rect x=\"208\" y=\"42\" width=\"268\" height=\"136\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"342\" y=\"70\" text-anchor=\"middle\" class=\"svg-title\">24 LaCT Test-Time Training Blocks</text>\n                <text x=\"342\" y=\"96\" text-anchor=\"middle\" class=\"svg-mono-accent\">W ← W − η∇L_MSE(f_W(k), v)</text>\n                <text x=\"342\" y=\"122\" text-anchor=\"middle\" class=\"svg-sub\">Online Fast-Weight Compression</text>\n                <text x=\"342\" y=\"148\" text-anchor=\"middle\" class=\"svg-mono\">O(L) Linear Context Complexity</text>\n              </g>\n              <line x1=\"476\" y1=\"110\" x2=\"514\" y2=\"110\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Virtual Query Token Readout\" data-desc=\"Reads out the compressed fast-weight 3D state W without revisiting raw historical image tokens.\">\n                <rect x=\"516\" y=\"62\" width=\"150\" height=\"96\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"591\" y=\"94\" text-anchor=\"middle\" class=\"svg-title\">Virtual Queries</text>\n                <text x=\"591\" y=\"116\" text-anchor=\"middle\" class=\"svg-mono\">Readout f_W(q)</text>\n                <text x=\"591\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">Autoregressive</text>\n              </g>\n              <line x1=\"666\" y1=\"110\" x2=\"700\" y2=\"110\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Explicit 3DGS Output\" data-desc=\"Decodes explicit 3D Gaussian Splats for high-resolution novel-view rendering.\">\n                <rect x=\"702\" y=\"62\" width=\"142\" height=\"96\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"773\" y=\"98\" text-anchor=\"middle\" class=\"svg-title\">Explicit 3DGS</text>\n                <text x=\"773\" y=\"120\" text-anchor=\"middle\" class=\"svg-sub\">Streaming 3D</text>\n                <text x=\"773\" y=\"138\" text-anchor=\"middle\" class=\"svg-mono\">Refinement</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Quadratic O(L²) Multi-View Attention LRMs",
        "limitations": "**Large Reconstruction Models (LRMs)** and feed-forward multi-view transformers rely on **global self-attention** across all input image tokens, which incurs **O(L²) memory and compute complexity**. As a result, they hit a hard context-length wall beyond a handful of input views and cannot incrementally ingest streaming camera observations without reprocessing the entire view history."
      },
      "achievedBreakthrough": {
        "tag": "Linear-Time Test-Time Training 3D Memory",
        "mechanism": "tttLRM replaces quadratic multi-view self-attention with 24 **Large Chunk Test-Time Training (LaCT)** blocks that compress multi-view patch tokens online into fixed-size **fast weights W** via gradient updates in **O(L) linear time**. **Virtual query tokens** then read out this compressed fast-weight 3D memory directly into explicit **3D Gaussian Splats (3DGS)**, naturally supporting autoregressive streaming updates.",
        "comparedGains": "Reduces multi-view reconstruction complexity from **O(L²)** to **O(L)**, scaling to context chunks of up to 1M tokens and enabling streaming autoregressive **3DGS refinement** across **Objaverse**, **GSO**, and **DL3DV-10K**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 4,
      "key": "erayzer",
      "field": "3d4d",
      "track": [],
      "shortName": "E-RayZer",
      "title": "E-RayZer: Self-supervised 3D Reconstruction as Spatial Visual Pre-training",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Qitao Zhao et al.",
      "arxivId": "2512.10950v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.10950v2/erayzer_model.png",
        "https://arxiv.org/html/2512.10950v2/erayzer_curriculum.png",
        "https://arxiv.org/html/2512.10950v2/main_comparison_v0.1.png",
        "https://arxiv.org/html/2512.10950v2/supp_vis_feature.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.10950",
        "pdf": "https://arxiv.org/pdf/2512.10950",
        "html": "https://arxiv.org/html/2512.10950v1",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Learns 3D-aware visual features from unlabeled multi-view photos alone—predicting 3D Gaussians and camera poses self-supervised purely by re-rendering target views.",
      "breakthrough": "Enforces an explicit 3D geometric inductive bias during self-supervised pretraining by predicting explicit 3D Gaussians and self-predicted target cameras from unlabeled multi-view splits, supervised solely by differentiable photometric rendering loss.",
      "metrics": "Outperforms DINOv3, CroCo v2, VideoMAE V2, and RayZer on downstream 3D geometric tasks.",
      "caption": "Overview (x2 / x1): E-RayZer learns genuinely 3D-aware visual representations directly from unlabeled multi-view images via self-supervised 3D reconstruction without 3D ground truth or pose labels.",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"Unlabeled Multi-View Split\" data-desc=\"Splits unlabeled images into Reference Views (I_ref) and Target Views (I_tgt) with zero 3D ground truth or pose labels.\">\n                <rect x=\"16\" y=\"62\" width=\"156\" height=\"96\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"94\" y=\"92\" text-anchor=\"middle\" class=\"svg-title\">Unlabeled Views</text>\n                <text x=\"94\" y=\"114\" text-anchor=\"middle\" class=\"svg-mono\">I_ref  |  I_tgt</text>\n                <text x=\"94\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">Zero 3D / Pose Labels</text>\n              </g>\n              <line x1=\"172\" y1=\"110\" x2=\"212\" y2=\"110\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"Feed-Forward 3DGS + Pose Predictor\" data-desc=\"Predicts explicit 3D Gaussian primitives from I_ref and self-predicts target camera extrinsics for I_tgt.\">\n                <rect x=\"214\" y=\"52\" width=\"218\" height=\"116\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"323\" y=\"84\" text-anchor=\"middle\" class=\"svg-title\">Self-Supervised 3D Encoder</text>\n                <text x=\"323\" y=\"108\" text-anchor=\"middle\" class=\"svg-sub\">Explicit 3D Gaussians (from I_ref)</text>\n                <text x=\"323\" y=\"128\" text-anchor=\"middle\" class=\"svg-sub\">Self-Predicted Target Cams</text>\n                <text x=\"323\" y=\"150\" text-anchor=\"middle\" class=\"svg-mono\">Explicit 3D Inductive Bias</text>\n              </g>\n              <line x1=\"432\" y1=\"110\" x2=\"472\" y2=\"110\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Differentiable 3DGS Rasterizer\" data-desc=\"Renders predicted 3DGS from self-predicted target cameras to compute photometric loss against I_tgt.\">\n                <rect x=\"474\" y=\"52\" width=\"206\" height=\"116\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"577\" y=\"84\" text-anchor=\"middle\" class=\"svg-title\">3DGS Rasterizer</text>\n                <text x=\"577\" y=\"110\" text-anchor=\"middle\" class=\"svg-mono-accent\">L_photo(Render, I_tgt)</text>\n                <text x=\"577\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">Pure Photometric Signal</text>\n              </g>\n              <line x1=\"680\" y1=\"110\" x2=\"714\" y2=\"110\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Spatial Visual Pretrained Backbone\" data-desc=\"Outperforms DINOv3, CroCo v2, VideoMAE V2, and RayZer on downstream 3D geometric benchmarks.\">\n                <rect x=\"716\" y=\"62\" width=\"130\" height=\"96\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"781\" y=\"96\" text-anchor=\"middle\" class=\"svg-title\">3D-Aware Rep</text>\n                <text x=\"781\" y=\"118\" text-anchor=\"middle\" class=\"svg-sub\">&gt; DINOv3 / CroCo</text>\n                <text x=\"781\" y=\"136\" text-anchor=\"middle\" class=\"svg-mono\">Spatial Pretrain</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "2D-Biased or Pose-Supervised Visual Pretraining",
        "limitations": "Dominant visual foundation models like **DINOv3**, **CroCo v2**, and **VideoMAE V2** pretrain with **2D self-distillation** or **masked patch prediction**, leaving their features weak on metric 3D geometry and cross-view correspondence. Meanwhile, 3D-aware pretraining methods typically demanded ground-truth **camera poses**, **depth maps**, or **multi-view calibration** that cannot scale to raw unlabeled image collections."
      },
      "achievedBreakthrough": {
        "tag": "Self-Supervised 3DGS Geometric Pretraining",
        "mechanism": "E-RayZer embeds an explicit **3D geometric inductive bias** directly into self-supervised pretraining by predicting explicit **3D Gaussians** and **relative target camera poses** from unlabeled multi-view image splits. The entire representation is supervised solely by **differentiable photometric re-rendering** of held-out views—requiring zero 3D ground truth or pose annotations.",
        "comparedGains": "Outperforms **DINOv3**, **CroCo v2**, **VideoMAE V2**, and **RayZer** across downstream **3D geometric estimation** and **multi-view understanding** tasks while training purely from unlabeled multi-view photos."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 5,
      "key": "ovoxel",
      "field": "3dgen",
      "track": [
        "awards"
      ],
      "shortName": "O-Voxel / TRELLIS.2",
      "title": "Native and Compact Structured Latents for 3D Generation",
      "badge": "★ Best Student Paper",
      "badgeType": "award",
      "authors": "Microsoft Research",
      "arxivId": "2512.14692v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.14692v1/overview_v5.png",
        "https://arxiv.org/html/2512.14692v1/representation.png",
        "https://arxiv.org/html/2512.14692v1/scvae_v3.png",
        "https://arxiv.org/html/2512.14692v1/results_v4.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.14692",
        "pdf": "https://arxiv.org/pdf/2512.14692",
        "html": "https://arxiv.org/html/2512.14692v1",
        "project": "",
        "code": "https://github.com/microsoft/TRELLIS.2"
      },
      "simpleConcept": "Replaces rigid watertight 3D signed-distance fields with sparse field-free O-Voxels that natively represent open cloth, hollow interiors, and full PBR materials for fast 3D generation.",
      "breakthrough": "Solves the watertight iso-surface bottleneck via field-free sparse O-Voxels combining Flexible Dual Grids (arbitrary/non-manifold topology) and full PBR material channels, compressed 16× by SC-VAE for a 4B Flow DiT.",
      "metrics": "512³ in ~3s, 1024³ in ~17s, 1536³ in ~60s on H100; Mesh→O-Voxel <10s CPU, O-Voxel→Mesh <100ms CUDA.",
      "caption": "Fig. 2 (x2) / Fig. 1 (x1): Field-free sparse O-Voxel representation f = {(f_i^shape, f_i^mat, p_i)} encodes open surfaces, non-manifold geometry, enclosed interiors, and PBR attributes (Base Color, Roughness, Metallic, Opacity), compressed by a 16× Sparse Compression VAE and generated by a 4B Flow DiT.",
      "schematicSvg": "<svg viewBox=\"0 0 860 250\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[300px]\">\n              <g class=\"svg-node\" data-title=\"Arbitrary Textured Mesh\" data-desc=\"Open surfaces, non-manifold edges, and enclosed interiors without watertight SDF constraints.\">\n                <rect x=\"14\" y=\"52\" width=\"136\" height=\"146\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"82\" y=\"82\" text-anchor=\"middle\" class=\"svg-title\">Arbitrary Mesh</text>\n                <text x=\"82\" y=\"108\" text-anchor=\"middle\" class=\"svg-sub\">• Open Cloth</text>\n                <text x=\"82\" y=\"128\" text-anchor=\"middle\" class=\"svg-sub\">• Non-Manifold</text>\n                <text x=\"82\" y=\"148\" text-anchor=\"middle\" class=\"svg-sub\">• Enclosed Interior</text>\n                <text x=\"82\" y=\"176\" text-anchor=\"middle\" class=\"svg-mono\">&lt;100ms CUDA</text>\n              </g>\n              <line x1=\"150\" y1=\"125\" x2=\"196\" y2=\"125\" class=\"svg-arrow-blue\" marker-start=\"url(#arr-blue)\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Field-Free Sparse O-Voxel\" data-desc=\"f = {(f_i^shape, f_i^mat, p_i)} combining Flexible Dual Grids geometry with Base Color, Roughness, Metallic, and Opacity PBR channels.\">\n                <rect x=\"198\" y=\"34\" width=\"212\" height=\"182\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"304\" y=\"60\" text-anchor=\"middle\" class=\"svg-title\">O-Voxel Sparse Grid</text>\n                <text x=\"304\" y=\"78\" text-anchor=\"middle\" class=\"svg-mono\">{(f_i^shape, f_i^mat, p_i)}</text>\n                <rect x=\"214\" y=\"92\" width=\"180\" height=\"48\" rx=\"6\" class=\"box-blue\"/>\n                <text x=\"304\" y=\"112\" text-anchor=\"middle\" class=\"svg-title\" style=\"font-size:11px;\">f_i^shape: Dual Grids</text>\n                <text x=\"304\" y=\"128\" text-anchor=\"middle\" class=\"svg-sub\">Sharp edges, any topology</text>\n                <rect x=\"214\" y=\"148\" width=\"180\" height=\"52\" rx=\"6\" class=\"box-amber\"/>\n                <text x=\"304\" y=\"168\" text-anchor=\"middle\" class=\"svg-title\" style=\"font-size:11px;\">f_i^mat: PBR Channels</text>\n                <text x=\"304\" y=\"186\" text-anchor=\"middle\" class=\"svg-sub\">Albedo • Metal • Rough • α</text>\n              </g>\n              <line x1=\"410\" y1=\"125\" x2=\"444\" y2=\"125\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"16× Sparse Compression VAE\" data-desc=\"Compresses sparse O-Voxels by 16× into compact structured latent tokens.\">\n                <rect x=\"446\" y=\"66\" width=\"136\" height=\"118\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"514\" y=\"98\" text-anchor=\"middle\" class=\"svg-title\">SC-VAE (3D)</text>\n                <text x=\"514\" y=\"120\" text-anchor=\"middle\" class=\"svg-mono-accent\">16× Spatial</text>\n                <text x=\"514\" y=\"140\" text-anchor=\"middle\" class=\"svg-sub\">Compression</text>\n              </g>\n              <line x1=\"582\" y1=\"125\" x2=\"614\" y2=\"125\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"4B Flow Matching DiT\" data-desc=\"Generates 512³ in ~3s, 1024³ in ~17s, and 1536³ in ~60s on H100.\">\n                <rect x=\"616\" y=\"66\" width=\"118\" height=\"118\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"675\" y=\"96\" text-anchor=\"middle\" class=\"svg-title\">4B Flow DiT</text>\n                <text x=\"675\" y=\"118\" text-anchor=\"middle\" class=\"svg-mono\">512³: ~3s</text>\n                <text x=\"675\" y=\"136\" text-anchor=\"middle\" class=\"svg-mono\">1024³: ~17s</text>\n                <text x=\"675\" y=\"154\" text-anchor=\"middle\" class=\"svg-mono\">1536³: ~60s</text>\n              </g>\n              <line x1=\"734\" y1=\"125\" x2=\"762\" y2=\"125\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"PBR-Ready GLB Asset\" data-desc=\"Direct production export with full PBR materials.\">\n                <rect x=\"764\" y=\"80\" width=\"84\" height=\"90\" rx=\"8\" class=\"box-rose\"/>\n                <text x=\"806\" y=\"118\" text-anchor=\"middle\" class=\"svg-title\">PBR GLB</text>\n                <text x=\"806\" y=\"138\" text-anchor=\"middle\" class=\"svg-sub\">3D Asset</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Watertight Iso-Surface & Texture-Decoupled 3D Gen",
        "limitations": "Previous 3D generative models relied on **watertight signed-distance fields (SDFs)** or **occupancy grids** extracted via **Marching Cubes/Tetrahedra**, which mathematically cannot represent open cloth, thin single-sided shells, hollow interiors, or non-manifold topology. They also decoupled geometry from appearance—requiring slow **multi-view baking** or post-hoc **UV texturing** that lacked physically based rendering (PBR) channels."
      },
      "achievedBreakthrough": {
        "tag": "Field-Free Sparse O-Voxel + PBR Latent DiT",
        "mechanism": "TRELLIS.2 introduces **field-free sparse O-Voxels** built on **Flexible Dual Grids** that encode arbitrary open, hollow, and non-manifold surfaces jointly with **PBR material channels** (Base Color, Roughness, Metallic, Opacity). A 16× **Sparse Compression VAE (SC-VAE)** packs these structured latents for a 4B **Flow DiT**, enabling direct end-to-end generation without iso-surface extraction bottlenecks.",
        "comparedGains": "Generates textured **PBR 3D assets** in ~3s at 512³, ~17s at 1024³, and ~60s at 1536³ on an H100, with <10s CPU **Mesh→O-Voxel conversion** and <100ms CUDA **O-Voxel→Mesh decoding**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 6,
      "key": "chordedit",
      "field": "genvid",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "ChordEdit",
      "title": "ChordEdit: One-Step Low-Energy Transport for Image Editing",
      "badge": "Oral / Honorable Mention",
      "badgeType": "hm",
      "authors": "Liangsi Lu, Xuhang Chen, Minzhe Guo, Shichu Li, Jingchao Wang, Yang Shi (GDUT, Huizhou Univ., SZU, PKU)",
      "arxivId": "2602.19083v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2602.19083v2/naive_show.png",
        "https://arxiv.org/html/2602.19083v2/chord_method.png",
        "https://arxiv.org/html/2602.19083v2/edit_curve_triptych.png",
        "https://arxiv.org/html/2602.19083v2/ablation_prox.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2602.19083",
        "pdf": "https://arxiv.org/pdf/2602.19083",
        "html": "https://arxiv.org/html/2602.19083v1",
        "project": "https://chordedit.github.io/",
        "code": "https://github.com/ChordEdit/ChordEdit"
      },
      "simpleConcept": "Turns multi-step diffusion image editing into a single stable step by averaging source and target drifts into a straight, low-energy transport path—preventing overshoot and background drift.",
      "breakthrough": "Formulates one-step image editing as low-energy Optimal Transport using time-averaged observable fields to construct a smooth straight Chord Control Field, eliminating 1-NFE overshoot and background drift.",
      "metrics": "Training-free real-time single-step editing on SD-Turbo; superior semantic fidelity and background preservation on PIE-Bench.",
      "caption": "Fig. 2 (x2) / Fig. 1 (x1): Comparison of Editing Field Stability. Naive one-step drift differences create volatile, high-energy transport trajectories; ChordEdit derives a time-weighted Chord Control Field that smooths source/target drifts into a stable low-energy single-step transport.",
      "schematicSvg": "<svg viewBox=\"0 0 860 235\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"Naive 1-Step Proxy Field\" data-desc=\"Volatile high-energy drift differences cause 1-step overshoot and background distortion.\">\n                <rect x=\"16\" y=\"18\" width=\"398\" height=\"198\" rx=\"10\" class=\"box-slate\"/>\n                <text x=\"215\" y=\"42\" text-anchor=\"middle\" class=\"svg-title\">Naive One-Step Drift (High Energy)</text>\n                <circle cx=\"88\" cy=\"156\" r=\"18\" class=\"box-blue\"/><text x=\"88\" y=\"160\" text-anchor=\"middle\" class=\"svg-mono-accent\">x_src</text>\n                <circle cx=\"330\" cy=\"148\" r=\"20\" class=\"box-emerald\"/><text x=\"330\" y=\"152\" text-anchor=\"middle\" class=\"svg-mono\">x_tar</text>\n                <path d=\"M 106 146 Q 196 62 362 84\" class=\"svg-arrow-rose\" marker-end=\"url(#arr-rose)\"/>\n                <text x=\"260\" y=\"76\" text-anchor=\"middle\" class=\"svg-mono\" style=\"fill:var(--accent-rose);\">Overshoot / Background Drift</text>\n              </g>\n              <g class=\"svg-node\" data-title=\"ChordEdit Low-Energy Chord Control Field\" data-desc=\"Time-weighted Chord Control Field smooths source/target drifts into a straight 1-NFE transport on SD-Turbo.\">\n                <rect x=\"446\" y=\"18\" width=\"398\" height=\"198\" rx=\"10\" class=\"box-slate\"/>\n                <text x=\"645\" y=\"42\" text-anchor=\"middle\" class=\"svg-title\" style=\"fill:var(--accent-blue);\">ChordEdit: Low-Energy Chord Field</text>\n                <circle cx=\"518\" cy=\"136\" r=\"18\" class=\"box-blue\"/><text x=\"518\" y=\"140\" text-anchor=\"middle\" class=\"svg-mono-accent\">x_src</text>\n                <circle cx=\"766\" cy=\"136\" r=\"20\" class=\"box-emerald\"/><text x=\"766\" y=\"140\" text-anchor=\"middle\" class=\"svg-mono\">x_tar</text>\n                <line x1=\"538\" y1=\"136\" x2=\"742\" y2=\"136\" class=\"svg-arrow-rose\" stroke-width=\"2.5\" marker-end=\"url(#arr-rose)\"/>\n                <text x=\"640\" y=\"120\" text-anchor=\"middle\" class=\"svg-mono\" style=\"fill:var(--accent-rose);font-weight:600;\">Stable 1-NFE Straight Chord</text>\n                <text x=\"645\" y=\"186\" text-anchor=\"middle\" class=\"svg-sub\">Training-Free • SD-Turbo • PIE-Bench SOTA</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Multi-Step Inversion & Unstable 1-NFE Drift Edits",
        "limitations": "Conventional diffusion image editing (such as **DDIM inversion** or **Prompt-to-Prompt**) requires dozens of inversion and denoising steps, making interactive editing slow and prone to accumulated reconstruction error. Existing attempts to collapse editing into one step (**1-NFE**) subtract raw **source and target drifts** directly, producing volatile, high-energy transport paths that overshoot the target edit and distort unedited backgrounds."
      },
      "achievedBreakthrough": {
        "tag": "One-Step Low-Energy Optimal Transport Field",
        "mechanism": "ChordEdit reframes single-step image editing as low-energy **Optimal Transport** by computing **time-weighted observable averages** of source and target velocity fields to form a smooth, straight **Chord Control Field**. This analytic smoothing suppresses instantaneous drift variance and transports pixels directly along a **minimal-energy path** in a single evaluation without any retraining.",
        "comparedGains": "Delivers training-free **1-NFE image editing** on **SD-Turbo** while outperforming prior one-step and multi-step editing baselines in semantic fidelity and background preservation on **PIE-Bench**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 7,
      "key": "jit",
      "field": "genvid",
      "track": [],
      "shortName": "Back to Basics (JiT)",
      "title": "Back to Basics: Let Denoising Generative Models Denoise",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Tianhong Li, Kaiming He (MIT)",
      "arxivId": "2511.13720v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.13720v2/teaser-update.png",
        "https://arxiv.org/html/2511.13720v2/figures/toy/gt_HD2.png",
        "https://arxiv.org/html/2511.13720v2/figures/toy/gen_HD2_x.png",
        "https://arxiv.org/html/2511.13720v2/figures/toy/gen_HD2_eps.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.13720",
        "pdf": "https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Back_to_Basics_Let_Denoising_Generative_Models_Denoise_CVPR_2026_paper.pdf",
        "html": "https://arxiv.org/html/2511.13720v1",
        "project": "",
        "code": "https://github.com/LTH14/JiT"
      },
      "simpleConcept": "Shows that plain Vision Transformers can diffuse directly on raw pixel patches without a latent VAE simply by predicting clean images (x-prediction) instead of high-dimensional noise.",
      "breakthrough": "Demonstrates that decoupling network output space (clean-data x-prediction projecting onto the low-dimensional manifold M) from loss space eliminates the need for latent VAEs in plain pixel-space ViT diffusion.",
      "metrics": "Self-contained pixel-space Transformer diffusion on 16×16 / 32×32 patches; enumerates all 9 (prediction, loss) space combinations.",
      "caption": "Fig. 2 (x2) / Fig. 1 (x1): Manifold experiment comparing x-prediction, ε-prediction, and v-prediction as ambient dimension D grows (while intrinsic data lies on a low-dimensional manifold). Only direct clean-data x-prediction remains stable, enabling plain \"Just image Transformers\" (JiT) on raw high-res pixel patches without VAEs or auxiliary losses.",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <rect x=\"16\" y=\"16\" width=\"516\" height=\"198\" rx=\"10\" class=\"box-slate\"/>\n              <text x=\"32\" y=\"38\" class=\"svg-mono\">High-Dimensional Ambient Pixel Space ℝ^D</text>\n              <g class=\"svg-node\" data-title=\"Low-Dimensional Clean Data Manifold M\" data-desc=\"Natural images reside on a low-dimensional manifold M; predicting clean x stays stable as ambient dimension D grows.\">\n                <path d=\"M 48 176 Q 180 110 310 162 T 500 138\" fill=\"none\" stroke=\"var(--accent-emerald)\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n                <text x=\"444\" y=\"172\" class=\"svg-title\" style=\"fill:var(--accent-emerald);\">Manifold M</text>\n              </g>\n              <g class=\"svg-node\" data-title=\"Noisy Sample x_t\" data-desc=\"Corrupted pixel-space observation off the clean manifold.\">\n                <circle cx=\"204\" cy=\"68\" r=\"14\" class=\"box-rose\"/><text x=\"204\" y=\"72\" text-anchor=\"middle\" class=\"svg-mono\">x_t</text>\n              </g>\n              <g class=\"svg-node\" data-title=\"ε / v Prediction (Unstable in High D)\" data-desc=\"Off-manifold targets force plain ViTs to model high-dimensional noise.\">\n                <line x1=\"218\" y1=\"64\" x2=\"352\" y2=\"54\" class=\"svg-arrow-dashed\" marker-end=\"url(#arr-std)\"/>\n                <text x=\"414\" y=\"58\" text-anchor=\"middle\" class=\"svg-mono\">ε / v-pred (off-manifold)</text>\n              </g>\n              <g class=\"svg-node\" data-title=\"x-Prediction (Direct Clean Denoising)\" data-desc=\"Projects x_t directly onto M; decouples prediction space from loss space.\">\n                <line x1=\"204\" y1=\"82\" x2=\"204\" y2=\"132\" class=\"svg-arrow-emerald\" stroke-width=\"2.6\" marker-end=\"url(#arr-em)\"/>\n                <rect x=\"86\" y=\"96\" width=\"108\" height=\"24\" rx=\"5\" class=\"box-emerald\"/>\n                <text x=\"140\" y=\"112\" text-anchor=\"middle\" class=\"svg-mono\" style=\"fill:var(--accent-emerald);font-weight:600;\">x-pred (Clean)</text>\n              </g>\n              <line x1=\"532\" y1=\"115\" x2=\"566\" y2=\"115\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Just image Transformers (JiT)\" data-desc=\"Self-contained plain ViT operating directly on raw 16×16 or 32×32 pixel patches without VAEs or auxiliary losses.\">\n                <rect x=\"568\" y=\"42\" width=\"276\" height=\"146\" rx=\"10\" class=\"box-blue\"/>\n                <text x=\"706\" y=\"76\" text-anchor=\"middle\" class=\"svg-title\">Just image Transformers (JiT)</text>\n                <text x=\"706\" y=\"100\" text-anchor=\"middle\" class=\"svg-sub\">Raw 16×16 / 32×32 Pixel Patches</text>\n                <text x=\"706\" y=\"124\" text-anchor=\"middle\" class=\"svg-mono-accent\">9 (Prediction, Loss) Combos</text>\n                <text x=\"706\" y=\"152\" text-anchor=\"middle\" class=\"svg-sub\">Zero Latent VAE Required</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Latent-VAE Noise-Prediction Diffusion (ε/v-Pred)",
        "limitations": "Modern diffusion transformers (**DiT**, **SiT**) depend on a pretrained **latent VAE** to compress images before diffusing, because predicting noise (**ε-prediction**) or velocity (**v-prediction**) directly on raw pixel patches diverges as **ambient dimension D** outstrips the intrinsic data manifold dimension. Relying on VAEs introduces reconstruction artifacts, extra training stages, and architectural complexity."
      },
      "achievedBreakthrough": {
        "tag": "Raw-Pixel x-Prediction Vision Transformer (JiT)",
        "mechanism": "Back to Basics proves via **manifold analysis** across all 9 (prediction, loss) space combinations that decoupling network output space (direct clean-image **x-prediction**, which projects onto the low-dimensional **data manifold**) from the **training loss space** keeps pixel-space denoising stable at high ambient dimensions. This allows plain **Just image Transformers (JiT)** to diffuse directly on 16×16 or 32×32 **raw pixel patches** with zero VAEs or auxiliary losses.",
        "comparedGains": "Eliminates the **latent VAE** entirely for high-resolution **pixel-space Transformer diffusion**, achieving competitive self-contained generative quality where standard **ε- and v-prediction** pixel ViTs collapse."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 8,
      "key": "tmd",
      "field": "genvid",
      "track": [],
      "shortName": "TMD",
      "title": "Transition Matching Distillation for Fast Video Generation",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Weili Nie, Julius Berner et al. (NVIDIA)",
      "arxivId": "2601.09881v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2601.09881v2/teaser_fig2.png",
        "https://arxiv.org/html/2601.09881v2/comparison_grid_1_3b_small.png",
        "https://arxiv.org/html/2601.09881v2/comparison_grid_14b_small.png",
        "https://arxiv.org/html/2601.09881v2/comparison_grid_A.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2601.09881",
        "pdf": "https://arxiv.org/pdf/2601.09881",
        "html": "https://arxiv.org/html/2601.09881v1",
        "project": "",
        "code": "https://github.com/NVlabs/FastGen"
      },
      "simpleConcept": "Speeds up video diffusion by running the heavy video backbone only a few times and delegating fine-grained denoising steps to a tiny flow head operating on cached features.",
      "breakthrough": "Decouples the heavy video diffusion backbone m_θ from a lightweight inner flow head f_θ, running few large outer transitions paired with cheap inner rollouts on cached backbone features.",
      "metrics": "Few-step 5s 480p video synthesis outperforming prior distilled video models at matched inference budgets (built on FastGen).",
      "caption": "Fig. 2 (x2) / Fig. 1 (x1): Decoupled Transition Matching Distillation (TMD) architecture distilling multi-step video diffusion teachers into few-step generators with preserved temporal fidelity and prompt adherence.",
      "schematicSvg": "<svg viewBox=\"0 0 860 235\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"Outer Discrete Transitions\" data-desc=\"Runs the heavy video diffusion backbone m_θ only a few times across large outer steps.\">\n                <rect x=\"16\" y=\"24\" width=\"828\" height=\"72\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"34\" y=\"46\" class=\"svg-title\" style=\"fill:var(--accent-blue);\">Outer Process: Few Large Discrete Transitions (x_1 → x_{t_i} → x_{t_{i-1}} → x_0)</text>\n                <text x=\"34\" y=\"72\" class=\"svg-mono\">Heavy Video Backbone m_θ runs once per outer step &amp; caches spatiotemporal features</text>\n              </g>\n              <line x1=\"430\" y1=\"96\" x2=\"430\" y2=\"124\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Inner Lightweight Flow Head f_θ\" data-desc=\"Performs cheap multi-step inner flow rollouts on cached m_θ features to preserve temporal fidelity.\">\n                <rect x=\"16\" y=\"126\" width=\"420\" height=\"90\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"226\" y=\"156\" text-anchor=\"middle\" class=\"svg-title\">Decoupled Inner Flow Head f_θ</text>\n                <text x=\"226\" y=\"178\" text-anchor=\"middle\" class=\"svg-mono-accent\">Cheap Inner Rollout on Cached Features</text>\n                <text x=\"226\" y=\"198\" text-anchor=\"middle\" class=\"svg-sub\">Preserves temporal motion &amp; prompt adherence</text>\n              </g>\n              <line x1=\"436\" y1=\"171\" x2=\"474\" y2=\"171\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"FastGen Few-Step Video Output\" data-desc=\"Synthesizes 5s 480p video in few steps, outperforming prior distilled video models at matched NFE budgets.\">\n                <rect x=\"476\" y=\"126\" width=\"368\" height=\"90\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"660\" y=\"156\" text-anchor=\"middle\" class=\"svg-title\">Few-Step 5s 480p Video</text>\n                <text x=\"660\" y=\"178\" text-anchor=\"middle\" class=\"svg-mono\">Transition Matching Distillation</text>\n                <text x=\"660\" y=\"198\" text-anchor=\"middle\" class=\"svg-sub\">Built on NVIDIA FastGen</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Expensive Multi-Step Video Diffusion & Coupled Distillation",
        "limitations": "Video diffusion models require 30–50 full forward passes through massive **spatiotemporal backbones**, making 5-second video synthesis prohibitively slow. Prior **video distillation** methods compressed the entire backbone into a single **monolithic few-step network**, forcing a harsh tradeoff between inference speed and fine-grained motion coherence or prompt adherence."
      },
      "achievedBreakthrough": {
        "tag": "Decoupled Backbone + Lightweight Flow-Head Distillation",
        "mechanism": "**Transition Matching Distillation (TMD)** decouples the heavy **video diffusion backbone m_θ** from a lightweight **inner flow head f_θ**. At inference, TMD executes only a few large **outer transitions** with the heavy backbone and delegates cheap multi-step **inner flow rollouts** to f_θ operating directly on the cached backbone features.",
        "comparedGains": "Synthesizes 5-second 480p videos in just a few backbone steps (built on **FastGen**), outperforming prior **distilled video diffusion** baselines in temporal fidelity and prompt adherence at matched inference budgets."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 9,
      "key": "arcache",
      "field": "genvid",
      "track": [
        "oral"
      ],
      "shortName": "ARCache",
      "title": "ARCache: Accelerating Autoregressive Video Diffusion via History-Guided Cache and Residual Correction",
      "badge": "Highlight",
      "badgeType": "oral",
      "authors": "Nan et al.",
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
        "paper": "https://openaccess.thecvf.com/content/CVPR2026/papers/Nan_Accelerating_Autoregressive_Video_Diffusion_via_History-Guided_Cache_and_Residual_Correction_CVPR_2026_paper.pdf",
        "pdf": "https://openaccess.thecvf.com/content/CVPR2026/papers/Nan_Accelerating_Autoregressive_Video_Diffusion_via_History-Guided_Cache_and_Residual_Correction_CVPR_2026_paper.pdf",
        "html": "",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Accelerates autoregressive video generation by caching and reusing earlier KV and DiT features across chunks, paired with a lightweight residual correction to prevent visual drift.",
      "breakthrough": "Eliminates redundant DiT evaluations in autoregressive video diffusion by selectively reusing historical feature/KV states and compensating approximation drift with lightweight residual correction.",
      "metrics": "1.87×–3.13× inference speedups on FramePack-F1, SkyReels-V2, and Matrix-Game with negligible quality degradation.",
      "caption": "Reconstructed from CVPR 2026 Open Access: Reuses historical KV/feature states across autoregressive video diffusion steps via a History-Guided Cache paired with Residual Error Correction to prevent drift.",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"Autoregressive Video Diffusion Stream\" data-desc=\"Generates long video chunks sequentially where consecutive denoising steps exhibit high temporal/feature redundancy.\">\n                <rect x=\"14\" y=\"58\" width=\"174\" height=\"108\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"101\" y=\"92\" text-anchor=\"middle\" class=\"svg-title\">AR Video Stream</text>\n                <text x=\"101\" y=\"114\" text-anchor=\"middle\" class=\"svg-mono\">Chunk t-1 → Chunk t</text>\n                <text x=\"101\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">FramePack / SkyReels</text>\n              </g>\n              <line x1=\"188\" y1=\"112\" x2=\"226\" y2=\"112\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"History-Guided Cache\" data-desc=\"Selectively reuses historical KV and intermediate DiT feature states across autoregressive denoising steps.\">\n                <rect x=\"228\" y=\"42\" width=\"212\" height=\"140\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"334\" y=\"76\" text-anchor=\"middle\" class=\"svg-title\">History-Guided Cache</text>\n                <text x=\"334\" y=\"102\" text-anchor=\"middle\" class=\"svg-mono-accent\">KV + DiT Feature Reuse</text>\n                <text x=\"334\" y=\"128\" text-anchor=\"middle\" class=\"svg-sub\">Skips redundant full passes</text>\n                <text x=\"334\" y=\"152\" text-anchor=\"middle\" class=\"svg-mono\">Temporal Stability Gate</text>\n              </g>\n              <line x1=\"440\" y1=\"112\" x2=\"478\" y2=\"112\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Residual Error Correction\" data-desc=\"Compensates cache approximation error with a lightweight residual correction branch to prevent autoregressive drift.\">\n                <rect x=\"480\" y=\"42\" width=\"194\" height=\"140\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"577\" y=\"76\" text-anchor=\"middle\" class=\"svg-title\">Residual Correction</text>\n                <text x=\"577\" y=\"102\" text-anchor=\"middle\" class=\"svg-mono\">h_corr = h_cache + Δr</text>\n                <text x=\"577\" y=\"130\" text-anchor=\"middle\" class=\"svg-sub\">Prevents Long-Horizon</text>\n                <text x=\"577\" y=\"148\" text-anchor=\"middle\" class=\"svg-sub\">Autoregressive Drift</text>\n              </g>\n              <line x1=\"674\" y1=\"112\" x2=\"708\" y2=\"112\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Accelerated Video Synthesis\" data-desc=\"1.87×–3.13× speedup on FramePack-F1, SkyReels-V2, and Matrix-Game.\">\n                <rect x=\"710\" y=\"58\" width=\"136\" height=\"108\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"778\" y=\"96\" text-anchor=\"middle\" class=\"svg-title\">1.87–3.13×</text>\n                <text x=\"778\" y=\"118\" text-anchor=\"middle\" class=\"svg-mono\">Speedup</text>\n                <text x=\"778\" y=\"138\" text-anchor=\"middle\" class=\"svg-sub\">Matrix-Game</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Redundant Chunk-by-Chunk Autoregressive Denoising",
        "limitations": "**Autoregressive video diffusion** models (such as **FramePack-F1**, **SkyReels-V2**, and **Matrix-Game**) re-evaluate deep **DiT layers** from scratch across every denoising step and frame chunk, even though consecutive temporal chunks share substantial visual redundancy. Naive **feature caching** across chunks skips this compute but introduces compounding approximation errors and temporal visual drift."
      },
      "achievedBreakthrough": {
        "tag": "History-Guided KV/Feature Cache + Residual Correction",
        "mechanism": "ARCache selectively reuses historical **KV states** and intermediate **DiT features** across autoregressive video diffusion steps via a **History-Guided Cache**, while applying a lightweight **Residual Error Correction** term to compensate for skipped layer updates and suppress drift across long rollouts.",
        "comparedGains": "Delivers 1.87×–3.13× inference speedups across **FramePack-F1**, **SkyReels-V2**, and **Matrix-Game** with negligible degradation in visual quality or temporal consistency."
      },
      "hasOriginalFigure": false
    },
    {
      "id": 10,
      "key": "hispatial",
      "field": "vlm",
      "track": [
        "oral"
      ],
      "shortName": "HiSpatial",
      "title": "HiSpatial: Taming Hierarchical 3D Spatial Understanding in Vision-Language Models",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Huizhi Liang, Yichao Shen, Yu Deng, Sicheng Xu, Zhiyuan Feng, Tong Zhang, Yaobo Liang, Jiaolong Yang (MSRA)",
      "arxivId": "2603.25411v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2603.25411v1/overview_new_v2.png",
        "https://arxiv.org/html/2603.25411v1/model.png",
        "https://arxiv.org/html/2603.25411v1/dataset_show_final_2_v2.png",
        "https://arxiv.org/html/2603.25411v1/dataset_show_fina_3_v2.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2603.25411",
        "pdf": "https://arxiv.org/pdf/2603.25411",
        "html": "https://arxiv.org/html/2603.25411v1",
        "project": "https://microsoft.github.io/HiSpatial/",
        "code": "https://github.com/microsoft/HiSpatial"
      },
      "simpleConcept": "Feeds monocular 3D point maps into a Vision-Language Model trained through a 4-level spatial curriculum—from basic geometry up to abstract 3D perspective-taking.",
      "breakthrough": "Pairs an RGB-XYZ VLM ingesting MoGe2 metric monocular point maps with a structured 4-level spatial cognitive curriculum (L0 Geometric → L3 Abstract Perspective-Taking).",
      "metrics": "HiSpatial-3B achieves 97.58 CV-Bench-3D, 86.18 RoboSpatial, 80.71 EmbSpatial, 63.81 3DSRBench—surpassing much larger proprietary VLMs.",
      "caption": "Model & Hierarchy (x2 / x1): RGB-XYZ VLM ingesting MoGe2 metric monocular point maps trained across a 4-level spatial cognitive hierarchy (Level 0 Geometric Perception → Level 1 Object → Level 2 Relational → Level 3 Abstract Perspective-Taking) over 5M images / 2B VQA pairs.",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"RGB + MoGe2 Metric Point Map (XYZ)\" data-desc=\"Fuses RGB imagery with dense metric monocular 3D point maps from MoGe2.\">\n                <rect x=\"14\" y=\"58\" width=\"170\" height=\"106\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"99\" y=\"92\" text-anchor=\"middle\" class=\"svg-title\">RGB-XYZ Input</text>\n                <text x=\"99\" y=\"114\" text-anchor=\"middle\" class=\"svg-mono\">MoGe2 Metric 3D</text>\n                <text x=\"99\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">Monocular Point Map</text>\n              </g>\n              <line x1=\"184\" y1=\"111\" x2=\"218\" y2=\"111\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"4-Level Spatial Cognitive Hierarchy\" data-desc=\"Trained over 5M images / 2B VQA pairs across L0 Geometric → L1 Object → L2 Relational → L3 Abstract Perspective-Taking.\">\n                <rect x=\"220\" y=\"34\" width=\"388\" height=\"154\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"414\" y=\"60\" text-anchor=\"middle\" class=\"svg-title\">4-Level Spatial Cognitive Hierarchy (5M Imgs / 2B VQA)</text>\n                <rect x=\"236\" y=\"74\" width=\"82\" height=\"94\" rx=\"6\" class=\"box-slate\"/><text x=\"277\" y=\"114\" text-anchor=\"middle\" class=\"svg-title\" style=\"font-size:11px;\">L0</text><text x=\"277\" y=\"132\" text-anchor=\"middle\" class=\"svg-sub\" style=\"font-size:9.5px;\">Geometric</text>\n                <rect x=\"328\" y=\"74\" width=\"82\" height=\"94\" rx=\"6\" class=\"box-slate\"/><text x=\"369\" y=\"114\" text-anchor=\"middle\" class=\"svg-title\" style=\"font-size:11px;\">L1</text><text x=\"369\" y=\"132\" text-anchor=\"middle\" class=\"svg-sub\" style=\"font-size:9.5px;\">Object</text>\n                <rect x=\"420\" y=\"74\" width=\"82\" height=\"94\" rx=\"6\" class=\"box-slate\"/><text x=\"461\" y=\"114\" text-anchor=\"middle\" class=\"svg-title\" style=\"font-size:11px;\">L2</text><text x=\"461\" y=\"132\" text-anchor=\"middle\" class=\"svg-sub\" style=\"font-size:9.5px;\">Relational</text>\n                <rect x=\"512\" y=\"74\" width=\"82\" height=\"94\" rx=\"6\" class=\"box-amber\"/><text x=\"553\" y=\"114\" text-anchor=\"middle\" class=\"svg-title\" style=\"font-size:11px;\">L3</text><text x=\"553\" y=\"132\" text-anchor=\"middle\" class=\"svg-sub\" style=\"font-size:9.5px;\">Perspective</text>\n              </g>\n              <line x1=\"608\" y1=\"111\" x2=\"642\" y2=\"111\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"HiSpatial-3B Results\" data-desc=\"97.58 CV-Bench-3D, 86.18 RoboSpatial, 80.71 EmbSpatial, 63.81 3DSRBench.\">\n                <rect x=\"644\" y=\"48\" width=\"202\" height=\"126\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"745\" y=\"76\" text-anchor=\"middle\" class=\"svg-title\">HiSpatial-3B VLM</text>\n                <text x=\"745\" y=\"100\" text-anchor=\"middle\" class=\"svg-mono\">97.58 CV-Bench-3D</text>\n                <text x=\"745\" y=\"120\" text-anchor=\"middle\" class=\"svg-mono\">86.18 RoboSpatial</text>\n                <text x=\"745\" y=\"140\" text-anchor=\"middle\" class=\"svg-mono\">80.71 EmbSpatial</text>\n                <text x=\"745\" y=\"158\" text-anchor=\"middle\" class=\"svg-mono\">63.81 3DSRBench</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "2D-Only VLMs with Flat Spatial VQA Tuning",
        "limitations": "Standard multimodal LLMs process only **2D RGB tokens** and are fine-tuned on flat, unstructured **spatial VQA datasets**, causing them to guess metric distances, fail at multi-object 3D relations, and collapse on **allocentric perspective-taking**. Even much larger proprietary VLMs struggle to ground language reasoning in true 3D Euclidean geometry."
      },
      "achievedBreakthrough": {
        "tag": "RGB-XYZ VLM with 4-Level Spatial Curriculum",
        "mechanism": "HiSpatial feeds metric **monocular 3D point maps** from **MoGe2** alongside RGB tokens into an **RGB-XYZ VLM**, and trains it over 5M images / 2B VQA pairs structured as a **4-level spatial cognitive hierarchy** (Level 0 Geometric Perception → Level 1 Object → Level 2 Relational → Level 3 Abstract Perspective-Taking).",
        "comparedGains": "The compact **HiSpatial-3B** model reaches 97.58 on **CV-Bench-3D**, 86.18 on **RoboSpatial**, 80.71 on **EmbSpatial**, and 63.81 on **3DSRBench**—surpassing much larger proprietary VLMs."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 11,
      "key": "4drgpt",
      "field": "vlm",
      "track": [
        "oral"
      ],
      "shortName": "4D-RGPT",
      "title": "4D-RGPT: Toward Region-level 4D Understanding via Perceptual Distillation",
      "badge": "Highlight",
      "badgeType": "oral",
      "authors": "Chiao-An Yang, Ryo Hachiuma, Sifei Liu, Subhashree Radhakrishnan, Raymond A. Yeh, Yu-Chiang Frank Wang, Min-Hung Chen (NVIDIA Research)",
      "arxivId": "2512.17012v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.17012v4/pipeline.png",
        "https://arxiv.org/html/2512.17012v4/region4d.png",
        "https://arxiv.org/html/2512.17012v4/main_qual.png",
        "https://arxiv.org/html/2512.17012v4/depth_vis.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.17012",
        "pdf": "https://arxiv.org/pdf/2512.17012",
        "html": "https://arxiv.org/html/2512.17012v1",
        "project": "",
        "code": "https://github.com/NVlabs/4D-RGPT"
      },
      "simpleConcept": "Teaches a multimodal LLM to understand dynamic 4D video regions by adding timestamp encodings and distilling a frozen 4D perception teacher during training—adding zero inference overhead.",
      "breakthrough": "Injects sinusoidal Timestamp Positional Encoding (TPE) into frame tokens and distills a frozen 4D teacher via training-only latent (L_LD) and explicit (L_ED) heads—requiring zero extra modules at inference.",
      "metrics": "+5.3% avg across 6 non-region 3D/4D benchmarks and +4.3% on region-prompted R4D-Bench with zero extra inference modules.",
      "caption": "Architecture (x2 / x1): Adds sinusoidal Timestamp Positional Encoding (TPE) to per-frame visual tokens and distills a frozen 4D perception teacher via training-only latent (L_LD) and explicit (L_ED: depth, 2D optical flow, dynamic masks) perceptual heads.",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"Video Frames + Timestamp Positional Encoding (TPE)\" data-desc=\"Adds sinusoidal Timestamp Positional Encoding (TPE) to per-frame visual tokens plus region prompts.\">\n                <rect x=\"14\" y=\"58\" width=\"168\" height=\"106\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"98\" y=\"90\" text-anchor=\"middle\" class=\"svg-title\">Video + Regions</text>\n                <text x=\"98\" y=\"112\" text-anchor=\"middle\" class=\"svg-mono-accent\">+ Sinusoidal TPE</text>\n                <text x=\"98\" y=\"134\" text-anchor=\"middle\" class=\"svg-sub\">Per-Frame Tokens</text>\n              </g>\n              <line x1=\"182\" y1=\"111\" x2=\"218\" y2=\"111\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"Student 4D-RGPT MLLM\" data-desc=\"Trained end-to-end with SFT + Latent (L_LD) + Explicit (L_ED) distillation; zero extra modules at inference.\">\n                <rect x=\"220\" y=\"58\" width=\"176\" height=\"106\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"308\" y=\"90\" text-anchor=\"middle\" class=\"svg-title\">4D-RGPT MLLM</text>\n                <text x=\"308\" y=\"112\" text-anchor=\"middle\" class=\"svg-mono\">L_SFT + L_LD + L_ED</text>\n                <text x=\"308\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">Zero Extra Inf. Cost</text>\n              </g>\n              <g class=\"svg-node\" data-title=\"Frozen 4D Perception Teacher (Training-Only)\" data-desc=\"Distills latent 4D features (L_LD) and explicit depth, 2D optical flow, and dynamic masks (L_ED).\">\n                <rect x=\"436\" y=\"42\" width=\"214\" height=\"138\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"543\" y=\"70\" text-anchor=\"middle\" class=\"svg-title\">Frozen 4D Teacher</text>\n                <text x=\"543\" y=\"94\" text-anchor=\"middle\" class=\"svg-mono\">L_LD: Latent 4D Reps</text>\n                <text x=\"543\" y=\"116\" text-anchor=\"middle\" class=\"svg-mono\">L_ED: Depth, Flow, Masks</text>\n                <text x=\"543\" y=\"144\" text-anchor=\"middle\" class=\"svg-sub\">Training-Only Heads</text>\n              </g>\n              <line x1=\"436\" y1=\"111\" x2=\"398\" y2=\"111\" class=\"svg-arrow-rose\" marker-end=\"url(#arr-rose)\"/>\n              <line x1=\"650\" y1=\"111\" x2=\"682\" y2=\"111\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Region-Level 4D VQA Output\" data-desc=\"+5.3% avg across 6 non-region 3D/4D benchmarks and +4.3% on R4D-Bench.\">\n                <rect x=\"684\" y=\"58\" width=\"162\" height=\"106\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"765\" y=\"90\" text-anchor=\"middle\" class=\"svg-title\">4D Region VQA</text>\n                <text x=\"765\" y=\"114\" text-anchor=\"middle\" class=\"svg-mono-accent\">+5.3% (6 Bench)</text>\n                <text x=\"765\" y=\"136\" text-anchor=\"middle\" class=\"svg-mono\">+4.3% R4D-Bench</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Frame-Level Video MLLMs & Heavy Test-Time 3D Encoders",
        "limitations": "Conventional **video MLLMs** treat videos as uncalibrated **2D frame sequences** without explicit temporal indexing or 3D motion awareness, making them poor at **region-level 4D reasoning** (tracking how specific objects move in 3D over time). Prior attempts to add 3D/4D awareness bolted extra **depth or point-cloud encoders** onto the inference pipeline, inflating latency and memory."
      },
      "achievedBreakthrough": {
        "tag": "Training-Only 4D Perceptual Distillation + Timestamp Encoding",
        "mechanism": "4D-RGPT injects sinusoidal **Timestamp Positional Encoding (TPE)** into per-frame visual tokens and distills a frozen **4D perception teacher** into the MLLM during training via **latent (L_LD)** and **explicit (L_ED: depth, 2D optical flow, dynamic masks)** heads. All auxiliary heads are discarded after training, preserving a clean, zero-overhead inference backbone.",
        "comparedGains": "Improves performance by +5.3% on average across 6 non-region **3D/4D benchmarks** and +4.3% on region-prompted **R4D-Bench** while adding zero extra modules or latency at inference."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 12,
      "key": "nitrogen",
      "field": "embodied",
      "track": [
        "awards"
      ],
      "shortName": "NitroGen",
      "title": "NitroGen: An Open Foundation Model for Generalist Gaming Agents",
      "badge": "Best Paper Honorable Mention",
      "badgeType": "hm",
      "authors": "Loïc Magne et al. (NVIDIA / MineDojo)",
      "arxivId": "2601.02427v1",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2601.02427v1/sections/assets/nitrogen_overview.png",
        "https://arxiv.org/html/2601.02427v1/sections/assets/data_pipeline_a.jpg",
        "https://arxiv.org/html/2601.02427v1/sections/assets/action_extraction_pipeline-min.png",
        "https://arxiv.org/html/2601.02427v1/sections/assets/rollouts_figure-min.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2601.02427",
        "pdf": "https://arxiv.org/pdf/2601.02427",
        "html": "https://arxiv.org/html/2601.02427v1",
        "project": "",
        "code": "https://github.com/MineDojo/NitroGen"
      },
      "simpleConcept": "Automatically extracts gamepad button and joystick labels from 40,000 hours of YouTube gameplay overlays to train an open 500M-parameter generalist pixel-to-action gaming policy.",
      "breakthrough": "Scales generalist System-1 agents by automatically mining 40,000h of internet gameplay overlays across 1,000+ games to train a 500M-parameter pixel-to-gamepad Flow Matching DiT policy.",
      "metrics": "Up to +52% relative task success rate improvement when fine-tuned on unseen games vs. training from scratch.",
      "caption": "Fig. 1 (x1) / Action Pipeline (x2): Mines 40,000 hours of internet gameplay across 1,000+ games by detecting on-screen gamepad overlays (template matching + SegFormer button/joystick parsing: 96% button accuracy, R²=0.84 stick) to train a 500M-parameter pixel-to-gamepad DiT policy.",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"40,000h Gameplay Overlay Mining\" data-desc=\"Template matching + SegFormer parses on-screen gamepad overlays across 1,000+ games (96% button acc, R²=0.84 stick).\">\n                <rect x=\"14\" y=\"42\" width=\"246\" height=\"146\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"137\" y=\"70\" text-anchor=\"middle\" class=\"svg-title\">1. Internet Data Mining</text>\n                <text x=\"137\" y=\"94\" text-anchor=\"middle\" class=\"svg-mono\">40,000h • 1,000+ Games</text>\n                <text x=\"137\" y=\"118\" text-anchor=\"middle\" class=\"svg-sub\">Template + SegFormer Overlay</text>\n                <text x=\"137\" y=\"142\" text-anchor=\"middle\" class=\"svg-mono-accent\">96% Button • R²=0.84 Stick</text>\n              </g>\n              <line x1=\"260\" y1=\"115\" x2=\"298\" y2=\"115\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"500M Pixel-to-Gamepad DiT Policy\" data-desc=\"Flow Matching Diffusion Transformer mapping raw gameplay pixels directly to gamepad action chunks.\">\n                <rect x=\"300\" y=\"42\" width=\"268\" height=\"146\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"434\" y=\"70\" text-anchor=\"middle\" class=\"svg-title\">2. 500M Pixel-to-Gamepad DiT</text>\n                <text x=\"434\" y=\"98\" text-anchor=\"middle\" class=\"svg-mono\">RGB Frame → Flow Action Head</text>\n                <text x=\"434\" y=\"126\" text-anchor=\"middle\" class=\"svg-sub\">Open Foundation Gaming Policy</text>\n                <text x=\"434\" y=\"152\" text-anchor=\"middle\" class=\"svg-mono\">System-1 Reactivity</text>\n              </g>\n              <line x1=\"568\" y1=\"115\" x2=\"606\" y2=\"115\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Unseen Game Adaptation\" data-desc=\"Up to +52% relative task success rate improvement when fine-tuned on unseen games vs. training from scratch.\">\n                <rect x=\"608\" y=\"42\" width=\"236\" height=\"146\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"726\" y=\"76\" text-anchor=\"middle\" class=\"svg-title\">3. Generalist Evaluation</text>\n                <text x=\"726\" y=\"106\" text-anchor=\"middle\" class=\"svg-mono-accent\">Up to +52% Rel. Gain</text>\n                <text x=\"726\" y=\"132\" text-anchor=\"middle\" class=\"svg-sub\">Fine-Tuned on Unseen Games</text>\n                <text x=\"726\" y=\"154\" text-anchor=\"middle\" class=\"svg-mono\">vs. From Scratch</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Game-Specific Policies & Scarce Action-Labeled Gameplay",
        "limitations": "Prior game-playing agents required custom **game-engine hooks**, bespoke **reward shaping**, or expensive **human teleoperation** to collect action labels—restricting policies to single titles like Minecraft or Atari. Meanwhile, millions of hours of public internet gameplay videos lacked structured **controller labels**, preventing foundation-scale visuomotor pretraining."
      },
      "achievedBreakthrough": {
        "tag": "Internet-Scale Overlay-Mined Generalist Gaming Policy",
        "mechanism": "NitroGen automatically mines 40,000 hours of YouTube gameplay across 1,000+ diverse games by detecting and parsing **on-screen gamepad overlays** via **template matching** and **SegFormer** (96% button accuracy, R²=0.84 joystick). It trains an open 500M-parameter **pixel-to-gamepad Flow Matching DiT** foundation policy that transfers across genres.",
        "comparedGains": "Achieves up to +52% relative task success rate improvement when fine-tuned on unseen games compared to training from scratch, demonstrating broad **cross-game visuomotor transfer**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 13,
      "key": "sparseworld",
      "field": "embodied",
      "track": [
        "oral"
      ],
      "shortName": "SparseWorld-TC",
      "title": "SparseWorld-TC: Trajectory-Conditioned Sparse Occupancy World Model",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Jiayuan Du, Yiming Zhao, Zhenglong Guo, Yong Pan, Wenbo Hou, Zhihui Hao, Kun Zhan, Qijun Chen (Tongji Univ.)",
      "arxivId": "2511.22039v3",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.22039v3/intro.png",
        "https://arxiv.org/html/2511.22039v3/representation.png",
        "https://arxiv.org/html/2511.22039v3/overview.png",
        "https://arxiv.org/html/2511.22039v3/fig/40_gt.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.22039",
        "pdf": "https://arxiv.org/pdf/2511.22039",
        "html": "https://arxiv.org/html/2511.22039v3",
        "project": "",
        "code": "https://github.com/MrPicklesGG/SparseWorld-TC"
      },
      "simpleConcept": "Forecasts future 3D driving occupancy directly from raw multi-view camera features using sparse 3D attention queries steered by candidate ego-trajectories—no dense BEV grids needed.",
      "breakthrough": "Eliminates dense BEV grids and discrete VQ-VAE tokens by refining sparse 3D occupancy anchors directly from raw multi-view features via pure attention conditioned on future ego-trajectories.",
      "metrics": "SOTA 1–3s multi-frame 3D occupancy forecasting on nuScenes under arbitrary future trajectory conditioning.",
      "caption": "Architecture (x2 / x1): Pure attention transformer that iteratively refines sparse 3D occupancy queries directly from raw multi-view image features—bypassing dense BEV grids and discrete tokens—steered by embedded future trajectory conditioning.",
      "schematicSvg": "<svg viewBox=\"0 0 860 235\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"Raw Multi-View Image Features + Sparse 3D Queries\" data-desc=\"Operates directly on raw multi-view features and sparse 3D occupancy queries—zero dense BEV grids.\">\n                <rect x=\"14\" y=\"34\" width=\"224\" height=\"74\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"126\" y=\"64\" text-anchor=\"middle\" class=\"svg-title\">Raw Multi-View Features</text>\n                <text x=\"126\" y=\"84\" text-anchor=\"middle\" class=\"svg-sub\">+ Sparse 3D Occupancy Queries</text>\n              </g>\n              <g class=\"svg-node\" data-title=\"Embedded Future Trajectory Conditioning\" data-desc=\"Steers occupancy evolution using candidate future ego-trajectories.\">\n                <rect x=\"14\" y=\"126\" width=\"224\" height=\"74\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"126\" y=\"156\" text-anchor=\"middle\" class=\"svg-title\">Trajectory Conditioning</text>\n                <text x=\"126\" y=\"176\" text-anchor=\"middle\" class=\"svg-mono\">Arbitrary Future Waypoints</text>\n              </g>\n              <path d=\"M 238 71 L 296 112\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <path d=\"M 238 163 L 296 128\" class=\"svg-arrow-rose\" marker-end=\"url(#arr-rose)\"/>\n              <g class=\"svg-node\" data-title=\"Pure-Attention Spatiotemporal Transformer\" data-desc=\"Iteratively refines sparse 3D queries purely via attention without dense BEV grids or discrete VQ tokens.\">\n                <rect x=\"300\" y=\"42\" width=\"314\" height=\"150\" rx=\"10\" class=\"box-purple\"/>\n                <text x=\"457\" y=\"76\" text-anchor=\"middle\" class=\"svg-title\">Pure-Attention Transformer</text>\n                <rect x=\"322\" y=\"96\" width=\"270\" height=\"32\" rx=\"6\" class=\"box-rose\"/>\n                <text x=\"457\" y=\"116\" text-anchor=\"middle\" class=\"svg-mono\" style=\"fill:var(--accent-rose);font-weight:600;\">No Dense BEV / No Discrete Tokens</text>\n                <text x=\"457\" y=\"156\" text-anchor=\"middle\" class=\"svg-sub\">Iterative Sparse 3D Query Refinement</text>\n              </g>\n              <line x1=\"614\" y1=\"117\" x2=\"652\" y2=\"117\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Future 3D Occupancy Forecast\" data-desc=\"SOTA 1–3s multi-frame 3D occupancy forecasting on nuScenes.\">\n                <rect x=\"654\" y=\"60\" width=\"192\" height=\"114\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"750\" y=\"96\" text-anchor=\"middle\" class=\"svg-title\">3D Occupancy Forecast</text>\n                <text x=\"750\" y=\"118\" text-anchor=\"middle\" class=\"svg-mono-accent\">1–3s Horizon</text>\n                <text x=\"750\" y=\"140\" text-anchor=\"middle\" class=\"svg-sub\">SOTA on nuScenes</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Dense BEV Grids & Discrete VQ-VAE Occupancy World Models",
        "limitations": "Existing driving occupancy world models project camera features into **dense 3D voxel or BEV grids** and quantize them into **discrete VQ-VAE tokens** to forecast future states. This dense discretization wastes compute on empty air, introduces **quantization artifacts**, and degrades geometric fidelity when rolling out multi-frame futures under diverse candidate ego-trajectories."
      },
      "achievedBreakthrough": {
        "tag": "Trajectory-Conditioned Pure-Attention Sparse 3D World Model",
        "mechanism": "SparseWorld-TC eliminates both **dense BEV grids** and discrete **VQ-VAE tokenization** by iteratively refining **sparse 3D occupancy anchors** directly from raw multi-view camera features via **pure attention**. Embedded **future ego-trajectory conditions** steer the sparse 3D queries to forecast dynamic scene evolution cleanly in continuous 3D space.",
        "comparedGains": "Establishes 1–3s multi-frame **3D occupancy forecasting** on **nuScenes** under arbitrary **future trajectory conditioning** while avoiding dense grid and VQ-VAE bottlenecks."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 14,
      "key": "geniedrive",
      "field": "embodied",
      "track": [
        "oral"
      ],
      "shortName": "GenieDrive",
      "title": "GenieDrive: Towards Physics-Aware Driving World Model with 4D Occupancy Guided Video Generation",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Zhenya Yang, Zhe Liu, Yuxiang Lu, ..., Xiang Bai, Hengshuang Zhao (HKU, Huawei Noah's Ark Lab, HUST)",
      "arxivId": "2512.12751v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.12751v1/framework.png",
        "https://arxiv.org/html/2512.12751v1/control_video_comparison.png",
        "https://arxiv.org/html/2512.12751v1/control_video.png",
        "https://arxiv.org/html/2512.12751v1/video_ablation.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.12751",
        "pdf": "https://arxiv.org/pdf/2512.12751",
        "html": "https://arxiv.org/html/2512.12751v1",
        "project": "https://huster-yzy.github.io/geniedrive_project_page/",
        "code": ""
      },
      "simpleConcept": "Predicts physically consistent future 4D occupancy under steering controls first, then uses those semantic 3D maps to guide multi-view driving video generation without geometry glitches.",
      "breakthrough": "Grounds multi-view driving video synthesis in an explicit physics-aware 4D occupancy world model, rendering multi-view semantic maps to guide Multi-View Attention (MVA) DiT blocks.",
      "metrics": "Maintains physical and geometric multi-view consistency across divergent steering controls where video-only world models fail.",
      "caption": "Framework (x2 / x1): Forecasts physics-aware future 4D occupancy conditioned on user driving controls (turn left / straight / turn right) and scene edits, renders multi-view semantic maps, and synthesizes consistent multi-view driving videos via Multi-View Attention (MVA) DiT blocks.",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"Driving Controls & Scene Edits\" data-desc=\"User controls (turn left / straight / turn right) and object-level scene edits.\">\n                <rect x=\"14\" y=\"60\" width=\"154\" height=\"104\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"91\" y=\"92\" text-anchor=\"middle\" class=\"svg-title\">Controls &amp; Edits</text>\n                <text x=\"91\" y=\"114\" text-anchor=\"middle\" class=\"svg-mono\">Left / Straight / Right</text>\n                <text x=\"91\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">+ Scene Edits</text>\n              </g>\n              <line x1=\"168\" y1=\"112\" x2=\"202\" y2=\"112\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"Physics-Aware 4D Occupancy Forecaster\" data-desc=\"Forecasts physically consistent future 4D occupancy grids under divergent steering controls.\">\n                <rect x=\"204\" y=\"52\" width=\"196\" height=\"120\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"302\" y=\"84\" text-anchor=\"middle\" class=\"svg-title\">4D Occupancy Model</text>\n                <text x=\"302\" y=\"108\" text-anchor=\"middle\" class=\"svg-sub\">Physics-Aware Future</text>\n                <text x=\"302\" y=\"128\" text-anchor=\"middle\" class=\"svg-sub\">4D Semantic Geometry</text>\n              </g>\n              <line x1=\"400\" y1=\"112\" x2=\"434\" y2=\"112\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Multi-View Semantic Rendering + MVA DiT\" data-desc=\"Renders multi-view semantic maps from 4D occupancy and synthesizes consistent multi-view driving videos via Multi-View Attention (MVA) DiT blocks.\">\n                <rect x=\"436\" y=\"52\" width=\"218\" height=\"120\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"545\" y=\"84\" text-anchor=\"middle\" class=\"svg-title\">Multi-View Sem. Render</text>\n                <text x=\"545\" y=\"108\" text-anchor=\"middle\" class=\"svg-mono-accent\">+ MVA DiT Blocks</text>\n                <text x=\"545\" y=\"132\" text-anchor=\"middle\" class=\"svg-sub\">Cross-View Geometric Sync</text>\n              </g>\n              <line x1=\"654\" y1=\"112\" x2=\"688\" y2=\"112\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Consistent Multi-View Driving Video\" data-desc=\"Maintains physical and geometric consistency across cameras where video-only world models fail.\">\n                <rect x=\"690\" y=\"60\" width=\"156\" height=\"104\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"768\" y=\"94\" text-anchor=\"middle\" class=\"svg-title\">Multi-View Video</text>\n                <text x=\"768\" y=\"116\" text-anchor=\"middle\" class=\"svg-sub\">Physically Consistent</text>\n                <text x=\"768\" y=\"136\" text-anchor=\"middle\" class=\"svg-mono\">Driving World</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Video-Only Driving World Models Without 3D Physics",
        "limitations": "Purely **video-based driving world models** predict future multi-view pixels directly from steering commands without an explicit **3D scene representation**. Under divergent or **counterfactual controls** (such as sharp turns or scene edits), they hallucinate inconsistent geometry across camera views, warp road layouts, and violate basic physical dynamics."
      },
      "achievedBreakthrough": {
        "tag": "4D Occupancy-Guided Multi-View Driving World Model",
        "mechanism": "GenieDrive decouples physics forecasting from pixel rendering: it first predicts physically consistent future **4D occupancy** conditioned on driving controls and scene edits, then projects those 4D voxels into **multi-view semantic conditioning maps** that guide **Multi-View Attention (MVA) DiT blocks** for coherent video synthesis.",
        "comparedGains": "Preserves strict physical and **cross-camera geometric consistency** across divergent steering controls (left/straight/right) and **scene edits** where **video-only driving world models** break down."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 15,
      "key": "hybriddrive",
      "field": "embodied",
      "track": [
        "oral"
      ],
      "shortName": "HybridDriveVLA",
      "title": "HybridDriveVLA: Vision-Language-Action Model with Visual CoT reasoning and ToT Evaluation for Autonomous Driving",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Yipene Cedric Francois Bassole, Sungwoo Kim, Jiwoo Jung, Yunsick Sung",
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
        "paper": "https://openaccess.thecvf.com/content/CVPR2026/papers/Bassole_HybridDriveVLA_Vision-Language-Action_Model_with_Visual_CoT_reasoning_and_ToT_Evaluation_CVPR_2026_paper.pdf",
        "pdf": "https://openaccess.thecvf.com/content/CVPR2026/papers/Bassole_HybridDriveVLA_Vision-Language-Action_Model_with_Visual_CoT_reasoning_and_ToT_Evaluation_CVPR_2026_paper.pdf",
        "html": "",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Combines visual imagination—predicting future goal images via Visual Chain-of-Thought—with Tree-of-Thought waypoint scoring across safety, progress, and comfort for autonomous driving.",
      "breakthrough": "Pairs Visual Chain-of-Thought (autoregressive future goal-image anticipation via MoVQGAN) with deliberative Tree-of-Thought waypoint scoring across Safety, Progress, and Comfort criteria.",
      "metrics": "Performs deliberative visual-domain anticipation and multi-criterion waypoint scoring on nuScenes.",
      "caption": "Reconstructed from CVPR 2026 Open Access Fig. 2–3: Integrates Vision Encoder, LLM, and MoVQGAN encoder-decoder for Visual Chain-of-Thought (autoregressive future goal-image anticipation I_{t+6α}) paired with Tree-of-Thought waypoint evaluation across Safety, Progress, and Comfort criteria (L = L_V-CoT + L_ToT-Eval).",
      "schematicSvg": "<svg viewBox=\"0 0 860 250\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[300px]\">\n              <g class=\"svg-node\" data-title=\"Vision Encoder + Driving Prompt\" data-desc=\"Encodes front-view driving observations I_t and navigation instructions into multimodal tokens.\">\n                <rect x=\"14\" y=\"68\" width=\"144\" height=\"104\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"86\" y=\"102\" text-anchor=\"middle\" class=\"svg-title\">Vision Encoder</text>\n                <text x=\"86\" y=\"122\" text-anchor=\"middle\" class=\"svg-mono\">Obs I_t + Prompt</text>\n              </g>\n              <line x1=\"158\" y1=\"120\" x2=\"190\" y2=\"120\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"LLM + MoVQGAN Visual CoT\" data-desc=\"Performs Visual Chain-of-Thought via autoregressive future goal-image anticipation I_{t+6α} decoded by MoVQGAN.\">\n                <rect x=\"192\" y=\"34\" width=\"246\" height=\"172\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"315\" y=\"62\" text-anchor=\"middle\" class=\"svg-title\">Visual Chain-of-Thought (V-CoT)</text>\n                <text x=\"315\" y=\"88\" text-anchor=\"middle\" class=\"svg-mono\">LLM + MoVQGAN Enc/Dec</text>\n                <rect x=\"214\" y=\"104\" width=\"202\" height=\"44\" rx=\"6\" class=\"box-purple\"/>\n                <text x=\"315\" y=\"124\" text-anchor=\"middle\" class=\"svg-mono-accent\">Anticipate Goal Image I_{t+6α}</text>\n                <text x=\"315\" y=\"140\" text-anchor=\"middle\" class=\"svg-sub\">Autoregressive Visual Tokens</text>\n                <text x=\"315\" y=\"178\" text-anchor=\"middle\" class=\"svg-mono\">Loss: L_V-CoT</text>\n              </g>\n              <line x1=\"438\" y1=\"120\" x2=\"472\" y2=\"120\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Tree-of-Thought (ToT) Waypoint Evaluation\" data-desc=\"Scores candidate trajectory branches across Safety, Progress, and Comfort criteria (L = L_V-CoT + L_ToT-Eval).\">\n                <rect x=\"474\" y=\"34\" width=\"220\" height=\"172\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"584\" y=\"62\" text-anchor=\"middle\" class=\"svg-title\">Tree-of-Thought Eval</text>\n                <text x=\"584\" y=\"92\" text-anchor=\"middle\" class=\"svg-sub\">• Safety Criterion</text>\n                <text x=\"584\" y=\"114\" text-anchor=\"middle\" class=\"svg-sub\">• Progress Criterion</text>\n                <text x=\"584\" y=\"136\" text-anchor=\"middle\" class=\"svg-sub\">• Comfort Criterion</text>\n                <text x=\"584\" y=\"178\" text-anchor=\"middle\" class=\"svg-mono\">L = L_V-CoT + L_ToT-Eval</text>\n              </g>\n              <line x1=\"694\" y1=\"120\" x2=\"724\" y2=\"120\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Selected Driving Trajectory\" data-desc=\"Outputs optimal deliberative waypoints on nuScenes.\">\n                <rect x=\"726\" y=\"68\" width=\"120\" height=\"104\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"786\" y=\"106\" text-anchor=\"middle\" class=\"svg-title\">Optimal</text>\n                <text x=\"786\" y=\"124\" text-anchor=\"middle\" class=\"svg-title\">Waypoints</text>\n                <text x=\"786\" y=\"146\" text-anchor=\"middle\" class=\"svg-mono\">nuScenes</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Reactive Single-Pass Text-Only Driving VLAs",
        "limitations": "Prior **Vision-Language-Action (VLA)** models for autonomous driving either mapped current camera frames directly to **open-loop waypoints** in one reactive pass or reasoned solely in **text tokens**. Without visual future imagination or structured multi-candidate evaluation, they struggled to anticipate complex traffic interactions and trade off safety against progress and comfort."
      },
      "achievedBreakthrough": {
        "tag": "Visual CoT Goal Anticipation + ToT Waypoint Evaluation",
        "mechanism": "HybridDriveVLA combines a **Vision Encoder**, **LLM**, and **MoVQGAN** encoder-decoder to perform **Visual Chain-of-Thought** (autoregressively anticipating future goal images I_{t+6α}) alongside deliberative **Tree-of-Thought (ToT) scoring** of candidate waypoints across Safety, Progress, and Comfort criteria.",
        "comparedGains": "Replaces brittle **reactive regression** with explicit **visual-domain anticipation** and multi-criterion deliberative trajectory selection, improving driving planning quality on **nuScenes**."
      },
      "hasOriginalFigure": false
    },
    {
      "id": 16,
      "key": "atvla",
      "field": "embodied",
      "track": [],
      "shortName": "AT-VLA",
      "title": "AT-VLA: Adaptive Tactile Injection for Enhanced Feedback Reaction in Vision-Language-Action Models",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "AT-VLA Authors",
      "arxivId": "2605.07308v2",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2605.07308v2/method-v8.png",
        "https://arxiv.org/html/2605.07308v2/motivation-v4.png",
        "https://arxiv.org/html/2605.07308v2/viz-v6.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2605.07308",
        "pdf": "https://arxiv.org/pdf/2605.07308",
        "html": "https://arxiv.org/html/2605.07308v2",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Wires high-frequency touch and force sensor readings into a Vision-Language-Action robot policy through a contact-aware gate, enabling fast slip recovery without hurting visual generalization.",
      "breakthrough": "Injects high-frequency tactile feedback into pretrained VLA policies through an adaptive contact-aware gate, enabling rapid closed-loop force adjustment without degrading visual-language generalization.",
      "metrics": "Substantial success-rate improvements on contact-rich manipulation tasks requiring slip recovery and force control.",
      "caption": "Architecture (x2 / x1): Adaptively gates high-frequency tactile sensor embeddings into a Vision-Language-Action (VLA) policy during contact-rich manipulation for closed-loop physical feedback reaction.",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"RGB Vision + Language Instruction\" data-desc=\"Standard visual-language inputs feeding the pretrained VLA backbone.\">\n                <rect x=\"14\" y=\"28\" width=\"184\" height=\"72\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"106\" y=\"58\" text-anchor=\"middle\" class=\"svg-title\">Vision + Language</text>\n                <text x=\"106\" y=\"78\" text-anchor=\"middle\" class=\"svg-sub\">RGB Obs + Task Prompt</text>\n              </g>\n              <g class=\"svg-node\" data-title=\"High-Frequency Tactile Stream\" data-desc=\"Contact force and tactile array signals captured during physical interaction.\">\n                <rect x=\"14\" y=\"124\" width=\"184\" height=\"72\" rx=\"8\" class=\"box-rose\"/>\n                <text x=\"106\" y=\"154\" text-anchor=\"middle\" class=\"svg-title\">Tactile Sensors</text>\n                <text x=\"106\" y=\"174\" text-anchor=\"middle\" class=\"svg-mono\">High-Freq Force/Slip</text>\n              </g>\n              <path d=\"M 198 64 L 254 96\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <path d=\"M 198 160 L 254 128\" class=\"svg-arrow-rose\" marker-end=\"url(#arr-rose)\"/>\n              <g class=\"svg-node\" data-title=\"Adaptive Tactile Injection Gate\" data-desc=\"Dynamically weights tactile tokens based on contact state, preserving pretrained VLA priors in free space and boosting feedback in contact.\">\n                <rect x=\"258\" y=\"48\" width=\"218\" height=\"128\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"367\" y=\"80\" text-anchor=\"middle\" class=\"svg-title\">Adaptive Tactile Gate</text>\n                <text x=\"367\" y=\"106\" text-anchor=\"middle\" class=\"svg-mono-accent\">g(contact) ⊙ E_tactile</text>\n                <text x=\"367\" y=\"134\" text-anchor=\"middle\" class=\"svg-sub\">Contact-Aware Modulation</text>\n                <text x=\"367\" y=\"154\" text-anchor=\"middle\" class=\"svg-mono\">Zero Free-Space Drift</text>\n              </g>\n              <line x1=\"476\" y1=\"112\" x2=\"514\" y2=\"112\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"VLA Policy Backbone\" data-desc=\"Generates reactive closed-loop robot actions conditioned on fused vision-language-tactile tokens.\">\n                <rect x=\"516\" y=\"56\" width=\"166\" height=\"112\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"599\" y=\"92\" text-anchor=\"middle\" class=\"svg-title\">VLA Backbone</text>\n                <text x=\"599\" y=\"114\" text-anchor=\"middle\" class=\"svg-sub\">Closed-Loop Policy</text>\n                <text x=\"599\" y=\"136\" text-anchor=\"middle\" class=\"svg-mono\">Reactive Control</text>\n              </g>\n              <line x1=\"682\" y1=\"112\" x2=\"714\" y2=\"112\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Contact-Rich Manipulation\" data-desc=\"Enhanced feedback reaction for slip recovery and delicate force control.\">\n                <rect x=\"716\" y=\"56\" width=\"130\" height=\"112\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"781\" y=\"96\" text-anchor=\"middle\" class=\"svg-title\">Force-Safe</text>\n                <text x=\"781\" y=\"116\" text-anchor=\"middle\" class=\"svg-title\">Action Δa</text>\n                <text x=\"781\" y=\"138\" text-anchor=\"middle\" class=\"svg-mono\">Slip Recovery</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Vision-Only Open-Loop VLA Manipulation Policies",
        "limitations": "Pretrained **Vision-Language-Action (VLA)** robot policies rely almost exclusively on **RGB camera streams** and low-frequency **language-conditioned action chunks**, leaving them blind to contact forces, object slip, and occluded grasp geometry. Naively concatenating **tactile tokens** into a pretrained VLA either overwhelms visual-language representations during free-space motion or fails to react fast enough during contact."
      },
      "achievedBreakthrough": {
        "tag": "Contact-Aware Adaptive Tactile Gating for VLAs",
        "mechanism": "AT-VLA wires high-frequency **tactile and force sensor embeddings** into a pretrained VLA policy through an **adaptive contact-aware gate**. The gate remains unobtrusive during free-space visual approach and dynamically opens upon physical contact to drive rapid **closed-loop force adjustment** and **slip recovery**.",
        "comparedGains": "Delivers substantial task success-rate gains on **contact-rich manipulation** requiring **slip recovery** and fine force control while preserving the base VLA's zero-shot visual-language generalization."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 17,
      "key": "kvtracker",
      "field": "classic",
      "track": [],
      "shortName": "KV-Tracker",
      "title": "KV-Tracker: Real-Time Pose Tracking with Transformers",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Marwan Taher, Ignacio Alzugaray, Kirill Mazur, Xin Kong, Andrew J. Davison (Imperial College London)",
      "arxivId": "2512.22581v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.22581v1/figures/teaser_va2_clean_rgb_1_hs_sat_red.png",
        "https://arxiv.org/html/2512.22581v1/figures/car_test.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.22581",
        "pdf": "https://arxiv.org/pdf/2512.22581",
        "html": "https://arxiv.org/html/2512.22581v1",
        "project": "https://marwan99.github.io/kv_tracker/",
        "code": ""
      },
      "simpleConcept": "Turns an offline multi-view 3D transformer into a ~27 FPS live pose tracker with zero retraining by caching keyframe KV states as an implicit 3D map and cross-attending live RGB frames.",
      "breakthrough": "Converts an offline multi-view geometry transformer (π³) into a live real-time tracker with zero retraining by splitting bidirectional keyframe Mapping (shared KV cache) from one-way cross-attention Tracking.",
      "metrics": "Up to ~27 FPS real-time RGB-only scene & on-the-fly object pose tracking without depth sensors or object priors (TUM RGB-D, 7-Scenes, Arctic, OnePose).",
      "caption": "Fig. 2 (x2) / Fig. 1 (x1): Interleaves two training-free stages over a pretrained multi-view geometry transformer (π³): Mapping computes full bidirectional self-attention over keyframes to build an implicit KV-cache scene map; Tracking estimates live RGB frame poses via cross-attention against the cached KV pairs.",
      "schematicSvg": "<svg viewBox=\"0 0 860 235\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <rect x=\"12\" y=\"16\" width=\"382\" height=\"202\" rx=\"10\" fill=\"none\" stroke=\"var(--accent-blue-border)\" stroke-dasharray=\"5 3\"/>\n              <text x=\"26\" y=\"38\" class=\"svg-title\" style=\"fill:var(--accent-blue);\">Mapping Stage (Pretrained π³, Training-Free)</text>\n              <g class=\"svg-node\" data-title=\"Keyframe Bidirectional Self-Attention\" data-desc=\"Computes full bidirectional self-attention over keyframes to construct an implicit KV-cache scene map.\">\n                <rect x=\"28\" y=\"54\" width=\"350\" height=\"62\" rx=\"7\" class=\"box-blue\"/>\n                <text x=\"203\" y=\"80\" text-anchor=\"middle\" class=\"svg-title\">Keyframes → Bidirectional Self-Attn</text>\n                <text x=\"203\" y=\"100\" text-anchor=\"middle\" class=\"svg-sub\">No retraining • Pretrained π³ backbone</text>\n              </g>\n              <line x1=\"203\" y1=\"116\" x2=\"203\" y2=\"140\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"Implicit KV-Cache Scene Map\" data-desc=\"Cached Key-Value tensors serving as compact implicit 3D scene memory.\">\n                <rect x=\"76\" y=\"142\" width=\"254\" height=\"60\" rx=\"7\" class=\"box-purple\"/>\n                <text x=\"203\" y=\"168\" text-anchor=\"middle\" class=\"svg-title\">Shared KV Cache</text>\n                <text x=\"203\" y=\"188\" text-anchor=\"middle\" class=\"svg-mono\">Implicit 3D Scene Map</text>\n              </g>\n              <path d=\"M 330 172 L 444 172 L 444 128 L 478 128\" class=\"svg-arrow-rose\" marker-end=\"url(#arr-rose)\"/>\n              <rect x=\"464\" y=\"16\" width=\"384\" height=\"202\" rx=\"10\" fill=\"none\" stroke=\"var(--accent-emerald-border)\" stroke-dasharray=\"5 3\"/>\n              <text x=\"478\" y=\"38\" class=\"svg-title\" style=\"fill:var(--accent-emerald);\">Tracking Stage (Up to ~27 FPS Live RGB)</text>\n              <g class=\"svg-node\" data-title=\"Live RGB Cross-Attention Tracking\" data-desc=\"Estimates live 6-DoF scene or object poses via one-way cross-attention against cached KV pairs without depth sensors or CAD priors.\">\n                <rect x=\"480\" y=\"64\" width=\"216\" height=\"126\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"588\" y=\"96\" text-anchor=\"middle\" class=\"svg-title\">Live Frame Cross-Attn</text>\n                <text x=\"588\" y=\"120\" text-anchor=\"middle\" class=\"svg-mono\">Reads Cached KV</text>\n                <text x=\"588\" y=\"144\" text-anchor=\"middle\" class=\"svg-sub\">No Depth / No Object Priors</text>\n              </g>\n              <line x1=\"696\" y1=\"127\" x2=\"722\" y2=\"127\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"6-DoF Pose Output\" data-desc=\"Real-time RGB-only scene & on-the-fly object tracking at ~27 FPS.\">\n                <rect x=\"724\" y=\"76\" width=\"110\" height=\"102\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"779\" y=\"114\" text-anchor=\"middle\" class=\"svg-title\">6-DoF Pose</text>\n                <text x=\"779\" y=\"136\" text-anchor=\"middle\" class=\"svg-mono\">~27 FPS</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Offline Multi-View Transformers & Depth/Prior-Heavy SLAM",
        "limitations": "Feed-forward multi-view 3D transformers (like **DUSt3R**, **VGGT**, and **π³**) process all frames jointly with **bidirectional self-attention**, making them offline and too slow for live tracking. Conversely, classical real-time pose trackers typically required **RGB-D depth sensors**, pre-scanned **3D object CAD models**, or task-specific training pipelines."
      },
      "achievedBreakthrough": {
        "tag": "Training-Free KV-Cache Mapping & Live Tracking",
        "mechanism": "KV-Tracker converts a pretrained offline multi-view geometry transformer (**π³**) into a live RGB-only tracker with zero retraining by splitting execution into two interleaved stages: **Mapping** computes **bidirectional self-attention** over keyframes to cache an **implicit 3D KV map**, while **Tracking** estimates live frame poses via **one-way cross-attention** against that KV cache.",
        "comparedGains": "Runs at up to ~27 FPS for RGB-only scene and **on-the-fly object pose tracking** across **TUM RGB-D**, **7-Scenes**, **Arctic**, and **OnePose** with zero retraining, depth sensors, or object priors."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 18,
      "key": "b3seg",
      "field": "classic",
      "track": [],
      "shortName": "B³-Seg",
      "title": "B³-Seg: Camera-Free, Training-Free 3DGS Segmentation via Analytic EIG and Beta–Bernoulli Bayesian Updates",
      "badge": "Main Track",
      "badgeType": "main",
      "authors": "Hiromichi Kamata, Samuel Arthur Munro, Fuminori Homma (Sony Group Corp., Pixomondo)",
      "arxivId": "2602.17134v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2602.17134v1/fig/top_image.drawio_new.png",
        "https://arxiv.org/html/2602.17134v1/fig/methodnew.drawio.png",
        "https://arxiv.org/html/2602.17134v1/fig/eig_explain_new.drawio.png",
        "https://arxiv.org/html/2602.17134v1/fig/qualitative_fixed.jpg"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2602.17134",
        "pdf": "https://arxiv.org/pdf/2602.17134",
        "html": "https://arxiv.org/html/2602.17134v1",
        "project": "https://sony.github.io/B3-Seg-project/",
        "code": ""
      },
      "simpleConcept": "Segments objects inside any pre-built 3D Gaussian Splat without original training cameras or retraining by picking informative views analytically and updating per-Gaussian Bayesian beliefs.",
      "breakthrough": "Performs active 3DGS segmentation without original training cameras or per-scene optimization by selecting views via closed-form Analytic EIG and updating per-Gaussian Beta-Bernoulli posteriors.",
      "metrics": "84.5 / 95.1 mIoU on LERF-Mask / 3D-OVS in 12.1s on RTX A6000—camera-free and training-free.",
      "caption": "Fig. 2 (x2) / Fig. 1 (x1): Samples N_cand spherical viewpoints around a pre-built 3DGS asset, selects the next-best view v★ via closed-form Analytic Expected Information Gain (EIG), runs Grounded SAM2 + CLIP reranking, and updates per-Gaussian Beta(a_i, b_i) posteriors over 20 steps with a provable (1 − 1/e) greedy submodular guarantee.",
      "schematicSvg": "<svg viewBox=\"0 0 860 240\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"1. Spherical Candidate Viewpoints\" data-desc=\"Samples N_cand candidate cameras around a pre-built 3DGS asset (camera-free).\">\n                <rect x=\"24\" y=\"22\" width=\"226\" height=\"68\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"137\" y=\"48\" text-anchor=\"middle\" class=\"svg-title\">1. Sample N_cand Views</text>\n                <text x=\"137\" y=\"68\" text-anchor=\"middle\" class=\"svg-sub\">Spherical • Camera-Free</text>\n              </g>\n              <line x1=\"250\" y1=\"56\" x2=\"586\" y2=\"56\" class=\"svg-arrow-rose\" marker-end=\"url(#arr-rose)\"/>\n              <g class=\"svg-node\" data-title=\"2. Analytic Expected Information Gain (EIG)\" data-desc=\"Selects optimal next-best view v★ in closed form with a provable (1 − 1/e) greedy submodular guarantee.\">\n                <rect x=\"590\" y=\"22\" width=\"246\" height=\"68\" rx=\"8\" class=\"box-rose\"/>\n                <text x=\"713\" y=\"48\" text-anchor=\"middle\" class=\"svg-title\" style=\"fill:var(--accent-rose);\">2. Analytic EIG → v★</text>\n                <text x=\"713\" y=\"68\" text-anchor=\"middle\" class=\"svg-mono\">(1 − 1/e) Submodular Guarantee</text>\n              </g>\n              <line x1=\"713\" y1=\"90\" x2=\"713\" y2=\"146\" class=\"svg-arrow-blue\" marker-end=\"url(#arr-blue)\"/>\n              <g class=\"svg-node\" data-title=\"3. Grounded SAM2 + CLIP Reranking\" data-desc=\"Renders v★ and segments queried object with 2D foundation models.\">\n                <rect x=\"590\" y=\"150\" width=\"246\" height=\"68\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"713\" y=\"176\" text-anchor=\"middle\" class=\"svg-title\">3. Grounded SAM2 + CLIP</text>\n                <text x=\"713\" y=\"196\" text-anchor=\"middle\" class=\"svg-sub\">2D Mask &amp; Reranking on v★</text>\n              </g>\n              <line x1=\"590\" y1=\"184\" x2=\"254\" y2=\"184\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"4. Beta-Bernoulli Bayesian Update\" data-desc=\"Updates per-Gaussian Beta(a_i, b_i) posteriors over 20 steps (84.5 / 95.1 mIoU in 12.1s).\">\n                <rect x=\"24\" y=\"150\" width=\"226\" height=\"68\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"137\" y=\"176\" text-anchor=\"middle\" class=\"svg-title\">4. Beta(a_i, b_i) Update</text>\n                <text x=\"137\" y=\"196\" text-anchor=\"middle\" class=\"svg-mono\">20 Steps • 12.1s A6000</text>\n              </g>\n              <line x1=\"137\" y1=\"150\" x2=\"137\" y2=\"94\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"Pre-Built 3DGS Scene\" data-desc=\"Zero training or per-scene feature distillation required.\">\n                <rect x=\"330\" y=\"92\" width=\"196\" height=\"56\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"428\" y=\"116\" text-anchor=\"middle\" class=\"svg-title\">3DGS Asset</text>\n                <text x=\"428\" y=\"134\" text-anchor=\"middle\" class=\"svg-mono\">84.5 / 95.1 mIoU</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "Camera-Dependent Per-Scene 3DGS Feature Distillation",
        "limitations": "Existing **3D Gaussian Splatting (3DGS) segmentation** methods require access to the original **multi-view training camera poses** and run slow **per-scene gradient optimization** to distill 2D semantic features (e.g., **CLIP/SAM**) into Gaussians. This breaks down on off-the-shelf 3DGS assets whose source cameras are unavailable and adds minutes of optimization per scene."
      },
      "achievedBreakthrough": {
        "tag": "Camera-Free Analytic EIG + Bayesian 3DGS Updates",
        "mechanism": "B³-Seg actively segments any pre-built 3DGS asset without original cameras or training by sampling **spherical candidate viewpoints**, picking the next-best view via closed-form **Analytic Expected Information Gain (EIG)**, running **Grounded SAM2 + CLIP reranking**, and updating per-Gaussian **Beta–Bernoulli posteriors** over 20 steps with a provable (1 − 1/e) **greedy submodular guarantee**.",
        "comparedGains": "Achieves 84.5 mIoU on **LERF-Mask** and 95.1 mIoU on **3D-OVS** in just 12.1 seconds on an RTX A6000—completely camera-free and training-free."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 19,
      "key": "unreflect",
      "field": "classic",
      "track": [
        "oral"
      ],
      "shortName": "UnReflectAnything",
      "title": "UnReflectAnything: RGB-Only Highlight Removal by Rendering Synthetic Specular Supervision",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Alberto Rota et al.",
      "arxivId": "2512.09583v1",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.09583v2/figures/highlights.png",
        "https://arxiv.org/html/2512.09583v2/figures/model.png",
        "https://arxiv.org/html/2512.09583v2/figures/tokeninpainter.png",
        "https://arxiv.org/html/2512.09583v2/figures/supervisionmasks.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.09583",
        "pdf": "https://arxiv.org/pdf/2512.09583",
        "html": "https://arxiv.org/html/2512.09583v1",
        "project": "https://alberto-rota.github.io/UnReflectAnything/",
        "code": "https://github.com/alberto-rota/UnReflectAnything"
      },
      "simpleConcept": "Removes glare and specular highlights from a single RGB photo—even in wet endoscopic surgery—by training on physically rendered synthetic reflections aligned in DINOv3 feature space.",
      "breakthrough": "Overcomes the lack of paired diffuse/specular ground truth by rendering physically plausible synthetic specularities supervised jointly by pixel albedo loss and frozen DINOv3 feature alignment.",
      "metrics": "Zero-shot generalization across natural and surgical/endoscopic domains; single-image RGB diffuse recovery.",
      "caption": "Fig. 1 (x1) / Method (x2): Removes specular highlights from single RGB images across natural indoor and endoscopic/surgical non-Lambertian scenes using synthetically rendered specular supervision aligned in DINOv3 feature space.",
      "schematicSvg": "<svg viewBox=\"0 0 860 225\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[280px]\">\n              <g class=\"svg-node\" data-title=\"Clean Diffuse Scene\" data-desc=\"Source diffuse RGB imagery used to synthesize non-Lambertian reflections.\">\n                <rect x=\"14\" y=\"34\" width=\"136\" height=\"68\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"82\" y=\"64\" text-anchor=\"middle\" class=\"svg-title\">Clean Diffuse</text>\n                <text x=\"82\" y=\"82\" text-anchor=\"middle\" class=\"svg-sub\">Ground Truth</text>\n              </g>\n              <line x1=\"150\" y1=\"68\" x2=\"184\" y2=\"68\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"Synthetic Specular Renderer\" data-desc=\"Renders physically grounded specular highlights onto diffuse scenes.\">\n                <rect x=\"186\" y=\"34\" width=\"160\" height=\"68\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"266\" y=\"62\" text-anchor=\"middle\" class=\"svg-title\">Specular Renderer</text>\n                <text x=\"266\" y=\"82\" text-anchor=\"middle\" class=\"svg-sub\">Synthetic Supervision</text>\n              </g>\n              <line x1=\"346\" y1=\"68\" x2=\"380\" y2=\"68\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"RGB-Only Highlight Removal Net\" data-desc=\"Recovers diffuse albedo from a single RGB image without polarization or multi-view cues.\">\n                <rect x=\"382\" y=\"34\" width=\"166\" height=\"68\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"465\" y=\"62\" text-anchor=\"middle\" class=\"svg-title\">Highlight Removal</text>\n                <text x=\"465\" y=\"82\" text-anchor=\"middle\" class=\"svg-sub\">Single-Image RGB</text>\n              </g>\n              <line x1=\"548\" y1=\"68\" x2=\"582\" y2=\"68\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Zero-Shot Natural & Surgical Diffuse Output\" data-desc=\"Generalizes zero-shot across natural indoor and wet surgical/endoscopic scenes.\">\n                <rect x=\"584\" y=\"34\" width=\"260\" height=\"68\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"714\" y=\"62\" text-anchor=\"middle\" class=\"svg-title\">Zero-Shot Diffuse Recovery</text>\n                <text x=\"714\" y=\"82\" text-anchor=\"middle\" class=\"svg-sub\">Natural Indoor + Surgical / Endoscopic</text>\n              </g>\n              <g class=\"svg-node\" data-title=\"DINOv3 Feature-Space Alignment\" data-desc=\"Aligns predicted diffuse output with ground truth in frozen DINOv3 feature space alongside pixel albedo loss.\">\n                <rect x=\"242\" y=\"132\" width=\"376\" height=\"68\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"430\" y=\"160\" text-anchor=\"middle\" class=\"svg-title\">Dual Supervision: Pixel Albedo + Frozen DINOv3</text>\n                <text x=\"430\" y=\"180\" text-anchor=\"middle\" class=\"svg-mono\">Prevents texture washout &amp; domain overfitting</text>\n              </g>\n              <path d=\"M 82 102 L 82 166 L 238 166\" class=\"svg-arrow-dashed\" marker-end=\"url(#arr-std)\"/>\n              <path d=\"M 714 102 L 714 166 L 622 166\" class=\"svg-arrow-dashed\" marker-end=\"url(#arr-std)\"/>\n            </svg>",
      "priorParadigm": {
        "tag": "Paired-Data Specular Removal & Domain-Specific Heuristics",
        "limitations": "Previous single-image **specular highlight removal** methods depended either on hand-crafted **chromaticity heuristics** that fail on complex non-Lambertian surfaces, or on supervised networks trained on scarce real **paired diffuse/specular datasets**. Because acquiring true specular-free ground truth is nearly impossible in wet, moving environments like endoscopic surgery, prior models failed to generalize out of domain."
      },
      "achievedBreakthrough": {
        "tag": "Physically Rendered Synthetic Specular + DINOv3 Alignment",
        "mechanism": "UnReflectAnything bypasses real paired data collection by rendering physically plausible **synthetic specular highlights** onto diverse scenes and supervising single-image **RGB diffuse recovery** jointly with **pixel albedo loss** and frozen **DINOv3 semantic feature alignment**.",
        "comparedGains": "Achieves zero-shot single-image **RGB highlight removal** across both natural indoor scenes and wet **surgical/endoscopic domains** without domain-specific paired ground truth."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 20,
      "key": "r2seg",
      "field": "medical",
      "track": [
        "oral"
      ],
      "shortName": "R²-Seg",
      "title": "R²-Seg: Training-Free OOD Medical Tumor Segmentation via Anatomical Reasoning and Statistical Rejection",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Shuaike Shen, Ke Liu, Jiaqing Xie, Shangde Gao, Chunhua Shen, Ge Liu, Mireia Crispin-Ortuzar, Shangqi Gao (CMU, Cambridge, ZJU)",
      "arxivId": "2511.12691v1",
      "defaultFig": "x2.png",
      "fallbackOrder": [
        "x2.png",
        "x1.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.12691v1/figs/TTA_ID_OOD_new.png",
        "https://arxiv.org/html/2511.12691v1/RxTTA.png",
        "https://arxiv.org/html/2511.12691v1/exp_vis.png",
        "https://arxiv.org/html/2511.12691v1/figs/background_boxplot.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.12691",
        "pdf": "https://arxiv.org/pdf/2511.12691",
        "html": "https://arxiv.org/html/2511.12691v1",
        "project": "https://eurekashen.github.io/R2Seg/",
        "code": "https://github.com/Eurekashen/R2Seg"
      },
      "simpleConcept": "Segments out-of-distribution clinical tumors with zero retraining by pairing an LLM anatomical ROI planner with GPU statistical permutation tests that filter out false-positive fragments.",
      "breakthrough": "Combines LLM anatomical ROI planning with GPU-backed two-sample MMD permutation testing and Benjamini–Hochberg FDR control to eliminate OOD tumor false positives without retraining.",
      "metrics": "Substantial gains in Dice, specificity, and sensitivity across multi-center, multi-modal OOD tumor benchmarks with zero parameter updates.",
      "caption": "Fig. 2 (x2) / Fig. 1 (x1): Three-stage training-free Reason-and-Reject pipeline: (1) LLM anatomical planner proposes anchor organs and hierarchical ROIs, (2) BioMedParse generates candidate tumor components within ROIs, (3) GPU-backed two-sample MMD permutation tests + Benjamini–Hochberg FDR control reject false-positive OOD fragments.",
      "schematicSvg": "<svg viewBox=\"0 0 860 230\" preserveAspectRatio=\"xMidYMid meet\" class=\"w-full h-auto max-h-[290px]\">\n              <g class=\"svg-node\" data-title=\"OOD Clinical Slice + Tumor Prompt\" data-desc=\"Unseen multi-center CT/MRI slice paired with a natural language tumor prompt.\">\n                <rect x=\"12\" y=\"58\" width=\"124\" height=\"106\" rx=\"8\" class=\"box-slate\"/>\n                <text x=\"74\" y=\"96\" text-anchor=\"middle\" class=\"svg-title\">OOD CT/MRI</text>\n                <text x=\"74\" y=\"116\" text-anchor=\"middle\" class=\"svg-sub\">+ Tumor Prompt</text>\n              </g>\n              <line x1=\"136\" y1=\"111\" x2=\"162\" y2=\"111\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"Stage 1: LLM Anatomical Planner\" data-desc=\"Proposes anatomically valid anchor organs and hierarchical ROIs.\">\n                <rect x=\"164\" y=\"48\" width=\"166\" height=\"126\" rx=\"8\" class=\"box-blue\"/>\n                <text x=\"247\" y=\"80\" text-anchor=\"middle\" class=\"svg-title\">1. LLM Planner</text>\n                <text x=\"247\" y=\"104\" text-anchor=\"middle\" class=\"svg-sub\">Anchor Organs</text>\n                <text x=\"247\" y=\"124\" text-anchor=\"middle\" class=\"svg-sub\">Hierarchical ROIs</text>\n              </g>\n              <line x1=\"330\" y1=\"111\" x2=\"356\" y2=\"111\" class=\"svg-arrow\" marker-end=\"url(#arr-std)\"/>\n              <g class=\"svg-node\" data-title=\"Stage 2: BioMedParse Candidates\" data-desc=\"Generates candidate tumor connected components within proposed ROIs.\">\n                <rect x=\"358\" y=\"48\" width=\"150\" height=\"126\" rx=\"8\" class=\"box-purple\"/>\n                <text x=\"433\" y=\"86\" text-anchor=\"middle\" class=\"svg-title\">2. BioMedParse</text>\n                <text x=\"433\" y=\"112\" text-anchor=\"middle\" class=\"svg-sub\">ROI Candidate</text>\n                <text x=\"433\" y=\"130\" text-anchor=\"middle\" class=\"svg-sub\">Components</text>\n              </g>\n              <line x1=\"508\" y1=\"111\" x2=\"534\" y2=\"111\" class=\"svg-arrow-rose\" marker-end=\"url(#arr-rose)\"/>\n              <g class=\"svg-node\" data-title=\"Stage 3: MMD Permutation + BH FDR Rejection\" data-desc=\"GPU-backed two-sample MMD permutation tests + Benjamini-Hochberg FDR control reject false-positive OOD fragments.\">\n                <rect x=\"536\" y=\"40\" width=\"188\" height=\"142\" rx=\"8\" class=\"box-amber\"/>\n                <text x=\"630\" y=\"70\" text-anchor=\"middle\" class=\"svg-title\">3. Statistical Reject</text>\n                <text x=\"630\" y=\"96\" text-anchor=\"middle\" class=\"svg-mono\">GPU 2-Sample MMD</text>\n                <text x=\"630\" y=\"116\" text-anchor=\"middle\" class=\"svg-mono\">Permutation Test</text>\n                <text x=\"630\" y=\"140\" text-anchor=\"middle\" class=\"svg-sub\">Benjamini–Hochberg FDR</text>\n              </g>\n              <line x1=\"724\" y1=\"111\" x2=\"748\" y2=\"111\" class=\"svg-arrow-emerald\" marker-end=\"url(#arr-em)\"/>\n              <g class=\"svg-node\" data-title=\"Zero-Tuning OOD Tumor Mask\" data-desc=\"High Dice, specificity, and sensitivity across OOD benchmarks with zero parameter updates.\">\n                <rect x=\"750\" y=\"58\" width=\"98\" height=\"106\" rx=\"8\" class=\"box-emerald\"/>\n                <text x=\"799\" y=\"102\" text-anchor=\"middle\" class=\"svg-title\">OOD Mask</text>\n                <text x=\"799\" y=\"124\" text-anchor=\"middle\" class=\"svg-mono\">Zero Tuning</text>\n              </g>\n            </svg>",
      "priorParadigm": {
        "tag": "OOD-Fragile Medical Segmenters Needing Site Retraining",
        "limitations": "Medical foundation segmentation models (such as **BioMedParse**) suffer severe **false-positive hallucinations** when deployed on **out-of-distribution (OOD) clinical scans** from unseen hospitals, scanners, or tumor subtypes. Adapting them traditionally required collecting expert-annotated target-center masks and running costly **parameter fine-tuning**."
      },
      "achievedBreakthrough": {
        "tag": "Training-Free Anatomical Planning + Statistical Rejection",
        "mechanism": "R²-Seg introduces a three-stage training-free **Reason-and-Reject pipeline**: an **LLM anatomical planner** proposes anchor organs and **hierarchical ROIs**, **BioMedParse** generates candidate tumor components inside those ROIs, and GPU-backed two-sample **MMD permutation tests** with **Benjamini–Hochberg FDR control** statistically reject false-positive OOD fragments.",
        "comparedGains": "Delivers substantial gains in **Dice**, specificity, and sensitivity across multi-center, multi-modal **OOD tumor segmentation** benchmarks with zero parameter updates or target-site retraining."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 21,
      "key": "kaleido",
      "field": "medical",
      "track": [
        "oral"
      ],
      "shortName": "Kaleidoscopic Scintillation",
      "title": "Kaleidoscopic Scintillation Event Imaging",
      "badge": "Highlight",
      "badgeType": "oral",
      "authors": "Alex Bocchieri, John Mamish, David Appleyard, Andreas Velten (UW–Madison, Georgia Tech, Ubicept)",
      "arxivId": "2512.03216v2",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.03216v2/figures/teaser_new.jpg",
        "https://arxiv.org/html/2512.03216v2/figures/trunc_plus_config.png",
        "https://arxiv.org/html/2512.03216v2/figures/trunc_horiz.png",
        "https://arxiv.org/html/2512.03216v2/figures/exp_setup.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.03216",
        "pdf": "https://arxiv.org/pdf/2512.03216",
        "html": "https://arxiv.org/html/2512.03216v2",
        "project": "https://bocchs.github.io/kaleidoscopic_scintillator",
        "code": "https://github.com/bocchs/kaleidoscopic_scintillator"
      },
      "simpleConcept": "Places a mirrored square-pyramid scintillator in front of a single-photon SPAD camera so mirror reflections encode 3D gamma-ray event positions recoverable via a physics-based GMM.",
      "breakthrough": "Reformulates 3D high-energy γ-ray localization as multi-view mirror computational vision using a square-pyramid specular scintillator, a commercial CMOS SPAD camera, and a physics-embedded (K+1)-component GMM.",
      "metrics": "Validated on gamma-ray single-photon SPAD captures; enables 3D radiation event localization from very few photons.",
      "caption": "Fig. 1 (x1) / Reflections & GMM (x2–x4): A square-pyramid specular kaleidoscopic scintillator increases photon collection onto a commercial CMOS SPAD camera while preserving 3D spatial information via mirror reflections; a physics-embedded Gaussian Mixture Model (GMM) recovers single high-energy particle 3D event locations by maximum likelihood.",
      "conceptDiagram": [
        {
          "tag": "Optics",
          "title": "Kaleidoscopic Pyramid",
          "mono": "Specular Mirror Cavity",
          "sub": "Boosts photon capture",
          "color": "slate",
          "desc": "A square-pyramid specular scintillator increases photon collection efficiency while encoding 3D event coordinates through multi-view mirror reflections."
        },
        {
          "tag": "Sensor",
          "title": "CMOS SPAD Camera",
          "mono": "Single-Photon Arrival",
          "sub": "Few-photon γ-ray hits",
          "color": "blue",
          "desc": "Commercial single-photon avalanche diode (SPAD) array captures sparse scintillation photons from individual high-energy gamma-ray interactions."
        },
        {
          "tag": "Inference",
          "title": "Physics-Embedded GMM",
          "mono": "(K+1)-Component MLE",
          "sub": "Direct + virtual mirrors",
          "color": "purple",
          "desc": "A physics-grounded Gaussian Mixture Model jointly explains direct and reflected photon clusters to maximize 3D localization likelihood."
        },
        {
          "tag": "Output",
          "title": "3D Event Localization",
          "mono": "High-Energy γ-Ray (x,y,z)",
          "sub": "Single-shot 3D recovery",
          "color": "emerald",
          "desc": "Recovers precise 3D scintillation event coordinates from very few photons, reformulating radiation imaging as multi-view mirror vision."
        }
      ],
      "priorParadigm": {
        "tag": "Heavy Collimated Detectors & Photon-Starved 3D Gamma Imaging",
        "limitations": "Localizing high-energy **gamma-ray scintillation events** in 3D traditionally required bulky **mechanical collimators**, custom **multi-sided photodetector arrays**, or **dense pixelated crystals** that discard scarce photons and drive up hardware cost. Standard single-view cameras cannot recover 3D event depth inside a crystal from only a handful of detected scintillation photons."
      },
      "achievedBreakthrough": {
        "tag": "Mirror-Encoded Multi-View SPAD + Physics-Embedded GMM",
        "mechanism": "Kaleidoscopic Scintillation places a **mirrored square-pyramid specular scintillator** in front of a commercial **CMOS SPAD camera**: internal mirror reflections boost photon collection while encoding **virtual multi-view 3D parallax** onto a single sensor. A physics-embedded **(K+1)-component Gaussian Mixture Model** recovers single-event 3D coordinates by **maximum likelihood**.",
        "comparedGains": "Validated on real **gamma-ray single-photon SPAD captures**, enabling 3D **radiation event localization** from very few photons using a single off-the-shelf **CMOS SPAD camera** instead of custom multi-detector arrays."
      },
      "hasOriginalFigure": true
    }
  ]
};
