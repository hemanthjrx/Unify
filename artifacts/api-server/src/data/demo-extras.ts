/**
 * demo-extras.ts
 * Hardcoded data for:
 *  - 10 pending student applications (waiting for admin approval)
 *  - 2 rejected student applications (with rejection reasons)
 *  - 8 hackathon posts (3 upcoming/unfilled, 5 completed/filled)
 *  - 12 student reports (marketplace scam, spam, fake news, etc.)
 *
 * Seeded by seed-extras.ts on every cold start. Safe to re-run (idempotent).
 * USN prefix for applicants: 1EW25AP001–1EW25AP012 (AP = applicant, not in main 160)
 */

// ─────────────────────────────────────────────────────────────────
// EXTRAS SEED MARKER — presence of this USN means extras already seeded
// ─────────────────────────────────────────────────────────────────
export const EXTRAS_MARKER_USN = "1EW25AP001";

// ─────────────────────────────────────────────────────────────────
// PENDING APPLICATIONS (10 students awaiting approval)
// ─────────────────────────────────────────────────────────────────
export interface ApplicantRecord {
  usn: string;
  name: string;
  username: string;
  email: string;
  mobileNumber: string;
  dob: string;
  branch: string;
  semester: string;
  yearEnrolled: string;
  avatarColor: string;
  idCardUrl: string;
  feeReceiptUrl: string;
  accountStatus: "pending" | "rejected";
  rejectionReason?: string;
}

export const PENDING_APPLICANTS: ApplicantRecord[] = [
  {
    usn: "1EW25AP001",
    name: "Aarav Mehta",
    username: "aaravmeh",
    email: "aaravmeh@ewit.edu.in",
    mobileNumber: "+91 98765 43210",
    dob: "2006-03-14",
    branch: "Computer Science & Engineering",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#7c5cff",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
  {
    usn: "1EW25AP002",
    name: "Bhavya Shetty",
    username: "bhavyash",
    email: "bhavyash@ewit.edu.in",
    mobileNumber: "+91 87654 32109",
    dob: "2006-07-22",
    branch: "Artificial Intelligence & Machine Learning",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#10b981",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
  {
    usn: "1EW25AP003",
    name: "Chirag Naidu",
    username: "chiragnd",
    email: "chiragnd@ewit.edu.in",
    mobileNumber: "+91 76543 21098",
    dob: "2006-01-08",
    branch: "Electronics & Communication Engineering",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#f59e0b",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
  {
    usn: "1EW25AP004",
    name: "Deepika Ramesh",
    username: "deepikar",
    email: "deepikar@ewit.edu.in",
    mobileNumber: "+91 65432 10987",
    dob: "2006-11-30",
    branch: "Information Science & Engineering",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#ec4899",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
  {
    usn: "1EW25AP005",
    name: "Eshan Kulkarni",
    username: "eshankul",
    email: "eshankul@ewit.edu.in",
    mobileNumber: "+91 54321 09876",
    dob: "2006-05-17",
    branch: "Mechanical Engineering",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#3b82f6",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
  {
    usn: "1EW25AP006",
    name: "Falguni Joshi",
    username: "falgunij",
    email: "falgunij@ewit.edu.in",
    mobileNumber: "+91 93847 56120",
    dob: "2006-09-04",
    branch: "IoT, Cybersecurity including Blockchain Technology",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#8b5cf6",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
  {
    usn: "1EW25AP007",
    name: "Gaurav Patil",
    username: "gauravpt",
    email: "gauravpt@ewit.edu.in",
    mobileNumber: "+91 82736 45019",
    dob: "2006-12-19",
    branch: "Electrical & Electronics Engineering",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#ef4444",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
  {
    usn: "1EW25AP008",
    name: "Harsha Vardhan",
    username: "harshavr",
    email: "harshavr@ewit.edu.in",
    mobileNumber: "+91 71625 34908",
    dob: "2006-04-25",
    branch: "Computer Science & Engineering",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#14b8a6",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
  {
    usn: "1EW25AP009",
    name: "Ishita Banerjee",
    username: "ishitab",
    email: "ishitab@ewit.edu.in",
    mobileNumber: "+91 60514 23897",
    dob: "2006-08-10",
    branch: "Artificial Intelligence & Machine Learning",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#f97316",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
  {
    usn: "1EW25AP010",
    name: "Jatin Sharma",
    username: "jatinsha",
    email: "jatinsha@ewit.edu.in",
    mobileNumber: "+91 99403 12786",
    dob: "2006-02-28",
    branch: "Information Science & Engineering",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#a78bfa",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "pending",
  },
];

// ─────────────────────────────────────────────────────────────────
// REJECTED APPLICATIONS (2 students with detailed rejection reasons)
// ─────────────────────────────────────────────────────────────────
export const REJECTED_APPLICANTS: ApplicantRecord[] = [
  {
    usn: "1EW25AP011",
    name: "Karan Dubey",
    username: "karandb",
    email: "karandb@ewit.edu.in",
    mobileNumber: "+91 88291 47563",
    dob: "2005-06-15",
    branch: "Mechanical Engineering",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#64748b",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "rejected",
    rejectionReason:
      "The submitted college ID card appears to be blurry and the USN is not clearly legible. The fee receipt provided does not match the academic year 2025–26. Please resubmit with valid, clear documents.",
  },
  {
    usn: "1EW25AP012",
    name: "Leena Varghese",
    username: "leenavg",
    email: "leenavg@ewit.edu.in",
    mobileNumber: "+91 77182 36452",
    dob: "2005-10-03",
    branch: "Electronics & Communication Engineering",
    semester: "1",
    yearEnrolled: "2025",
    avatarColor: "#94a3b8",
    idCardUrl: "/demo-assets/demo-id.png",
    feeReceiptUrl: "/demo-assets/demo-fee.png",
    accountStatus: "rejected",
    rejectionReason:
      "USN 1EW25AP012 does not exist in the EWIT student records for the 2025 batch. The name on the ID card does not match the name provided during registration. This application has been flagged for potential impersonation and will not be reconsidered without a letter from the college administration.",
  },
];

// ─────────────────────────────────────────────────────────────────
// HACKATHON POSTS (8 total — 3 upcoming/unfilled, 5 completed/filled)
// Dates relative to July 19 2026. Authors referenced by username.
// ─────────────────────────────────────────────────────────────────
export interface HackathonSeed {
  authorUsername: string; // must be an existing approved student
  body: string; // tweet-style description of the hackathon
  hackathonCollegeName: string;
  hackathonDate: string; // ISO date string
  hackathonLocation: string;
  hackathonLocationLink: string;
  hackathonTeamSize: number;
  hackathonRegistrationFee: string;
  hackathonSkills: string[];
  hackathonProblemStatement: string;
  hackathonRegistrationLink: string;
  hackathonFilled: boolean;
  createdDaysAgo: number; // how many days ago this post was created
}

export const HACKATHON_POSTS: HackathonSeed[] = [
  // ─── UPCOMING / UNFILLED (3) ──────────────────────────────────
  {
    authorUsername: "arjunsh",
    body: "🤖 HackAI 2026 @ EWIT — East West Institute of Technology is hosting an AI-focused hackathon! Build intelligent solutions using ML, NLP, or Computer Vision. Open to all engineering students across Bangalore. ₹50,000 prize pool awaits!",
    hackathonCollegeName: "East West Institute of Technology (EWIT)",
    hackathonDate: "2026-08-10",
    hackathonLocation: "Seminar Hall A & B, EWIT Campus, Virgo Nagar Post, Bangalore – 560049",
    hackathonLocationLink: "https://maps.app.goo.gl/ewit-seminar-hall",
    hackathonTeamSize: 4,
    hackathonRegistrationFee: "₹199",
    hackathonSkills: ["Python", "Machine Learning", "Artificial Intelligence", "TensorFlow", "Data Analytics"],
    hackathonProblemStatement:
      "Build an AI-powered solution that addresses a real-world problem in any of the following domains: Healthcare Diagnostics, Smart Agriculture, or Student Mental Health. The solution must include a working prototype with a trained ML model and a demonstrable inference pipeline.",
    hackathonRegistrationLink: "https://forms.gle/ewit-hackai-2026",
    hackathonFilled: false,
    createdDaysAgo: 3,
  },
  {
    authorUsername: "lokeshic",
    body: "🔐 CyberStorm 2026 @ BMSIT&M — Calling all white-hat hackers and security enthusiasts! BMS Institute of Technology & Management presents a 24-hour Cybersecurity hackathon. Capture-the-Flag style challenges + open innovation track. Prize pool: ₹75,000!",
    hackathonCollegeName: "BMS Institute of Technology & Management (BMSIT&M)",
    hackathonDate: "2026-08-23",
    hackathonLocation: "Innovation Hub, BMSIT&M, Yelahanka, Bangalore – 560064",
    hackathonLocationLink: "https://maps.app.goo.gl/bmsitm-innovation-hub",
    hackathonTeamSize: 3,
    hackathonRegistrationFee: "₹299",
    hackathonSkills: ["Cybersecurity", "Networking", "Python", "Linux", "Cloud Computing", "Ethical Hacking"],
    hackathonProblemStatement:
      "Participants will compete in two tracks: (1) CTF Track — solve pre-built penetration testing challenges across web, crypto, and forensics categories; (2) Open Innovation — build a cybersecurity tool or dashboard that helps organizations detect and respond to threats in real time.",
    hackathonRegistrationLink: "https://forms.gle/bmsitm-cyberstorm-2026",
    hackathonFilled: false,
    createdDaysAgo: 5,
  },
  {
    authorUsername: "oghemz",
    body: "🌱 GreenTech Hack 2026 @ Sapthagiri NPS University — Got ideas to save the planet? Join us for a sustainability-focused hackathon! We're looking for student innovators with solutions in renewable energy, waste reduction, and smart cities. Free entry. ₹1,00,000 in prizes!",
    hackathonCollegeName: "Sapthagiri NPS University",
    hackathonDate: "2026-09-05",
    hackathonLocation: "Engineering Block, Sapthagiri NPS University, Hesaraghatta Main Road, Bangalore – 560090",
    hackathonLocationLink: "https://maps.app.goo.gl/sapthagiri-engblock",
    hackathonTeamSize: 5,
    hackathonRegistrationFee: "Free",
    hackathonSkills: ["IoT", "Arduino", "Raspberry Pi", "Python", "Data Analytics", "UI/UX", "Cloud Computing"],
    hackathonProblemStatement:
      "Design and build a prototype that reduces the environmental impact of campus operations. Themes include: solar energy harvesting, smart waste segregation systems, water conservation monitoring, and carbon footprint tracking. Bonus points for solutions deployable on real EWIT/Sapthagiri campuses.",
    hackathonRegistrationLink: "https://forms.gle/sapthagiri-greentech-2026",
    hackathonFilled: false,
    createdDaysAgo: 2,
  },

  // ─── COMPLETED / FILLED (5) ──────────────────────────────────
  {
    authorUsername: "siddhcs",
    body: "✅ [COMPLETED] SmartCampus Hack 2026 @ RNSIT — RNS Institute of Technology hosted a 36-hour Smart Campus hackathon last month. 48 teams competed, 12 shortlisted for finals. Congratulations to all participants! The winning team built an AI-based attendance system using face recognition.",
    hackathonCollegeName: "RNS Institute of Technology (RNSIT)",
    hackathonDate: "2026-06-28",
    hackathonLocation: "Dr. M.R. Doreswamy Innovation Centre, RNSIT, Channasandra, Bangalore – 560098",
    hackathonLocationLink: "https://maps.app.goo.gl/rnsit-innovcentre",
    hackathonTeamSize: 4,
    hackathonRegistrationFee: "₹149",
    hackathonSkills: ["IoT", "Python", "React", "Node.js", "Machine Learning", "Raspberry Pi"],
    hackathonProblemStatement:
      "Redesign campus operations using technology. Problem areas included: smart attendance systems, energy-efficient lab management, real-time cafeteria queue tracking, and intelligent library seat availability monitoring. Teams were judged on feasibility, innovation, and live demo quality.",
    hackathonRegistrationLink: "https://forms.gle/rnsit-smartcampus-2026",
    hackathonFilled: true,
    createdDaysAgo: 35,
  },
  {
    authorUsername: "manojkic",
    body: "✅ [COMPLETED] HealthHack 2026 @ Sri Krishna Institute of Technology — SKIT hosted a Healthcare Technology hackathon focused on patient care and diagnostics. Over 60 teams registered! Winners built a wearable early-warning system for cardiac patients. ₹25,000 prize pool distributed.",
    hackathonCollegeName: "Sri Krishna Institute of Technology (SKIT)",
    hackathonDate: "2026-06-07",
    hackathonLocation: "Seminar Complex, SKIT, Hesaraghatta Main Road, Bangalore – 560090",
    hackathonLocationLink: "https://maps.app.goo.gl/skit-seminarcomplex",
    hackathonTeamSize: 3,
    hackathonRegistrationFee: "₹99",
    hackathonSkills: ["Python", "Machine Learning", "Flutter", "IoT", "Data Analytics", "JavaScript"],
    hackathonProblemStatement:
      "Build a technology solution that improves healthcare access or patient outcomes. Domains: (1) Remote Patient Monitoring, (2) AI-powered Disease Prediction, (3) Hospital Workflow Automation, (4) Mental Health Support Apps. Solutions must include either a working app prototype or a hardware demo.",
    hackathonRegistrationLink: "https://forms.gle/skit-healthhack-2026",
    hackathonFilled: true,
    createdDaysAgo: 48,
  },
  {
    authorUsername: "satishec",
    body: "✅ [COMPLETED] AgriThon 2026 @ MSRIT — Ramaiah Institute of Technology concluded their AgriTech hackathon with remarkable innovations. The winning team developed a soil moisture IoT network deployable on less than ₹800. 32 teams, 8 hours, one amazing day of innovation!",
    hackathonCollegeName: "Ramaiah Institute of Technology (MSRIT)",
    hackathonDate: "2026-05-18",
    hackathonLocation: "M.S. Ramaiah Institute of Technology, T. Dasarahalli, Bangalore – 560054",
    hackathonLocationLink: "https://maps.app.goo.gl/msrit-campus",
    hackathonTeamSize: 2,
    hackathonRegistrationFee: "₹99",
    hackathonSkills: ["IoT", "Arduino", "Python", "Data Analytics", "SQL", "Raspberry Pi"],
    hackathonProblemStatement:
      "Address a real challenge faced by Indian farmers using low-cost technology. Focus areas: precision irrigation systems, crop disease detection using image recognition, supply chain optimization for farm produce, and weather-based advisory chatbots in Kannada/Hindi.",
    hackathonRegistrationLink: "https://forms.gle/msrit-agriton-2026",
    hackathonFilled: true,
    createdDaysAgo: 65,
  },
  {
    authorUsername: "rajeshkcs",
    body: "✅ [COMPLETED] FinHack 2026 @ New Horizon College of Engineering — NHCE wrapped up their FinTech hackathon with 45 participating teams. Top prize went to a student team that built a UPI fraud detection model with 94% accuracy. Great event, great networking!",
    hackathonCollegeName: "New Horizon College of Engineering (NHCE)",
    hackathonDate: "2026-05-03",
    hackathonLocation: "Innovation Lab, New Horizon College of Engineering, Outer Ring Road, Bangalore – 560103",
    hackathonLocationLink: "https://maps.app.goo.gl/nhce-innovlab",
    hackathonTeamSize: 4,
    hackathonRegistrationFee: "₹199",
    hackathonSkills: ["Python", "Machine Learning", "SQL", "JavaScript", "React", "Node.js", "Data Analytics"],
    hackathonProblemStatement:
      "Build a FinTech solution targeting one of the following: UPI fraud detection, personalised student loan advisory, micro-investment platforms for college students, or automated GST filing tools for small businesses. Judging criteria: technical depth, UX quality, and real-world viability.",
    hackathonRegistrationLink: "https://forms.gle/nhce-finhack-2026",
    hackathonFilled: true,
    createdDaysAgo: 80,
  },
  {
    authorUsername: "lokeshic",
    body: "✅ [COMPLETED] IoT Innovate 2026 @ DSCE — Dayananda Sagar College of Engineering hosted a spectacular Internet of Things hackathon! 28 teams spent 24 hours building smart devices. Winners built a campus air quality monitoring network using low-cost sensors. ₹50,000 prize pool!",
    hackathonCollegeName: "Dayananda Sagar College of Engineering (DSCE)",
    hackathonDate: "2026-04-12",
    hackathonLocation: "Shavige Malleshwara Hills, DSCE Campus, Kumaraswamy Layout, Bangalore – 560078",
    hackathonLocationLink: "https://maps.app.goo.gl/dsce-campus",
    hackathonTeamSize: 3,
    hackathonRegistrationFee: "₹149",
    hackathonSkills: ["IoT", "Arduino", "Raspberry Pi", "Python", "Cloud Computing", "Node.js", "Networking"],
    hackathonProblemStatement:
      "Design and build a working IoT prototype that solves a campus or city-level problem. Categories: Smart Energy Monitoring, Campus Security Systems, Noise Pollution Mapping, or Smart Traffic Management. Hardware prototypes are required — simulation-only submissions will not be accepted.",
    hackathonRegistrationLink: "https://forms.gle/dsce-iotinnovate-2026",
    hackathonFilled: true,
    createdDaysAgo: 100,
  },
];

// ─────────────────────────────────────────────────────────────────
// STUDENT REPORTS (12 realistic reports)
// reporterUsername / targetUsername must be existing approved students.
// ─────────────────────────────────────────────────────────────────
export interface ReportSeed {
  reporterUsername: string | null; // null = anonymous
  targetType: "user" | "post" | "marketplace_product" | "freelance_service";
  targetUsername?: string; // for user-type reports
  targetUsn?: string; // for user-type reports, USN of target
  description: string;
  status: "pending" | "resolved";
  reviewNote?: string;
}

export const SEED_REPORTS: ReportSeed[] = [
  // ── Marketplace Scam ───────────────────────────────────────────
  {
    reporterUsername: "priyaml",
    targetType: "user",
    targetUsername: "rahulvk",
    targetUsn: "1EW25AI003",
    description:
      "This user listed a 'Brand New iPad Pro 12.9' on the marketplace for ₹45,000, claiming it was sealed and unused. I paid via UPI and met him near the gate but he handed me a damaged iPad 6th gen with a cracked screen worth maybe ₹8,000. He has now blocked me on all platforms and is not responding to messages. USN: 1EW25AI003. I have screenshots of the original listing and our conversation. This is a clear case of marketplace fraud.",
    status: "resolved",
    reviewNote:
      "Verified via screenshots provided. The listing has been removed and the student (1EW25AI003) has been issued a warning strike. Victim has been advised to file a police complaint for the monetary loss. Account placed under review.",
  },
  {
    reporterUsername: "ananyak",
    targetType: "marketplace_product",
    targetUsername: "vkpatel",
    targetUsn: "1EW25AI005",
    description:
      "User @vkpatel listed a 'Casio Scientific Calculator FX-991EX' for ₹1,800 in the marketplace. When I bought it and checked, it was a cheap Chinese fake that stopped working after 2 days. The listing had fake photos copied from Amazon. He refuses to refund or respond. Several other students have had the same experience with this seller.",
    status: "pending",
  },

  // ── Spam / Repeated Messaging ──────────────────────────────────
  {
    reporterUsername: "kavyar",
    targetType: "user",
    targetUsername: "nikhilj",
    targetUsn: "1EW25AI009",
    description:
      "User @nikhilj has been sending me repeated unsolicited DMs promoting his freelance photography service. After I said no twice, he continued messaging me 10–15 times a day. When I asked him to stop, he started sending passive-aggressive messages. I have not accepted his follow request but he keeps trying. This is harassment through the messaging system.",
    status: "pending",
  },
  {
    reporterUsername: "shreyai",
    targetType: "user",
    targetUsername: "adityaml",
    targetUsn: "1EW25AI007",
    description:
      "This user is spamming our community group with the same post about his YouTube channel almost every day — sometimes multiple times a day. He posts unrelated content in the AI/ML community under misleading titles to get views. Multiple community members have complained. The posts are not relevant to the community's purpose.",
    status: "resolved",
    reviewNote:
      "User warned via direct moderator message. 6 spam posts have been removed from the AI/ML community. Repeat offenses within 30 days will result in a temporary ban from posting in communities.",
  },

  // ── Fake News / Misinformation ─────────────────────────────────
  {
    reporterUsername: "divyam",
    targetType: "post",
    targetUsername: "rohanvec",
    targetUsn: "1EW25AI011",
    description:
      "User @rohanvec posted that 'EWIT is shutting down the CSE department from next academic year' with a fake screenshot of an official notice. This post has spread panic among many junior students and parents. The screenshot is clearly fabricated — the official letter has wrong formatting and the Principal's signature is wrong. This is deliberate misinformation causing real distress.",
    status: "resolved",
    reviewNote:
      "Post removed immediately after verification. College administration confirmed the notice is fake. User issued a formal warning and a 48-hour posting suspension. A clarification announcement has been posted by admin.",
  },
  {
    reporterUsername: "snehaai",
    targetType: "post",
    targetUsername: "amanth",
    targetUsn: "1EW25AI013",
    description:
      "User @amanth shared a post claiming that a placement drive by Amazon was 'cancelled due to CGPA issues from EWIT students' — this is completely false. I contacted the placement cell and they confirmed no such cancellation. The post already has 30+ shares among students and is causing unnecessary anxiety. The user seems to be deliberately spreading panic.",
    status: "pending",
  },

  // ── Inappropriate Content ──────────────────────────────────────
  {
    reporterUsername: "meerasri",
    targetType: "post",
    targetUsername: "yashd",
    targetUsn: "1EW25AI015",
    description:
      "User @yashd posted memes in the Gaming Ground community that contain offensive jokes targeting students from specific states. Several North-Indian students in our community felt hurt and targeted. The content promotes regional stereotyping which goes against the community guidelines. This has created an uncomfortable environment for many members.",
    status: "resolved",
    reviewNote:
      "3 posts containing regional stereotype content were removed. User counselled on community guidelines. Warning added to account. Community moderator briefed on monitoring.",
  },
  {
    reporterUsername: "poojarao",
    targetType: "user",
    targetUsername: "harshsig",
    targetUsn: "1EW25AI017",
    description:
      "User @harshsig made inappropriate comments on my profile posts about my appearance. When I asked him to stop, he sent a DM doubling down on the comments. I do not know this person and he is not even from my department. The comments are of a personal and uncomfortable nature. I have screenshots of both the comments (now deleted by him) and the DMs.",
    status: "pending",
  },

  // ── Fake Freelance Listing ─────────────────────────────────────
  {
    reporterUsername: "nehakr",
    targetType: "freelance_service",
    targetUsername: "deepakp",
    targetUsn: "1EW25AI019",
    description:
      "User @deepakp is offering 'Professional GATE Exam Coaching' on the Freelance section for ₹2,500/month claiming to be a GATE AIR 45 ranker. I paid for 2 sessions and quickly realized he has no GATE preparation knowledge at all — he just reads from YouTube videos. He has blocked students who asked for refunds. Three of us from ISE have been affected. This is a fraudulent service listing.",
    status: "pending",
  },

  // ── Academic Dishonesty ────────────────────────────────────────
  {
    reporterUsername: "lakshmid",
    targetType: "user",
    targetUsername: "siddhcs",
    targetUsn: "1EW25CS001",
    description:
      "User @siddhcs is openly offering to complete assignments for money in the marketplace — he listed it as 'Assignment Help Services' for ₹200/assignment. This directly violates academic integrity policies. Several students in 3rd semester have already submitted his work as their own. I have seen this discussed in community chats too. This gives an unfair advantage and undermines honest students.",
    status: "resolved",
    reviewNote:
      "Listing removed and academic integrity violation reported to the Exam Cell. User issued a formal warning. Per college policy, any repeat listing of paid academic work services will result in permanent account suspension.",
  },
  {
    reporterUsername: "swatimcs",
    targetType: "user",
    targetUsername: "akashraj",
    targetUsn: "1EW25CS003",
    description:
      "User @akashraj shared internal lab exam question papers before the exam time in the AI community. He claimed he 'accidentally' saw them but the post had photos of 4 different lab sheets. This is a serious breach of examination confidentiality. The lab exam was on DBMS and the papers were photographed, not scanned, suggesting he took pictures inside the exam prep room.",
    status: "pending",
  },

  // ── Impersonation ──────────────────────────────────────────────
  {
    reporterUsername: null, // anonymous
    targetType: "user",
    targetUsername: "pavitran",
    targetUsn: "1EW25CS004",
    description:
      "Anonymous report: User @pavitran appears to be impersonating the real Pavitra Nair from CSE. The real student (known to reporter) does not have this account and has not registered on Unify. The profile has her real name and college email but a different photo. The account has been messaging her friends asking for money citing an emergency. This may be an identity theft situation.",
    status: "pending",
  },
];
