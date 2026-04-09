// ==========================================
// Data Structure for Topics
// ==========================================

const topicsData = [
    {
        id: 'model-scaling',
        title: 'Model Scaling',
        category: 'llm',
        icon: '📈',
        description: 'Understanding how increasing model size and parameters improves performance across various NLP tasks.',
        shortDesc: 'Scaling laws and model size',
        subtopics: ['Scaling laws', 'Parameter efficiency', 'Compute budgets'],
        details: {
            overview: 'Model scaling refers to the systematic increase in model size (number of parameters) and training data. Empirical evidence shows that larger models consistently outperform smaller ones across diverse tasks.',
            keyPoints: [
                'Larger models follow predictable scaling laws',
                'Double the parameters typically improve performance',
                'Compute budget affects training efficiency',
                'Scaling enables emergence of new capabilities'
            ],
            resources: [
                { title: 'Scaling Laws for Neural Language Models', authors: 'Hoffmann et al.', year: 2022 },
                { title: 'Training Compute-Optimal Large Language Models', authors: 'Chinchilla paper', year: 2022 }
            ]
        }
    },
    {
        id: 'in-context-learning',
        title: 'In-Context Learning',
        category: 'llm',
        icon: '🧠',
        description: 'How LLMs learn from examples provided in the prompt without updating weights.',
        shortDesc: 'Learning from prompt examples',
        subtopics: ['Few-shot learning', 'Zero-shot adaptation', 'Prompt formatting'],
        details: {
            overview: 'In-context learning allows models to adapt to new tasks using only examples in the prompt. This eliminates the need for fine-tuning and enables rapid adaptation.',
            keyPoints: [
                'Models learn from demonstrated examples',
                'No parameter updates required',
                'Order of examples matters (primacy/recency effects)',
                'Larger models show better in-context learning'
            ],
            resources: [
                { title: 'In-Context Learning and Induction Heads', authors: 'Todd et al.', year: 2022 }
            ]
        }
    },
    {
        id: 'fine-tuning',
        title: 'Fine-tuning vs Prompting',
        category: 'llm',
        icon: '🎯',
        description: 'Comparing fine-tuning methods with prompt-based adaptation strategies.',
        shortDesc: 'Adaptation strategies comparison',
        subtopics: ['Parameter-efficient tuning', 'LoRA', 'Prompt engineering'],
        details: {
            overview: 'Two main approaches to adapt LLMs: fine-tuning (updating parameters) and prompting (in-context learning). Trade-offs exist between both approaches.',
            keyPoints: [
                'Fine-tuning provides better performance but requires computation',
                'Prompting is flexible and requires no retraining',
                'LoRA enables efficient fine-tuning',
                'Hybrid approaches combine both strategies'
            ],
            resources: [
                { title: 'LoRA: Low-Rank Adaptation of Large Language Models', authors: 'Hu et al.', year: 2021 }
            ]
        }
    },
    {
        id: 'multimodal-models',
        title: 'Multimodal Models',
        category: 'llm',
        icon: '🖼️',
        description: 'Models that process and generate text, images, audio, and video.',
        shortDesc: 'Multi-input/output capabilities',
        subtopics: ['Vision transformers', 'Audio processing', 'Cross-modal alignment'],
        details: {
            overview: 'Multimodal models extend LLMs to handle multiple types of data, enabling richer understanding and generation capabilities.',
            keyPoints: [
                'Unified architecture for multiple modalities',
                'Vision transformers process images like text tokens',
                'Enables image captioning, VQA, and generation',
                'Cross-modal learning improves understanding'
            ],
            resources: [
                { title: 'CLIP: Learning Transferable Models for Compositional Zero-shot Learning', authors: 'Radford et al.', year: 2021 }
            ]
        }
    },
    {
        id: 'agents',
        title: 'Autonomous Agents',
        category: 'agents',
        icon: '🤖',
        description: 'AI systems that perceive environment, make decisions, and take actions to achieve goals.',
        shortDesc: 'Goal-oriented autonomous systems',
        subtopics: ['Agent architecture', 'Decision loops', 'Action planning'],
        details: {
            overview: 'Agents are AI systems capable of autonomous decision-making and action execution. They perceive state, reason about goals, and execute actions iteratively.',
            keyPoints: [
                'Perceive → Reason → Act cycle',
                'Maintain state and memory',
                'Execute multiple steps toward goals',
                'Handle uncertainty and adapt to feedback'
            ],
            resources: [
                { title: 'Agents as First-Class Citizens', authors: 'Weng, 2024', year: 2024 }
            ]
        }
    },
    {
        id: 'tool-use',
        title: 'Tool Use & Function Calling',
        category: 'agents',
        icon: '🔧',
        description: 'Enabling agents to use APIs, execute code, and interact with external systems.',
        shortDesc: 'APIs and external system integration',
        subtopics: ['API integration', 'Function schemas', 'Error handling'],
        details: {
            overview: 'Tool use allows agents to extend capabilities by calling external functions, APIs, and services. This is crucial for autonomous operation.',
            keyPoints: [
                'Models learn to call functions with proper arguments',
                'Tools extend capabilities beyond language',
                'Enables code execution and API access',
                'Proper error handling critical for reliability'
            ],
            resources: [
                { title: 'WebAgent: A Generalist Agent for Web Automation', authors: 'Tan et al.', year: 2023 }
            ]
        }
    },
    {
        id: 'reasoning-chains',
        title: 'Reasoning Chains',
        category: 'agents',
        icon: '⛓️',
        description: 'Breaking complex problems into sequential reasoning steps for better problem-solving.',
        shortDesc: 'Step-by-step problem decomposition',
        subtopics: ['Chain-of-thought', 'Tree-of-thought', 'Step-by-step reasoning'],
        details: {
            overview: 'Reasoning chains improve problem-solving by explicitly decomposing complex tasks into intermediate steps and reasoning paths.',
            keyPoints: [
                'Chain-of-Thought prompting improves accuracy',
                'Tree-of-Thought explores multiple reasoning paths',
                'Intermediate steps improve transparency',
                'Enables verifiable reasoning'
            ],
            resources: [
                { title: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models', authors: 'Wei et al.', year: 2022 },
                { title: 'Tree of Thoughts: Deliberate Problem Solving with Large Language Models', authors: 'Yao et al.', year: 2023 }
            ]
        }
    },
    {
        id: 'autonomous-workflows',
        title: 'Autonomous Workflows',
        category: 'agents',
        icon: '⚙️',
        description: 'Agents executing multi-step workflows without human intervention.',
        shortDesc: 'Self-operating workflows',
        subtopics: ['Workflow automation', 'Task decomposition', 'Progress tracking'],
        details: {
            overview: 'Autonomous workflows enable agents to manage complex, multi-step processes independently while maintaining progress and handling contingencies.',
            keyPoints: [
                'Long-running task execution',
                'Automatic task decomposition',
                'State management and recovery',
                'Handles retries and error recovery'
            ],
            resources: [
                { title: 'AutoGPT and Autonomous Agents', year: 2023 }
            ]
        }
    },
    {
        id: 'retrieval-augmented',
        title: 'Retrieval-Augmented Generation (RAG)',
        category: 'retrieval',
        icon: '🔍',
        description: 'Pulling relevant information from databases before generating responses.',
        shortDesc: 'Knowledge retrieval for generation',
        subtopics: ['Semantic search', 'Document retrieval', 'Augmentation strategies'],
        details: {
            overview: 'RAG combines retrieval and generation: retrieve relevant documents from a knowledge base, then use them to inform generation. This reduces hallucination and enables domain-specific knowledge.',
            keyPoints: [
                'Reduces hallucination by grounding in facts',
                'Enables access to latest information',
                'Cost-effective knowledge integration',
                'Improves answer relevance'
            ],
            resources: [
                { title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', authors: 'Lewis et al.', year: 2020 }
            ]
        }
    },
    {
        id: 'vector-databases',
        title: 'Vector Databases',
        category: 'retrieval',
        icon: '📚',
        description: 'Storing and searching embeddings for semantic similarity matching.',
        shortDesc: 'Semantic search infrastructure',
        subtopics: ['Embeddings', 'Similarity search', 'Indexing'],
        details: {
            overview: 'Vector databases store text as embeddings and enable fast semantic search. Critical infrastructure for RAG and modern AI applications.',
            keyPoints: [
                'Convert text to dense vectors (embeddings)',
                'Support fast similarity search',
                'Enable semantic matching',
                'Scalable to millions of vectors'
            ],
            resources: [
                { title: 'Vector Databases: A Comprehensive Guide', year: 2023 },
                { title: 'FAISS: A library for efficient similarity search', year: 2017 }
            ]
        }
    },
    {
        id: 'long-context',
        title: 'Long-Context Windows',
        category: 'retrieval',
        icon: '📖',
        description: 'Models that can process thousands of tokens of history and context.',
        shortDesc: 'Extended context handling',
        subtopics: ['Context window size', 'Attention efficiency', 'Long document processing'],
        details: {
            overview: 'Extended context windows allow models to process longer documents and conversations. Recent advances enable 100K+ token contexts.',
            keyPoints: [
                'Enables processing entire documents',
                'Improves conversation continuity',
                'Reduces need for retrieval',
                'Efficiency gains through sparse attention'
            ],
            resources: [
                { title: 'LLaMA 2: Open Foundation and Fine-Tuned Chat Models', year: 2023 }
            ]
        }
    },
    {
        id: 'memory-systems',
        title: 'Memory Architectures',
        category: 'retrieval',
        icon: '💾',
        description: 'How agents retain and recall information over time and conversations.',
        shortDesc: 'Persistent state and recall',
        subtopics: ['Short-term memory', 'Long-term memory', 'Memory retrieval'],
        details: {
            overview: 'Memory systems enable agents to maintain state across interactions, learn from experience, and recall relevant information.',
            keyPoints: [
                'Short-term: conversation context',
                'Long-term: persistent knowledge base',
                'Episodic: specific past interactions',
                'Semantic: general knowledge'
            ],
            resources: [
                { title: 'Generative Agents: Interactive Simulacra of Human Behavior', authors: 'Park et al.', year: 2023 }
            ]
        }
    },
    {
        id: 'prompt-engineering',
        title: 'Prompt Engineering',
        category: 'training',
        icon: '✍️',
        description: 'Crafting effective instructions to improve model outputs and behavior.',
        shortDesc: 'Instruction optimization',
        subtopics: ['Prompt patterns', 'Few-shot examples', 'Instruction clarity'],
        details: {
            overview: 'Prompt engineering is the practice of designing inputs to elicit desired outputs from models. Small changes can dramatically improve results.',
            keyPoints: [
                'Clarity and specificity matter',
                'Role-playing and examples help',
                'Structured formats improve outputs',
                'Iterative refinement needed'
            ],
            resources: [
                { title: 'Prompt Engineering Guide', year: 2023 },
                { title: 'Best Practices for Prompt Engineering', year: 2023 }
            ]
        }
    },
    {
        id: 'few-shot-learning',
        title: 'Few-Shot Learning',
        category: 'training',
        icon: '📚',
        description: 'Training models on a small number of examples.',
        shortDesc: 'Learning from limited examples',
        subtopics: ['Meta-learning', 'Example selection', 'Task adaptation'],
        details: {
            overview: 'Few-shot learning enables rapid task adaptation with minimal examples. Critical for practical applications with limited labeled data.',
            keyPoints: [
                'Mimics human learning',
                'Example order affects learning',
                'Quality matters more than quantity',
                'Combines with pre-training effectively'
            ],
            resources: [
                { title: 'Prototypical Networks for Few-shot Learning', authors: 'Snell et al.', year: 2017 }
            ]
        }
    },
    {
        id: 'rlhf',
        title: 'Reinforcement Learning from Human Feedback',
        category: 'training',
        icon: '🏆',
        description: 'Improving models by training on human preferences and feedback.',
        shortDesc: 'Learning from human preferences',
        subtopics: ['Reward modeling', 'Policy optimization', 'Human feedback'],
        details: {
            overview: 'RLHF aligns models with human preferences by training on human feedback. This is how modern chat models are trained.',
            keyPoints: [
                'Train reward model on preference data',
                'Use reward model to optimize language model',
                'Improves safety and alignment',
                'Computationally expensive but worth it'
            ],
            resources: [
                { title: 'Learning to summarize from human feedback', authors: 'Ouyang et al.', year: 2022 },
                { title: 'Training language models to follow instructions with human feedback', authors: 'OpenAI', year: 2022 }
            ]
        }
    },
    {
        id: 'transfer-learning',
        title: 'Transfer Learning',
        category: 'training',
        icon: '🔄',
        description: 'Using knowledge from one task to improve performance on another.',
        shortDesc: 'Knowledge reuse across tasks',
        subtopics: ['Pre-training', 'Domain adaptation', 'Feature reuse'],
        details: {
            overview: 'Transfer learning leverages knowledge learned from large-scale pre-training to quickly adapt to new tasks. Foundation of modern AI.',
            keyPoints: [
                'Pre-training on large diverse datasets',
                'Fine-tuning on task-specific data',
                'Reduces data requirements significantly',
                'Enables small teams to build capable systems'
            ],
            resources: [
                { title: 'Attention is All You Need', authors: 'Vaswani et al.', year: 2017 }
            ]
        }
    },
    {
        id: 'benchmarking',
        title: 'Benchmark Performance',
        category: 'evaluation',
        icon: '📊',
        description: 'Standard tests that measure model capabilities across diverse tasks.',
        shortDesc: 'Standardized evaluation metrics',
        subtopics: ['MMLU', 'GSM8K', 'HumanEval', 'Leaderboards'],
        details: {
            overview: 'Benchmarks provide standardized evaluation of models. Common benchmarks include MMLU (knowledge), GSM8K (math), and HumanEval (coding).',
            keyPoints: [
                'MMLU: Multiple-choice knowledge test',
                'GSM8K: Grade school math problems',
                'HumanEval: Programming tasks',
                'Different benchmarks test different capabilities'
            ],
            resources: [
                { title: 'MMLU: Measuring Massive Multitask Language Understanding', authors: 'Hendrycks et al.', year: 2020 }
            ]
        }
    },
    {
        id: 'hallucination',
        title: 'Hallucination',
        category: 'evaluation',
        icon: '👻',
        description: 'When AI generates false or made-up information.',
        shortDesc: 'False information generation',
        subtopics: ['Factual accuracy', 'Knowledge grounding', 'Mitigation strategies'],
        details: {
            overview: 'Hallucination is when models generate plausible-sounding but false information. A major challenge in deploying language models.',
            keyPoints: [
                'Models are confident even when wrong',
                'Worse for rare or technical knowledge',
                'RAG helps by grounding in facts',
                'Uncertainty estimation can help detection'
            ],
            resources: [
                { title: 'On the Dangers of Stochastic Parrots', authors: 'Bender et al.', year: 2021 }
            ]
        }
    },
    {
        id: 'alignment',
        title: 'Alignment',
        category: 'evaluation',
        icon: '🎯',
        description: 'Making sure AI systems behave as intended and aligned with human values.',
        shortDesc: 'Goal and value alignment',
        subtopics: ['Value alignment', 'Safety training', 'Specification'],
        details: {
            overview: 'Alignment ensures AI systems pursue intended goals and respect human values. Critical for responsible AI deployment.',
            keyPoints: [
                'Hard to specify what we want',
                'Reward hacking is a real problem',
                'RLHF helps but not sufficient',
                'Ongoing active research area'
            ],
            resources: [
                { title: 'Alignment Research: A Comprehensive Survey', year: 2023 }
            ]
        }
    },
    {
        id: 'adversarial-robustness',
        title: 'Adversarial Robustness',
        category: 'evaluation',
        icon: '⚔️',
        description: 'Testing against tricky inputs designed to break or fool the model.',
        shortDesc: 'Testing against adversarial inputs',
        subtopics: ['Adversarial examples', 'Robustness testing', 'Attack methods'],
        details: {
            overview: 'Adversarial robustness measures model performance against intentional perturbations and attacks designed to fool the system.',
            keyPoints: [
                'Small input changes cause wrong outputs',
                'Different from distribution shift',
                'Important for security-critical applications',
                'Active area of research'
            ],
            resources: [
                { title: 'Adversarial Examples Are Not Bugs, They Are Features', authors: 'Ilyas et al.', year: 2019 }
            ]
        }
    },
    {
        id: 'quantization',
        title: 'Quantization',
        category: 'infrastructure',
        icon: '📉',
        description: 'Reducing model size for faster, cheaper inference.',
        shortDesc: 'Model compression techniques',
        subtopics: ['Int8 quantization', 'Mixed precision', 'Knowledge distillation'],
        details: {
            overview: 'Quantization reduces model precision (float32 → int8) to decrease size and computational requirements while maintaining performance.',
            keyPoints: [
                'Reduces memory by 75% (FP32 → int8)',
                'Maintains 99%+ performance',
                'Enables deployment on edge devices',
                'Post-training quantization simplest approach'
            ],
            resources: [
                { title: 'Quantization Handbook', year: 2023 }
            ]
        }
    },
    {
        id: 'inference-optimization',
        title: 'Inference Optimization',
        category: 'infrastructure',
        icon: '⚡',
        description: 'Making models run faster and use less memory.',
        shortDesc: 'Speed and efficiency improvements',
        subtopics: ['Batching', 'Caching', 'Kernel fusion'],
        details: {
            overview: 'Inference optimization reduces latency and memory usage, enabling real-time applications and cost-effective deployment.',
            keyPoints: [
                'Batch processing improves throughput',
                'KV cache reduces recomputation',
                'Kernel fusion reduces memory bandwidth',
                'Speculative decoding improves speed'
            ],
            resources: [
                { title: 'vLLM: Easy, Fast, and Cheap LLM Serving', year: 2023 }
            ]
        }
    },
    {
        id: 'api-first',
        title: 'API-First Models',
        category: 'infrastructure',
        icon: '🌐',
        description: 'Accessing models through APIs rather than running locally.',
        shortDesc: 'Cloud-based model access',
        subtopics: ['API design', 'Rate limiting', 'Cost optimization'],
        details: {
            overview: 'API-first approach abstracts model complexity, enabling developers to use powerful models without infrastructure expertise.',
            keyPoints: [
                'No infrastructure management needed',
                'Pay per usage',
                'Automatic scaling',
                'Latest model updates automatically'
            ],
            resources: [
                { title: 'OpenAI API Documentation', year: 2024 }
            ]
        }
    },
    {
        id: 'model-serving',
        title: 'Model Serving at Scale',
        category: 'infrastructure',
        icon: '🖥️',
        description: 'Handling millions of requests efficiently.',
        shortDesc: 'Production-scale deployment',
        subtopics: ['Load balancing', 'Auto-scaling', 'Monitoring'],
        details: {
            overview: 'Model serving infrastructure enables production deployment handling millions of requests with high availability and performance.',
            keyPoints: [
                'Distributed inference across GPUs',
                'Auto-scaling based on demand',
                'Load balancing and failover',
                'Monitoring and observability'
            ],
            resources: [
                { title: 'Serving LLMs at Scale', year: 2023 }
            ]
        }
    },
    {
        id: 'multi-agent',
        title: 'Multi-Agent Systems',
        category: 'applications',
        icon: '👥',
        description: 'Multiple AI agents working together on complex tasks.',
        shortDesc: 'Collaborative agent systems',
        subtopics: ['Agent communication', 'Coordination', 'Task distribution'],
        details: {
            overview: 'Multi-agent systems combine multiple specialized agents to tackle complex problems that single agents cannot solve efficiently.',
            keyPoints: [
                'Divide complex tasks among agents',
                'Agents communicate and coordinate',
                'Enables specialization',
                'Better problem solving through collaboration'
            ],
            resources: [
                { title: 'Multi-Agent Collaboration and Emergent Behavior', year: 2024 }
            ]
        }
    },
    {
        id: 'ai-automation',
        title: 'AI-Powered Automation',
        category: 'applications',
        icon: '🚀',
        description: 'Using AI to replace repetitive tasks with autonomous agents.',
        shortDesc: 'Task and workflow automation',
        subtopics: ['RPA + AI', 'Document processing', 'Data entry'],
        details: {
            overview: 'AI automation combines traditional RPA with language models to handle complex, variable tasks that rule-based automation cannot.',
            keyPoints: [
                'Handles variable and unstructured tasks',
                'Reduces manual work significantly',
                'Improves accuracy over manual processes',
                'Cost-effective at scale'
            ],
            resources: [
                { title: 'Intelligent Process Automation with AI', year: 2024 }
            ]
        }
    },
    {
        id: 'data-analysis',
        title: 'Data Analysis & Insights',
        category: 'applications',
        icon: '📈',
        description: 'Using AI for decision support and data-driven insights.',
        shortDesc: 'Intelligent data analytics',
        subtopics: ['Pattern detection', 'Anomaly detection', 'Predictive analytics'],
        details: {
            overview: 'AI systems analyze data to uncover patterns, detect anomalies, and generate actionable insights for decision-making.',
            keyPoints: [
                'Automated pattern discovery',
                'Real-time anomaly detection',
                'Predictive analytics',
                'Natural language explanations'
            ],
            resources: [
                { title: 'AI for Data Analysis and Insight', year: 2024 }
            ]
        }
    },
    {
        id: 'content-generation',
        title: 'Content Generation',
        category: 'applications',
        icon: '✨',
        description: 'Creating text, images, code, and multimedia using AI.',
        shortDesc: 'Generative content creation',
        subtopics: ['Text generation', 'Image generation', 'Code generation'],
        details: {
            overview: 'Generative models create diverse content types from text descriptions, enabling rapid content creation and iteration.',
            keyPoints: [
                'Text: Articles, emails, social media',
                'Images: Illustrations, designs, mockups',
                'Code: Functions, tests, documentation',
                'Personalizable to brand voice'
            ],
            resources: [
                { title: 'Generative Models: An Introduction', year: 2023 }
            ]
        }
    },
    {
        id: 'customer-service',
        title: 'Customer Service & Chatbots',
        category: 'applications',
        icon: '💬',
        description: 'Conversational AI at scale for customer support.',
        shortDesc: 'Automated customer interactions',
        subtopics: ['Conversational AI', 'Intent recognition', 'Multi-turn dialogue'],
        details: {
            overview: 'Chatbots and conversational AI handle customer inquiries, reducing support costs while improving response time.',
            keyPoints: [
                'Handle routine inquiries 24/7',
                'Route complex issues to humans',
                'Learn from interactions',
                'Multilingual support'
            ],
            resources: [
                { title: 'Building Effective Chatbots', year: 2024 }
            ]
        }
    }
];

// ==========================================
// Resources Data
// ==========================================

const resourcesData = [
    {
        type: 'Course',
        title: 'DeepLearning.AI Short Courses',
        description: 'Free short courses on LLMs, RAG, agents, and more. Perfect for quick learning.',
        tags: ['LLM', 'Practical', 'Free'],
        link: 'https://www.deeplearning.ai'
    },
    {
        type: 'Research Paper',
        title: 'Attention Is All You Need',
        description: 'The foundational transformer paper. Essential reading for understanding modern AI.',
        tags: ['Transformers', 'Architecture', 'Foundational'],
        link: 'https://arxiv.org/abs/1706.03762'
    },
    {
        type: 'Book',
        title: 'The Alignment Problem',
        description: 'Deep dive into AI safety, alignment, and ensuring AI systems behave as intended.',
        tags: ['Safety', 'Alignment', 'Ethics'],
        link: 'https://www.amazon.com/Alignment-Problem-Machine-Learning-Values/dp/0393557588'
    },
    {
        type: 'Tool',
        title: 'Hugging Face Transformers',
        description: 'Popular open-source library for working with transformer models. Great for experimentation.',
        tags: ['Open Source', 'Implementation', 'Models'],
        link: 'https://huggingface.co/transformers/'
    },
    {
        type: 'Documentation',
        title: 'OpenAI API Docs',
        description: 'Comprehensive documentation for using OpenAI\'s models via API. Includes examples and best practices.',
        tags: ['API', 'Practical', 'Reference'],
        link: 'https://platform.openai.com/docs'
    },
    {
        type: 'Course',
        title: 'Stanford CS224N: NLP with Deep Learning',
        description: 'Academic course covering NLP fundamentals, transformers, and modern architectures.',
        tags: ['NLP', 'Academic', 'Comprehensive'],
        link: 'https://web.stanford.edu/class/cs224n/'
    },
    {
        type: 'Community',
        title: 'r/MachineLearning',
        description: 'Active Reddit community discussing latest ML papers, trends, and research.',
        tags: ['Community', 'News', 'Discussion'],
        link: 'https://reddit.com/r/MachineLearning'
    },
    {
        type: 'Conference',
        title: 'NeurIPS - Neural Information Processing Systems',
        description: 'Premier venue for AI and machine learning research. Check for workshops and papers.',
        tags: ['Research', 'Conference', 'Latest'],
        link: 'https://nips.cc/'
    },
    {
        type: 'Blog',
        title: 'Lil\'log by Lillian Weng',
        description: 'Excellent technical blog covering agent architectures, LLMs, and recent developments.',
        tags: ['Blog', 'Technical', 'Agents'],
        link: 'https://lilianweng.github.io/'
    },
    {
        type: 'Tool',
        title: 'LangChain',
        description: 'Framework for building applications with language models. Great for agents and RAG.',
        tags: ['Framework', 'Agents', 'RAG'],
        link: 'https://langchain.com/'
    },
    {
        type: 'Paper',
        title: 'In-Context Learning and Induction Heads',
        description: 'Explores how transformers perform in-context learning mechanistically.',
        tags: ['Research', 'LLM', 'Mechanistic'],
        link: 'https://arxiv.org/abs/2209.11895'
    },
    {
        type: 'Course',
        title: 'Fast.ai - Practical Deep Learning',
        description: 'Hands-on courses teaching modern deep learning from foundations to cutting-edge.',
        tags: ['Practical', 'Deep Learning', 'Accessible'],
        link: 'https://course.fast.ai/'
    },
    {
        type: 'Database',
        title: 'Hugging Face Model Hub',
        description: 'Repository of thousands of pre-trained models. Start experimenting immediately.',
        tags: ['Models', 'Open Source', 'Practical'],
        link: 'https://huggingface.co/models'
    },
    {
        type: 'Paper',
        title: 'Chain-of-Thought Prompting Elicits Reasoning',
        description: 'Shows how prompting models to explain reasoning improves problem-solving.',
        tags: ['Research', 'Reasoning', 'Prompting'],
        link: 'https://arxiv.org/abs/2201.11903'
    },
    {
        type: 'Framework',
        title: 'AutoGPT Project',
        description: 'Open-source implementation of autonomous agents. Great for learning about agents.',
        tags: ['Agents', 'Open Source', 'Autonomous'],
        link: 'https://github.com/Significant-Gravitas/AutoGPT'
    },
    {
        type: 'Guide',
        title: 'Prompt Engineering Guide',
        description: 'Comprehensive guide to prompt engineering techniques and best practices.',
        tags: ['Practical', 'Prompting', 'Guide'],
        link: 'https://www.promptingguide.ai/'
    },
    {
        type: 'Paper',
        title: 'Retrieval-Augmented Generation for Knowledge-Intensive Tasks',
        description: 'Foundational paper introducing RAG. Essential for understanding knowledge-grounded generation.',
        tags: ['Research', 'RAG', 'Knowledge'],
        link: 'https://arxiv.org/abs/2005.11401'
    },
    {
        type: 'Tool',
        title: 'Pinecone - Vector Database',
        description: 'Managed vector database for RAG and semantic search. Easy to use and scalable.',
        tags: ['Vector DB', 'RAG', 'Cloud'],
        link: 'https://www.pinecone.io/'
    },
    {
        type: 'Benchmark',
        title: 'LLM Leaderboard - HELM',
        description: 'Comprehensive evaluation of language models across diverse tasks and metrics.',
        tags: ['Evaluation', 'Benchmarks', 'Comparison'],
        link: 'https://crfm.stanford.edu/helm/'
    },
    {
        type: 'Newsletter',
        title: 'The Batch by Andrew Ng',
        description: 'Weekly AI news and insights. Great for staying current with developments.',
        tags: ['News', 'Weekly', 'Curated'],
        link: 'https://www.deeplearning.ai/the-batch/'
    }
];

// ==========================================
// Glossary Data
// ==========================================

const glossaryData = [
    { term: 'Attention Mechanism', def: 'Neural network component that weighs the importance of different input elements. Foundation of transformer architecture.' },
    { term: 'Agents', def: 'AI systems that autonomously perceive, reason, and act to achieve goals without constant human guidance.' },
    { term: 'Embedding', def: 'Dense vector representation of text that captures semantic meaning. Essential for similarity search and RAG.' },
    { term: 'Fine-tuning', def: 'Process of updating model parameters on task-specific data. More efficient than training from scratch.' },
    { term: 'Hallucination', def: 'When models generate plausible-sounding but false information. A major challenge in deploying language models.' },
    { term: 'In-Context Learning', def: 'Ability of models to learn from examples in the prompt without updating weights. Enables rapid task adaptation.' },
    { term: 'LLM', def: 'Large Language Model - neural network with billions of parameters trained on massive text data.' },
    { term: 'LoRA', def: 'Low-Rank Adaptation. Parameter-efficient fine-tuning method that reduces computational cost significantly.' },
    { term: 'Model Scaling', def: 'Systematic increase in model size and training data. Follows predictable scaling laws for improved performance.' },
    { term: 'Multimodal', def: 'Models that process multiple types of data (text, image, audio, video) in unified architecture.' },
    { term: 'RAG', def: 'Retrieval-Augmented Generation. Combines retrieval of relevant documents with generation for knowledge-grounded responses.' },
    { term: 'RLHF', def: 'Reinforcement Learning from Human Feedback. Trains models on human preferences to improve alignment and safety.' },
    { term: 'Token', def: 'Unit of text (word, subword, or character). Models process tokens, not raw text.' },
    { term: 'Transformer', def: 'Neural network architecture using attention mechanism. Basis for modern LLMs like GPT and BERT.' },
    { term: 'Vector Database', def: 'Database optimized for storing and searching embeddings. Essential infrastructure for RAG systems.' },
    { term: 'Zero-shot', def: 'Model performance on tasks it was not explicitly trained on. Shows generalization capability.' },
    { term: 'Function Calling', def: 'Ability of models to call external functions and APIs. Enables tool use and autonomous workflows.' },
    { term: 'Knowledge Graph', def: 'Structured representation of knowledge as entities and relationships. Used to enhance RAG systems.' },
    { term: 'Prompt Engineering', def: 'Craft of designing inputs to elicit desired outputs from models. Can dramatically improve results.' },
    { term: 'Quantization', def: 'Reducing model precision to decrease size and computational requirements. Enables deployment on edge devices.' },
    { term: 'Inference', def: 'Process of using a trained model to make predictions on new data. Different from training.' },
    { term: 'Semantic Search', def: 'Search based on meaning rather than keywords. Enabled by embeddings and vector similarity.' },
    { term: 'Chain-of-Thought', def: 'Prompting technique where models explain reasoning step-by-step. Improves accuracy on complex tasks.' },
    { term: 'Context Window', def: 'Maximum amount of text (tokens) a model can process at once. Longer windows enable processing full documents.' },
    { term: 'Alignment', def: 'Ensuring AI systems pursue intended goals and respect human values. Critical for safe deployment.' }
];

// ==========================================
// Main Application Logic
// ==========================================

class AILearningHub {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.filteredTopics = [...topicsData];
        this.init();
    }

    init() {
        this.setupTheme();
        this.setupNavigation();
        this.renderTopics();
        this.renderResources();
        this.renderGlossary();
        this.setupCategoryFilters();
        this.setupGlossarySearch();
        this.setupModal();
        this.setupScrollAnimation();
    }

    // Theme Management
    setupTheme() {
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.currentTheme);
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        const button = document.getElementById('themeToggle');
        button.textContent = this.currentTheme === 'light' ? '🌙' : '☀️';
    }

    // Navigation Setup
    setupNavigation() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    // Render Topics
    renderTopics() {
        const grid = document.getElementById('topicsGrid');
        grid.innerHTML = this.filteredTopics.map(topic => `
            <div class="topic-card" data-category="${topic.category}">
                <div class="topic-icon">${topic.icon}</div>
                <div class="topic-category">${topic.category.toUpperCase()}</div>
                <h3>${topic.title}</h3>
                <p class="topic-description">${topic.description}</p>
                <ul class="topic-subtopics">
                    ${topic.subtopics.slice(0, 3).map(sub => `<li>${sub}</li>`).join('')}
                </ul>
                <span class="read-more" onclick="aiHub.showTopicModal('${topic.id}')">Learn More →</span>
            </div>
        `).join('');

        // Add click handlers to cards
        document.querySelectorAll('.topic-card').forEach(card => {
            card.addEventListener('click', function() {
                const id = [...this.parentElement.children].indexOf(this);
                const topicId = this.querySelector('.read-more').getAttribute('onclick').match(/'([^']+)'/)[1];
                aiHub.showTopicModal(topicId);
            });
        });
    }

    // Render Resources
    renderResources() {
        const grid = document.getElementById('resourcesGrid');
        grid.innerHTML = resourcesData.map(resource => `
            <div class="resource-card">
                <div class="resource-header">
                    <div class="resource-type">${resource.type}</div>
                    <h3>${resource.title}</h3>
                </div>
                <div class="resource-body">
                    <p class="resource-description">${resource.description}</p>
                    <div class="resource-tags">
                        ${resource.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <a href="${resource.link}" target="_blank" class="resource-link">Explore Resource →</a>
                </div>
            </div>
        `).join('');
    }

    // Render Glossary
    renderGlossary() {
        const list = document.getElementById('glossaryList');
        list.innerHTML = glossaryData.map(item => `
            <div class="glossary-term">
                <dt>${item.term}</dt>
                <dd>${item.def}</dd>
            </div>
        `).join('');
    }

    // Category Filtering
    setupCategoryFilters() {
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const category = btn.dataset.category;
                this.filteredTopics = category === 'all' 
                    ? [...topicsData]
                    : topicsData.filter(t => t.category === category);
                
                this.renderTopics();
            });
        });
    }

    // Glossary Search
    setupGlossarySearch() {
        const searchInput = document.getElementById('glossarySearch');
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const terms = document.querySelectorAll('.glossary-term');
            
            terms.forEach(term => {
                const text = term.textContent.toLowerCase();
                term.style.display = text.includes(query) ? 'block' : 'none';
            });
        });
    }

    // Modal Handling
    setupModal() {
        const modal = document.getElementById('topicModal');
        const closeBtn = modal.querySelector('.modal-close');
        
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    showTopicModal(topicId) {
        const topic = topicsData.find(t => t.id === topicId);
        if (!topic) return;

        const modalBody = document.getElementById('modalBody');
        const modal = document.getElementById('topicModal');

        modalBody.innerHTML = `
            <div class="modal-icon">${topic.icon}</div>
            <h2 class="modal-title">${topic.title}</h2>
            
            <div class="modal-section">
                <h4>Overview</h4>
                <p>${topic.details.overview}</p>
            </div>

            <div class="modal-section">
                <h4>Key Points</h4>
                <ul>
                    ${topic.details.keyPoints.map(point => `<li>${point}</li>`).join('')}
                </ul>
            </div>

            ${topic.details.resources && topic.details.resources.length > 0 ? `
                <div class="modal-section">
                    <h4>Key Resources & Papers</h4>
                    <ul>
                        ${topic.details.resources.map(res => `
                            <li><strong>${res.title}</strong> ${res.authors ? `by ${res.authors}` : ''} (${res.year})</li>
                        `).join('')}
                    </ul>
                </div>
            ` : ''}
        `;

        modal.classList.add('active');
        modalBody.scrollTop = 0;
    }

    // Scroll Animation
    setupScrollAnimation() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.topic-card, .resource-card').forEach(el => {
            observer.observe(el);
        });
    }
}

// ==========================================
// Initialize Application
// ==========================================

let aiHub;
document.addEventListener('DOMContentLoaded', () => {
    aiHub = new AILearningHub();
});
