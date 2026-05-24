// Static AI lesson dataset with embedded YouTube lectures and quizzes.
// 5 modules, each with 5 MCQs. Unlock gate is 70%.

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number; // index into options
}

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  icon: string; // emoji
  summary: string;
  notes: string[];
  youtubeId: string;
  quiz: QuizQuestion[];
}

export const LESSONS: Lesson[] = [
  {
    id: "intro-ai",
    title: "Introduction to Artificial Intelligence",
    subtitle: "What AI is, where it lives, and why it matters.",
    icon: "🤖",
    summary:
      "Artificial Intelligence (AI) is the field of building systems that perform tasks normally requiring human intelligence — perception, reasoning, learning, and decision-making.",
    notes: [
      "AI ranges from narrow AI (task-specific) to general AI (hypothetical).",
      "Core sub-fields: Machine Learning, NLP, Computer Vision, Robotics.",
      "Modern AI is powered by data, compute, and statistical learning.",
      "Common applications: recommendations, voice assistants, fraud detection, autonomous driving.",
      "Ethics, bias, and safety are central concerns in modern AI.",
    ],
    youtubeId: "ad79nYk2keg",
    quiz: [
      { q: "What does AI stand for?", options: ["Automated Internet", "Artificial Intelligence", "Applied Information", "Advanced Interface"], answer: 1 },
      { q: "Which is NOT a sub-field of AI?", options: ["Machine Learning", "Computer Vision", "Quantum Tunneling", "NLP"], answer: 2 },
      { q: "Narrow AI is best described as:", options: ["Human-level intelligence", "Task-specific intelligence", "Self-aware systems", "A type of robot"], answer: 1 },
      { q: "Which fuels modern AI breakthroughs?", options: ["Magic", "Data + Compute", "Only hardware", "Only theory"], answer: 1 },
      { q: "An example of everyday AI is:", options: ["A paper calendar", "A toaster", "Spotify recommendations", "A chalkboard"], answer: 2 },
    ],
  },
  {
    id: "ml-basics",
    title: "Machine Learning Basics",
    subtitle: "Teaching machines to learn from data.",
    icon: "📈",
    summary:
      "Machine Learning (ML) lets systems improve from experience without being explicitly programmed. It learns patterns from data to make predictions.",
    notes: [
      "Three main types: Supervised, Unsupervised, and Reinforcement Learning.",
      "Supervised learning uses labeled data (e.g. spam detection).",
      "Unsupervised learning finds structure in unlabeled data (e.g. clustering).",
      "Key concepts: features, labels, training set, test set, overfitting.",
      "Common algorithms: Linear Regression, Decision Trees, k-NN, SVM.",
    ],
    youtubeId: "ukzFI9rgwfU",
    quiz: [
      { q: "Supervised learning requires:", options: ["No data", "Labeled data", "Only images", "A robot"], answer: 1 },
      { q: "Clustering is an example of:", options: ["Supervised", "Unsupervised", "Reinforcement", "Symbolic"], answer: 1 },
      { q: "Overfitting means the model:", options: ["Generalizes well", "Memorizes training data", "Is too simple", "Has no parameters"], answer: 1 },
      { q: "Which is a supervised algorithm?", options: ["k-Means", "PCA", "Linear Regression", "DBSCAN"], answer: 2 },
      { q: "Train/test split is used to:", options: ["Speed up training", "Evaluate generalization", "Save memory", "Encrypt data"], answer: 1 },
    ],
  },
  {
    id: "deep-learning",
    title: "Deep Learning Fundamentals",
    subtitle: "Neural networks that power modern AI.",
    icon: "🧠",
    summary:
      "Deep Learning uses multi-layer neural networks to learn hierarchical representations of data — fueling breakthroughs in vision, speech, and language.",
    notes: [
      "A neural network is layers of weighted connections plus non-linear activations.",
      "Training uses backpropagation and gradient descent.",
      "CNNs excel at images; RNNs and Transformers at sequences.",
      "Activation functions: ReLU, Sigmoid, Tanh, Softmax.",
      "Frameworks: PyTorch, TensorFlow, JAX.",
    ],
    youtubeId: "aircAruvnKk",
    quiz: [
      { q: "A neural network is made of:", options: ["Layers of neurons", "Only one neuron", "Database tables", "HTTP requests"], answer: 0 },
      { q: "Backpropagation computes:", options: ["Loss only", "Gradients of the loss", "Random weights", "Network depth"], answer: 1 },
      { q: "CNNs are mainly used for:", options: ["Text", "Images", "Audio compression", "Databases"], answer: 1 },
      { q: "ReLU outputs:", options: ["max(0, x)", "x²", "1/x", "sin(x)"], answer: 0 },
      { q: "Transformers are best known for:", options: ["Image filtering", "Sequence modeling", "Sorting arrays", "Caching"], answer: 1 },
    ],
  },
  {
    id: "nlp",
    title: "Natural Language Processing (NLP)",
    subtitle: "How machines understand human language.",
    icon: "💬",
    summary:
      "NLP enables computers to read, understand, and generate human language. Modern NLP is dominated by Transformer-based large language models.",
    notes: [
      "Core tasks: classification, translation, summarization, Q&A, generation.",
      "Pipelines: tokenization → embeddings → model → output.",
      "Embeddings turn words into vectors that capture meaning.",
      "Transformers use self-attention to model long-range context.",
      "LLMs like GPT are trained on massive text corpora.",
    ],
    youtubeId: "fLvJ8VdHLA0",
    quiz: [
      { q: "Tokenization splits text into:", options: ["Pixels", "Tokens", "Files", "Layers"], answer: 1 },
      { q: "Embeddings represent words as:", options: ["Images", "Vectors", "JSON", "Trees"], answer: 1 },
      { q: "Self-attention helps models capture:", options: ["Colors", "Long-range context", "RAM usage", "Disk I/O"], answer: 1 },
      { q: "Which is an NLP task?", options: ["Image segmentation", "Translation", "Mesh rendering", "GPU caching"], answer: 1 },
      { q: "LLM stands for:", options: ["Large Language Model", "Linear Layer Map", "Low-Level Memory", "Logic Loop Machine"], answer: 0 },
    ],
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    subtitle: "Teaching machines to see.",
    icon: "👁️",
    summary:
      "Computer Vision (CV) lets machines interpret images and video — from recognizing faces to driving cars and reading medical scans.",
    notes: [
      "Core tasks: classification, detection, segmentation, tracking.",
      "CNNs are foundational; Vision Transformers (ViT) are state of the art.",
      "Datasets: ImageNet, COCO, MNIST.",
      "Applications: self-driving, AR/VR, medical imaging, manufacturing.",
      "Pre-processing: resize, normalize, augment.",
    ],
    youtubeId: "OcycT1Jwsns",
    quiz: [
      { q: "Object detection produces:", options: ["A single label", "Boxes + labels", "A 3D model", "Audio"], answer: 1 },
      { q: "Which dataset is image-based?", options: ["IMDB", "SQuAD", "ImageNet", "GLUE"], answer: 2 },
      { q: "Segmentation classifies:", options: ["Whole images", "Each pixel", "Audio frames", "Files"], answer: 1 },
      { q: "ViT stands for:", options: ["Virtual Tool", "Vision Transformer", "Vector Iterator", "Video Token"], answer: 1 },
      { q: "A typical CV pre-processing step is:", options: ["Encrypting", "Normalizing pixels", "Sorting users", "Indexing DBs"], answer: 1 },
    ],
  },
];

export const PASS_THRESHOLD = 70; // percent

export function getLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getLessonIndex(id: string): number {
  return LESSONS.findIndex((l) => l.id === id);
}