export interface Tool {
  name: string;
  description: string;
  category: string;
  icon: string;
  url: string;
  gradient?: string;
  featured?: boolean;
  trending?: boolean;
}

export const tools: Tool[] = [
  // Featured & Trending
  { name: "ChatGPT", description: "Advanced conversational AI for writing, coding, and research.", category: "AI Writing", icon: "💬", url: "https://chat.openai.com", gradient: "from-emerald-500 to-teal-600", featured: true, trending: true },
  { name: "Claude", description: "Thoughtful AI assistant built for safety and helpfulness.", category: "AI Writing", icon: "🧠", url: "https://claude.ai", gradient: "from-amber-500 to-orange-600", featured: true, trending: true },
  { name: "Gemini", description: "Google's multimodal AI for text, images, and code.", category: "AI Productivity", icon: "✨", url: "https://gemini.google.com", gradient: "from-blue-500 to-indigo-600", featured: true, trending: true },
  { name: "Midjourney", description: "Create stunning AI-generated artwork and imagery.", category: "AI Image", icon: "🎨", url: "https://midjourney.com", gradient: "from-violet-500 to-purple-700", featured: true, trending: true },
  { name: "Runway", description: "Next-generation AI video creation and editing tools.", category: "AI Video", icon: "🎬", url: "https://runwayml.com", gradient: "from-cyan-500 to-blue-600", featured: true, trending: true },
  { name: "Perplexity", description: "AI-powered search engine with real-time answers.", category: "AI Productivity", icon: "🔍", url: "https://perplexity.ai", gradient: "from-sky-500 to-cyan-600", trending: true },
  { name: "Notion AI", description: "AI-enhanced workspace for notes, docs and projects.", category: "AI Productivity", icon: "📝", url: "https://notion.so", gradient: "from-stone-500 to-neutral-700", trending: true },
  { name: "ElevenLabs", description: "Ultra-realistic AI voice synthesis and cloning.", category: "AI Voice", icon: "🎙️", url: "https://elevenlabs.io", gradient: "from-pink-500 to-rose-600", featured: true, trending: true },

  // AI Video
  { name: "Synthesia", description: "Create AI videos with virtual presenters in minutes.", category: "AI Video", icon: "📹", url: "https://synthesia.io", gradient: "from-fuchsia-500 to-purple-600" },
  { name: "HeyGen", description: "AI video generator with customizable avatars.", category: "AI Video", icon: "🧑‍💻", url: "https://heygen.com", gradient: "from-blue-400 to-violet-500" },
  { name: "Pika", description: "Transform ideas into stunning videos with AI.", category: "AI Video", icon: "🎥", url: "https://pika.art", gradient: "from-orange-400 to-pink-500" },

  // AI Image
  { name: "DALL·E 3", description: "OpenAI's image generation model for creative visuals.", category: "AI Image", icon: "🖼️", url: "https://openai.com/dall-e-3", gradient: "from-green-500 to-emerald-600" },
  { name: "Stable Diffusion", description: "Open-source image generation with full control.", category: "AI Image", icon: "🌀", url: "https://stability.ai", gradient: "from-indigo-500 to-violet-600" },
  { name: "Leonardo AI", description: "AI art generation with fine-tuned creative models.", category: "AI Image", icon: "🎭", url: "https://leonardo.ai", gradient: "from-amber-400 to-red-500" },

  // AI Voice
  { name: "Murf AI", description: "Professional AI voice-over generator.", category: "AI Voice", icon: "🔊", url: "https://murf.ai", gradient: "from-teal-500 to-green-600" },
  { name: "Play.ht", description: "Convert text to lifelike speech with AI.", category: "AI Voice", icon: "▶️", url: "https://play.ht", gradient: "from-rose-400 to-red-500" },

  // AI Writing
  { name: "Jasper", description: "AI writing assistant for marketing teams.", category: "AI Writing", icon: "✍️", url: "https://jasper.ai", gradient: "from-red-500 to-orange-500" },
  { name: "Copy.ai", description: "Generate marketing copy, emails, and content.", category: "AI Writing", icon: "📄", url: "https://copy.ai", gradient: "from-violet-400 to-fuchsia-500" },
  { name: "Writesonic", description: "AI content generator for blogs and ads.", category: "AI Writing", icon: "📰", url: "https://writesonic.com", gradient: "from-blue-400 to-cyan-500" },

  // AI Productivity
  { name: "Otter.ai", description: "AI meeting notes and transcription.", category: "AI Productivity", icon: "🦦", url: "https://otter.ai", gradient: "from-blue-500 to-sky-400" },
  { name: "Tome", description: "AI-powered storytelling and presentations.", category: "AI Productivity", icon: "📊", url: "https://tome.app", gradient: "from-purple-500 to-pink-500" },

  // AI Automation
  { name: "Zapier AI", description: "Automate workflows with AI-powered actions.", category: "AI Automation", icon: "⚡", url: "https://zapier.com", gradient: "from-orange-500 to-amber-500" },
  { name: "Make", description: "Visual automation platform with AI integrations.", category: "AI Automation", icon: "🔄", url: "https://make.com", gradient: "from-violet-600 to-indigo-600" },

  // AI Coding
  { name: "GitHub Copilot", description: "AI pair programmer for writing code faster.", category: "AI Coding", icon: "🤖", url: "https://github.com/features/copilot", gradient: "from-gray-500 to-slate-600" },
  { name: "Cursor", description: "AI-first code editor built for productivity.", category: "AI Coding", icon: "💻", url: "https://cursor.sh", gradient: "from-blue-600 to-indigo-700" },
  { name: "Replit AI", description: "Code, build and deploy with AI assistance.", category: "AI Coding", icon: "🔧", url: "https://replit.com", gradient: "from-orange-500 to-red-500" },

  // AI Marketing
  { name: "AdCreative", description: "Generate high-converting ad creatives with AI.", category: "AI Marketing", icon: "📢", url: "https://adcreative.ai", gradient: "from-green-500 to-teal-500" },
  { name: "Surfer SEO", description: "AI-driven content optimization for search.", category: "AI Marketing", icon: "🏄", url: "https://surferseo.com", gradient: "from-cyan-500 to-blue-500" },
];

export const categories = [
  "All",
  "AI Video",
  "AI Image",
  "AI Voice",
  "AI Writing",
  "AI Productivity",
  "AI Automation",
  "AI Coding",
  "AI Marketing",
];

export const resources = [
  { title: "Free AI Tools List", description: "Comprehensive list of the best free AI tools available today.", icon: "🆓", color: "from-emerald-500 to-teal-500" },
  { title: "AI Prompt Library", description: "Curated prompts for ChatGPT, Claude, Midjourney, and more.", icon: "📚", color: "from-blue-500 to-indigo-500" },
  { title: "Beginner AI Guide", description: "Everything you need to know to start your AI journey.", icon: "🚀", color: "from-violet-500 to-purple-500" },
  { title: "AI Learning Resources", description: "Courses, tutorials, and resources to master AI tools.", icon: "🎓", color: "from-amber-500 to-orange-500" },
];
