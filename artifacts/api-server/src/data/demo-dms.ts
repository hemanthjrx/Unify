/**
 * demo-dms.ts
 * Hardcoded direct-message conversations for oghemz demo.
 *
 * Conversations:
 *  1. Badminton banter      — oghemz ↔ arjunsh
 *  2. DBMS + Hackathon chat — oghemz ↔ nikhilj
 *  3. Marketplace inquiry   — priyaml asks oghemz about "Academic Success Templates"
 *  4. Freelance inquiry     — rahulvk asks oghemz about "AI Prompt Engineering" service
 *  5. oghemz asks about product — oghemz inquires about kavyar's "Scented Soy Candles"
 *  6. Disabled / locked chat — oghemz sends 3 unanswered messages to geethap (no follow)
 */

/** [senderUsername, recipientUsername, body, minutesAgo] */
export type DMTuple = [string, string, string, number];

export const OGHEMZ_DM_CHATS: Record<
  string,
  { messages: DMTuple[]; pendingFollow?: { from: string; to: string } }
> = {
  // ── 1. Badminton banter ──────────────────────────────────────────────────
  badminton: {
    messages: [
      ["oghemz",   "arjunsh", "Hey, badminton today after classes?",                        178],
      ["arjunsh",  "oghemz",  "I'm in! What time?",                                         175],
      ["oghemz",   "arjunsh", "Around 5:30 PM near the indoor court.",                      172],
      ["arjunsh",  "oghemz",  "Perfect. Don't go easy on me this time 😤",                  168],
      ["oghemz",   "arjunsh", "Bro, I never go easy. You just need better footwork 😂",     165],
      ["arjunsh",  "oghemz",  "Excuses. Last time you won because my racket strings were loose.", 162],
      ["oghemz",   "arjunsh", "Sure... blame the racket instead of your backhand.",         158],
      ["arjunsh",  "oghemz",  "Okay, Mr. Smash King. Singles or doubles?",                  155],
      ["oghemz",   "arjunsh", "Let's start with singles, then we'll join the others for doubles.", 152],
      ["arjunsh",  "oghemz",  "Deal. Loser buys a juice?",                                  148],
      ["oghemz",   "arjunsh", "Done. Mango juice for me already 😎",                        145],
      ["arjunsh",  "oghemz",  "Confidence is dangerous.",                                   142],
      ["oghemz",   "arjunsh", "Confidence comes from practice 😏",                          138],
      ["arjunsh",  "oghemz",  "I've been practicing too, don't underestimate me.",          135],
      ["oghemz",   "arjunsh", "Good. I want a proper match, not a five-minute warm-up.",    132],
      ["arjunsh",  "oghemz",  "First to 21?",                                               128],
      ["oghemz",   "arjunsh", "Yep. Official rules. No cheating on line calls 😂",          125],
      ["arjunsh",  "oghemz",  "Fine. But if I win, you're posting 'Arjun is the campus badminton champion' on the community.", 122],
      ["oghemz",   "arjunsh", "😂 Not happening. If you win, I'll post 'GG, well played.'", 118],
      ["arjunsh",  "oghemz",  "Accepted. See you at 5:30.",                                 115],
      ["oghemz",   "arjunsh", "Bring your A-game.",                                         112],
      ["arjunsh",  "oghemz",  "And don't be late like last week.",                          108],
      ["oghemz",   "arjunsh", "That was one time 😭",                                       105],
      ["arjunsh",  "oghemz",  "See you, bro.",                                              102],
      ["oghemz",   "arjunsh", "See you. May the best player win! 🏸",                       100],
    ],
  },

  // ── 2. DBMS assignment + Hackathon planning ──────────────────────────────
  dbms_hackathon: {
    messages: [
      ["oghemz",  "nikhilj", "Bro, did you submit the DBMS assignment?",                     1500],
      ["nikhilj", "oghemz",  "Not yet 😭. I just started yesterday.",                        1495],
      ["oghemz",  "nikhilj", "Classic. Deadline is tomorrow at 11:59 PM.",                   1490],
      ["nikhilj", "oghemz",  "I know... I'm hoping the professor extends it.",               1485],
      ["oghemz",  "nikhilj", "Don't depend on miracles. Finish it today.",                   1480],
      ["nikhilj", "oghemz",  "Fair 😂. By the way, are you joining the AI hackathon next month?", 1475],
      ["oghemz",  "nikhilj", "Definitely. Already looking for teammates.",                   1470],
      ["nikhilj", "oghemz",  "Need one more member?",                                        1465],
      ["oghemz",  "nikhilj", "Yeah, if you're serious. We need someone who can handle frontend or presentations.", 1460],
      ["nikhilj", "oghemz",  "I can do React and a bit of UI.",                              1455],
      ["oghemz",  "nikhilj", "Perfect. That actually helps a lot.",                          1450],
      ["nikhilj", "oghemz",  "What's the project idea?",                                     1445],
      ["oghemz",  "nikhilj", "Thinking about an AI-powered campus assistant for students.",  1440],
      ["nikhilj", "oghemz",  "That's actually a solid idea. We could even add timetable reminders.", 1435],
      ["oghemz",  "nikhilj", "Exactly, and maybe lost & found plus event recommendations.", 1430],
      ["nikhilj", "oghemz",  "Nice. Are you free this weekend to discuss it?",               1425],
      ["oghemz",  "nikhilj", "Saturday afternoon works.",                                    1420],
      ["nikhilj", "oghemz",  "Cool. Library or cafeteria?",                                  1415],
      ["oghemz",  "nikhilj", "Cafeteria first. Better coffee, then library if we actually start coding 😂", 1410],
      ["nikhilj", "oghemz",  "Deal 😂",                                                      1405],
      ["oghemz",  "nikhilj", "Also, have you started learning Git properly?",                1400],
      ["nikhilj", "oghemz",  "Barely. I know commits and push, that's about it.",            1395],
      ["oghemz",  "nikhilj", "That's enough to start. I'll show you branches and pull requests.", 1390],
      ["nikhilj", "oghemz",  "Appreciate it, bro.",                                          1385],
      ["oghemz",  "nikhilj", "No worries. Just don't upload node_modules to GitHub 😭",     1380],
      ["nikhilj", "oghemz",  "Too late... I did that once 💀",                               1375],
      ["oghemz",  "nikhilj", "😂 Every developer has committed that crime at least once.",   1370],
      ["nikhilj", "oghemz",  "Good to know I'm officially part of the club now.",            1365],
    ],
  },

  // ── 3. Marketplace inquiry → oghemz (Academic Success Templates) ─────────
  marketplace_inquiry_to_oghemz: {
    messages: [
      ["priyaml", "oghemz", "Hi! I saw your Academic Success Templates on the marketplace. What all is included?", 2900],
      ["oghemz",  "priyaml", "Hey! It includes study schedule templates, assignment trackers, exam prep sheets, and note-taking frameworks. All digital.", 2895],
      ["priyaml", "oghemz", "Oh that's really useful! Is it for a specific branch or all departments?",             2890],
      ["oghemz",  "priyaml", "It's designed to be universal — works for any engineering branch. You can customise the schedule section.", 2885],
      ["priyaml", "oghemz", "How do I get it after purchase? Is it a PDF or editable?",                             2880],
      ["oghemz",  "priyaml", "Both! You get a PDF version and a Notion template link. Super easy to use.",          2875],
      ["priyaml", "oghemz", "That's exactly what I needed for this semester. I'll buy it today 😊",                 2870],
      ["oghemz",  "priyaml", "Great! Let me know if you need help setting up the Notion template.",                 2865],
    ],
  },

  // ── 4. Freelance inquiry → oghemz (AI Prompt Engineering) ───────────────
  freelance_inquiry_to_oghemz: {
    messages: [
      ["rahulvk", "oghemz", "Hey oghemz! I checked out your AI Prompt Engineering service. Do you help with chatbot prompts specifically?", 4300],
      ["oghemz",  "rahulvk", "Yes! Chatbot prompts, LLM workflow automation, and custom AI assistant setups.",      4295],
      ["rahulvk", "oghemz", "I'm building a customer support bot for a mini project. Can you help design the prompt structure?", 4290],
      ["oghemz",  "rahulvk", "Definitely. What platform are you using — OpenAI, Gemini, or something else?",       4285],
      ["rahulvk", "oghemz", "OpenAI's GPT-4. I have the API set up but the responses feel too generic.",            4280],
      ["oghemz",  "rahulvk", "That's a common issue. You need better system prompts and few-shot examples. I can review your current prompt and rebuild it.", 4275],
      ["rahulvk", "oghemz", "How long would that take?",                                                            4270],
      ["oghemz",  "rahulvk", "2-3 days for a full prompt system with test cases. Price is as listed. Want to proceed?", 4265],
      ["rahulvk", "oghemz", "Yes! Let's do it. I'll send you the project details.",                                 4260],
      ["oghemz",  "rahulvk", "Perfect. Share the use case, tone preference, and any sample conversations you have.", 4255],
    ],
  },

  // ── 5. oghemz inquires about kavyar's marketplace product ────────────────
  oghemz_asks_about_product: {
    messages: [
      ["oghemz",  "kavyar", "Hey! I saw your Scented Soy Candles listing on the marketplace. Are they still available?", 5800],
      ["kavyar",  "oghemz", "Yes, they are! Just made a fresh batch 🕯️",                                           5795],
      ["oghemz",  "kavyar", "Nice! What scents do you have?",                                                       5790],
      ["kavyar",  "oghemz", "Lavender, Vanilla, and Sandalwood. All hand-poured with 100% soy wax.",               5785],
      ["oghemz",  "kavyar", "Sounds amazing. What's the price for a set of three?",                                 5780],
      ["kavyar",  "oghemz", "₹450 for a set of three. I can add custom labels for a small extra charge.",          5775],
      ["oghemz",  "kavyar", "Perfect! I'll take a set. Can you pack them as a gift?",                              5770],
      ["kavyar",  "oghemz", "Of course! DM me your address and I'll have it ready by tomorrow 🎁",                 5765],
      ["oghemz",  "kavyar", "Will do. Thanks! Looking forward to it 🙌",                                           5760],
    ],
  },

  // ── 6. Disabled chat — oghemz sends 3 messages, geethap never replies ────
  // geethap (id=50) does not follow oghemz → MAX_PENDING_MESSAGES limit applies
  disabled_chat: {
    pendingFollow: { from: "oghemz", to: "geethap" },
    messages: [
      ["oghemz", "geethap", "Hey! I came across your profile — your final year project on drone navigation looks really impressive.", 7200],
      ["oghemz", "geethap", "I'm working on something similar with IoT and would love to get your perspective. Open to a quick chat?", 7195],
      ["oghemz", "geethap", "No worries if you're busy — just let me know whenever you're free 🙂",                                    7190],
      // No reply from geethap. Chat is now locked (3/3 pending messages reached).
    ],
  },
};

/** Hardcoded notifications for oghemz */
export type NotifTuple = [
  actorUsername: string,
  type: "follow" | "like" | "comment",
  postId: number | null,
  read: boolean,
  minutesAgo: number,
];

export const OGHEMZ_NOTIFICATIONS: NotifTuple[] = [
  // Unread — show prominently
  ["arjunsh",  "follow",  null, false,   65],
  ["nikhilj",  "like",    204,  false,  130],
  ["priyaml",  "comment", 204,  false,  195],
  ["rahulvk",  "like",    204,  false,  320],
  // Read — older activity
  ["kavyar",   "follow",  null, true,  1440],
  ["viveksin", "comment", 204,  true,  2880],
  ["rohanvec", "like",    204,  true,  4320],
  ["nikhilj",  "follow",  null, true,  5760],
];
