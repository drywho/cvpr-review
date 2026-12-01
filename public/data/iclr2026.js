window.CONFERENCES = window.CONFERENCES || {};
window.CONFERENCES["iclr2026"] = {
  "id": "iclr2026",
  "shortTitle": "ICLR 2026",
  "fullTitle": "14th International Conference on Learning Representations (ICLR 2026)",
  "badgeText": "ICLR 2026 • RIO DE JANEIRO, BRAZIL • APR 23–27, 2026",
  "year": "2026",
  "mainSubject": {
    "headline": "Streaming Video, Native 3D Worlds & Action-Conditioned Visual Representations",
    "summary": "At ICLR 2026 in Rio de Janeiro, computer vision and **multimodal representation learning** converged around real-time generative efficiency and grounded **3D/embodied world modeling**. Flagship orals replaced **quadratic attention** and heavy **cost volumes** with **linear-complexity video transformers**, seconds-scale **3D scene generators**, **contrastive self-improving VLMs**, and **world-model-backed robotic policies**.",
    "tags": [
      "Block-Linear Video DiT",
      "Seconds-Scale 3D Worlds",
      "Spatial & Contrastive VLMs",
      "World Action Models"
    ]
  },
  "kpis": [
    {
      "label": "Submissions",
      "value": "19,525",
      "sub": "Valid format-compliant papers",
      "accent": "emerald"
    },
    {
      "label": "Accepted Papers",
      "value": "5,355",
      "sub": "27.4% rate · ~225 Orals",
      "accent": "secondary"
    },
    {
      "label": "Venue",
      "value": "Rio, Brazil",
      "sub": "14th Annual ICLR Flagship",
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
    "title": "Visual Representations & World Models at ICLR 2026",
    "paragraphs": [
      "ICLR 2026 drew a record 19,525 valid submissions (5,355 accepted at a 27.4% overall rate, with roughly 225 Oral presentations), tightening selectivity relative to ICLR 2025's 32.1% acceptance rate. Across the vision and multimodal tracks, the defining architectural leap is causal, streaming, and linear-complexity modeling: SANA-Video and MotionStream collapse minute-long and interactive video synthesis into constant-memory and sub-second streaming loops, while STream3R and YoNoSplat bring causal KV-cached Transformers and single-model feedforward reconstruction to 3D Gaussian Splatting.",
      "Oral selections also underscored a deeper unification of generative priors, spatial reasoning, and physical action. FlashWorld and VIST3A bridge pretrained video generators with explicit 3D Gaussian decoders to synthesize consistent 3D worlds in seconds; WAFT and TRACE overturn long-standing classic CV assumptions by eliminating 4D cost volumes in optical flow and extracting zero-shot instance boundaries from diffusion self-attention; and MindCube, VC-STaR, UniVLA, and Ctrl-World push VLMs and robots from passive perception to mental spatial mapping and imagined policy rollouts."
    ],
    "trendTitle": "CV & Multimodal Momentum at ICLR 2026",
    "trendUnit": "Relative Oral / Spotlight Share",
    "trendBars": [
      {
        "label": "Streaming Video & Native 3D Worlds",
        "deltaText": "+46% Oral surge",
        "prevWidth": 40,
        "currWidth": 86,
        "color": "blue"
      },
      {
        "label": "World Action Models & Spatial VLMs",
        "deltaText": "+44% rapid rise",
        "prevWidth": 36,
        "currWidth": 80,
        "color": "purple"
      },
      {
        "label": "Feedforward & Causal 3D Reconstruction",
        "deltaText": "+38% expansion",
        "prevWidth": 34,
        "currWidth": 72,
        "color": "emerald"
      },
      {
        "label": "Heavy Cost-Volume / Per-Scene Optimization",
        "deltaText": "-26% shift to feedforward",
        "prevWidth": 44,
        "currWidth": 18,
        "color": "rose"
      }
    ],
    "trendFootnote": "Gray bar: ICLR 2025 baseline · Colored bar: ICLR 2026 vision & multimodal share."
  },
  "highlights": [
    {
      "paperKey": "sana-video",
      "award": "★ ICLR 2026 Oral · Efficient Video DiT",
      "title": "SANA-Video: Block Linear Diffusion Transformer",
      "oneLiner": "Replaces **quadratic attention** with **constant-memory block linear attention** for 16× faster 720p minute-length video generation on a single **RTX 5090**."
    },
    {
      "paperKey": "flashworld",
      "award": "★ ICLR 2026 Oral · 3D World Generation",
      "title": "FlashWorld: 3D Scene Generation in Seconds",
      "oneLiner": "**Cross-mode distillation** from **multi-view video diffusion** to **3D-oriented Gaussian generation** delivers 10–100× faster 3D scenes in ~4–7 seconds."
    },
    {
      "paperKey": "waft",
      "award": "★ ICLR 2026 Oral · Classic CV Paradigm Shift",
      "title": "WAFT: Warping-Alone Optical Flow",
      "oneLiner": "Eliminates heavy **4D cost volumes** entirely via **high-resolution warping** and iterative **DPT/ViT updates**, ranking #1 on **Spring**, **Sintel**, and **KITTI**."
    },
    {
      "paperKey": "vc-star",
      "award": "★ ICLR 2026 Oral · Self-Improving VLMs",
      "title": "VC-STaR: Contrastive Self-Taught Visual Reasoning",
      "oneLiner": "Uses **contrastive VQA image pairs** and the **VisCoR-55K** corpus to eliminate **visual hallucinations** during **VLM self-improvement**."
    },
    {
      "paperKey": "motionstream",
      "award": "★ ICLR 2026 Oral · Interactive Streaming Video",
      "title": "MotionStream: 29 FPS Interactive Video Control",
      "oneLiner": "Distills **bidirectional motion-conditioned video teachers** into **causal streaming students** with ~0.4s latency and real-time drag, camera, and motion control."
    }
  ],
  "takeaways": [
    {
      "num": "01",
      "color": "blue",
      "title": "Causal & Linear Complexity Takes Over Video and 3D",
      "desc": "**Quadratic full-sequence attention** is giving way to **block linear attention** (SANA-Video), **sliding-window causal sinks** (MotionStream), and **KV-cached causal 3D Transformers** (STream3R) that run in real time over long horizons."
    },
    {
      "num": "02",
      "color": "emerald",
      "title": "Video Priors Become Native 3D Scene Decoders",
      "desc": "Instead of slow **score distillation** or decoupled **multi-view reconstruction**, FlashWorld and VIST3A stitch or cross-distill **video diffusion** directly into **3D Gaussian decoders** for seconds-scale, view-consistent worlds."
    },
    {
      "num": "03",
      "color": "amber",
      "title": "VLMs and Robots Learn to Imagine Before Acting",
      "desc": "MindCube's **cognitive maps**, VC-STaR's **contrastive verification**, UniVLA's **discrete world-modeling tokens**, and Ctrl-World's **multi-view imagined rollouts** show that **internal simulation** is the key to spatial and embodied generalization."
    },
    {
      "num": "04",
      "color": "rose",
      "title": "Simpler Priors Beat Handcrafted Vision Heuristics",
      "desc": "WAFT drops **optical-flow cost volumes** for pure **high-res warping**, TRACE extracts **instance edges** directly from **diffusion self-attention** without masks, and ISCS aligns **2D slice noise** via **Slerp** to fix **3D medical volume discontinuities**."
    }
  ],
  "fieldSummaries": {
    "3d4d": "From offline bidirectional **SfM/bundle adjustment** and separate posed vs. unposed pipelines → to **causal KV-cached streaming 3D Transformers** (STream3R) and single-model **feedforward Gaussian splatting** (YoNoSplat) reconstructing 100-view scenes in seconds.",
    "3dgen": "From minutes-long **Score Distillation Sampling (SDS)** and decoupled **multi-view-then-reconstruct** stages → to cross-mode distilled (FlashWorld) and latent-stitched (VIST3A) **video-to-3D Gaussian decoders** generating consistent 3D worlds in 4–7 seconds.",
    "genvid": "From **quadratic-attention offline video DiTs** with exploding **KV caches** and multi-minute latency → to **constant-memory block linear attention** (SANA-Video) and **causal self-forcing streaming** (MotionStream) running at 29 FPS and 720p on accessible GPUs.",
    "vlm": "From passive **single-image VQA** and text-style self-training that amplifies **visual hallucinations** → to **contrastive visual self-improvement** (VC-STaR) and explicit **map-then-reason 3D cognitive mapping** from sparse views (MindCube).",
    "embodied": "From disjoint **vision-language-action adapters** and costly real-world policy evaluation → to unified **discrete autoregressive VLA world models** (UniVLA) and controllable **multi-view imagined rollouts** (Ctrl-World) that boost real-robot success by +44.7%.",
    "classic": "From quadratic-memory **4D optical-flow cost volumes** and mask-heavy **instance supervision** → to pure **high-resolution feature warping** with **pretrained ViTs** (WAFT) and zero-shot **diffusion self-attention edge distillation** (TRACE).",
    "medical": "From slice-independent **2D diffusion** with **z-axis discontinuities** or over-smoothed **Total Variation** and prohibitively heavy **3D diffusion** → to plug-and-play **Slerp noise-trajectory alignment** across adjacent slices (ISCS-Med3D) with sharper volumetric **MRI** and **CT**."
  },
  "papers": [
    {
      "id": 1,
      "key": "sana-video",
      "field": "genvid",
      "track": [
        "oral"
      ],
      "shortName": "SANA-Video",
      "title": "SANA-Video: Efficient Video Generation with Block Linear Diffusion Transformer",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Junsong Chen, Yuyang Zhao, Jincheng Yu, Ruihang Chu, Junyu Chen, Shuai Yang, Xianbang Wang, Yicheng Pan, Daquan Zhou, Huan Ling, Haozhe Liu, Hongwei Yi, Hao Zhang, Muyang Li, Yukang Chen, Han Cai, Sanja Fidler, Ping Luo, Song Han",
      "arxivId": "2509.24695",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2509.24695v2/teaser.png",
        "https://arxiv.org/html/2509.24695v2/model.png",
        "https://arxiv.org/html/2509.24695v2/fa_rope_relu_qksum.png",
        "https://arxiv.org/html/2509.24695v2/causal_la_mixffn.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2509.24695",
        "pdf": "https://arxiv.org/pdf/2509.24695",
        "html": "https://arxiv.org/html/2509.24695",
        "project": "https://nvlabs.github.io/Sana/",
        "code": "https://github.com/NVlabs/Sana"
      },
      "simpleConcept": "Standard video transformers slow down quadratically as clips get longer; SANA-Video switches to block-wise linear attention with a fixed-size memory state so a single consumer GPU can generate minute-long 720p videos rapidly.",
      "breakthrough": "Introduces a Linear DiT backbone paired with a Constant-Memory KV Cache for Block Linear Attention, exploiting linear attention's cumulative state to preserve global temporal context at fixed memory cost without an expanding KV cache.",
      "metrics": "Up to 16× latency speedup over comparable small video DiTs (Wan 2.1-1.3B, SkyReel-V2-1.3B); trained in 12 days on 64 H100s (~1% of MovieGen compute); deploys at 720×1280 with NVFP4 quantization on an RTX 5090.",
      "caption": "Block-linear Diffusion Transformer architecture with cumulative constant-memory state enabling autoregressive minute-length 720p video synthesis.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Text Prompt & Video Latents",
          "mono": "720×1280",
          "sub": "Spatiotemporal tokens",
          "color": "slate",
          "desc": "High-resolution video frames encoded into compact spatiotemporal latent blocks."
        },
        {
          "tag": "Core",
          "title": "Linear DiT Attention",
          "mono": "O(N) Complexity",
          "sub": "No quadratic softmax",
          "color": "blue",
          "desc": "Replaces vanilla self-attention with kernelized linear attention across massive video token sequences."
        },
        {
          "tag": "Method",
          "title": "Block Linear KV State",
          "mono": "Constant Memory",
          "sub": "Cumulative state",
          "color": "purple",
          "desc": "Autoregressively processes temporal blocks while summarizing global history in a fixed-size state."
        },
        {
          "tag": "Output",
          "title": "Minute-Long 720p Video",
          "mono": "16× Faster",
          "sub": "RTX 5090 NVFP4",
          "color": "emerald",
          "desc": "Synthesizes coherent long-horizon HD videos rapidly on consumer-grade GPU hardware."
        }
      ],
      "priorParadigm": {
        "tag": "Quadratic-Attention Offline Video DiTs",
        "limitations": "Prior **video Diffusion Transformers** (such as Wan 2.1, SkyReel-V2, and MovieGen) rely on **quadratic softmax self-attention** over all **spatiotemporal tokens**, causing compute and memory to explode as clip duration or resolution grows. Autoregressive extensions attempt to stretch video length via sliding windows or growing **KV caches**, which either lose long-range temporal consistency or hit severe VRAM ceilings on consumer GPUs."
      },
      "achievedBreakthrough": {
        "tag": "Constant-Memory Block Linear DiT",
        "mechanism": "SANA-Video replaces **quadratic softmax attention** with a kernelized **Linear DiT** backbone and introduces a **Constant-Memory KV Cache** for **Block Linear Attention**. Because linear attention accumulates global context into a **fixed-size state matrix** rather than storing every past token's keys and values, the model generates autoregressive temporal blocks across minute-long horizons at O(N) complexity and constant memory.",
        "comparedGains": "Delivers up to 16× lower latency than comparable small video DiTs (**Wan 2.1-1.3B** and **SkyReel-V2-1.3B**), trains in just 12 days on 64 H100s (~1% of MovieGen's compute budget), and runs minute-long 720×1280 video generation on a single consumer RTX 5090 with **NVFP4 quantization**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 2,
      "key": "motionstream",
      "field": "genvid",
      "track": [
        "oral"
      ],
      "shortName": "MotionStream",
      "title": "MotionStream: Real-Time Video Generation with Interactive Motion Controls",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Joonghyuk Shin, Zhengqi Li, Richard Zhang, Jun-Yan Zhu, Jaesik Park, Eli Shechtman, Xun Huang",
      "arxivId": "2511.01266",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.01266v5/teaser_v3.png",
        "https://arxiv.org/html/2511.01266v5/method_v5.png",
        "https://arxiv.org/html/2511.01266v5/attention_map.png",
        "https://arxiv.org/html/2511.01266v5/g_abl_qual.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.01266",
        "pdf": "https://arxiv.org/pdf/2511.01266",
        "html": "https://arxiv.org/html/2511.01266",
        "project": "https://joonghyuk.com/motionstream-web/",
        "code": ""
      },
      "simpleConcept": "Instead of waiting minutes for an offline video generator, MotionStream streams controllable video at nearly 30 FPS so users can paint motion paths or move a 3D camera live as frames appear.",
      "breakthrough": "Distills a bidirectional motion-conditioned video teacher into a causal student via Self-Forcing with Distribution Matching Distillation, combining sliding-window causal attention, attention sinks, and rolling KV-cache training for drift-free infinite streaming.",
      "metrics": "~0.4s initial latency and up to 29 FPS real-time streaming generation on a single NVIDIA H100 GPU with interactive trajectory painting, 3D camera control, and live motion transfer.",
      "caption": "Bidirectional-to-causal self-forcing distillation pipeline with attention sinks and rolling KV caches for sub-second interactive video streaming.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Live Motion Controls",
          "mono": "Traj / 3D Cam",
          "sub": "Interactive stream",
          "color": "slate",
          "desc": "User-painted trajectories, 3D camera poses, or motion transfer cues supplied on the fly."
        },
        {
          "tag": "Core",
          "title": "Self-Forcing Distillation",
          "mono": "BiDir → Causal",
          "sub": "DMD student",
          "color": "blue",
          "desc": "Distills a non-causal motion-augmented teacher into a fast few-step causal generator."
        },
        {
          "tag": "Method",
          "title": "Sliding Window + Sinks",
          "mono": "Rolling KV",
          "sub": "Infinite horizon",
          "color": "purple",
          "desc": "Trains with self-rollout KV cache rolling and attention sinks to prevent long-horizon drift."
        },
        {
          "tag": "Output",
          "title": "Interactive Video Stream",
          "mono": "29 FPS · 0.4s",
          "sub": "Single H100",
          "color": "emerald",
          "desc": "Delivers continuous real-time video synthesis responsive to live user edits."
        }
      ],
      "priorParadigm": {
        "tag": "Offline Bidirectional Motion-Controlled Diffusion",
        "limitations": "Previous motion- and camera-controlled video generators rely on **bidirectional, multi-step diffusion** over an entire fixed clip, forcing users to wait tens of seconds to minutes before seeing any result. Naively converting these models to **causal frame-by-frame streaming** introduces severe **exposure bias** and visual drift over long horizons as autoregressive errors compound."
      },
      "achievedBreakthrough": {
        "tag": "Causal Self-Forcing Streaming Distillation",
        "mechanism": "MotionStream distills a bidirectional motion-conditioned video teacher into a few-step causal student using **Self-Forcing** with **Distribution Matching Distillation (DMD)**. By combining **sliding-window causal attention**, persistent **attention sinks**, and **rolling KV-cache training** over self-generated rollouts, it keeps long-horizon streams visually stable while responding immediately to live motion cues.",
        "comparedGains": "Cuts offline multi-minute generation down to ~0.4s initial latency and up to 29 FPS interactive streaming on a single H100 GPU, enabling live **trajectory painting**, **3D camera control**, and real-time **motion transfer** over arbitrarily long horizons without drift."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 3,
      "key": "flashworld",
      "field": "3dgen",
      "track": [
        "oral"
      ],
      "shortName": "FlashWorld",
      "title": "FlashWorld: High-quality 3D Scene Generation within Seconds",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Xinyang Li, Tengfei Wang, Zixiao Gu, Shengchuan Zhang, Chunchao Guo, Liujuan Cao",
      "arxivId": "2510.13678",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2510.13678v1/teaser.png",
        "https://arxiv.org/html/2510.13678v1/input.png",
        "https://arxiv.org/html/2510.13678v1/cat3d.png",
        "https://arxiv.org/html/2510.13678v1/bolt3d.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2510.13678",
        "pdf": "https://arxiv.org/pdf/2510.13678",
        "html": "https://arxiv.org/html/2510.13678",
        "project": "",
        "code": "https://github.com/imlixinyang/FlashWorld"
      },
      "simpleConcept": "Rather than slowly generating 2D multi-view pictures and reconstructing a 3D scene afterward, FlashWorld directly generates a complete 3D Gaussian scene from a single image or text prompt in a few seconds.",
      "breakthrough": "Pre-trains a dual-mode diffusion model supporting both multi-view-oriented (MV) and 3D-oriented Gaussian generation from video priors, then applies cross-mode post-training distillation to transfer MV visual quality into a few-step, geometrically consistent 3D-oriented generator.",
      "metrics": "Generates full high-resolution 3D Gaussian scenes in ~4–7 seconds on A100/H100 GPUs—10× to 100× faster than prior multi-stage 3D scene generation pipelines while maintaining strong 3D consistency.",
      "caption": "Dual-mode pretraining and cross-mode distribution matching distillation bridging multi-view visual fidelity with native 3D Gaussian consistency.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Single Image or Text",
          "mono": "I23D / T23D",
          "sub": "Open-domain prompt",
          "color": "slate",
          "desc": "Accepts a single-view reference image or text description for open-world scene synthesis."
        },
        {
          "tag": "Core",
          "title": "Dual-Mode Video Prior",
          "mono": "MV + 3D Modes",
          "sub": "Joint pretraining",
          "color": "blue",
          "desc": "Unifies high-fidelity multi-view synthesis and 3D-oriented Gaussian prediction in one backbone."
        },
        {
          "tag": "Method",
          "title": "Cross-Mode Distillation",
          "mono": "Few-Step 3D",
          "sub": "Distribution match",
          "color": "purple",
          "desc": "Matches the 3D-oriented student distribution to the MV-oriented teacher while cutting denoising steps."
        },
        {
          "tag": "Output",
          "title": "Explicit 3D Scene",
          "mono": "4–7 Seconds",
          "sub": "10–100× speedup",
          "color": "emerald",
          "desc": "Outputs render-ready 3D Gaussian splats with consistent geometry across novel viewpoints."
        }
      ],
      "priorParadigm": {
        "tag": "Multi-Stage MV-to-3D Reconstruction Pipelines",
        "limitations": "Earlier 3D scene generators split the task into slow, decoupled stages—first synthesizing **2D multi-view images** or videos with many denoising steps, then running **per-scene 3D reconstruction** or optimization—taking minutes per scene. Conversely, direct **3D-native generators** often suffered from blurry textures and weaker open-world generalization than 2D/video diffusion priors."
      },
      "achievedBreakthrough": {
        "tag": "Cross-Mode Distilled Native 3DGS",
        "mechanism": "FlashWorld jointly pretrains a **dual-mode video-prior backbone** that supports both **multi-view-oriented (MV) generation** and **3D-oriented Gaussian splat prediction**, then runs **cross-mode distribution matching distillation**. This transfers the rich visual fidelity of the MV teacher directly into a few-step 3D-oriented student that outputs geometrically consistent **3D Gaussians** in one unified pass.",
        "comparedGains": "Compresses high-resolution **3D scene synthesis** from minutes down to ~4–7 seconds on A100/H100 GPUs—a 10× to 100× speedup over prior **multi-stage 3D scene pipelines**—while preserving multi-view geometric consistency from a single image or text prompt."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 4,
      "key": "vist3a",
      "field": "3dgen",
      "track": [
        "oral"
      ],
      "shortName": "VIST3A",
      "title": "VIST3A: Text-to-3D by Stitching a Multi-view Reconstruction Network to a Video Generator",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Hyojun Go, Dominik Narnhofer, Goutam Bhat, Prune Truong, Federico Tombari, Konrad Schindler",
      "arxivId": "2510.13454",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2510.13454v2/overview_figure.png",
        "https://arxiv.org/html/2510.13454v2/method_trial6.png",
        "https://arxiv.org/html/2510.13454v2/noise_image.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2510.13454",
        "pdf": "https://arxiv.org/pdf/2510.13454",
        "html": "https://arxiv.org/html/2510.13454",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Instead of training a 3D generator from scratch, VIST3A plugs a pretrained 3D reconstruction network directly into the internal features of a text-to-video model so it can decode text prompts straight into 3D scenes.",
      "breakthrough": "Introduces a latent model-stitching strategy that maps optimal intermediate layers of a pretrained text-to-video generator (e.g., Wan 2.1) into a feedforward multi-view 3D decoder, followed by direct reward fine-tuning to bypass slow Score Distillation Sampling (SDS).",
      "metrics": "Outperforms prior state-of-the-art Gaussian-splat text-to-3D pipelines on semantic alignment, 3D consistency, and visual realism without requiring from-scratch 3D diffusion pretraining.",
      "caption": "Model-stitching architecture connecting latent text-to-video features to a feedforward 3D Gaussian/pointmap decoder with direct reward fine-tuning.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Text Prompt",
          "mono": "T2V Latent",
          "sub": "Pretrained video prior",
          "color": "slate",
          "desc": "Encodes rich open-world semantics and spatiotemporal structure via a pretrained video generator."
        },
        {
          "tag": "Core",
          "title": "Latent Model Stitching",
          "mono": "Layer Alignment",
          "sub": "Zero scratch training",
          "color": "blue",
          "desc": "Connects optimal video diffusion latent layers directly to a feedforward multi-view 3D network."
        },
        {
          "tag": "Method",
          "title": "Direct Reward Finetuning",
          "mono": "No SDS Loop",
          "sub": "End-to-end alignment",
          "color": "purple",
          "desc": "Refines stitched 3D outputs via direct reward optimization for sharper geometry and text fidelity."
        },
        {
          "tag": "Output",
          "title": "3D Gaussians / Pointmaps",
          "mono": "Feedforward 3D",
          "sub": "High consistency",
          "color": "emerald",
          "desc": "Produces semantically faithful, multi-view consistent 3D assets and scenes in a single forward pass."
        }
      ],
      "priorParadigm": {
        "tag": "Score Distillation & Scratch 3D Pretraining",
        "limitations": "Prior text-to-3D pipelines either relied on **Score Distillation Sampling (SDS)**—which optimizes each 3D scene individually for tens of minutes and suffers from over-saturation and **Janus multi-face artifacts**—or required training dedicated **3D diffusion models** from scratch on scarce 3D datasets, limiting open-world semantic diversity."
      },
      "achievedBreakthrough": {
        "tag": "Latent Video-to-3D Model Stitching",
        "mechanism": "VIST3A bypasses from-scratch 3D pretraining by stitching a pretrained **feedforward multi-view 3D reconstruction network** directly onto optimal intermediate latent layers of a pretrained **text-to-video generator** (such as Wan 2.1). **Direct reward fine-tuning** then aligns the stitched decoder end-to-end, turning rich video-prior semantics straight into **3D Gaussians** or **pointmaps** in a single forward pass.",
        "comparedGains": "Eliminates iterative **SDS optimization loops** and scratch 3D diffusion pretraining while outperforming prior **Gaussian-splat text-to-3D baselines** on semantic alignment, 3D consistency, and visual realism."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 5,
      "key": "yonosplat",
      "field": "3d4d",
      "track": [
        "main"
      ],
      "shortName": "YoNoSplat",
      "title": "YoNoSplat: You Only Need One Model for Feedforward 3D Gaussian Splatting",
      "badge": "ICLR 2026",
      "badgeType": "main",
      "authors": "Botao Ye, Boqi Chen, Haofei Xu, Dániel Barath, Marc Pollefeys",
      "arxivId": "2511.07321",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.07321v1/pose_source.png",
        "https://arxiv.org/html/2511.07321v1/pipeline.png",
        "https://arxiv.org/html/2511.07321v1/nvs_dl3dv.png",
        "https://arxiv.org/html/2511.07321v1/nvs_re10k_noInput.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.07321",
        "pdf": "https://arxiv.org/pdf/2511.07321",
        "html": "https://arxiv.org/html/2511.07321",
        "project": "https://botaoye.github.io/yonosplat/",
        "code": ""
      },
      "simpleConcept": "Previous 3D reconstruction networks required separate models depending on whether camera positions were known or unknown; YoNoSplat handles any number of posed or unposed photos with one unified model.",
      "breakthrough": "Predicts per-view local 3D Gaussians, camera poses, and intrinsics jointly, stabilizing training with a 'Mix-Forcing' schedule (blending ground-truth and predicted poses), pairwise camera-distance normalization, and Intrinsic Condition Embedding (ICE).",
      "metrics": "State-of-the-art accuracy across both pose-free and pose-dependent feedforward 3DGS benchmarks; reconstructs 100-view scenes in just 2.69 seconds on an NVIDIA GH200 GPU.",
      "caption": "Unified feedforward 3DGS architecture aggregating per-view local Gaussians via Mix-Forcing pose scheduling and Intrinsic Condition Embeddings.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Arbitrary Multi-View Set",
          "mono": "Posed / Unposed",
          "sub": "Calibrated or raw",
          "color": "slate",
          "desc": "Accepts arbitrary numbers of images with or without known camera poses and intrinsics."
        },
        {
          "tag": "Core",
          "title": "Local Gaussian + Pose Head",
          "mono": "ICE + Scale Norm",
          "sub": "Joint prediction",
          "color": "blue",
          "desc": "Predicts per-view local 3D Gaussians, poses, and camera intrinsics with scale-ambiguity normalization."
        },
        {
          "tag": "Method",
          "title": "Mix-Forcing Aggregation",
          "mono": "GT + Pred Mix",
          "sub": "Prevents collapse",
          "color": "purple",
          "desc": "Gradually transitions from ground-truth to predicted poses during training to prevent exposure bias."
        },
        {
          "tag": "Output",
          "title": "Global 3DGS Scene",
          "mono": "100 Views / 2.69s",
          "sub": "Single unified model",
          "color": "emerald",
          "desc": "Reconstructs a coherent global 3D Gaussian scene ready for real-time novel-view rendering."
        }
      ],
      "priorParadigm": {
        "tag": "Split Posed vs. Unposed 3DGS Pipelines",
        "limitations": "Previous **feedforward 3D Gaussian Splatting** methods forced a rigid split: pose-dependent models broke down without external **SfM camera poses** (e.g., **COLMAP**), while pose-free models struggled with **scale ambiguity**, exposure bias between training and inference poses, and poor scaling to large view counts."
      },
      "achievedBreakthrough": {
        "tag": "Unified Mix-Forcing Feedforward 3DGS",
        "mechanism": "YoNoSplat unifies both regimes in a single model that jointly predicts per-view **local 3D Gaussians**, camera poses, and intrinsics, conditioned optionally via **Intrinsic Condition Embedding (ICE)**. **Pairwise camera-distance normalization** resolves scale ambiguity, while a **Mix-Forcing schedule** gradually blends ground-truth and predicted poses during training to prevent collapse and exposure bias.",
        "comparedGains": "Replaces separate **posed and pose-free models** with one unified network achieving SOTA accuracy across both benchmark regimes, reconstructing 100-view scenes in just 2.69 seconds on a single **NVIDIA GH200 GPU**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 6,
      "key": "stream3r",
      "field": "3d4d",
      "track": [
        "main"
      ],
      "shortName": "STream3R",
      "title": "STream3R: Scalable Sequential 3D Reconstruction with Causal Transformer",
      "badge": "ICLR 2026",
      "badgeType": "main",
      "authors": "Yushi Lan, Yi-Hang Luo, Fangzhou Hong, Shangchen Zhou, Honghua Chen, Zhaoyang Lyu, Shuai Yang, Bo Dai, Chen Change Loy, Xingang Pan",
      "arxivId": "2508.10893",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2508.10893v1/teaser_arxiv.png",
        "https://arxiv.org/html/2508.10893v1/pipeline-v2.png",
        "https://arxiv.org/html/2508.10893v1/qualitive_comparisons.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2508.10893",
        "pdf": "https://arxiv.org/pdf/2508.10893",
        "html": "https://arxiv.org/html/2508.10893",
        "project": "https://nirvanalan.github.io/projects/stream3r",
        "code": "https://github.com/NIRVANALAN/STream3R"
      },
      "simpleConcept": "STream3R treats streaming 3D reconstruction like a language model reading words one by one—using a causal Transformer with a KV cache to build 3D maps online as each new video frame arrives.",
      "breakthrough": "Reformulates dense multi-view pointmap prediction and camera registration from bidirectional global attention into a decoder-only causal Transformer, unlocking LLM-compatible scaling and online streaming over long static and dynamic videos.",
      "metrics": "Eliminates quadratic all-to-all global optimization overhead, scaling smoothly to long unstructured video streams with strong generalization to dynamic scenes.",
      "caption": "Decoder-only causal Transformer with KV-cached geometric memory for online sequential pointmap and camera reconstruction.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Online Video Stream",
          "mono": "Frame t_1...t_N",
          "sub": "Static or dynamic",
          "color": "slate",
          "desc": "Processes unstructured image streams frame-by-frame as they arrive in real time."
        },
        {
          "tag": "Core",
          "title": "Causal 3D Transformer",
          "mono": "Decoder-Only",
          "sub": "LLM-style infra",
          "color": "blue",
          "desc": "Applies causal attention masks over sequential frame tokens rather than global bidirectional pairs."
        },
        {
          "tag": "Method",
          "title": "Geometric KV-Cache",
          "mono": "Streaming State",
          "sub": "No global BA",
          "color": "purple",
          "desc": "Reuses cached geometric keys and values from prior frames to register new observations incrementally."
        },
        {
          "tag": "Output",
          "title": "Sequential Pointmaps",
          "mono": "Online 3D + Pose",
          "sub": "Dynamic-robust",
          "color": "emerald",
          "desc": "Outputs dense 3D pointmaps and camera trajectories continuously without offline global optimization."
        }
      ],
      "priorParadigm": {
        "tag": "Bidirectional All-to-All 3D Reconstruction",
        "limitations": "Recent **feedforward 3D reconstruction transformers** (such as **DUSt3R/MASt3R**-style global alignment and bidirectional multi-view models) require **all-to-all pairwise attention** or offline **global bundle adjustment** across the entire image set. This incurs quadratic memory and compute scaling with frame count, preventing real-time online reconstruction on long or dynamic video streams."
      },
      "achievedBreakthrough": {
        "tag": "LLM-Style Causal KV-Cached 3D Transformer",
        "mechanism": "STream3R reformulates sequential **pointmap** and **camera pose estimation** as a **decoder-only causal Transformer** with a **geometric KV cache**. Each incoming frame attends only to cached geometric keys and values from prior frames, bringing LLM-compatible incremental inference and scaling directly to online 3D mapping.",
        "comparedGains": "Eliminates quadratic **all-to-all global optimization** overhead and offline **bundle adjustment**, enabling continuous **online 3D reconstruction** over long unstructured static and dynamic video streams."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 7,
      "key": "vc-star",
      "field": "vlm",
      "track": [
        "oral"
      ],
      "shortName": "VC-STaR",
      "title": "Through the Lens of Contrast: Self-Improving Visual Reasoning in VLMs",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Zhiyu Pan, Yizheng Wu, Jiashen Hua, Junyi Feng, Shaotian Yan, Bing Deng, Zhiguo Cao, Jieping Ye",
      "arxivId": "2603.02556",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2603.02556v1/fig1_1.png",
        "https://arxiv.org/html/2603.02556v1/fig1_2.png",
        "https://arxiv.org/html/2603.02556v1/VisCoR55K.png",
        "https://arxiv.org/html/2603.02556v1/datacuration.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2603.02556",
        "pdf": "https://arxiv.org/pdf/2603.02556",
        "html": "https://arxiv.org/html/2603.02556",
        "project": "",
        "code": "https://github.com/zhiyupan42/VC-STaR"
      },
      "simpleConcept": "When VLMs try to teach themselves to reason like text LLMs, they often hallucinate image details; VC-STaR shows them two visually similar images side by side so they must spot real visual differences before reasoning.",
      "breakthrough": "Proposes the Visual Contrastive Self-Taught Reasoner (VC-STaR) and curates the VisCoR-55K contrastive VQA dataset, filtering out easy samples that cause overthinking and grounding intermediate chain-of-thought steps in contrastive visual cues.",
      "metrics": "Consistently outperforms standard self-improvement baselines and SOTA visual reasoning datasets across Qwen2.5-VL-3B/7B and InternVL2.5-8B on MMVP, HallusionBench, MME-RealWorld, and visual math benchmarks.",
      "caption": "Visual Contrastive Self-Taught Reasoner (VC-STaR) pipeline curating hard contrastive VQA pairs (VisCoR-55K) to suppress visual hallucinations.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Contrastive Image Pairs",
          "mono": "Hard VQA Pairs",
          "sub": "Similar visuals",
          "color": "slate",
          "desc": "Pairs two visually close images with synonymous questions while filtering out trivial samples."
        },
        {
          "tag": "Core",
          "title": "Contrastive Cue Mining",
          "mono": "VC-STaR",
          "sub": "Grounded rationales",
          "color": "blue",
          "desc": "Forces the VLM to identify exact visual discrepancies rather than guessing from language priors."
        },
        {
          "tag": "Method",
          "title": "VisCoR-55K Bootstrapping",
          "mono": "55K Verified CoT",
          "sub": "Self-improvement",
          "color": "purple",
          "desc": "Retains verified, hallucination-free rationales to iteratively fine-tune stronger visual reasoners."
        },
        {
          "tag": "Output",
          "title": "Faithful VLM Reasoning",
          "mono": "MMVP / Hallusion",
          "sub": "Model-agnostic",
          "color": "emerald",
          "desc": "Boosts accuracy and slashes visual hallucinations across Qwen2.5-VL and InternVL2.5 families."
        }
      ],
      "priorParadigm": {
        "tag": "Text-Style Single-Image VLM Self-Training",
        "limitations": "Standard self-improvement pipelines (such as **STaR-style bootstrapping**) adapted from text LLMs train VLMs on **single-image VQA chains** where correct final answers can still rest on **hallucinated visual details** or **language-prior shortcuts**. Including easy examples further triggers unproductive overthinking without forcing the model to ground its reasoning in actual pixel evidence."
      },
      "achievedBreakthrough": {
        "tag": "Contrastive Visual Self-Taught Reasoning",
        "mechanism": "VC-STaR pairs visually similar images with synonymous questions and filters out trivial samples to curate the **VisCoR-55K** contrastive VQA corpus. By requiring the VLM to articulate exact **visual differences** between paired images before answering, it grounds intermediate **chain-of-thought** steps in genuine visual cues and suppresses hallucinated rationales.",
        "comparedGains": "Consistently outperforms standard self-improvement baselines and prior visual reasoning datasets across Qwen2.5-VL-3B/7B and InternVL2.5-8B on **MMVP**, **HallusionBench**, **MME-RealWorld**, and visual math benchmarks."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 8,
      "key": "mindcube",
      "field": "vlm",
      "track": [
        "main"
      ],
      "shortName": "MindCube",
      "title": "MindCube: Spatial Mental Modeling from Limited Views",
      "badge": "ICLR 2026",
      "badgeType": "main",
      "authors": "Qineng Wang, Baiqiao Yin, Pingyue Zhang, Jianshu Zhang, Kangrui Wang, Zihan Wang, Jieyu Zhang, Keshigeyan Chandrasegaran, Han Liu, Ranjay Krishna, Saining Xie, Jiajun Wu, Li Fei-Fei, Manling Li",
      "arxivId": "2506.21458",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2506.21458v2/teaser-updated.png",
        "https://arxiv.org/html/2506.21458v2/examples.png",
        "https://arxiv.org/html/2506.21458v2/data_example.png",
        "https://arxiv.org/html/2506.21458v2/figs/arkitscenes_40958767.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2506.21458",
        "pdf": "https://arxiv.org/pdf/2506.21458",
        "html": "https://arxiv.org/html/2506.21458",
        "project": "https://mind-cube.github.io/",
        "code": "https://github.com/mll-lab-nu/MindCube"
      },
      "simpleConcept": "Humans can glance at two or three photos of a room and mentally picture the whole layout; MindCube shows current VLMs fail near chance on this skill—unless trained to build an internal cognitive map before answering.",
      "breakthrough": "Introduces the MindCube benchmark (21,154 questions over 3,268 images) evaluating positions, orientations, and what-if dynamics from 2–4 limited views, alongside a synergistic 'map-then-reason' SFT + RL pipeline that explicitly generates cognitive maps.",
      "metrics": "Exposes near-random performance of passive frontier VLMs on 3D mental modeling; 'map-then-reason' SFT combined with RL lifts spatial reasoning accuracy dramatically up to ~70.7% on MindCube.",
      "caption": "MindCube benchmark taxonomy (cognitive mapping, perspective-taking, mental simulation) and map-then-reason SFT+RL training framework.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "2–4 Partial Views",
          "mono": "Sparse RGB",
          "sub": "3,268 scenes",
          "color": "slate",
          "desc": "Provides only a handful of limited-overlap viewpoints of an unseen 3D environment."
        },
        {
          "tag": "Core",
          "title": "Cognitive Map Generation",
          "mono": "Map-then-Reason",
          "sub": "Explicit layout",
          "color": "blue",
          "desc": "Trains the VLM to first construct an explicit internal spatial map of object positions and cameras."
        },
        {
          "tag": "Method",
          "title": "SFT + RL Reasoning",
          "mono": "21,154 QA",
          "sub": "Perspective & dynamics",
          "color": "purple",
          "desc": "Reinforcement learning over map-grounded chains optimizes perspective-taking and what-if simulation."
        },
        {
          "tag": "Output",
          "title": "3D Mental Model",
          "mono": "~70.7% Acc",
          "sub": "Beats passive VLMs",
          "color": "emerald",
          "desc": "Answers unseen-viewpoint layout, orientation, and movement questions far beyond chance."
        }
      ],
      "priorParadigm": {
        "tag": "Passive 2D Recognition in Frontier VLMs",
        "limitations": "Existing VLMs treat multi-view inputs as flat **2D visual tokens** and attempt to answer spatial questions directly without building a persistent **3D layout representation**. When given only 2–4 sparse, limited-overlap views of an unseen room, frontier VLMs collapse to near-random performance on cross-view orientation, **perspective-taking**, and what-if movement queries."
      },
      "achievedBreakthrough": {
        "tag": "Map-then-Reason Cognitive Spatial Modeling",
        "mechanism": "MindCube introduces a 21,154-question **spatial mental modeling** benchmark over 3,268 sparse-view scenes and pairs it with a synergistic **'map-then-reason' SFT + RL** training framework. Instead of jumping straight to an answer, the VLM first generates an explicit internal **cognitive map** of object positions and camera poses, then reasons over that map via **reinforcement learning**.",
        "comparedGains": "Transforms near-chance passive VLM performance on sparse-view **3D mental modeling** into ~70.7% accuracy on **MindCube**, demonstrating substantial gains in **perspective-taking** and spatial what-if simulation."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 9,
      "key": "univla",
      "field": "embodied",
      "track": [
        "main"
      ],
      "shortName": "UniVLA",
      "title": "Unified Vision-Language-Action Model",
      "badge": "ICLR 2026",
      "badgeType": "main",
      "authors": "Yuqi Wang, Xinghang Li, Wenxuan Wang, Junbo Zhang, Yingyan Li, Yuntao Chen, Xinlong Wang, Zhaoxiang Zhang",
      "arxivId": "2506.19850",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2506.19850v1/teaserv1.png",
        "https://arxiv.org/html/2506.19850v1/pipelinev2.png",
        "https://arxiv.org/html/2506.19850v1/visual_demo.png",
        "https://arxiv.org/html/2506.19850v1/songling.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2506.19850",
        "pdf": "https://arxiv.org/pdf/2506.19850",
        "html": "https://arxiv.org/html/2506.19850",
        "project": "",
        "code": ""
      },
      "simpleConcept": "UniVLA turns images, text instructions, and robot motor commands into one shared token language—and trains the robot to predict future visual frames before acting so it learns physical cause-and-effect.",
      "breakthrough": "Natively models vision, language, and action sequences as discrete autoregressive tokens, incorporating a world-modeling post-training stage on large-scale video to capture causal dynamics across manipulation and autonomous driving.",
      "metrics": "Achieves 95.5% average success on LIBERO (beating π0-FAST at 85.5%), sets new SOTA on CALVIN long-horizon manipulation, reaches 69.8% on SimplerEnv Bridge, and transfers to real-world ALOHA robots and NAVSIM driving.",
      "caption": "Unified discrete autoregressive tokenization of vision, language, and action with world-modeling post-training for generalist embodied control.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Video, Language & State",
          "mono": "Discrete Tokens",
          "sub": "Unified vocabulary",
          "color": "slate",
          "desc": "Tokenizes visual observations, task instructions, and historical actions into a single sequence."
        },
        {
          "tag": "Core",
          "title": "Autoregressive Backbone",
          "mono": "Next-Token VLA",
          "sub": "Internet video pretrain",
          "color": "blue",
          "desc": "Jointly models multimodal transitions using a unified decoder-only Transformer."
        },
        {
          "tag": "Method",
          "title": "World-Model Post-Training",
          "mono": "Causal Dynamics",
          "sub": "Future prediction",
          "color": "purple",
          "desc": "Interleaves future-frame prediction with action generation to internalize physical consequences."
        },
        {
          "tag": "Output",
          "title": "Generalist Robot Policy",
          "mono": "95.5% LIBERO",
          "sub": "ALOHA & NAVSIM",
          "color": "emerald",
          "desc": "Executes long-horizon manipulation and driving tasks across simulated and real embodiments."
        }
      ],
      "priorParadigm": {
        "tag": "Disjoint VLA Adapters Without World Dynamics",
        "limitations": "Conventional **Vision-Language-Action (VLA)** models bolt continuous **action heads** or diffusion decoders onto frozen VLM backbones and train purely via reactive **imitation learning** from observations to actions. Without modeling how the physical environment evolves over time, these policies struggle to leverage unlabeled internet video and generalize poorly on long-horizon tasks."
      },
      "achievedBreakthrough": {
        "tag": "Unified Autoregressive VLA World Model",
        "mechanism": "UniVLA discretizes visual observations, language instructions, and robot actions into a single **shared token vocabulary** processed by a unified **autoregressive Transformer**. A dedicated **world-modeling post-training** stage interleaves **future-frame prediction** with action generation on large-scale video so the policy internalizes physical cause-and-effect before acting.",
        "comparedGains": "Reaches 95.5% average success on **LIBERO**—surpassing **π0-FAST** (85.5%) by +10.0 points—sets new SOTA on **CALVIN** long-horizon manipulation, hits 69.8% on SimplerEnv Bridge, and transfers cleanly to real-world ALOHA robots and NAVSIM autonomous driving."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 10,
      "key": "ctrl-world",
      "field": "embodied",
      "track": [
        "main"
      ],
      "shortName": "Ctrl-World",
      "title": "Ctrl-World: A Controllable Generative World Model for Robot Manipulation",
      "badge": "ICLR 2026",
      "badgeType": "main",
      "authors": "Yanjiang Guo, Lucy Xiaoyang Shi, Jianyu Chen, Chelsea Finn",
      "arxivId": "2510.10125",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2510.10125v3/fig1_v4.png",
        "https://arxiv.org/html/2510.10125v3/fig2_2.png",
        "https://arxiv.org/html/2510.10125v3/figure5_v2.png",
        "https://arxiv.org/html/2510.10125v3/figure4_3.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2510.10125",
        "pdf": "https://arxiv.org/pdf/2510.10125",
        "html": "https://arxiv.org/html/2510.10125",
        "project": "https://ctrl-world.github.io/",
        "code": "https://github.com/Robert-gyj/Ctrl-World"
      },
      "simpleConcept": "Testing and improving robot policies in the real world is slow and expensive; Ctrl-World acts as a multi-camera video simulator where a robot policy can practice 20-second tasks in imagination and learn from its own imagined successes.",
      "breakthrough": "Combines joint multi-view video prediction (third-person + wrist cameras), frame-level action-chunk cross-attention, and pose-conditioned memory retrieval trained on 95K DROID trajectories to run policy-in-the-loop rollouts without drift.",
      "metrics": "Accurately ranks generalist VLA policies purely in imagination and boosts downstream real-robot instruction-following success by +44.7% overall (lifting π0.5 on novel instructions from 38.7% to 83.4%).",
      "caption": "Action-conditioned multi-view generative world model enabling closed-loop VLA policy evaluation and synthetic SFT improvement.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Multi-View Obs + Actions",
          "mono": "3rd-Person + Wrist",
          "sub": "95K DROID pretrain",
          "color": "slate",
          "desc": "Takes synchronized external and wrist camera frames alongside high-frequency action chunks."
        },
        {
          "tag": "Core",
          "title": "Frame-Level Action Cond.",
          "mono": "Cross-Attention",
          "sub": "SVD video prior",
          "color": "blue",
          "desc": "Injects fine-grained end-effector action trajectories into multi-view video diffusion blocks."
        },
        {
          "tag": "Method",
          "title": "Pose Memory Retrieval",
          "mono": "20s+ Rollouts",
          "sub": "Policy-in-the-loop",
          "color": "purple",
          "desc": "Anchors long-horizon rollouts with sparse historical frames retrieved by projected 3D pose."
        },
        {
          "tag": "Output",
          "title": "Imagined Evaluation & SFT",
          "mono": "38.7% → 83.4%",
          "sub": "+44.7% VLA gain",
          "color": "emerald",
          "desc": "Evaluates VLA policies safely and harvests successful imagined rollouts to fine-tune stronger robots."
        }
      ],
      "priorParadigm": {
        "tag": "Slow Real-World Rollouts & Drifting Simulators",
        "limitations": "Evaluating and post-training generalist robot policies directly on physical hardware is slow, expensive, and unsafe, while hand-crafted **physics simulators** suffer from large **sim-to-real** visual and contact gaps. Earlier **single-view video world models** lacked fine-grained **action conditioning** and drifted rapidly over multi-second manipulation horizons."
      },
      "achievedBreakthrough": {
        "tag": "Multi-View Action-Conditioned World Model",
        "mechanism": "Ctrl-World trains a joint **multi-view (third-person + wrist camera) video world model** on 95K **DROID trajectories** using **frame-level action-chunk cross-attention** and **pose-conditioned memory retrieval**. Anchoring long rollouts with sparse historical frames retrieved by projected 3D pose sustains stable 20-second+ **policy-in-the-loop rollouts** purely in imagination.",
        "comparedGains": "Accurately ranks generalist **VLA policies** without touching real hardware and harvests successful imagined rollouts for **synthetic SFT** to boost real-robot instruction-following success by +44.7% overall—lifting **π0.5** on novel instructions from 38.7% to 83.4%."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 11,
      "key": "waft",
      "field": "classic",
      "track": [
        "oral"
      ],
      "shortName": "WAFT",
      "title": "WAFT: Warping-Alone Field Transforms for Optical Flow",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Yihan Wang, Jia Deng",
      "arxivId": "2506.21526",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2506.21526v3/Arch.png",
        "https://arxiv.org/html/2506.21526v3/Difference.png",
        "https://arxiv.org/html/2506.21526v3/HighRes.png",
        "https://arxiv.org/html/2506.21526v3/Vis.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2506.21526",
        "pdf": "https://arxiv.org/pdf/2506.21526",
        "html": "https://arxiv.org/html/2506.21526",
        "project": "",
        "code": "https://github.com/princeton-vl/WAFT"
      },
      "simpleConcept": "For years, optical flow networks relied on giant 4D correlation tables ('cost volumes') to match pixels between frames; WAFT throws out cost volumes completely and matches motion using simple high-resolution image warping.",
      "breakthrough": "Demonstrates that high-resolution feature warping paired with an iterative DPT/ViT update loop eliminates quadratic-memory cost volumes, letting optical flow plug directly into standard pretrained vision backbones (ImageNet, depth, DINOv3).",
      "metrics": "Ranks #1 across Spring, Sintel, and KITTI benchmarks with superior zero-shot generalization while running 1.3× to 4.1× faster with lower memory than FlowFormer++ and CCMR+.",
      "caption": "Cost-volume-free optical flow architecture using high-resolution feature warping and iterative ViT/DPT refinement.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Frame Pair (I_1, I_2)",
          "mono": "High-Res RGB",
          "sub": "Pretrained ViT/DINO",
          "color": "slate",
          "desc": "Extracts rich high-resolution dense features using standard off-the-shelf vision backbones."
        },
        {
          "tag": "Core",
          "title": "Warping-Alone Matching",
          "mono": "Zero Cost Volume",
          "sub": "No 4D correlation",
          "color": "blue",
          "desc": "Warps target features directly using the current flow estimate instead of building quadratic 4D volumes."
        },
        {
          "tag": "Method",
          "title": "Iterative DPT/ViT Update",
          "mono": "Field Transform",
          "sub": "Implicit displacement",
          "color": "purple",
          "desc": "Refines residual optical flow over high-resolution warped feature pairs via iterative updates."
        },
        {
          "tag": "Output",
          "title": "SOTA Optical Flow",
          "mono": "#1 Spring/Sintel",
          "sub": "1.3–4.1× faster",
          "color": "emerald",
          "desc": "Tops major optical flow leaderboards with strong zero-shot transfer and lower VRAM cost."
        }
      ],
      "priorParadigm": {
        "tag": "Quadratic-Memory 4D Optical-Flow Cost Volumes",
        "limitations": "Since **RAFT**, state-of-the-art **optical flow** networks (including FlowFormer++ and CCMR+) have treated explicit all-pairs **4D correlation cost volumes** as indispensable for matching pixels across frames. However, 4D cost volumes scale quadratically in memory with spatial resolution, bottlenecking high-resolution inference and blocking direct reuse of standard pretrained vision backbones."
      },
      "achievedBreakthrough": {
        "tag": "Cost-Volume-Free High-Res Warping",
        "mechanism": "WAFT discards **4D cost volumes** altogether, pairing **high-resolution feature warping** with an iterative **DPT/ViT residual update loop** that refines **displacement fields** directly from warped feature pairs. Removing specialized correlation layers allows optical flow to plug straight into off-the-shelf pretrained backbones such as ImageNet ViTs, depth encoders, and **DINOv3**.",
        "comparedGains": "Ranks #1 across **Spring**, **Sintel**, and **KITTI** benchmarks with stronger zero-shot generalization while running 1.3× to 4.1× faster with significantly lower VRAM than FlowFormer++ and CCMR+."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 12,
      "key": "trace",
      "field": "classic",
      "track": [
        "oral"
      ],
      "shortName": "TRACE",
      "title": "TRACE: Your Diffusion Model Is Secretly an Instance Edge Detector",
      "badge": "Oral",
      "badgeType": "oral",
      "authors": "Sanghyun Jo, Ziseok Lee, Wooyeol Lee, Jonghyun Choi, Jaesik Park, Kyungsu Kim",
      "arxivId": "2503.07982",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2503.07982v4/fig_motivation.png",
        "https://arxiv.org/html/2503.07982v4/fig_summary.png",
        "https://arxiv.org/html/2503.07982v4/fig_bias.png",
        "https://arxiv.org/html/2503.07982v4/fig_overview.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2503.07982",
        "pdf": "https://arxiv.org/pdf/2503.07982",
        "html": "https://arxiv.org/html/2503.07982",
        "project": "https://shjo-april.github.io/TRACE/",
        "code": "https://github.com/shjo-april/TRACE"
      },
      "simpleConcept": "Text-to-image diffusion models already know where every individual object starts and ends inside their attention maps; TRACE extracts those hidden boundaries to perform instance and panoptic segmentation without a single mask label.",
      "breakthrough": "Identifies the Instance Emergence Point (IEP) during denoising, introduces non-parametric Attention Boundary Divergence (ABDiv) to decode crisp instance edges from self-attention, and distills them into a one-step LoRA edge decoder.",
      "metrics": "Improves unsupervised COCO instance segmentation by +5.1 AP with zero mask/box/point labels, outperforms point-supervised baselines in tag-supervised panoptic segmentation, and runs 81× faster via one-step self-distillation.",
      "caption": "TRACE pipeline extracting instance boundaries via Instance Emergence Point, Attention Boundary Divergence, and one-step LoRA self-distillation.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Unlabeled Image",
          "mono": "Zero Masks/Boxes",
          "sub": "Pretrained T2I prior",
          "color": "slate",
          "desc": "Takes raw images without any instance masks, bounding boxes, or point annotations."
        },
        {
          "tag": "Core",
          "title": "IEP + ABDiv Extraction",
          "mono": "Self-Attention",
          "sub": "Boundary divergence",
          "color": "blue",
          "desc": "Locates the optimal denoising timestep (IEP) and measures directional attention divergence (ABDiv)."
        },
        {
          "tag": "Method",
          "title": "One-Step LoRA Distill",
          "mono": "81× Speedup",
          "sub": "No DDIM inversion",
          "color": "purple",
          "desc": "Distills multi-step diffusion edge cues into a lightweight single-pass edge decoder."
        },
        {
          "tag": "Output",
          "title": "Instance & Panoptic Seg",
          "mono": "+5.1 COCO AP",
          "sub": "Annotation-free",
          "color": "emerald",
          "desc": "Produces sharp instance boundaries powering unsupervised instance and tag-supervised panoptic segmentation."
        }
      ],
      "priorParadigm": {
        "tag": "Mask-Supervised Seg & Slow DDIM Inversion",
        "limitations": "Conventional **instance and panoptic segmentation** models require dense pixel-level mask, bounding-box, or point annotations that are costly to scale. Prior unsupervised attempts to tap pretrained diffusion models relied on noisy multi-step **DDIM inversion** or coarse **cross-attention maps** that blurred adjacent instances of the same category together."
      },
      "achievedBreakthrough": {
        "tag": "One-Step Diffusion Self-Attention Edge Distillation",
        "mechanism": "TRACE identifies the exact denoising timestep—the **Instance Emergence Point (IEP)**—where object instances crystallize in pretrained T2I diffusion models, and extracts crisp instance boundaries via non-parametric **Attention Boundary Divergence (ABDiv)** over **self-attention maps**. It then self-distills these multi-step cues into a lightweight **one-step LoRA edge decoder** requiring zero mask annotations.",
        "comparedGains": "Improves unsupervised **COCO instance segmentation** by +5.1 AP with zero mask, box, or point labels, outperforms point-supervised baselines on **tag-supervised panoptic segmentation**, and runs 81× faster via **one-step self-distillation**."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 13,
      "key": "iscs-med3d",
      "field": "medical",
      "track": [
        "main"
      ],
      "shortName": "ISCS-Med3D",
      "title": "Improving 2D Diffusion Models for 3D Medical Imaging with Inter-Slice Consistent Stochasticity",
      "badge": "ICLR 2026",
      "badgeType": "main",
      "authors": "Chenhe Du, Qing Wu, Xuanyu Tian, Jingyi Yu, Hongjiang Wei, Yuyao Zhang",
      "arxivId": "2602.04162",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2602.04162v2/noise_type.png",
        "https://arxiv.org/html/2602.04162v2/fig_simulate_svct.png",
        "https://arxiv.org/html/2602.04162v2/fig_simulate_mri.png",
        "https://arxiv.org/html/2602.04162v2/abl_noise_res.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2602.04162",
        "pdf": "https://arxiv.org/pdf/2602.04162",
        "html": "https://arxiv.org/html/2602.04162",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Reconstructing 3D MRI or CT scans slice-by-slice with 2D diffusion models causes jagged jumps between slices; ISCS smoothly aligns the random noise injected into neighboring slices so the 3D anatomy stays sharp and continuous.",
      "breakthrough": "Introduces Inter-Slice Consistent Stochasticity (ISCS), a plug-and-play sampling strategy using spherical linear interpolation (Slerp) to correlate stochastic noise vectors across adjacent 2D slices—eliminating z-axis discontinuities without training 3D diffusion models or over-smoothing via Total Variation.",
      "metrics": "Boosts 5× MRI super-resolution from 31.84 dB / 0.890 SSIM (DDS) and 32.51 dB (DDS+TV) to 33.16 dB PSNR / 0.925 SSIM; lifts 30-view sparse CT from 37.04 dB (DDS) to 38.87 dB PSNR / 0.958 SSIM.",
      "caption": "Plug-and-play Inter-Slice Consistent Stochasticity (ISCS) using Slerp noise alignment across adjacent 2D diffusion slices for volumetric MRI and CT.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Undersampled 3D Scan",
          "mono": "MRI 5× / 30-View CT",
          "sub": "2D slice prior",
          "color": "slate",
          "desc": "Starts from accelerated MRI k-space or sparse-view CT projections using a standard 2D diffusion prior."
        },
        {
          "tag": "Core",
          "title": "Slerp Noise Alignment",
          "mono": "ISCS Sampling",
          "sub": "Correlated z-axis",
          "color": "blue",
          "desc": "Couples stochastic sampling noise across neighboring slices via spherical linear interpolation."
        },
        {
          "tag": "Method",
          "title": "Plug-and-Play Reverse SDE",
          "mono": "No 3D Retraining",
          "sub": "Avoids TV blur",
          "color": "purple",
          "desc": "Preserves fine anatomical textures without z-axis total-variation over-smoothing or 3D compute cost."
        },
        {
          "tag": "Output",
          "title": "Consistent 3D Volume",
          "mono": "38.87 dB CT",
          "sub": "33.16 dB MRI SR",
          "color": "emerald",
          "desc": "Reconstructs artifact-free, inter-slice coherent 3D medical volumes with superior PSNR and SSIM."
        }
      ],
      "priorParadigm": {
        "tag": "Slice-Independent 2D Diffusion & TV Smoothing",
        "limitations": "Training native **3D volumetric diffusion models** for MRI and CT is data-hungry and computationally prohibitive, so clinical inverse solvers (like **DDS**) apply **2D diffusion priors** independently slice-by-slice. Because each slice follows an uncorrelated stochastic noise trajectory, reconstructions suffer from jagged z-axis discontinuities—while adding **Total Variation (TV) regularization** suppresses artifacts only by blurring fine anatomical textures."
      },
      "achievedBreakthrough": {
        "tag": "Plug-and-Play Slerp Inter-Slice Noise Alignment",
        "mechanism": "ISCS-Med3D introduces **Inter-Slice Consistent Stochasticity**, a training-free sampling strategy that couples **stochastic noise vectors** across adjacent 2D slices via **spherical linear interpolation (Slerp)** during **reverse SDE sampling**. Aligning the noise manifold along the z-axis enforces smooth 3D anatomical continuity without 3D retraining or TV over-smoothing.",
        "comparedGains": "Boosts **5× MRI super-resolution** from 31.84 dB / 0.890 SSIM (**DDS**) and 32.51 dB (DDS+TV) up to 33.16 dB PSNR / 0.925 SSIM, and lifts **30-view sparse-view CT** from 37.04 dB (DDS) to 38.87 dB PSNR / 0.958 SSIM."
      },
      "hasOriginalFigure": true
    }
  ]
};
