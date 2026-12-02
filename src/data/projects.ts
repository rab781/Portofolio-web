import type { Project } from "@/types/project";

// Content rules for this file:
// - Only state figures that are written in the repository (README / notebook output / config).
// - Say where a figure was measured (test set vs. validation set).
// - Projects built with AI coding assistance are labelled as such.
// - Temporary conceptual cover graphics are flagged with `isConceptualImage: true`.
// See docs/PROJECT_SELECTION.md for the audit behind these entries.

export const projects: Project[] = [
  {
    id: "coffee-leaf-detection",
    title: "Coffee Leaf Disease Classification",
    subtitle: "Comparing 7 CNN architectures to classify coffee leaf diseases.",
    category: "AI Research · Computer Vision",
    image: "/projects/optimized/coffee.webp",
    isConceptualImage: true,
    highlight: { value: "0.90", label: "accuracy · EfficientNetB0 · 628 test images" },
    technologies: ["Python", "TensorFlow", "Keras", "EfficientNet", "DenseNet", "MobileNet", "scikit-learn"],
    githubUrl: "https://github.com/rab781/Deteksi-Daun-kopi",

    problem: "Early diagnosis of coffee leaf diseases matters for crop yield, but manual identification needs expertise and is hard to scale. This research compares CNN architectures to find which one classifies the diseases most reliably.",

    dataOverview: "6,277 images in 4 classes (miner, no disease, phoma, rust) from a public Kaggle dataset, split 80/10/10 (stratified) into train, validation and test sets.",

    methodology: [
      "Trained and compared 7 transfer-learning models: EfficientNetB0, B1 and B2, DenseNet121 and DenseNet169, MobileNet and MobileNetV2.",
      "Held out a test set of 628 images that was not used for training or model selection.",
      "Evaluated each model with per-class precision, recall and F1, plus ROC curves and ROC-AUC.",
      "Worked with university lecturers to keep the study aligned with agricultural needs."
    ],

    results: [
      "EfficientNetB0 performed best: 0.90 accuracy, 0.90 macro-F1 and 0.986 macro ROC-AUC on the test set.",
      "EfficientNetB1 (0.87) and EfficientNetB2 (0.85) followed; DenseNet121 reached 0.84 and DenseNet169 0.82.",
      "The EfficientNet family consistently outperformed the DenseNet models on this dataset."
    ]
  },
  {
    id: "bitter-gourd-leaf-detection",
    title: "Bitter Gourd Leaf Disease Detection",
    subtitle: "Detecting disease symptoms on bitter gourd (pare) leaves with YOLOv8.",
    category: "Computer Vision · Object Detection",
    image: "/projects/optimized/bitter-gourd.webp",
    isConceptualImage: true,
    highlight: { value: "0.90", label: "mAP50 · YOLOv8n · 196 validation images" },
    technologies: ["Python", "YOLOv8", "Ultralytics", "PyTorch", "Roboflow"],
    githubUrl: "https://github.com/rab781/Project-Comvis",

    problem: "Leaf problems on bitter gourd plants are hard to tell apart by eye, and a wrong diagnosis leads to the wrong treatment. A detector that finds and labels the affected leaves can support earlier, more consistent diagnosis.",

    dataOverview: "A public bitter gourd leaf dataset from Kaggle, loaded from a Roboflow export. 9 classes including healthy leaves; 2,117 training images and 196 validation images.",

    methodology: [
      "Fine-tuned a pretrained YOLOv8n detector for 100 epochs at 640 px.",
      "Trained on a single RTX 3080 GPU; the training run took under half an hour.",
      "Used the best checkpoint (by validation fitness) for the reported scores.",
      "Kept training artifacts (curves, confusion matrix, predictions) for review."
    ],

    results: [
      "mAP50 of 0.900, precision 0.873 and recall 0.739 on the validation set.",
      "Scores are measured on the validation set; there is no separate held-out test set yet."
    ]
  },
  {
    id: "simt-kompetisi-explorer",
    title: "SIMT Competition Explorer",
    subtitle: "A data pipeline and dashboard for Indonesian student competition data.",
    category: "Data Engineering · Analytics",
    image: "/projects/optimized/simt-explorer.webp",
    isConceptualImage: true,
    highlight: { value: "5", label: "dashboard pages on top of a scraped SQLite database" },
    technologies: ["Python", "FastAPI", "Streamlit", "Plotly", "SQLAlchemy", "SQLite", "pandas"],
    githubUrl: "https://github.com/rab781/SIMT-Kompetisi-Explorer",

    problem: "Information about student competitions is spread across a government portal that is hard to search and compare. Students and advisors cannot easily see which organisers are active, where competitions happen, or how entries are scored.",

    dataOverview: "Competition records collected from the SIMT portal of the Ministry of Primary and Secondary Education (Kemendikdasmen), stored in a relational SQLite database.",

    methodology: [
      "Built a scraper with retry and resume support to collect the competition data.",
      "Modelled and stored the data with SQLAlchemy in SQLite, and curated it into a clean CSV.",
      "Exposed the data through a FastAPI service.",
      "Built a 5-page Streamlit dashboard: KPIs, organiser quality, geography, search and score distribution."
    ],

    results: [
      "An end-to-end pipeline from raw web pages to an interactive dashboard.",
      "Search, filters and charts that make competitions comparable at a glance."
    ]
  },
  {
    id: "auto-clip",
    title: "Auto-Clip",
    subtitle: "Turns long YouTube videos into short vertical clips with AI-picked highlights.",
    category: "Personal Project · AI-assisted",
    image: "/projects/optimized/auto-clip.webp",
    isConceptualImage: true,
    highlight: { value: "Whisper + LLM", label: "speech-to-text, then AI selection of the best moments" },
    technologies: ["Python", "faster-whisper", "DeepSeek-V3", "FFmpeg"],
    githubUrl: "https://github.com/rab781/Auto-Clip",

    problem: "Creating short-form clips from long videos means watching everything, finding the good moments and adding captions by hand. That is slow and hard to repeat consistently.",

    dataOverview: "Input is a YouTube video. The pipeline produces a transcript with word-level timing, a ranked list of candidate moments, and the rendered vertical clips.",

    methodology: [
      "Downloads the video and transcribes it with faster-whisper (large-v3-turbo model).",
      "Sends the transcript to an LLM (DeepSeek-V3 through the Chutes API) to pick the moments worth clipping.",
      "Renders vertical clips with FFmpeg and animated word-by-word captions.",
      "Includes documentation and automated tests, including security checks for URL handling.",
      "Built independently with the help of AI coding assistants."
    ],

    results: [
      "A working command-line pipeline from long video to captioned short clips.",
      "Modular code with centralised configuration and automated tests."
    ]
  },
  {
    id: "rab-trade-bot",
    title: "RabTradebot",
    subtitle: "A Telegram bot for crypto trading signals, backtesting and paper trading.",
    category: "Personal Project · AI-assisted",
    image: "/projects/optimized/rab-trade-bot.webp",
    isConceptualImage: true,
    highlight: { value: "~50", label: "automated test files covering the bot" },
    technologies: ["TypeScript", "Telegraf", "Prisma", "SQLite", "Binance API", "TensorFlow.js", "Docker"],
    githubUrl: "https://github.com/rab781/RabTradebot",

    problem: "Crypto markets run 24/7, so nobody can watch them constantly. An assistant on a phone can deliver signals and let strategies be tested before real money is involved.",

    dataOverview: "Market data comes from the Binance API. Strategies are checked with backtests and paper trading, and signals are delivered through Telegram.",

    methodology: [
      "Integrated the Binance API for market data and technical analysis.",
      "Implemented backtesting, paper trading and parameter optimisation.",
      "Added a GRU model with TensorFlow.js as an experimental prediction component.",
      "Packaged with Docker and PM2, with a Prisma/SQLite data layer and about 50 automated test files.",
      "Built independently with the help of AI coding assistants."
    ],

    results: [
      "A complete Telegram bot covering signals, analysis, backtesting and paper trading.",
      "Backtesting and paper-trading workflows implemented; quantitative backtest performance metrics are pending evaluation.",
      "Open source under the MIT license."
    ]
  },
  {
    id: "road-damage-detection",
    title: "Road Damage Detection",
    subtitle: "YOLOv8 road damage detection built for a Deep Learning course.",
    category: "Course Project · Deep Learning",
    image: "/projects/optimized/road-damage.webp",
    isConceptualImage: true,
    highlight: { value: "91%", label: "reported accuracy · YOLOv8 · RDD2022 (Japan)" },
    technologies: ["Python", "YOLOv8", "Deep Learning", "Computer Vision", "RDD2022"],

    problem: "Manual inspection of roads is slow and inconsistent. An automated detector that finds road damage in images could support faster maintenance planning.",

    dataOverview: "The RDD2022 dataset (Japan subset). Annotations were parsed and standardised into a consistent bounding-box format before training.",

    methodology: [
      "Prepared and standardised the RDD2022 annotations.",
      "Trained a YOLOv8 object detector on the processed data.",
      "Validated the model on different road conditions."
    ],

    results: [
      "91% reported accuracy for detecting road damage types.",
      "A reusable preprocessing pipeline for the dataset."
    ]
  },
  {
    id: "my-anemone-laundry",
    title: "MyAnemone System",
    subtitle: "A laundry management system with an admin panel.",
    category: "Full Stack Development",
    image: "/projects/optimized/my-anemone.webp",
    isConceptualImage: true,
    highlight: { value: "SQL", label: "relational database design with ERD" },
    technologies: ["SQL", "ERD Design", "Web Framework", "Full Stack"],

    problem: "Recording laundry transactions on paper is slow and error-prone, and it makes financial tracking difficult.",

    dataOverview: "Business entities such as customers, orders, services and transaction status, modelled in a relational database.",

    methodology: [
      "Designed an Entity Relationship Diagram for the business flow.",
      "Built an admin panel with login, order status updates and reporting.",
      "Connected a SQL database to a responsive web application."
    ],

    results: [
      "Replaced a manual, paper-based recording process with a digital system.",
      "Gave the business a single place to track orders and reports."
    ]
  }
];

// Pre-calculate an index of projects by ID to allow O(1) lookups
// in dynamic routes, replacing linear O(n) array searches.
export const projectMap: Record<string, Project> = (() => {
  const map: Record<string, Project> = Object.create(null);
  for (const project of projects) {
    map[project.id] = project;
  }
  return map;
})();
