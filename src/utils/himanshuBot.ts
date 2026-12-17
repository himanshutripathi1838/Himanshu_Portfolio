import { config } from "../config";

export function getHimanshuResponse(query: string): string {
  const q = query.trim().toLowerCase();

  // 1. Greetings
  if (/^(hi|hello|hey|namaste|hlo|helo|sup|yo|kaise ho|kya haal)(\s|$|[!?.])/i.test(q)) {
    return `Hello! 👋 I'm Himanshu Tripathi. I'm a Software Engineer and Full-Stack Developer currently working as a Software Engineer Trainee at Prudent Systems. How can I help you today? Ask me about my projects, skills, experience, or resume!`;
  }

  // 2. Who are you / About Himanshu
  if (
    q.includes("who are you") ||
    q.includes("tum kaun ho") ||
    q.includes("about you") ||
    q.includes("about yourself") ||
    q.includes("introduce") ||
    q.includes("introduction") ||
    q.includes("tell me about himanshu")
  ) {
    return `I am ${config.developer.fullName}, a ${config.developer.title} based in ${config.social.location}. I specialize in building modern full-stack web applications and AI-powered computer vision solutions. Currently, I work as a Software Engineer Trainee at Prudent Systems Pvt. Ltd. and hold a B.Tech in Computer Science from SISTec Bhopal.`;
  }

  // 3. Specific Projects
  if (q.includes("agridoot") || q.includes("agriculture") || q.includes("kisan") || q.includes("farmer")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("agridoot"));
    return `🌾 **Agridoot — Agriculture Management Portal:**\n${p?.description || ""}\n\n• **Tech Stack:** ${p?.technologies}\n• **Live Link:** ${p?.link}`;
  }

  if (q.includes("careconnect") || q.includes("doctor") || q.includes("healthcare") || q.includes("hospital")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("careconnect") || item.category.toLowerCase().includes("healthcare"));
    return `🩺 **Healthcare Consultation Platform (CareConnect):**\n${p?.description || ""}\n\n• **Tech Stack:** ${p?.technologies}\n• **Live Link:** ${p?.link}`;
  }

  if (q.includes("shiftlyin") || q.includes("part-time") || q.includes("job marketplace")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("shiftlyin"));
    return `💼 **Shiftlyin (Job Marketplace):**\n${p?.description || ""}\n\n• **Tech Stack:** ${p?.technologies}\n• **Live Link:** ${p?.link}`;
  }

  if (q.includes("railway") || q.includes("pole") || q.includes("yolo") || q.includes("opencv") || q.includes("detection")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("railway"));
    return `🚆 **Railway Pole & TP Number Detection:**\n${p?.description || ""}\n\n• **Tech Stack:** ${p?.technologies}\n• Trained on 500+ annotated images with ~90% detection accuracy.`;
  }

  if (q.includes("kidsafe") || q.includes("child") || q.includes("tracker")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("kidsafe"));
    return `🛡️ **KidSafe Tracker:**\n${p?.description || ""}\n\n• **Tech Stack:** ${p?.technologies}`;
  }

  if (q.includes("kailora")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("kailora"));
    return `🚀 **Kailora Labs:**\n${p?.description || ""}\n\n• **Tech Stack:** ${p?.technologies}\n• **Live Link:** ${p?.link}`;
  }

  if (q.includes("prudent systems website") || q.includes("corporate website")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("prudent systems"));
    return `🌐 **Prudent Systems Corporate Website:**\n${p?.description || ""}\n\n• **Live Link:** ${p?.link}`;
  }

  if (q.includes("vdeck") || q.includes("card game") || q.includes("call break")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("vdeck"));
    return `🃏 **VDECK (Card Game):**\n${p?.description || ""}\n\n• **Tech Stack:** ${p?.technologies}`;
  }

  if (q.includes("omni") || q.includes("omni_docs") || q.includes("document")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("omni"));
    return `📄 **Omni_Docs (AI Document Processing):**\n${p?.description || ""}\n\n• **Tech Stack:** ${p?.technologies}`;
  }

  if (q.includes("pooja") || q.includes("pandit") || q.includes("puja")) {
    const p = config.projects.find((item) => item.title.toLowerCase().includes("pooja"));
    return `🙏 **Pooja Pandit Platform:**\n${p?.description || ""}\n\n• **Tech Stack:** ${p?.technologies}`;
  }

  if (q.includes("workos") || q.includes("attendance") || q.includes("kotlin") || q.includes("jetpack")) {
    return `📱 **WorkOS — Employee Attendance & Leave Management App:**\nEngineered the Android frontend in **Kotlin, Jetpack Compose, and Material 3** for employee attendance, leave requests, and manager workflows—featuring attendance calendar, activity timeline, monthly summary, office/remote/field-duty flows with photo capture, and REST API integration across 6 workflows.`;
  }

  // 4. All Projects overview
  if (q.includes("project") || q.includes("work") || q.includes("kaam") || q.includes("portfolio")) {
    return `Here are some of my top projects:\n\n1. 🌾 **Agridoot** — Agriculture Management Portal (${config.projects[2]?.link || ""})\n2. 🩺 **CareConnect** — Healthcare Platform (${config.projects[0]?.link || ""})\n3. 💼 **Shiftlyin** — Student Job Marketplace (${config.projects[1]?.link || ""})\n4. 🚆 **Railway Pole Detection** — Computer Vision (YOLOv8 + OpenCV)\n5. 🛡️ **KidSafe Tracker** — Mobile Parent Tracking App (React Native + Expo)\n6. 🚀 **Kailora Labs** — Innovation Brand (${config.projects[5]?.link || ""})\n7. 🃏 **VDECK** — Mobile Card Game (React Native + Zustand)\n8. 📄 **Omni_Docs** — AI Document Processing\n9. 🙏 **Pooja Pandit** — Puja Booking Platform\n10. 🌐 **Prudent Systems Website** (${config.projects[6]?.link || ""})\n\nYou can click on "All Works" on the homepage to explore details of each project!`;
  }

  // 5. Skills & Tech Stack
  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("language") ||
    q.includes("frontend") ||
    q.includes("backend") ||
    q.includes("mern") ||
    q.includes("database")
  ) {
    return `🛠️ **My Tech Stack & Skills:**\n\n• **Languages:** Python, JavaScript, TypeScript, Kotlin, C++, C, SQL\n• **Frontend:** React.js, React Native, Expo, Jetpack Compose, HTML5, CSS3, Tailwind CSS, Bootstrap, Vite\n• **Backend & APIs:** Node.js, Express.js, REST APIs, MQTT, JWT, RBAC\n• **Databases:** MongoDB, MySQL, SQLite / Turso, Firebase\n• **AI & Computer Vision:** OpenCV, YOLOv8, Object Detection, Data Augmentation\n• **Tools & Platforms:** Git, GitHub, Postman, VS Code, Vercel, Render, Cloudinary`;
  }

  // 6. Experience & Current Job
  if (
    q.includes("experience") ||
    q.includes("job") ||
    q.includes("current role") ||
    q.includes("prudent") ||
    q.includes("internship") ||
    q.includes("company")
  ) {
    return `💼 **Professional Experience:**\n\n1. **Software Engineer Trainee** at **Prudent Systems Pvt. Ltd.** (May 2026 – Present)\n   • **Railway Pole Detection System:** Trained YOLOv8 (~90% accuracy across 500+ annotated images; +15% generalization, -20% false positives).\n   • **WorkOS (Kotlin / Jetpack Compose):** Engineered employee attendance & leave management app frontend across 6 REST API workflows.\n   • **Agridoot & KidSafe Tracker:** Built 5-level role-based agriculture portal (Render + Turso) and React Native child-safety app (MQTT + Google Maps).`;
  }

  // 7. Education & College
  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("degree") ||
    q.includes("btech") ||
    q.includes("sistec") ||
    q.includes("cgpa") ||
    q.includes("school") ||
    q.includes("marks")
  ) {
    return `🎓 **Education Background:**\n\n• **B.Tech in Computer Science Engineering (2022 - 2026)**\n  Sagar Institute of Science & Technology (SISTec), Bhopal | CGPA: 7.53 / 10\n• **Class XII (2022):** MPBSE — 75.2%\n• **Class X (2020):** MPBSE — 81.25%`;
  }

  // 8. Resume
  if (q.includes("resume") || q.includes("cv") || q.includes("download") || q.includes("pdf")) {
    return `📄 You can download my updated resume directly here:\n[Download Himanshu Tripathi Resume](${config.contact.resume})\n\nYou can also click the "Download Resume" button on the homepage!`;
  }

  // 9. Contact details
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("mobile") ||
    q.includes("number") ||
    q.includes("reach") ||
    q.includes("hire") ||
    q.includes("linkedin") ||
    q.includes("github")
  ) {
    return `📬 **Get In Touch:**\n\n• **Email:** ${config.contact.email}\n• **Phone:** ${config.contact.phone}\n• **GitHub:** ${config.contact.github}\n• **LinkedIn:** ${config.contact.linkedin}\n• **Location:** ${config.social.location}`;
  }

  // 10. Chess questions
  if (q.includes("chess") || q.includes("play") || q.includes("game") || q.includes("board") || q.includes("shatranj")) {
    return `♟️ The chess board right beside this chat is an interactive chess game powered by RedoxChess engine! You play as White (cream pieces) — click on any piece like your pawns or knights to see possible moves and play a game!`;
  }

  // Fallback intelligent response
  return `I'm Himanshu Tripathi — Software Engineer and Full-Stack Developer! 💻\n\nYou can ask me anything about:\n• 🌾 **Projects** (Agridoot, CareConnect, Shiftlyin, Railway Detection, etc.)\n• 🛠️ **Tech Stack** (React, Node, Python, YOLOv8, MongoDB, etc.)\n• 💼 **Experience** (Software Engineer Trainee at Prudent Systems)\n• 🎓 **Education** (B.Tech CSE at SISTec Bhopal)\n• 📄 **Resume** (Link to download PDF)\n• 📬 **Contact** (Email, phone, LinkedIn)`;
}
