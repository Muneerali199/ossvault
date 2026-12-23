export interface AiMlPillar {
  number: number;
  slug: string;
  name: string;
  subtitle: string;
  level: string;
  channel: string;
  playlistTitle: string;
  url: string;
  angle: string;
  focus: string[];
}

export interface AiMlPhase {
  step: string;
  weeks: string;
  title: string;
  summary: string;
  pillars: number[];
  optional?: boolean;
  tasks: string[];
  deliverable: string;
}

export const AI_ML_PILLARS: AiMlPillar[] = [
  {
    number: 1,
    slug: "data-wrangling-pipelines",
    name: "Data Wrangling & Pipelines",
    subtitle: "Pandas · NumPy · EDA",
    level: "Beginner",
    channel: "codebasics",
    playlistTitle: "Pandas Tutorial (Data Analysis In Python) (codebasics)",
    url: "https://www.youtube.com/playlist?list=PLeo1K3hjS3uuASpe-1LjfG5f14Bnozjwy",
    angle:
      "Messy data ki cleaning, joins, aggregations aur leak-free feature prep — ML se pehle data pe control.",
    focus: ["Pandas", "NumPy", "Cleaning", "Joins", "EDA", "Features"],
  },
  {
    number: 2,
    slug: "math-foundations-for-ml",
    name: "Math Foundations for ML",
    subtitle: "Linear Algebra · Calculus · Probability",
    level: "Beginner → Intermediate",
    channel: "Jon Krohn",
    playlistTitle: "Linear Algebra for Machine Learning (Jon Krohn)",
    url: "https://www.youtube.com/playlist?list=PLRDl2inPrWQW1QSWhBU0ki-jq_uElkh2a",
    angle:
      "Vectors, matrices, projections aur gradients ke peeche ki intuition — model math ko guess mat karo, samjho.",
    focus: ["Vectors", "Matrices", "Projections", "Gradients", "Probability"],
  },
  {
    number: 3,
    slug: "classical-machine-learning",
    name: "Classical Machine Learning",
    subtitle: "Algorithms · Bias-Variance · Eval",
    level: "Intermediate",
    channel: "CampusX",
    playlistTitle: "100 Days of Machine Learning (CampusX)",
    url: "https://www.youtube.com/playlist?list=PLKnIA16_Rmvbr7zKYQuBfsVkjoLcJgxHH",
    angle:
      "Regression, trees, SVMs, cross-validation aur real debugging — classical ML ka complete base.",
    focus: [
      "Regression",
      "Trees",
      "SVM",
      "Cross-Validation",
      "Bias-Variance",
      "Evaluation",
    ],
  },
  {
    number: 4,
    slug: "deep-learning-pytorch",
    name: "Deep Learning & Neural Networks",
    subtitle: "PyTorch · tensors, autograd, training loops",
    level: "Intermediate → Advanced",
    channel: "John Elder",
    playlistTitle: "Deep Learning With PyTorch (John Elder)",
    url: "https://www.youtube.com/playlist?list=PLCC34OHNcOtpcgR9LEYSdi9r7XIbpkpK1",
    angle:
      "Tensors, autograd, training loops aur custom model architectures — PyTorch me khud model banao.",
    focus: ["PyTorch", "Tensors", "Autograd", "Training Loops", "Architectures"],
  },
  {
    number: 5,
    slug: "transformers-rag-finetuning",
    name: "Transformers, RAG & Fine-Tuning",
    subtitle: "LLMs · tokenizers, attention, datasets, evals",
    level: "Intermediate → Advanced",
    channel: "Hugging Face",
    playlistTitle: "Hugging Face Course (Hugging Face)",
    url: "https://www.youtube.com/playlist?list=PLo2EIpI_JMQvWfQndUesu0nPBAtZ9gP1o",
    angle:
      "Tokenizers, attention, datasets, evals aur domain fine-tuning — LLMs ko real kaam ke liye ready karo.",
    focus: [
      "Transformers",
      "Tokenizers",
      "Attention",
      "Datasets",
      "Evals",
      "Fine-Tuning",
    ],
  },
  {
    number: 6,
    slug: "computer-vision-object-detection",
    name: "Computer Vision & Object Detection",
    subtitle: "OpenCV · YOLO · CNNs & inference trade-offs",
    level: "Intermediate → Advanced",
    channel: "Vizuara",
    playlistTitle: "Computer vision from scratch (Vizuara)",
    url: "https://www.youtube.com/playlist?list=PLPTV0NXA_ZSgmWYoSpY_2EJzPJjkke4Az",
    angle:
      "Image representations, CNNs, detection pipelines aur inference trade-offs — vision ko scratch se banao.",
    focus: [
      "OpenCV",
      "CNNs",
      "YOLO",
      "Detection Pipelines",
      "Inference Trade-offs",
    ],
  },
  {
    number: 7,
    slug: "production-deployment-monitoring",
    name: "Production Deployment & Monitoring",
    subtitle: "MLOps · versioning, CI/CD, drift, serving",
    level: "Advanced",
    channel: "IIT Madras - B.S. Degree Programme",
    playlistTitle:
      "Machine Learning Operations (MLOps) (IIT Madras - B.S. Degree Programme)",
    url: "https://www.youtube.com/playlist?list=PLZ2ps__7DhBaAR2w3oX5yMIQA8pUo5zt2",
    angle:
      "Versioning, CI/CD for models, drift tracking aur serving in prod — model ko deploy aur monitor karna seekho.",
    focus: ["MLOps", "Versioning", "CI/CD", "Drift Tracking", "Serving"],
  },
];

export const AI_ML_PHASES: AiMlPhase[] = [
  {
    step: "01",
    weeks: "Weeks 1–2",
    title: "Own the data pipeline",
    summary:
      "Step 1 (Pandas/NumPy) se shuru karo. Messy data clean karo, joins aur aggregations karo, aur EDA se data ka clear picture banao.",
    pillars: [1],
    tasks: [
      "Ek messy CSV lo (missing values, dirty columns) aur Pandas se clean karo.",
      "Merge/join se 2 tables ko combine karo aur group-by aggregations banao.",
      "NumPy arrays se basic vectorized operations practice karo.",
      "Leak-free feature prep ka ek short notebook banao: train/test split se pehle kya nahi karna.",
    ],
    deliverable:
      "1 cleaned dataset + EDA notebook with charts, joins and a leak-free feature prep section.",
  },
  {
    step: "02",
    weeks: "Weeks 3–4",
    title: "Build the math intuition",
    summary:
      "Step 2 (Linear Algebra for ML) me vectors, matrices, projections aur gradients ko code ke saath samjho.",
    pillars: [2],
    tasks: [
      "Vectors aur matrices ko NumPy me represent karke multiply, transpose aur inverse karo.",
      "Projection aur dot product ko ek chhote data pe visualize karo.",
      "Gradient ko ek simple function pe manually aur code se compute karo.",
      "1-page note banao: ML me linear algebra, calculus aur probability kahan use hoti hai.",
    ],
    deliverable:
      "4 math notes + NumPy notebook with vectors, matrices, projection and gradient demos.",
  },
  {
    step: "03",
    weeks: "Weeks 5–7",
    title: "Classical ML end-to-end",
    summary:
      "Step 3 (100 Days of ML) me regression, trees, SVMs, cross-validation aur bias-variance ka real debugging cover karo.",
    pillars: [3],
    tasks: [
      "Ek dataset pe linear aur logistic regression train karo.",
      "Decision tree aur random forest chalao aur feature importance dekho.",
      "KNN aur SVM ko same data pe compare karo.",
      "Cross-validation se evaluate karo aur bias-variance ko ek learning curve se samjho.",
    ],
    deliverable:
      "4-model comparison notebook with CV scores, error analysis and overfitting/underfitting notes.",
  },
  {
    step: "04",
    weeks: "Weeks 8–10",
    title: "Deep learning with PyTorch",
    summary:
      "Step 4 (Deep Learning With PyTorch) me tensors, autograd, training loops aur custom architectures seekho.",
    pillars: [4],
    tasks: [
      "Tensors aur autograd ke saath gradients manually compute karo.",
      "PyTorch me ek dataset se MLP train karo: data loader, loss, optimizer, loop.",
      "Ek custom architecture define karo (extra layer, dropout ya batch norm).",
      "Training aur validation loss curves plot karo aur tuning try karo.",
    ],
    deliverable:
      "PyTorch training project with DataLoader, loss curves and a custom model architecture.",
  },
  {
    step: "05",
    weeks: "Weeks 11–13",
    title: "Transformers, RAG & fine-tuning",
    summary:
      "Step 5 (Hugging Face Course) me tokenizers, attention, datasets, evals aur domain fine-tuning cover karo.",
    pillars: [5],
    tasks: [
      "Ek model pe tokenizer aur attention ko inspect karo.",
      "Hugging Face datasets se ek chhota domain dataset banao.",
      "Pretrained model ko domain data pe fine-tune karo.",
      "Ek chhota eval set likho aur fine-tune se pehle/baad ka score compare karo.",
    ],
    deliverable:
      "Fine-tuned model + eval before/after report + a simple RAG demo over your own documents.",
  },
  {
    step: "06",
    weeks: "Weeks 14–15",
    title: "Computer vision from scratch",
    summary:
      "Step 6 (Vizuara) me image representations, CNNs, detection pipelines aur inference trade-offs seekho.",
    pillars: [6],
    tasks: [
      "OpenCV se images load, resize aur preprocess karo.",
      "Ek CNN image classifier scratch se train karo.",
      "YOLO se ek object detection pipeline chalao.",
      "Accuracy vs speed trade-offs measure karo: model size, latency aur confidence threshold.",
    ],
    deliverable:
      "CNN classifier + object detection demo with a latency/accuracy trade-off table.",
  },
  {
    step: "07",
    weeks: "Weeks 16+",
    title: "Ship and monitor in production",
    summary:
      "Step 7 (IIT Madras MLOps) me versioning, CI/CD for models, drift tracking aur serving in prod cover karo.",
    pillars: [7],
    tasks: [
      "Best model ko version karo aur ek model registry/artifact store me save karo.",
      "Ek inference API banao jo model ko serve kare.",
      "CI pipeline setup karo: data checks, training aur eval tests.",
      "Drift monitoring add karo: input distribution change hote hi alert aaye.",
    ],
    deliverable:
      "Deployed model API + CI pipeline + monitoring dashboard/alert for data drift.",
  },
];

export const AI_ML_RULES = [
  {
    step: "01",
    title: "Data pehle, model baad me",
    body: "Har project ka 60% time data cleaning aur EDA me lagao. Sahi data pe simple model, kharab data pe complex model se hamesha aage hota hai.",
  },
  {
    step: "02",
    title: "Evaluation pehle likho",
    body: "Model train karne se pehle metric aur validation split fix karo. Data leakage aur data snooping se bachne ka yahi ek tareeka hai.",
  },
  {
    step: "03",
    title: "Math ko code me dekho",
    body: "Har concept (gradient, projection, attention) ko ek chhote NumPy/PyTorch example me chalao. Code ke bina formula bhool jayega.",
  },
  {
    step: "04",
    title: "Deploy karo, tabhi seekha",
    body: "Har project ka ek deployed endpoint, model card aur monitoring note banao. Recruiter ko notebook nahi, shipped model dikhta hai.",
  },
];
