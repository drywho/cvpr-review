window.CONFERENCES = window.CONFERENCES || {};
window.CONFERENCES["aaai2026"] = {
  "id": "aaai2026",
  "shortTitle": "AAAI 2026",
  "fullTitle": "40th Annual AAAI Conference on Artificial Intelligence (AAAI-26)",
  "badgeText": "AAAI 2026 • SINGAPORE • JAN 20–27, 2026",
  "year": "2026",
  "mainSubject": {
    "headline": "From General-Purpose Foundation Models to Grounded Multimodal & Embodied Intelligence",
    "summary": "Held in Singapore for its milestone 40th edition, AAAI 2026 saw a historic surge to 23,680 reviewed submissions and a razor-thin 17.6% acceptance rate. Across Computer Vision and Multimodal tracks, breakthroughs shifted decisively from passive visual recognition toward **LLM-unlocked cross-modal alignment**, **reconstructive Vision-Language-Action robotics**, **cache-guided narrative video generation**, and **geospatial and ecological imaging**.",
    "tags": [
      "LLM-Enhanced Vision Encoders",
      "Reconstructive & Sparse VLA Robotics",
      "Multi-Shot & Omni Video Diffusion",
      "Geospatial & Social-Impact CV"
    ]
  },
  "kpis": [
    {
      "label": "Submissions",
      "value": "23,680",
      "sub": "Reviewed Main Track (~29k initial)",
      "accent": "emerald"
    },
    {
      "label": "Accepted Papers",
      "value": "4,167",
      "sub": "17.6% acceptance rate (~4% Orals)",
      "accent": "secondary"
    },
    {
      "label": "Venue & Edition",
      "value": "Singapore",
      "sub": "40th Annual AAAI Flagship",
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
    "title": "Computer Vision & Multimodal Trajectory at AAAI 2026",
    "paragraphs": [
      "AAAI 2026 marked a watershed moment for multimodal and embodied computer vision within the broader AI flagship. With submission volume nearly doubling year-over-year and acceptance tightening from ~23% to 17.6%, the program committee elevated works that solve structural bottlenecks in representation, grounding, and deployment efficiency rather than incremental benchmark tuning.",
      "The Outstanding Paper Awards underscored this synthesis directly: LLM2CLIP demonstrated how caption-contrastive fine-tuning turns frozen Large Language Models into far stronger cross-modal vision teachers, while ReconVLA introduced implicit reconstructive grounding to focus robotic Vision-Language-Action attention on manipulated objects. Meanwhile, the AI for Social Impact Track showcased satellite-scale Mixture-of-Experts test-time adaptation (GRAM) and global citizen-science plant trait inference (PlantTraitNet), proving that modern vision architectures are ready for noisy, high-stakes real-world environments."
    ],
    "trendTitle": "CV & Multimodal Momentum at AAAI-26",
    "trendUnit": "Relative Track / Acceptance Emphasis",
    "trendBars": [
      {
        "label": "Embodied VLA & Visual Grounding",
        "deltaText": "+105% surge",
        "prevWidth": 42,
        "currWidth": 88,
        "color": "blue"
      },
      {
        "label": "LLM-Aligned Vision & Test-Time Reasoning",
        "deltaText": "+92% surge",
        "prevWidth": 40,
        "currWidth": 84,
        "color": "purple"
      },
      {
        "label": "Geospatial, Ecological & Adverse-Weather 3D",
        "deltaText": "+78% surge",
        "prevWidth": 36,
        "currWidth": 76,
        "color": "emerald"
      },
      {
        "label": "Dense-View NeRF & Uncompressed VSR",
        "deltaText": "-46% share",
        "prevWidth": 44,
        "currWidth": 24,
        "color": "rose"
      }
    ],
    "trendFootnote": "Gray bar: AAAI-25 baseline · Colored bar: AAAI-26 CV & multimodal focus."
  },
  "highlights": [
    {
      "paperKey": "llm2clip",
      "award": "★ Outstanding Paper",
      "title": "LLM2CLIP: LLMs as Cross-Modal Vision Teachers",
      "oneLiner": "**Caption-contrastive fine-tuning** unlocks **Llama-3** as a drop-in **CLIP text encoder**, delivering double-digit retrieval gains across long captions and multilingual benchmarks."
    },
    {
      "paperKey": "reconvla",
      "award": "★ Outstanding Paper",
      "title": "ReconVLA: Implicit Grounding for Robot Perception",
      "oneLiner": "A **diffusion transformer** reconstructs target **gaze regions** from **VLA visual tokens**, sharpening robotic attention to achieve 3.95 Avg. Len on **CALVIN ABC→D**."
    },
    {
      "paperKey": "gram-slum",
      "award": "★ Social Impact Best Paper",
      "title": "GRAM: Cross-Continental Slum Mapping via MoE",
      "oneLiner": "**Region-aware Mixture-of-Experts** with **consensus-filtered test-time adaptation** reaches 0.86 **mIoU** across unseen African cities without target-region labels."
    },
    {
      "paperKey": "semanticvla",
      "award": "Oral Presentation",
      "title": "SemanticVLA: 2.7× Faster Semantic-Aligned Manipulation",
      "oneLiner": "**Dual visual token pruning** and **hierarchical fusion** beat **OpenVLA** by +21.1% on **LIBERO** while cutting inference latency by 2.7× and training cost by 3.0×."
    }
  ],
  "takeaways": [
    {
      "num": "01",
      "color": "blue",
      "title": "LLMs Now Upgrade Vision Backbones Directly",
      "desc": "Rather than merely bolting **CLIP** onto an **LLM**, AAAI-26 showed that **contrastively adapted LLMs** (LLM2CLIP) and **thought-card retrieval** (AStar) retroactively elevate **visual encoders** and small 7B multimodal reasoners beyond proprietary baselines."
    },
    {
      "num": "02",
      "color": "emerald",
      "title": "Embodied VLAs Shift to Active Perception & Sparsity",
      "desc": "Standard **VLA policies** suffer from scattered visual attention and heavy token bloat. **Reconstructive gaze grounding** (ReconVLA) and **instruction-guided visual pruning** (SemanticVLA) simultaneously raise manipulation precision and slash latency."
    },
    {
      "num": "03",
      "color": "amber",
      "title": "Video & 3D Generation Become Multi-Round & Unified",
      "desc": "Single-shot synthesis is giving way to persistent, controllable world editors: **cache-guided multi-shot diffusion** (FilmWeaver), **unified generation-and-understanding video models** (OmniVDiff), and **multi-round image editing** (FFSE)."
    },
    {
      "num": "04",
      "color": "rose",
      "title": "Real-World Robustness Beats Clean Lab Assumptions",
      "desc": "From rainy **3D Gaussian Splatting** (REVR-GSNet) and **sparse-frame 4D reconstruction** (Sparse4DGS) to **low-bit quantized video super-resolution** (QuantVSR) and **label-free satellite mapping** (GRAM), AAAI-26 rewarded methods built for messy field conditions."
    }
  ],
  "fieldSummaries": {
    "3d4d": "From clean, dense-view **Gaussian Splatting** that breaks under rain or sparse timestamps → to **all-weather deraining 3DGS** (REVR-GSNet) and **texture-regularized sparse-frame 4D reconstruction** (Sparse4DGS).",
    "3dgen": "From drifting **score-distillation 3D synthesis** and single-pass 2D photo edits → to **state-anchored text-to-3D distillation** (AnchorDS) and **multi-round scene editing** (FFSE).",
    "genvid": "From isolated **single-shot video generators** and task-siloed dense predictors → to **cache-guided multi-shot narrative synthesis** (FilmWeaver) and **unified generation-and-understanding video diffusion** (OmniVDiff).",
    "vlm": "From **77-token CLIP text bottlenecks** and costly **test-time search** or **RL post-training** → to **caption-contrastive LLM vision teachers** (LLM2CLIP) and **structured thought-card retrieval** (AStar).",
    "embodied": "From unfocused, token-bloated **Vision-Language-Action policies** → to **implicit gaze-reconstructive visual grounding** (ReconVLA) and **instruction-guided dual-encoder token pruning** (SemanticVLA).",
    "classic": "From heavy **FP32 video restorers** and scarce manually labeled 3D indoor scans → to **low-bit quantized VSR** (QuantVSR) and **LLM-guided synthetic 3D instance segmentation** (ASSIST-3D).",
    "medical": "From region-locked **satellite detectors** and sparse manual ecological field surveys → to **cross-continental MoE slum mapping** (GRAM) and **uncertainty-aware plant trait inference** (PlantTraitNet)."
  },
  "papers": [
    {
      "id": 1,
      "key": "llm2clip",
      "field": "vlm",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "LLM2CLIP",
      "title": "LLM2CLIP: Powerful Language Model Unlocks Richer Cross-Modality Representation",
      "badge": "★ Outstanding Paper",
      "badgeType": "award",
      "authors": "Weiquan Huang, Aoqi Wu, Yifan Yang, Xufang Luo, Yuqing Yang, Usman Naseem, Chunyu Wang, Qi Dai, Xiyang Dai, Dongdong Chen, Chong Luo, Lili Qiu, Liang Hu",
      "arxivId": "2411.04997",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2411.04997v6/arch_l2.png",
        "https://arxiv.org/html/2411.04997v6/cases_l.png",
        "https://arxiv.org/html/2411.04997v6/src/figs/radar_paper.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2411.04997",
        "pdf": "https://arxiv.org/pdf/2411.04997",
        "html": "https://arxiv.org/html/2411.04997",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Standard CLIP text encoders choke on long, detailed descriptions because they are small and limited to 77 tokens. LLM2CLIP converts a powerful Large Language Model like Llama-3 into a sharp contrastive text teacher so existing vision encoders learn vastly richer visual concepts without retraining from scratch.",
      "breakthrough": "Introduces Caption-Contrastive (CC) fine-tuning in pure text space to overcome the poor linear separability of native autoregressive LLM embeddings, then aligns the frozen LLM text encoder with a pretrained CLIP vision backbone via a lightweight adapter.",
      "metrics": "Lifts MS COCO Caption Retrieval Accuracy from ~18.4% (raw Llama-3 8B) to SOTA separability; delivers +12–14 pt average gains on short/long image-text retrieval (COCO, Flickr, ShareGPT4V, Urban1K, DOCCI) and cross-lingual XM-3600 over EVA02 and SigLIP-2.",
      "caption": "Two-stage LLM2CLIP pipeline: caption-contrastive fine-tuning reshapes autoregressive LLM embeddings into a discriminative space before lightweight contrastive alignment upgrades the visual encoder.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Dense & Long Captions",
          "mono": "Multi-Caption Pairs",
          "sub": "English & Multilingual",
          "color": "slate",
          "desc": "Long, fine-grained image descriptions that exceed CLIP's 77-token context limit."
        },
        {
          "tag": "Core",
          "title": "Caption-Contrastive LLM",
          "mono": "CC Fine-Tuning",
          "sub": "Llama-3-8B Text Space",
          "color": "blue",
          "desc": "Contrastively fine-tunes the LLM on caption pairs to unlock high text discriminability."
        },
        {
          "tag": "Method",
          "title": "Adapter Alignment",
          "mono": "Frozen LLM Teacher",
          "sub": "Pretrained ViT + Adapter",
          "color": "purple",
          "desc": "Aligns the existing CLIP vision encoder to the rich LLM embedding space using few-million pairs."
        },
        {
          "tag": "Output",
          "title": "Upgraded Vision Backbone",
          "mono": "Retrieval + MLLM",
          "sub": "Short/Long & Cross-Lingual",
          "color": "emerald",
          "desc": "Boosts zero-shot retrieval, dense captioning, detection, and MLLM visual tokenization."
        }
      ],
      "priorParadigm": {
        "tag": "77-Token CLIP & Raw LLM Embeddings",
        "limitations": "Standard **CLIP text encoders** (such as OpenAI CLIP, EVA02, and SigLIP) are constrained by compact capacities, narrow English-centric vocabularies, and a rigid **77-token window** that truncates dense visual descriptions. Naively swapping in a frozen **autoregressive LLM** like Llama-3 fails because **next-token pretraining** yields anisotropic, poorly separated sentence embeddings (only ~18.4% MS COCO caption retrieval accuracy) that cannot effectively supervise a visual encoder."
      },
      "achievedBreakthrough": {
        "tag": "Caption-Contrastive LLM Vision Teacher",
        "mechanism": "LLM2CLIP first applies **Caption-Contrastive (CC) fine-tuning** in pure text space so an **autoregressive LLM** learns a sharply discriminative, **linearly separable representation** for long and multilingual captions. It then freezes the upgraded LLM as a **cross-modal teacher** and aligns an existing pretrained **CLIP ViT backbone** via a lightweight adapter, upgrading visual semantics without retraining from scratch.",
        "comparedGains": "Transforms raw Llama-3-8B from ~18.4% **MS COCO caption retrieval** to SOTA text separability, delivering +12–14 pt average gains on short/long image-text retrieval (COCO, Flickr, ShareGPT4V, Urban1K, DOCCI) and cross-lingual **XM-3600** over EVA02 and **SigLIP-2** while strengthening downstream MLLM visual encoders."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 2,
      "key": "astar",
      "field": "vlm",
      "track": [
        "main"
      ],
      "shortName": "AStar",
      "title": "AStar: Boosting Multimodal Reasoning with Automated Structured Thinking",
      "badge": "AAAI-26 Main",
      "badgeType": "main",
      "authors": "Jinyang Wu, Mingkuan Feng, Guocheng Zhai, Shuai Zhang, Zheng Lian, Fangrui Lv, Pengpeng Shao, Ruihan Jin, Zhengqi Wen, Jianhua Tao",
      "arxivId": "2502.02983",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2502.02983v2/fig2.png",
        "https://arxiv.org/html/2502.02983v2/fig3.png",
        "https://arxiv.org/html/2502.02983v2/fig4.png",
        "https://arxiv.org/html/2502.02983v2/fig7.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2502.02983",
        "pdf": "https://arxiv.org/pdf/2502.02983",
        "html": "https://arxiv.org/html/2502.02983",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Instead of running slow tree search at test time or expensive RL fine-tuning, AStar distills reusable 'thought cards' from a few hundred solved examples and retrieves the right thinking template on the fly to guide multimodal reasoning.",
      "breakthrough": "Abstracts high-level reasoning trajectories discovered via offline MCTS over just 500 prior samples into a compact library of structured thought cards, enabling training-free test-time adaptive retrieval that pairs explicit reasoning guidelines with an MLLM's native perception.",
      "metrics": "With a 7B backbone, reaches 53.9% on MathVerse (vs. GPT-4o 50.2%, +13.9% over R1-VL-7B) and 32.7% on MathVision (vs. GPT-4o 30.4%, +10.0% on logical reasoning); AStar + Qwen2-VL-2B beats native 7B and 40B baselines.",
      "caption": "AStar constructs a lightweight thought-card library from 500 prior samples via MCTS and adaptively retrieves structured reasoning templates at inference time without updating model weights.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Visual-Math Query",
          "mono": "Image + Question",
          "sub": "Complex Multimodal Task",
          "color": "slate",
          "desc": "Diagrams, charts, or geometric visual problems requiring multi-step deduction."
        },
        {
          "tag": "Core",
          "title": "Thought Card Library",
          "mono": "500-Sample Offline MCTS",
          "sub": "Abstracted Patterns",
          "color": "blue",
          "desc": "Compact bank of high-level reasoning heuristics distilled offline from prior trajectories."
        },
        {
          "tag": "Method",
          "title": "Adaptive Card Retrieval",
          "mono": "Training-Free Test-Time",
          "sub": "Structured Guidance",
          "color": "purple",
          "desc": "Matches query semantics to top thought cards to steer the MLLM's step-by-step reasoning."
        },
        {
          "tag": "Output",
          "title": "Verified Deduction",
          "mono": "53.9% MathVerse (7B)",
          "sub": "Outperforms GPT-4o",
          "color": "emerald",
          "desc": "High-accuracy multimodal answers with zero post-training and strong cross-domain transfer."
        }
      ],
      "priorParadigm": {
        "tag": "Heavy Test-Time Search & RL Tuning",
        "limitations": "Existing multimodal reasoning frameworks either run expensive **Monte Carlo Tree Search (MCTS)** or **beam search** at inference time—multiplying latency and token budgets—or rely on large-scale **RL post-training** (such as R1-style fine-tuning) that demands massive curated trajectories and still struggles to transfer across domains. Smaller open-source **MLLMs** (2B–7B) consequently suffer from erratic, unstructured deduction on multi-step visual math and logic problems."
      },
      "achievedBreakthrough": {
        "tag": "Training-Free Structured Thought Cards",
        "mechanism": "AStar runs **offline MCTS** over just 500 prior examples to distill high-level **reasoning trajectories** into a compact library of reusable '**thought cards**.' At test time, it adaptively retrieves the most relevant **thought cards** to guide an **MLLM**'s native visual perception step-by-step without updating a single weight or executing online tree search.",
        "comparedGains": "With a 7B backbone, reaches 53.9% on **MathVerse** (beating GPT-4o's 50.2% and topping **R1-VL-7B** by +13.9%) and 32.7% on **MathVision** (vs. GPT-4o's 30.4%, +10.0% on logical reasoning), while AStar + Qwen2-VL-2B outperforms native 7B and 40B baselines with zero post-training."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 3,
      "key": "reconvla",
      "field": "embodied",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "ReconVLA",
      "title": "ReconVLA: Reconstructive Vision-Language-Action Model as Effective Robot Perceiver",
      "badge": "★ Outstanding Paper",
      "badgeType": "award",
      "authors": "Wenxuan Song, Ziyang Zhou, Han Zhao, Jiayi Chen, Pengxiang Ding, Haodong Yan, Yuxin Huang, Feilong Tang, Donglin Wang, Haoang Li",
      "arxivId": "2508.10333",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2508.10333v1/image/comparison.jpg",
        "https://arxiv.org/html/2508.10333v1/image/arch.jpg",
        "https://arxiv.org/html/2508.10333v1/image/calvin_real_attention_compare.png",
        "https://arxiv.org/html/2508.10333v1/image/real_world_arxiv.jpg"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2508.10333",
        "pdf": "https://arxiv.org/pdf/2508.10333",
        "html": "https://arxiv.org/html/2508.10333",
        "project": "https://zionchow.github.io/ReconVLA/",
        "code": "https://github.com/Chowzy069/Reconvla"
      },
      "simpleConcept": "Robot Vision-Language-Action models often let their visual attention wander across background clutter instead of focusing on the object to grasp. ReconVLA forces the model to mentally reconstruct the target object's 'gaze region' via diffusion, locking its perception onto what matters for manipulation.",
      "breakthrough": "Introduces an implicit grounding paradigm for VLA policies where a diffusion transformer reconstructs fine-grained gaze regions conditioned on the VLA's visual representations, paired with a curated 100k-trajectory / 2M-sample open-source manipulation pretraining corpus.",
      "metrics": "Achieves 3.95 Average Sequence Length on CALVIN ABC→D (95.6% 1/5, 64.1% 5/5 subtasks) and strong LIBERO success rates (95.6% Spatial, 87.6% Object, 76.9% Goal, 69.3% Long), substantially outperforming standard 7B VLA baselines.",
      "caption": "ReconVLA couples an autoregressive VLA policy with a diffusion-transformer gaze reconstruction head that implicitly grounds visual tokens onto manipulated target regions.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Robot Obs + Instruction",
          "mono": "RGB View + Language",
          "sub": "2M-Sample Pretraining",
          "color": "slate",
          "desc": "Cluttered tabletop observations paired with natural-language manipulation goals."
        },
        {
          "tag": "Core",
          "title": "VLA Visual Backbone",
          "mono": "Multimodal Tokens",
          "sub": "Implicit Grounding",
          "color": "blue",
          "desc": "Encodes scene context and language intent into shared visual-action representations."
        },
        {
          "tag": "Method",
          "title": "Gaze Diffusion Head",
          "mono": "DiT Reconstruction",
          "sub": "Target Region Focus",
          "color": "purple",
          "desc": "Reconstructs the localized interaction zone from visual tokens to sharpen attention."
        },
        {
          "tag": "Output",
          "title": "Precision Robot Actions",
          "mono": "3.95 CALVIN Avg. Len",
          "sub": "95.6% LIBERO-Spatial",
          "color": "emerald",
          "desc": "Clutter-resistant, long-horizon robotic manipulation with grounded spatial perception."
        }
      ],
      "priorParadigm": {
        "tag": "Unfocused Autoregressive VLA Policies",
        "limitations": "Standard **Vision-Language-Action (VLA)** models map full-scene **RGB tokens** directly to robot actions using only sparse **action-prediction supervision**. Without explicit **perceptual grounding**, their visual attention drifts across background clutter and distractors rather than locking onto the manipulated object, causing brittle grasps and compounding failures on long-horizon tabletop tasks."
      },
      "achievedBreakthrough": {
        "tag": "Implicit Gaze-Reconstructive VLA Grounding",
        "mechanism": "ReconVLA attaches a **diffusion transformer (DiT)** reconstruction head that reconstructs fine-grained target '**gaze regions**' directly from the VLA's internal **visual tokens**. By forcing visual representations to encode the exact geometry and appearance of the interaction zone—backed by a 100k-trajectory / 2M-sample **pretraining corpus**—the policy learns focused, clutter-resistant perception implicitly.",
        "comparedGains": "Reaches 3.95 Average Sequence Length on **CALVIN ABC→D** (95.6% on 1/5 and 64.1% on 5/5 sequential subtasks) and high **LIBERO** success rates (95.6% Spatial, 87.6% Object, 76.9% Goal, 69.3% Long), substantially outperforming standard **7B VLA** baselines."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 4,
      "key": "semanticvla",
      "field": "embodied",
      "track": [
        "oral"
      ],
      "shortName": "SemanticVLA",
      "title": "SemanticVLA: Semantic-Aligned Sparsification and Enhancement for Efficient Robotic Manipulation",
      "badge": "Oral Presentation",
      "badgeType": "oral",
      "authors": "Wei Li, Renshan Zhang, Rui Shao, Zhijian Fang, Kaiwen Zhou, Zhuotao Tian, Liqiang Nie",
      "arxivId": "2511.10518",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.10518v1/figures/intro5.png",
        "https://arxiv.org/html/2511.10518v1/figures/framework6.1.png",
        "https://arxiv.org/html/2511.10518v1/figures/detail3.png",
        "https://arxiv.org/html/2511.10518v1/figures/vis1.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.10518",
        "pdf": "https://arxiv.org/pdf/2511.10518",
        "html": "https://arxiv.org/html/2511.10518",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Dual-encoder VLA models waste huge compute processing hundreds of redundant background image patches. SemanticVLA prunes irrelevant visual tokens using the language instruction itself, making robotic control both much faster and significantly more accurate.",
      "breakthrough": "Combines a Semantic-guided Dual Visual Pruner (Instruction-driven Pruner for SigLIP and Spatial-aggregation Pruner for DINOv2), a Semantic-complementary Hierarchical Fuser (SH-Fuser), and a Semantic-conditioned Action Coupler (SA-Coupler) to unify perception sparsification with action decoding.",
      "metrics": "Surpasses OpenVLA by +21.1% in task success rate on the LIBERO benchmark while cutting inference latency by 2.7× and training cost by 3.0×.",
      "caption": "SemanticVLA's three-stage pipeline prunes redundant SigLIP and DINOv2 tokens via instruction semantics, fuses complementary sparse/dense cues, and accelerates action generation.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Dual-Encoder Vision",
          "mono": "SigLIP + DINOv2",
          "sub": "Dense Patch Tokens",
          "color": "slate",
          "desc": "High-token-count semantic and spatial visual streams paired with task instructions."
        },
        {
          "tag": "Core",
          "title": "SD-Pruner Sparsification",
          "mono": "ID-Pruner + SA-Pruner",
          "sub": "Instruction-Guided",
          "color": "blue",
          "desc": "Drops background tokens while retaining instruction-relevant semantics and spatial geometry."
        },
        {
          "tag": "Method",
          "title": "SH-Fuser & SA-Coupler",
          "mono": "Hierarchical Fusion",
          "sub": "Action Alignment",
          "color": "purple",
          "desc": "Merges complementary sparse visual features and couples them directly to action decoding."
        },
        {
          "tag": "Output",
          "title": "Fast, Accurate Control",
          "mono": "+21.1% LIBERO | 2.7× Speed",
          "sub": "3.0× Lower Train Cost",
          "color": "emerald",
          "desc": "High-frequency robotic manipulation with drastically reduced visual token overhead."
        }
      ],
      "priorParadigm": {
        "tag": "Dense Unpruned Dual-Encoder VLAs",
        "limitations": "Modern **dual-encoder VLA** architectures (such as OpenVLA combining **SigLIP** and **DINOv2**) feed hundreds of dense image patch tokens into the language-action backbone on every control step. Because most tokens encode static background clutter irrelevant to the instruction, these models suffer from severe **quadratic attention** bloat, sluggish control frequencies, and diluted cross-modal alignment."
      },
      "achievedBreakthrough": {
        "tag": "Instruction-Guided Dual Visual Sparsification",
        "mechanism": "SemanticVLA introduces a **Semantic-guided Dual Visual Pruner** (**Instruction-driven Pruner** for SigLIP and **Spatial-aggregation Pruner** for DINOv2) that discards redundant background patches using the language command itself. A **Semantic-complementary Hierarchical Fuser (SH-Fuser)** and **Semantic-conditioned Action Coupler (SA-Coupler)** then merge sparse semantic and geometric cues directly into action decoding.",
        "comparedGains": "Beats **OpenVLA** by +21.1% in task success rate on the **LIBERO** manipulation benchmark while slashing inference latency by 2.7× and cutting training cost by 3.0×."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 5,
      "key": "gram-slum",
      "field": "medical",
      "track": [
        "awards",
        "oral"
      ],
      "shortName": "GRAM",
      "title": "Generalizable Slum Detection from Satellite Imagery with Mixture-of-Experts",
      "badge": "★ Social Impact Best Paper",
      "badgeType": "award",
      "authors": "Sumin Lee, Sungwon Park, Jeasurk Yang, Jihee Kim, Meeyoung Cha",
      "arxivId": "2511.10300",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.10300v1/png/Figure_experts_ppt_v7.png",
        "https://arxiv.org/html/2511.10300v1/png/label_example.png",
        "https://arxiv.org/html/2511.10300v1/png/slum_moe_v2.png",
        "https://arxiv.org/html/2511.10300v1/png/Figure_Jaccard_matrix_v2.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.10300",
        "pdf": "https://arxiv.org/pdf/2511.10300",
        "html": "https://arxiv.org/html/2511.10300",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Informal settlements look completely different from city to city, causing satellite AI models trained in one continent to fail in another. GRAM embeds region-aware experts inside a segmentation backbone and uses their agreement at test time to adapt automatically to unseen cities without any local labels.",
      "breakthrough": "Introduces GRAM (Generalized Region-Aware Mixture-of-Experts) trained on a million-scale high-resolution satellite dataset across 12 cities on 4 continents, pairing a shared universal slum encoder with region-specialized MoE branches whose cross-expert prediction consistency filters pseudo-labels during test-time adaptation.",
      "metrics": "Reaches 0.86 overall mIoU across unseen African target cities without target labels, improving temporal mIoU/mF1 to 0.842/0.904 in Dar es Salaam (vs. 0.679/0.741), 0.862/0.899 in Kampala (vs. 0.710/0.676), and 0.909/0.945 in Maputo (vs. 0.800/0.851).",
      "caption": "GRAM combines multi-continent MoE source training with consistency-filtered test-time adaptation to generalize high-resolution slum segmentation to unlabeled cities.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Satellite Imagery",
          "mono": "12 Cities / 4 Continents",
          "sub": "High-Res Urban Tiles",
          "color": "slate",
          "desc": "Morphologically diverse overhead imagery spanning varied roof materials and layouts."
        },
        {
          "tag": "Core",
          "title": "Region-Aware MoE",
          "mono": "Shared + Expert Branches",
          "sub": "Universal & Local Priors",
          "color": "blue",
          "desc": "Learns universal informal-settlement cues alongside region-specific urban morphologies."
        },
        {
          "tag": "Method",
          "title": "Consensus-Filtered TTA",
          "mono": "Cross-Expert Agreement",
          "sub": "Zero Target Labels",
          "color": "purple",
          "desc": "Filters noisy pseudo-labels using expert consensus to adapt safely to unseen cities."
        },
        {
          "tag": "Output",
          "title": "Global Slum Maps",
          "mono": "0.86 Unseen mIoU",
          "sub": "Dar es Salaam / Kampala / Maputo",
          "color": "emerald",
          "desc": "Scalable, label-free urban poverty mapping for infrastructure and policy planning."
        }
      ],
      "priorParadigm": {
        "tag": "Single-Region Supervised Satellite Detectors",
        "limitations": "Conventional **satellite segmentation models** trained on one city or region collapse when deployed on unseen continents because informal settlements vary drastically in roof materials, street geometry, and density. Standard unsupervised **test-time adaptation (TTA)** methods further degrade on overhead imagery when noisy, overconfident **pseudo-labels** reinforce **regional domain bias**."
      },
      "achievedBreakthrough": {
        "tag": "Region-Aware MoE & Consensus TTA",
        "mechanism": "GRAM (**Generalized Region-Aware Mixture-of-Experts**) trains a shared **universal slum encoder** alongside **region-specialized MoE branches** across a million-scale dataset spanning 12 cities on 4 continents. At deployment in an unlabeled target city, it filters test-time **pseudo-labels** by **cross-expert prediction consensus**, enabling safe self-adaptation without any local annotations.",
        "comparedGains": "Achieves 0.86 overall **mIoU** across unseen African target cities with zero target labels, boosting temporal **mIoU/mF1** to 0.842/0.904 in Dar es Salaam (vs. 0.679/0.741), 0.862/0.899 in Kampala (vs. 0.710/0.676), and 0.909/0.945 in Maputo (vs. 0.800/0.851)."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 6,
      "key": "planttraitnet",
      "field": "medical",
      "track": [
        "main"
      ],
      "shortName": "PlantTraitNet",
      "title": "PlantTraitNet: An Uncertainty-Aware Multimodal Framework for Global-Scale Plant Trait Inference from Citizen Science Data",
      "badge": "AI for Social Impact",
      "badgeType": "main",
      "authors": "Ayushi Sharma, Johanna Trost, Daniel Lusk, Johannes Dollinger, Julian Schrader, Christian Rossi, Javier Lopatin, Etienne Laliberté, Simon Haberstroh, Jana Eichel, Daniel Mederer, Jose Miguel Cerda-Paredes, Shyam S. Phartyal, Lisa-Maricia Schwarz, Anja Linstädter, Maria Conceição Caldeira, Teja Kattenborn",
      "arxivId": "2511.06943",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.06943v3/planttraitnet_arch.png",
        "https://arxiv.org/html/2511.06943v3/sec/appendix_image/fig/trait_distributions.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.06943",
        "pdf": "https://arxiv.org/pdf/2511.06943",
        "html": "https://arxiv.org/html/2511.06943",
        "project": "https://huggingface.co/datasets/ayushi3536/PlantTraitNet",
        "code": "https://github.com/GeoSense-Freiburg/PlantTraitNet"
      },
      "simpleConcept": "Measuring global plant traits like height and leaf area by hand is slow and geographically sparse. PlantTraitNet turns over 50 million everyday citizen-science plant photos into global ecological trait maps by fusing vision, depth, and climate priors while estimating prediction uncertainty.",
      "breakthrough": "Fuses a DINOv2 visual backbone with monocular depth and geospatial/climate embeddings (Climplicit) under weak supervision from the TRY database, predicting both trait distributions and uncertainty bounds to filter noisy crowdsourced observations at planetary scale.",
      "metrics": "Validated at 1° global resolution against independent sPlotOpen vegetation surveys, achieving R² = 0.34 (Leaf Area), 0.27 (Specific Leaf Area vs. 0.02–0.18 baselines), and 0.18 (Plant Height vs. -0.32 to -0.61 prior global products).",
      "caption": "PlantTraitNet fuses DINOv2 visual features, depth, and geospatial priors with uncertainty-aware regression to produce global functional trait maps from 50M+ citizen-science photos.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "50M+ Citizen Photos",
          "mono": "iNaturalist + Pl@ntNet",
          "sub": "Weak TRY Supervision",
          "color": "slate",
          "desc": "Geotagged plant photographs paired with species-level ecological trait records."
        },
        {
          "tag": "Core",
          "title": "Multimodal Fusion",
          "mono": "DINOv2 + Depth + Climate",
          "sub": "Morphology & Context",
          "color": "blue",
          "desc": "Combines visual structure, estimated 3D scale, and geospatial climate priors."
        },
        {
          "tag": "Method",
          "title": "Uncertainty-Aware Head",
          "mono": "Median + Std Prediction",
          "sub": "Noise & Bias Filtering",
          "color": "purple",
          "desc": "Quantifies per-photo trait uncertainty to suppress noisy crowdsourced outliers."
        },
        {
          "tag": "Output",
          "title": "Global Trait Maps",
          "mono": "Beats Prior Global Products",
          "sub": "sPlotOpen Validated",
          "color": "emerald",
          "desc": "High-coverage global maps of plant height, leaf area, and SLA for climate modeling."
        }
      ],
      "priorParadigm": {
        "tag": "Sparse Surveys & Uncalibrated Interpolation",
        "limitations": "Global **ecological trait maps** historically relied on labor-intensive field measurements or **species-mean lookups** extrapolated via **climate covariates**, leaving massive geographic blind spots and negative correlation with ground-truth vegetation plots for traits like plant height. Directly training vision models on citizen-science photos without depth or **uncertainty modeling** fails because crowdsourced snapshots vary wildly in camera distance, occlusion, and framing noise."
      },
      "achievedBreakthrough": {
        "tag": "Uncertainty-Aware Multimodal Trait Inference",
        "mechanism": "PlantTraitNet fuses a **DINOv2** visual backbone with **monocular depth estimation** and **geospatial-climate embeddings (Climplicit)** under **weak supervision** from the TRY trait database across 50M+ citizen-science photos. Its **uncertainty-aware regression head** jointly predicts trait medians and standard deviations to automatically down-weight noisy crowdsourced observations.",
        "comparedGains": "Validated at 1° global resolution against independent **sPlotOpen** vegetation surveys, achieving R² = 0.34 for **Leaf Area**, 0.27 for **Specific Leaf Area** (vs. 0.02–0.18 prior baselines), and 0.18 for Plant Height (overturning negative R² of -0.32 to -0.61 in prior global products)."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 7,
      "key": "revr-gsnet",
      "field": "3d4d",
      "track": [
        "oral"
      ],
      "shortName": "REVR-GSNet",
      "title": "Rethinking Rainy 3D Scene Reconstruction via Perspective Transforming and Brightness Tuning",
      "badge": "Oral Presentation",
      "badgeType": "oral",
      "authors": "Qianfeng Yang, Xiang Chen, Pengpeng Li, Qiyuan Guan, Guiyue Jin, Jiyu Jin",
      "arxivId": "2511.06734",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.06734v1/rain_character11.png",
        "https://arxiv.org/html/2511.06734v1/fig_pipeline.png",
        "https://arxiv.org/html/2511.06734v1/pipline.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.06734",
        "pdf": "https://arxiv.org/pdf/2511.06734",
        "html": "https://arxiv.org/html/2511.06734",
        "project": "",
        "code": "https://github.com/ncfjd/REVR-GSNet"
      },
      "simpleConcept": "Building 3D Gaussian Splatting scenes in the rain fails because raindrops look different from every camera angle and overcast clouds dim the scene. REVR-GSNet jointly removes view-dependent rain streaks and restores natural brightness while optimizing the 3D Gaussians.",
      "breakthrough": "Introduces the OmniRain3D benchmark modeling perspective-dependent rain heterogeneity and cloud-induced brightness drops, alongside REVR-GSNet—an alternating optimization framework coupling recursive brightness enhancement, 3D Gaussian primitive refinement, and GS-guided rain elimination.",
      "metrics": "Selected for AAAI 2026 Oral; establishes state-of-the-art novel-view synthesis quality and visibility recovery on both synthetic OmniRain3D and real-world rainy multi-view benchmarks over 2D-deraining + 3DGS baselines.",
      "caption": "REVR-GSNet alternates between recursive brightness tuning, 3D Gaussian primitive optimization, and multi-view GS-guided rain elimination to reconstruct clean 3D scenes from rainy captures.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Rainy Multi-View Views",
          "mono": "OmniRain3D + Real",
          "sub": "Perspective Rain & Dim Light",
          "color": "slate",
          "desc": "Multi-view captures degraded by viewpoint-varying rain streaks and overcast dimming."
        },
        {
          "tag": "Core",
          "title": "Recursive Brightness Tuning",
          "mono": "Visibility Recovery",
          "sub": "Illumination Alignment",
          "color": "blue",
          "desc": "Progressively restores ambient scene brightness and contrast without washing out detail."
        },
        {
          "tag": "Method",
          "title": "Alternating GS Deraining",
          "mono": "3DGS + Rain Elimination",
          "sub": "Multi-View Consistency",
          "color": "purple",
          "desc": "Exploits 3D geometric consistency across views to strip transient rain from Gaussian primitives."
        },
        {
          "tag": "Output",
          "title": "Clean 3D Scene",
          "mono": "Clear Novel Views",
          "sub": "All-Weather 3DGS",
          "color": "emerald",
          "desc": "Sharp, brightly lit 3D Gaussian Splatting reconstructions usable in outdoor autonomy."
        }
      ],
      "priorParadigm": {
        "tag": "Two-Stage 2D Deraining + Clean 3DGS",
        "limitations": "Standard **3D Gaussian Splatting** assumes clear, consistently lit multi-view captures and bakes rain streaks into floating 3D artifacts. Attempting to preprocess each view independently with **2D single-image deraining** breaks **multi-view geometric consistency**, leaves viewpoint-dependent **rain heterogeneity** unresolved, and ignores severe overcast cloud-induced brightness drops."
      },
      "achievedBreakthrough": {
        "tag": "Alternating Brightness-Tuned 3DGS Deraining",
        "mechanism": "Alongside the **OmniRain3D** benchmark capturing perspective-dependent rain and dim overcast lighting, REVR-GSNet couples **recursive brightness enhancement**, **3D Gaussian primitive refinement**, and **GS-guided rain elimination** in an **alternating optimization** loop. Exploiting 3D multi-view consistency lets the Gaussians reject transient rain streaks while recovering natural scene illumination.",
        "comparedGains": "Selected for AAAI 2026 Oral; delivers state-of-the-art **novel-view synthesis** quality and visibility restoration across both synthetic **OmniRain3D** and real-world rainy multi-view captures, outperforming cascaded **2D-deraining + 3DGS** baselines."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 8,
      "key": "sparse4dgs",
      "field": "3d4d",
      "track": [
        "main"
      ],
      "shortName": "Sparse4DGS",
      "title": "Sparse4DGS: 4D Gaussian Splatting for Sparse-Frame Dynamic Scene Reconstruction",
      "badge": "AAAI-26 Main",
      "badgeType": "main",
      "authors": "Changyue Shi, Chuxiao Yang, Xinyuan Hu, Minghao Chen, Wen-Wen Pan, Yan Yang, Jiajun Ding, Zhou Yu, Jun Yu",
      "arxivId": "2511.07122",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.07122v1/TitleDisplay.png",
        "https://arxiv.org/html/2511.07122v1/MajorPipeline.png",
        "https://arxiv.org/html/2511.07122v1/VisTexture.png",
        "https://arxiv.org/html/2511.07122v1/l1_pcc_loss.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.07122",
        "pdf": "https://arxiv.org/pdf/2511.07122",
        "html": "https://arxiv.org/html/2511.07122",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Reconstructing moving 3D scenes usually requires dense, high-frame-rate video; with only a handful of frames, 4D Gaussians overfit and tear apart during motion. Sparse4DGS stabilizes canonical geometry and regularizes motion using texture cues so smooth 4D scenes emerge from sparse frames.",
      "breakthrough": "Combines texture-aware deformation regularization with stabilized canonical 3D Gaussian optimization to prevent temporal overfitting and motion drift when supervising 4D Gaussian Splatting from sparse-frame dynamic video inputs.",
      "metrics": "Delivers superior novel-view and novel-timestamp rendering fidelity (PSNR, SSIM, LPIPS) over dense-frame 4DGS baselines under severe temporal sparsity on dynamic scene benchmarks.",
      "caption": "Sparse4DGS regularizes 4D Gaussian trajectories with texture-aware deformation constraints and canonical stabilization to reconstruct coherent dynamic scenes from sparse video frames.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Sparse-Frame Video",
          "mono": "Few Timestamps",
          "sub": "Dynamic Scene Capture",
          "color": "slate",
          "desc": "Temporally sparse multi-view or monocular frames of moving subjects and scenes."
        },
        {
          "tag": "Core",
          "title": "Canonical 3DGS Field",
          "mono": "Canonical Optimization",
          "sub": "Geometry Anchor",
          "color": "blue",
          "desc": "Constructs a coherent canonical 3D Gaussian representation resilient to sparse supervision."
        },
        {
          "tag": "Method",
          "title": "Texture-Aware Deformation",
          "mono": "Motion Regularization",
          "sub": "Smooth 4D Trajectories",
          "color": "purple",
          "desc": "Guides temporal Gaussian deformation with local texture cues to prevent tearing artifacts."
        },
        {
          "tag": "Output",
          "title": "Continuous 4D Playback",
          "mono": "Novel View + Time",
          "sub": "High Temporal Fidelity",
          "color": "emerald",
          "desc": "Fluid, artifact-free 4D dynamic scene rendering at interpolated timestamps and viewpoints."
        }
      ],
      "priorParadigm": {
        "tag": "Dense-Frame 4D Gaussian Splatting",
        "limitations": "Existing **4D Gaussian Splatting** pipelines rely on dense, high-frame-rate multi-view or monocular videos to supervise **spatio-temporal Gaussian deformations**. When given only a sparse set of timestamps, unconstrained **deformation fields** severely overfit the observed frames—causing **canonical geometry** to drift, stretch, and tear apart at interpolated timestamps and novel viewpoints."
      },
      "achievedBreakthrough": {
        "tag": "Texture-Regularized Sparse-Frame 4DGS",
        "mechanism": "Sparse4DGS stabilizes **canonical 3D Gaussian optimization** to form a reliable geometric anchor and introduces **texture-aware deformation regularization** that constrains **temporal Gaussian trajectories** using local appearance cues. This prevents under-constrained motion drift and enforces physically coherent interpolation between sparse timestamps.",
        "comparedGains": "Substantially improves **novel-view** and **novel-timestamp rendering** quality (PSNR, SSIM, LPIPS) over dense-frame **4DGS** baselines under severe temporal sparsity on dynamic scene benchmarks."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 9,
      "key": "anchords",
      "field": "3dgen",
      "track": [
        "main"
      ],
      "shortName": "AnchorDS",
      "title": "AnchorDS: Anchoring Dynamic Sources for Semantically Consistent Text-to-3D Generation",
      "badge": "AAAI-26 Main",
      "badgeType": "main",
      "authors": "Jiayin Zhu, Linlin Yang, Yicong Li, Angela Yao",
      "arxivId": "2511.11692",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2511.11692v1/fig-methodv3.png",
        "https://arxiv.org/html/2511.11692v1/fig-src-est.png",
        "https://arxiv.org/html/2511.11692v1/fig2-2-comp-sd21.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2511.11692",
        "pdf": "https://arxiv.org/pdf/2511.11692",
        "html": "https://arxiv.org/html/2511.11692",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Score Distillation Sampling often produces blurry, oversaturated 3D objects with multiple faces because the 3D asset drifts as it is optimized. AnchorDS locks each optimization step to a state-anchored dynamic source, keeping geometry crisp and semantically faithful from every angle.",
      "breakthrough": "Reframes optimization-based text-to-3D distillation as transporting a dynamically evolving source distribution to a fixed text-conditioned target via state-anchored guidance in dual-conditioned latent spaces, generalizing seamlessly across both 3DGS and NeRF backbones.",
      "metrics": "Eliminates semantic over-smoothing and Janus multi-face artifacts across 3DGS and NeRF representations, outperforming SDS and variational distillation baselines in user preference and prompt alignment with lightweight overhead.",
      "caption": "AnchorDS stabilizes text-to-3D score distillation by anchoring the evolving 3D source state in dual-conditioned latent space, yielding sharper textures and multi-view semantic consistency.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Text Prompt + 3D Asset",
          "mono": "3DGS or NeRF",
          "sub": "Evolving 3D State",
          "color": "slate",
          "desc": "Natural-language 3D prompt driving iterative multi-view rendering optimization."
        },
        {
          "tag": "Core",
          "title": "Dynamic Source Modeling",
          "mono": "State-Anchored Mapping",
          "sub": "Trajectory Stabilization",
          "color": "blue",
          "desc": "Tracks the shifting rendered distribution instead of assuming a static Gaussian source."
        },
        {
          "tag": "Method",
          "title": "Dual-Conditioned Guidance",
          "mono": "Latent Space Distillation",
          "sub": "Anti-Over-Smoothing",
          "color": "purple",
          "desc": "Computes state-anchored score gradients that preserve fine details and natural colors."
        },
        {
          "tag": "Output",
          "title": "Consistent 3D Asset",
          "mono": "Crisp Multi-View 3D",
          "sub": "Reduced Janus Effect",
          "color": "emerald",
          "desc": "Semantically faithful, detailed 3D models compatible with both 3DGS and NeRF pipelines."
        }
      ],
      "priorParadigm": {
        "tag": "Static-Source Score Distillation (SDS/VSD)",
        "limitations": "Optimization-based text-to-3D methods built on **Score Distillation Sampling (SDS)** and **variational distillation** implicitly treat the rendered 3D distribution as a static noise-perturbed source while the 3D asset continuously changes. This **distribution mismatch** produces unstable gradients, over-smoothed textures, oversaturated colors, and **multi-face Janus artifacts** across viewpoints."
      },
      "achievedBreakthrough": {
        "tag": "State-Anchored Dynamic Source Distillation",
        "mechanism": "AnchorDS reformulates text-to-3D distillation as transporting a **dynamically evolving source distribution** toward a text-conditioned target using **state-anchored guidance** in **dual-conditioned latent spaces**. By explicitly anchoring each gradient step to the current 3D state, it stabilizes optimization trajectories across both **3DGS** and **NeRF** representations with minimal overhead.",
        "comparedGains": "Eliminates semantic over-smoothing and reduces **Janus multi-face artifacts** across both 3DGS and NeRF backbones, outperforming **SDS** and **variational score distillation** baselines in prompt alignment and human preference with lightweight compute overhead."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 10,
      "key": "ffse",
      "field": "3dgen",
      "track": [
        "main"
      ],
      "shortName": "FFSE",
      "title": "Free-Form Scene Editor: Enabling Multi-Round Object Manipulation like in a 3D Engine",
      "badge": "AAAI-26 Main",
      "badgeType": "main",
      "authors": "Xincheng Shuai, Zhenyuan Qin, Henghui Ding, Dacheng Tao",
      "arxivId": "2511.13713",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [],
      "links": {
        "paper": "https://arxiv.org/abs/2511.13713",
        "pdf": "https://arxiv.org/pdf/2511.13713",
        "html": "https://arxiv.org/html/2511.13713",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Editing a photo in multiple steps—moving a chair, rotating it, then scaling a lamp—usually causes generative editors to drift and ruin the background. FFSE acts like a 3D game engine directly on real photographs, letting users perform multi-round 3D object manipulations with realistic shadows and lighting.",
      "breakthrough": "Introduces a 3D-aware autoregressive editing framework that tracks object geometry and identity across iterative translation, rotation, and scaling rounds while harmonizing cast shadows, reflections, and background inpainting.",
      "metrics": "Outperforms prior 3D-aware and instruction-based editors across single-round and multi-round benchmarks on localized bounding-box transformation accuracy (3DIT protocol), global background consistency, and CLIP alignment.",
      "caption": "FFSE enables interactive multi-round 3D object translation, rotation, and scaling directly on real-world images while preserving object identity and updating scene lighting and shadows.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Real Scene + 3D Edits",
          "mono": "Translate / Rotate / Scale",
          "sub": "Multi-Round Sequence",
          "color": "slate",
          "desc": "A real-world photograph plus iterative 3D transformation commands on target objects."
        },
        {
          "tag": "Core",
          "title": "3D-Aware Autoregression",
          "mono": "Persistent Object State",
          "sub": "Identity Preservation",
          "color": "blue",
          "desc": "Maintains coherent 3D object appearance across sequential manipulation rounds."
        },
        {
          "tag": "Method",
          "title": "Scene Harmonization",
          "mono": "Shadows & Reflections",
          "sub": "Background Composition",
          "color": "purple",
          "desc": "Re-synthesizes occluded background regions and physically consistent lighting cues."
        },
        {
          "tag": "Output",
          "title": "3D-Engine Photo Edit",
          "mono": "Multi-Round Coherent",
          "sub": "High 3DIT & CLIP Fidelity",
          "color": "emerald",
          "desc": "Photorealistic manipulated scenes that stay structurally intact after repeated edits."
        }
      ],
      "priorParadigm": {
        "tag": "Single-Round 2D Instruction Photo Editors",
        "limitations": "**Instruction-based 2D image editors** and **single-pass 3D-aware editors** treat every edit as an isolated generation step without **persistent 3D object state**. When users attempt sequential edits—moving, rotating, and rescaling objects across multiple rounds—object identity drifts, occluded backgrounds smear, and cast shadows or reflections become physically inconsistent."
      },
      "achievedBreakthrough": {
        "tag": "Persistent Multi-Round 3D Scene Editor",
        "mechanism": "Free-Form Scene Editor (FFSE) introduces a **3D-aware autoregressive editing** framework that maintains **persistent object geometry** and identity across iterative **3D translation, rotation, and scaling** rounds on real photographs. At each round, it jointly inpaints newly exposed background regions and harmonizes **cast shadows and lighting** like an interactive 3D engine.",
        "comparedGains": "Outperforms prior 3D-aware and instruction-based image editors across both single-round and multi-round benchmarks on **3DIT** bounding-box transformation accuracy, global background preservation, and **CLIP** semantic alignment."
      },
      "hasOriginalFigure": false
    },
    {
      "id": 11,
      "key": "filmweaver",
      "field": "genvid",
      "track": [
        "main"
      ],
      "shortName": "FilmWeaver",
      "title": "FilmWeaver: Weaving Consistent Multi-Shot Videos with Cache-Guided Autoregressive Diffusion",
      "badge": "AAAI-26 Main",
      "badgeType": "main",
      "authors": "Xiangyang Luo, Qingyu Li, Xiaokun Liu, Wenyu Qin, Miao Yang, Meng Wang, Pengfei Wan, Di Zhang, Kun Gai, Shao-Lun Huang",
      "arxivId": "2512.11274",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.11274v1/intro.png",
        "https://arxiv.org/html/2512.11274v1/pipeline.png",
        "https://arxiv.org/html/2512.11274v1/method.png",
        "https://arxiv.org/html/2512.11274v1/application2.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.11274",
        "pdf": "https://arxiv.org/pdf/2512.11274",
        "html": "https://arxiv.org/html/2512.11274",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Video generators struggle to tell multi-shot stories because characters change clothes or faces after every camera cut. FilmWeaver maintains two explicit memories—one for character/scene identity across cuts and one for smooth motion within a shot—to weave cohesive multi-shot films.",
      "breakthrough": "Proposes a cache-guided autoregressive video diffusion architecture equipped with a dual-level cache mechanism: a shot memory bank that preserves cross-cut character and environment identity, and a temporal memory that enforces smooth intra-shot motion continuity.",
      "metrics": "Significantly improves cross-shot character identity consistency, scene coherence, and narrative prompt adherence over open-shot and single-clip autoregressive video diffusion baselines.",
      "caption": "FilmWeaver's dual-level cache guides autoregressive video diffusion with persistent shot-level identity memory and local temporal motion memory across multi-shot cuts.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Multi-Shot Script",
          "mono": "Sequential Shot Prompts",
          "sub": "Narrative Storyboard",
          "color": "slate",
          "desc": "Ordered shot-by-shot text descriptions specifying characters, actions, and camera cuts."
        },
        {
          "tag": "Core",
          "title": "Dual-Level Cache",
          "mono": "Shot + Temporal Memory",
          "sub": "Identity & Motion Banks",
          "color": "blue",
          "desc": "Separates long-range inter-shot identity cues from short-range intra-shot motion state."
        },
        {
          "tag": "Method",
          "title": "Cache-Guided Diffusion",
          "mono": "Autoregressive Denoising",
          "sub": "Cross-Cut Conditioning",
          "color": "purple",
          "desc": "Conditions each new shot's diffusion denoising on retrieved cache tokens from prior cuts."
        },
        {
          "tag": "Output",
          "title": "Cohesive Multi-Shot Film",
          "mono": "Consistent Characters",
          "sub": "Smooth Narrative Flow",
          "color": "emerald",
          "desc": "Long-form multi-shot video sequences with stable character appearance and world continuity."
        }
      ],
      "priorParadigm": {
        "tag": "Single-Shot & Stateless Autoregressive Video",
        "limitations": "Standard **text-to-video diffusion** models and naive **clip-by-clip autoregressive generators** lack structured **long-range memory** across camera cuts. Whenever a narrative script transitions to a new shot, characters abruptly change faces or outfits, environments lose spatial continuity, and attempts to condition solely on recent frames fail to separate global identity from local motion."
      },
      "achievedBreakthrough": {
        "tag": "Dual-Cache Multi-Shot Autoregressive Diffusion",
        "mechanism": "FilmWeaver equips **autoregressive video diffusion** with a **dual-level cache**: a persistent **shot memory bank** that stores cross-cut character and environment identity tokens, and a short-range **temporal memory** that preserves smooth intra-shot motion. Each new shot denoises conditioned on both caches, weaving coherent **multi-shot narratives** across cuts.",
        "comparedGains": "Substantially improves **cross-shot character identity** preservation, environment consistency, and **multi-shot narrative** prompt adherence over open-shot and **single-clip autoregressive video diffusion** baselines."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 12,
      "key": "omnivdiff",
      "field": "genvid",
      "track": [
        "main"
      ],
      "shortName": "OmniVDiff",
      "title": "OmniVDiff: Omni Controllable Video Diffusion for Generation and Understanding",
      "badge": "AAAI-26 Main",
      "badgeType": "main",
      "authors": "Dianbing Xi, Jiepeng Wang, Yuanzhi Liang, Xi Qiu, Yuchi Huo, Rui Wang, Chi Zhang, Xuelong Li",
      "arxivId": "2504.10825",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2504.10825v2/fig/fig1_teaser3.png",
        "https://arxiv.org/html/2504.10825v2/fig/fig2_method5.png",
        "https://arxiv.org/html/2504.10825v2/appendix_comp_condgen_text+depth2_low_.png",
        "https://arxiv.org/html/2504.10825v2/appendix_comp_understanding_depth_2.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2504.10825",
        "pdf": "https://arxiv.org/pdf/2504.10825",
        "html": "https://arxiv.org/html/2504.10825",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Video generation models and video understanding models (like depth or edge estimators) are usually built separately. OmniVDiff represents every video modality in a shared color space so a single diffusion model can seamlessly switch between generating videos and predicting depth, segmentation, or edges.",
      "breakthrough": "Formulates multi-modal video generation and dense video understanding as learning a unified joint distribution in RGB color space, introducing an adaptive modality control strategy that dynamically toggles any modality between conditioning input and generation target.",
      "metrics": "Unifies text-to-video, controllable video synthesis (depth/canny/segmentation), and dense video understanding inside one backbone, matching or surpassing specialized single-task controllable diffusion models.",
      "caption": "OmniVDiff projects RGB video and auxiliary dense modalities into a unified color space with adaptive conditioning switches for bidirectional generation and understanding.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Any Video Modality",
          "mono": "RGB / Depth / Edge / Text",
          "sub": "Unified Color Space",
          "color": "slate",
          "desc": "Represents RGB frames and dense structural maps uniformly inside a shared latent space."
        },
        {
          "tag": "Core",
          "title": "Adaptive Modality Control",
          "mono": "Condition vs. Generate",
          "sub": "Dynamic Role Switching",
          "color": "blue",
          "desc": "Assigns each modality as clean condition or noisy target on the fly during denoising."
        },
        {
          "tag": "Method",
          "title": "Joint Video Diffusion",
          "mono": "Single Unified DiT",
          "sub": "Cross-Modal Distribution",
          "color": "purple",
          "desc": "Learns the joint spatio-temporal distribution across appearance and geometric modalities."
        },
        {
          "tag": "Output",
          "title": "Omni Video Tasks",
          "mono": "Synthesis + Understanding",
          "sub": "T2V / Control / Depth",
          "color": "emerald",
          "desc": "Generates controlled videos or extracts dense per-frame depth and edge maps from one model."
        }
      ],
      "priorParadigm": {
        "tag": "Task-Siloed Video Generators & Predictors",
        "limitations": "**Video synthesis models**, **ControlNet-style conditional video adapters**, and **dense video understanding estimators** (depth, edge, segmentation) are traditionally trained as separate, unidirectional architectures with **modality-specific encoders**. Maintaining distinct backbones prevents cross-task synergy and forces rigid, one-way conditioning pipelines."
      },
      "achievedBreakthrough": {
        "tag": "Unified RGB-Space Omni Video Diffusion",
        "mechanism": "OmniVDiff maps RGB video and **dense auxiliary modalities** (depth, canny edges, segmentation) into a single shared **RGB color space** and learns their **joint spatio-temporal distribution** with one unified **DiT**. An **adaptive modality control** mechanism dynamically toggles any modality between clean conditioning input and noisy generation target at inference.",
        "comparedGains": "Unifies **text-to-video generation**, **multi-condition controllable synthesis**, and **dense video understanding** inside a single diffusion backbone, matching or surpassing specialized single-task controllable video models."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 13,
      "key": "quantvsr",
      "field": "classic",
      "track": [
        "main"
      ],
      "shortName": "QuantVSR",
      "title": "QuantVSR: Low-Bit Post-Training Quantization for Real-World Video Super-Resolution",
      "badge": "AAAI-26 Main",
      "badgeType": "main",
      "authors": "Bowen Chai, Zheng Chen, Libo Zhu, Wenbo Li, Yong Guo, Yulun Zhang",
      "arxivId": "2508.04485",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2508.04485v2/figs/pairs/SPMCS_nyvtg/lr.png",
        "https://arxiv.org/html/2508.04485v2/figs/pairs/SPMCS_nyvtg/fp.png",
        "https://arxiv.org/html/2508.04485v2/figs/pairs/SPMCS_nyvtg/svdquant.png",
        "https://arxiv.org/html/2508.04485v2/figs/pairs/SPMCS_nyvtg/ours_4bit.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2508.04485",
        "pdf": "https://arxiv.org/pdf/2508.04485",
        "html": "https://arxiv.org/html/2508.04485",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Real-world video super-resolution models are too heavy for edge devices, yet naive low-bit quantization causes flickering and blurred textures. QuantVSR adapts quantization to spatio-temporal complexity so compressed low-bit models preserve crisp, flicker-free video quality.",
      "breakthrough": "Pioneers low-bit Post-Training Quantization (PTQ) specifically for real-world Video Super-Resolution by introducing a Spatio-Temporal Complexity-Aware (STCA) calibration and quantization scheme that handles extreme activation variance across frames and restoration layers.",
      "metrics": "Preserves near-full-precision perceptual and temporal quality across comprehensive IQA (PSNR, SSIM, LPIPS, DISTS, CLIP-IQA, MUSIQ, MANIQA) and VQA (DOVER, E*_warp) benchmarks under aggressive low-bit compression.",
      "caption": "QuantVSR applies spatio-temporal complexity-aware post-training quantization to real-world VSR networks, cutting memory and compute while preventing temporal flickering.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "Degraded Real Video",
          "mono": "Low-Res Frames",
          "sub": "Complex Real Artifacts",
          "color": "slate",
          "desc": "Real-world low-resolution video sequences with compression, blur, and sensor noise."
        },
        {
          "tag": "Core",
          "title": "STCA Calibration",
          "mono": "Spatio-Temporal Aware",
          "sub": "Activation Balancing",
          "color": "blue",
          "desc": "Measures spatial texture and temporal motion complexity to calibrate quantization ranges."
        },
        {
          "tag": "Method",
          "title": "Low-Bit PTQ Engine",
          "mono": "Weight & Act Quant",
          "sub": "Zero Retraining",
          "color": "purple",
          "desc": "Compresses heavy VSR backbones into low-bit representations without full model retraining."
        },
        {
          "tag": "Output",
          "title": "Efficient Crisp VSR",
          "mono": "High DOVER & Low E*_warp",
          "sub": "Edge-Ready Restoration",
          "color": "emerald",
          "desc": "Sharp, temporally coherent super-resolved video at a fraction of FP32 memory footprint."
        }
      ],
      "priorParadigm": {
        "tag": "FP32 VSR & Static Image PTQ",
        "limitations": "Real-world **Video Super-Resolution (VSR)** networks require heavy **FP32** memory and compute that block edge deployment. Applying standard static **Post-Training Quantization (PTQ)** designed for 2D images collapses under extreme **spatio-temporal activation variance** across restoration layers and motion boundaries, introducing severe temporal flickering and blurred high-frequency textures."
      },
      "achievedBreakthrough": {
        "tag": "Spatio-Temporal Complexity-Aware Low-Bit PTQ",
        "mechanism": "QuantVSR pioneers **low-bit PTQ** tailored to real-world **VSR** via a **Spatio-Temporal Complexity-Aware (STCA)** calibration and quantization scheme. By measuring **spatial texture detail** and **inter-frame motion complexity** to balance activation ranges, it compresses weights and activations to low bit-widths without expensive full-model retraining.",
        "comparedGains": "Preserves near-FP32 perceptual and temporal fidelity across **IQA** (PSNR, SSIM, LPIPS, DISTS, CLIP-IQA, MUSIQ, MANIQA) and **VQA** (**DOVER**, E*_warp) benchmarks under aggressive low-bit compression while eliminating retraining overhead."
      },
      "hasOriginalFigure": true
    },
    {
      "id": 14,
      "key": "assist3d",
      "field": "classic",
      "track": [
        "main"
      ],
      "shortName": "ASSIST-3D",
      "title": "ASSIST-3D: Adapted Scene Synthesis for Class-Agnostic 3D Instance Segmentation",
      "badge": "AAAI-26 Main",
      "badgeType": "main",
      "authors": "Shengchao Zhou, Jiehong Lin, Jiahui Liu, Shizhen Zhao, Chirui Chang, Xiaojuan Qi",
      "arxivId": "2512.09364",
      "defaultFig": "x1.png",
      "fallbackOrder": [
        "x1.png",
        "x2.png",
        "x3.png",
        "x4.png"
      ],
      "figureUrls": [
        "https://arxiv.org/html/2512.09364v1/intro.png",
        "https://arxiv.org/html/2512.09364v1/exp_fig.png"
      ],
      "links": {
        "paper": "https://arxiv.org/abs/2512.09364",
        "pdf": "https://arxiv.org/pdf/2512.09364",
        "html": "https://arxiv.org/html/2512.09364",
        "project": "",
        "code": ""
      },
      "simpleConcept": "Segmenting every object in a 3D point cloud—even unseen object categories—is bottlenecked by scarce 3D annotations. ASSIST-3D uses LLM-guided spatial layouts and realistic RGB-D rendering to synthesize diverse, automatically labeled 3D scenes that dramatically boost open-world 3D segmentation.",
      "breakthrough": "Builds an end-to-end adapted 3D scene synthesis pipeline combining heterogeneous 3D CAD object selection, LLM-guided spatial reasoning with depth-first layout search, and multi-view RGB-D sensor rendering/fusion to narrow the sim-to-real gap for class-agnostic 3D instance segmentation.",
      "metrics": "Substantially improves zero-shot and cross-dataset class-agnostic 3D instance segmentation AP across indoor benchmarks by scaling clean, geometrically realistic synthetic 3D training scenes.",
      "caption": "ASSIST-3D synthesizes realistic, fully annotated 3D point clouds via heterogeneous CAD sampling, LLM-guided DFS layout placement, and multi-view RGB-D fusion.",
      "conceptDiagram": [
        {
          "tag": "Input",
          "title": "3D CAD Asset Pool",
          "mono": "Heterogeneous Shapes",
          "sub": "Open-Vocabulary Assets",
          "color": "slate",
          "desc": "Diverse 3D object meshes sampled to maximize geometric and contextual variety."
        },
        {
          "tag": "Core",
          "title": "LLM + DFS Layout",
          "mono": "Spatial Reasoning",
          "sub": "Plausible Placements",
          "color": "blue",
          "desc": "Uses LLM spatial priors and depth-first search to arrange realistic, collision-free rooms."
        },
        {
          "tag": "Method",
          "title": "Multi-View RGB-D Fusion",
          "mono": "Sensor-Like Point Cloud",
          "sub": "Auto Instance Masks",
          "color": "purple",
          "desc": "Renders and fuses virtual RGB-D scans to mimic real depth sensor occlusions and noise."
        },
        {
          "tag": "Output",
          "title": "Class-Agnostic 3D Seg",
          "mono": "Generalizable 3D Masks",
          "sub": "Handles Unseen Classes",
          "color": "emerald",
          "desc": "Trains robust 3D instance segmenters that transfer cleanly to real-world indoor scans."
        }
      ],
      "priorParadigm": {
        "tag": "Scarce Real Scans & Heuristic Synthetic Scenes",
        "limitations": "**Class-agnostic 3D instance segmentation** models struggle to generalize to unseen object categories because manually annotating real-world **3D indoor point clouds** is prohibitively slow and closed-vocabulary. Existing **synthetic 3D scene generators** rely on random or rigid rule-based object placement and clean mesh sampling, leaving a wide layout and sensor-noise **sim-to-real gap**."
      },
      "achievedBreakthrough": {
        "tag": "LLM-Guided RGB-D Synthetic 3D Scenes",
        "mechanism": "ASSIST-3D combines **heterogeneous 3D CAD** object selection with **LLM-guided spatial reasoning** and **depth-first layout search (DFS)** to generate physically plausible, collision-free indoor rooms. It then renders and fuses **multi-view virtual RGB-D scans** to replicate real depth-sensor occlusions and noise while yielding exact, automatic **instance masks**.",
        "comparedGains": "Significantly boosts zero-shot and cross-dataset **class-agnostic 3D instance segmentation AP** across indoor benchmarks by scaling geometrically realistic, sensor-faithful **synthetic 3D training scenes**."
      },
      "hasOriginalFigure": true
    }
  ]
};
