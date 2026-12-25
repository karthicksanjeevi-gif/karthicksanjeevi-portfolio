// Edit your links here. Empty values show as "not added yet".
export const profile = {
  name: "Karthick Sanjeevi T.",
  github: "https://github.com/karthicksanjeevi-gif", // e.g. https://github.com/your-username
  linkedin: "https://www.linkedin.com/in/karthicksanjeevi-t09", // e.g. https://www.linkedin.com/in/your-id
  email: "karthicksanjeevi09@gmail.com", // e.g. you@example.com
  resume: "/resume.pdf", // put resume.pdf in /public, then set "/resume.pdf"
};

type Project = { title: string; category: string; description: string; tech: string[]; features?: string[]; status?: string; github?: string; demo?: string };

export const projects: Project[] = [
  { title: "Briefio", category: "Generative AI / Productivity", status: "Currently developing",
    description: "A privacy-first, local AI context optimizer that turns images and documents into compact, structured prompts to cut token usage.",
    features: ["Local document and image processing", "PDF and Word support", "Image and screenshot understanding", "Context extraction and noise reduction", "Token-efficient prompts", "No paid AI API keys"],
    tech: ["Python", "FastAPI", "JavaScript", "Chrome Extension", "OCR"] },
  { title: "VisionAssist", github: "https://github.com/karthicksanjeevi-gif/Vision-Assist", category: "Computer Vision / Accessibility",
    description: "An AI-powered accessibility assistant that supports visually impaired people through visual recognition and voice interaction.",
    features: ["Real-time object detection", "Voice interaction", "Obstacle awareness", "Navigation assistance", "Text recognition", "Currency recognition", "QR and barcode recognition"],
    tech: ["Python", "FastAPI", "React", "TypeScript", "OpenCV", "AI APIs"] },
  { title: "Friday AI", github: "https://github.com/karthicksanjeevi-gif/FRIDAY-AI", category: "AI Assistant", description: "An AI assistant with Gemini API integration for natural-language and voice interaction.", tech: ["Gemini API", "JavaScript", "HTML", "CSS"] },
  { title: "FAQ Chatbot", category: "NLP / Conversational AI", description: "A chatbot that answers frequently asked questions through conversation.", tech: ["NLP"] },
  { title: "Multilingual Translator", category: "Language Processing", description: "A translation app for text across multiple languages.", tech: ["NLP"] },
  { title: "Object Detection Model", category: "Computer Vision / ML", description: "Identifies and detects objects in images using an object detection model.", tech: ["Computer Vision", "Machine Learning"] },
];
