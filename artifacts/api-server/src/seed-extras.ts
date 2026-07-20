/**
 * seed-extras.ts
 * Seeds additional demo data that runs AFTER the main autoSeed():
 *  - 10 pending student applications (waiting for admin approval)
 *  - 2 rejected student applications (with full details + rejection reasons)
 *  - 8 hackathon posts (3 upcoming/unfilled, 5 completed/filled)
 *  - 12 student reports (marketplace scam, spam, fake news, etc.)
 *  - oghemz profile: 256 coins, 3-day streak, all communities, 20 followers
 *  - 39 interests across 7 categories
 *  - oghemz: 2 marketplace products, 1 freelance service, 1 hackathon, 1 mentorship Q
 *
 * Idempotency: checks for the EXTRAS_MARKER_USN (1EW25AP001) in the users table.
 * If it exists, all extras were already seeded — exits immediately.
 * seedOghemzProfile() has its own idempotency check (coins == 256).
 * seedInterests() skips if interests table already has rows.
 * seedOghemzContent() skips if oghemz already has marketplace products.
 */

import bcrypt from "bcrypt";
import { pool } from "@workspace/db";
import {
  EXTRAS_MARKER_USN,
  PENDING_APPLICANTS,
  REJECTED_APPLICANTS,
  HACKATHON_POSTS,
  SEED_REPORTS,
} from "./data/demo-extras.js";
import { COMMUNITY_CHATS } from "./data/demo-chats.js";

export async function seedExtras(): Promise<void> {
  const client = await pool.connect();
  try {
    // ── Idempotency check ──
    const marker = await client.query<{ id: number }>(
      `SELECT id FROM users WHERE usn = $1 LIMIT 1`,
      [EXTRAS_MARKER_USN]
    );
    if (marker.rows[0]) return; // already seeded

    console.log("[seed-extras] Seeding applications, hackathons, and reports...");

    await client.query("BEGIN");

    const pendingHash = await bcrypt.hash("Student123", 10);

    // ── 1. Insert pending applicants ──
    for (const a of PENDING_APPLICANTS) {
      await client.query(
        `INSERT INTO users
           (usn, name, username, email, mobile_number, dob, branch, semester,
            year_enrolled, avatar_color, password_hash,
            account_status, onboarding_complete, role,
            id_card_url, fee_receipt_url, is_private, coins, created_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,
                 'pending', false, 'user',
                 $12,$13, true, 0,
                 NOW() - ($14 || ' days')::interval)
         ON CONFLICT (username) DO NOTHING`,
        [
          a.usn,
          a.name,
          a.username,
          a.email,
          a.mobileNumber,
          a.dob,
          a.branch,
          a.semester,
          a.yearEnrolled,
          a.avatarColor,
          pendingHash,
          a.idCardUrl,
          a.feeReceiptUrl,
          1 + PENDING_APPLICANTS.indexOf(a), // spread out over the last 10 days
        ]
      );
    }

    // ── 2. Insert rejected applicants ──
    // Get admin ID for reviewed_by field
    const adminRes = await client.query<{ id: number }>(
      `SELECT id FROM users WHERE username = 'ADMIN' LIMIT 1`
    );
    const adminId = adminRes.rows[0]?.id ?? null;

    for (const a of REJECTED_APPLICANTS) {
      await client.query(
        `INSERT INTO users
           (usn, name, username, email, mobile_number, dob, branch, semester,
            year_enrolled, avatar_color, password_hash,
            account_status, onboarding_complete, role,
            id_card_url, fee_receipt_url, rejection_reason, reviewed_by, reviewed_at,
            is_private, coins, created_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,
                 'rejected', false, 'user',
                 $12,$13,$14,$15, NOW() - '3 days'::interval,
                 true, 0,
                 NOW() - '7 days'::interval)
         ON CONFLICT (username) DO NOTHING`,
        [
          a.usn,
          a.name,
          a.username,
          a.email,
          a.mobileNumber,
          a.dob,
          a.branch,
          a.semester,
          a.yearEnrolled,
          a.avatarColor,
          pendingHash,
          a.idCardUrl,
          a.feeReceiptUrl,
          a.rejectionReason ?? null,
          adminId,
        ]
      );
    }

    // ── 3. Insert hackathon posts ──
    for (const h of HACKATHON_POSTS) {
      // Look up author ID
      const authorRes = await client.query<{ id: number }>(
        `SELECT id FROM users WHERE username = $1 LIMIT 1`,
        [h.authorUsername]
      );
      const authorId = authorRes.rows[0]?.id;
      if (!authorId) continue; // skip if the author doesn't exist yet

      await client.query(
        `INSERT INTO posts
           (author_id, body, kind,
            hackathon_date, hackathon_location, hackathon_location_link,
            hackathon_team_size, hackathon_registration_fee,
            hackathon_skills, hackathon_problem_statement,
            hackathon_registration_link, hackathon_filled,
            hackathon_college_name, images, created_at)
         VALUES ($1,$2,'hackathon',
                 $3,$4,$5,$6,$7,$8,$9,$10,$11,$12,'{}',
                 NOW() - ($13 || ' days')::interval)`,
        [
          authorId,
          h.body,
          h.hackathonDate,
          h.hackathonLocation,
          h.hackathonLocationLink,
          h.hackathonTeamSize,
          h.hackathonRegistrationFee,
          h.hackathonSkills,
          h.hackathonProblemStatement,
          h.hackathonRegistrationLink,
          h.hackathonFilled,
          h.hackathonCollegeName,
          h.createdDaysAgo,
        ]
      );
    }

    // ── 4. Insert reports ──
    for (const r of SEED_REPORTS) {
      // Resolve reporter ID
      let reporterId: number | null = null;
      if (r.reporterUsername) {
        const rep = await client.query<{ id: number }>(
          `SELECT id FROM users WHERE username = $1 LIMIT 1`,
          [r.reporterUsername]
        );
        reporterId = rep.rows[0]?.id ?? null;
      }

      // Resolve target ID for non-user types
      let targetId: number | null = null;
      if (r.targetType === "marketplace_product" && r.targetUsername) {
        const prod = await client.query<{ id: number }>(
          `SELECT mp.id FROM marketplace_products mp
           JOIN users u ON u.id = mp.seller_id
           WHERE u.username = $1 LIMIT 1`,
          [r.targetUsername]
        );
        targetId = prod.rows[0]?.id ?? null;
      } else if (r.targetType === "freelance_service" && r.targetUsername) {
        const svc = await client.query<{ id: number }>(
          `SELECT fs.id FROM freelance_services fs
           JOIN users u ON u.id = fs.provider_id
           WHERE u.username = $1 LIMIT 1`,
          [r.targetUsername]
        );
        targetId = svc.rows[0]?.id ?? null;
      } else if (r.targetType === "post" && r.targetUsername) {
        const post = await client.query<{ id: number }>(
          `SELECT p.id FROM posts p
           JOIN users u ON u.id = p.author_id
           WHERE u.username = $1 ORDER BY p.created_at DESC LIMIT 1`,
          [r.targetUsername]
        );
        targetId = post.rows[0]?.id ?? null;
      }

      // Resolve reviewed_by for resolved reports
      let reviewedById: number | null = null;
      if (r.status === "resolved") {
        reviewedById = adminId;
      }

      await client.query(
        `INSERT INTO reports
           (reporter_id, target_type, target_id, target_usn, description,
            status, review_note, reviewed_by, reviewed_at, created_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,
                 CASE WHEN $6 = 'resolved' THEN NOW() - '1 day'::interval ELSE NULL END,
                 NOW() - ($9 || ' days')::interval)`,
        [
          reporterId,
          r.targetType,
          targetId,
          r.targetUsn ?? null,
          r.description,
          r.status,
          r.reviewNote ?? null,
          reviewedById,
          2 + SEED_REPORTS.indexOf(r) * 2, // spread over last ~24 days
        ]
      );
    }

    await client.query("COMMIT");

    const pendingCount = PENDING_APPLICANTS.length;
    const rejectedCount = REJECTED_APPLICANTS.length;
    const hackCount = HACKATHON_POSTS.length;
    const reportCount = SEED_REPORTS.length;
    console.log(
      `[seed-extras] ✅ Done — ${pendingCount} pending applications, ${rejectedCount} rejected, ${hackCount} hackathons, ${reportCount} reports`
    );
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("[seed-extras] ❌ Failed:", err);
  } finally {
    client.release();
  }
}

/**
 * seedOghemzProfile()
 * Sets oghemz's profile to: 256 coins, 3-day streak, joined to ALL communities,
 * and 20 followers (approved students who follow them).
 *
 * Idempotency: skips if oghemz already has coins = 256.
 */
export async function seedOghemzProfile(): Promise<void> {
  const client = await pool.connect();
  try {
    // ── Find oghemz ──
    const userRes = await client.query<{ id: number; coins: number }>(
      `SELECT id, coins FROM users WHERE username = 'oghemz' LIMIT 1`
    );
    const oghemz = userRes.rows[0];
    if (!oghemz) {
      console.warn("[seed-oghemz] oghemz not found — skipping");
      return;
    }
    if (oghemz.coins === 256) {
      return; // already applied
    }

    console.log("[seed-oghemz] Patching oghemz profile...");
    await client.query("BEGIN");

    // ── 1. Coins + streak ──
    await client.query(
      `UPDATE users
       SET coins = 256, streak = 3, last_login_at = NOW()
       WHERE id = $1`,
      [oghemz.id]
    );

    // ── 2. Join ALL communities ──
    await client.query(
      `INSERT INTO community_members (user_id, community_id, joined_at)
       SELECT $1, id, NOW() - ((ROW_NUMBER() OVER (ORDER BY id)) || ' hours')::interval
       FROM communities
       ON CONFLICT DO NOTHING`,
      [oghemz.id]
    );

    // ── 3. Add 20 followers (approved students following oghemz, status = 'accepted') ──
    const followerUsernames = [
      "arjunsh", "priyaml", "rahulvk", "ananyak", "vkpatel",
      "shreyai", "adityaml", "kavyar", "nikhilj", "divyam",
      "siddhcs", "swatimcs", "akashraj", "pavitran", "varuncs",
      "ranjitha", "rohanvec", "snehaai", "amanth", "meerasri",
      "yashd", "poojarao", "harshsig", "nehakr", "deepakp",
    ];
    for (const username of followerUsernames) {
      const fRes = await client.query<{ id: number }>(
        `SELECT id FROM users WHERE username = $1 AND account_status = 'approved' LIMIT 1`,
        [username]
      );
      const followerId = fRes.rows[0]?.id;
      if (!followerId) continue;
      await client.query(
        `INSERT INTO follows (follower_id, followee_id, status, created_at)
         VALUES ($1, $2, 'accepted', NOW() - ($3 || ' days')::interval)
         ON CONFLICT DO NOTHING`,
        [followerId, oghemz.id, followerUsernames.indexOf(username) + 1]
      );
    }

    await client.query("COMMIT");
    console.log("[seed-oghemz] ✅ Done — 256 coins, 3-day streak, all communities, 20 followers");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("[seed-oghemz] ❌ Failed:", err);
  } finally {
    client.release();
  }
}

/**
 * seedCommunityChats()
 * Inserts 22 realistic messages per community across all 20 communities.
 * Idempotency: skips if community_messages already has rows.
 */
export async function seedCommunityChats(): Promise<void> {
  const client = await pool.connect();
  try {
    // Idempotency check
    const existing = await client.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM community_messages`
    );
    if (parseInt(existing.rows[0]?.count ?? "0", 10) > 0) return;

    console.log("[seed-chats] Seeding community chat messages...");
    await client.query("BEGIN");

    // Cache username → user id
    const userCache = new Map<string, number>();
    async function getUserId(username: string): Promise<number | null> {
      if (userCache.has(username)) return userCache.get(username)!;
      const r = await client.query<{ id: number }>(
        `SELECT id FROM users WHERE username = $1 LIMIT 1`,
        [username]
      );
      const id = r.rows[0]?.id ?? null;
      if (id) userCache.set(username, id);
      return id;
    }

    let total = 0;
    for (const [slug, messages] of Object.entries(COMMUNITY_CHATS)) {
      const communityRes = await client.query<{ id: number }>(
        `SELECT id FROM communities WHERE slug = $1 LIMIT 1`,
        [slug]
      );
      const communityId = communityRes.rows[0]?.id;
      if (!communityId) continue;

      for (const [authorUsername, content, minutesAgo] of messages) {
        const authorId = await getUserId(authorUsername);
        if (!authorId) continue;
        await client.query(
          `INSERT INTO community_messages (community_id, author_id, content, created_at)
           VALUES ($1, $2, $3, NOW() - ($4 || ' minutes')::interval)`,
          [communityId, authorId, content, minutesAgo]
        );
        total++;
      }
    }

    await client.query("COMMIT");
    console.log(`[seed-chats] ✅ Done — ${total} messages across ${Object.keys(COMMUNITY_CHATS).length} communities`);
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("[seed-chats] ❌ Failed:", err);
  } finally {
    client.release();
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// INTERESTS DATA — 39 interests across 7 categories
// ─────────────────────────────────────────────────────────────────────────────
const INTERESTS_DATA: { name: string; category: string; emoji: string }[] = [
  // Technology
  { name: "Machine Learning",        category: "Technology",        emoji: "🤖" },
  { name: "Web Development",         category: "Technology",        emoji: "🌐" },
  { name: "Cybersecurity",           category: "Technology",        emoji: "🔐" },
  { name: "IoT & Embedded Systems",  category: "Technology",        emoji: "⚡" },
  { name: "Data Science",            category: "Technology",        emoji: "📊" },
  { name: "Cloud Computing",         category: "Technology",        emoji: "☁️" },
  { name: "Mobile Development",      category: "Technology",        emoji: "📱" },
  { name: "Open Source",             category: "Technology",        emoji: "🔓" },
  { name: "Blockchain",              category: "Technology",        emoji: "⛓️" },
  { name: "AR & VR",                 category: "Technology",        emoji: "🥽" },
  // Academics
  { name: "Competitive Programming", category: "Academics",         emoji: "💻" },
  { name: "Mathematics",             category: "Academics",         emoji: "📐" },
  { name: "Research & Papers",       category: "Academics",         emoji: "🔬" },
  { name: "Robotics",                category: "Academics",         emoji: "🦾" },
  { name: "Electronics & Circuits",  category: "Academics",         emoji: "⚙️" },
  // Creative
  { name: "Photography",             category: "Creative",          emoji: "📸" },
  { name: "Graphic Design",          category: "Creative",          emoji: "🎨" },
  { name: "Music",                   category: "Creative",          emoji: "🎵" },
  { name: "Writing & Blogging",      category: "Creative",          emoji: "✍️" },
  { name: "Video Editing",           category: "Creative",          emoji: "🎬" },
  { name: "Digital Art",             category: "Creative",          emoji: "🖌️" },
  // Sports & Wellness
  { name: "Cricket",                 category: "Sports & Wellness", emoji: "🏏" },
  { name: "Football",                category: "Sports & Wellness", emoji: "⚽" },
  { name: "Badminton",               category: "Sports & Wellness", emoji: "🏸" },
  { name: "Chess",                   category: "Sports & Wellness", emoji: "♟️" },
  { name: "Fitness & Gym",           category: "Sports & Wellness", emoji: "🏋️" },
  { name: "Yoga & Meditation",       category: "Sports & Wellness", emoji: "🧘" },
  // Social
  { name: "Volunteering",            category: "Social",            emoji: "🤝" },
  { name: "Event Management",        category: "Social",            emoji: "🎪" },
  { name: "Debate & Public Speaking",category: "Social",            emoji: "🎤" },
  { name: "Student Leadership",      category: "Social",            emoji: "🌟" },
  // Entertainment
  { name: "Gaming",                  category: "Entertainment",     emoji: "🎮" },
  { name: "Anime",                   category: "Entertainment",     emoji: "⛩️" },
  { name: "Movies & Series",         category: "Entertainment",     emoji: "🎥" },
  { name: "Reading",                 category: "Entertainment",     emoji: "📚" },
  // Entrepreneurship
  { name: "Startups & Innovation",   category: "Entrepreneurship",  emoji: "🚀" },
  { name: "Product Management",      category: "Entrepreneurship",  emoji: "📋" },
  { name: "Finance & Investing",     category: "Entrepreneurship",  emoji: "💰" },
  { name: "Marketing & Branding",    category: "Entrepreneurship",  emoji: "📣" },
];

/**
 * seedInterests()
 * Inserts 39 curated interests into the interests table.
 * Idempotency: skips if table already has rows.
 */
export async function seedInterests(): Promise<void> {
  const client = await pool.connect();
  try {
    const existing = await client.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM interests`
    );
    if (parseInt(existing.rows[0]?.count ?? "0", 10) > 0) return;

    console.log("[seed-interests] Seeding 39 interests...");
    for (const i of INTERESTS_DATA) {
      await client.query(
        `INSERT INTO interests (name, category, emoji) VALUES ($1,$2,$3) ON CONFLICT (name) DO NOTHING`,
        [i.name, i.category, i.emoji]
      );
    }
    console.log(`[seed-interests] ✅ Done — ${INTERESTS_DATA.length} interests inserted`);
  } catch (err) {
    console.error("[seed-interests] ❌ Failed:", err);
  } finally {
    client.release();
  }
}

/**
 * seedOghemzContent()
 * Assigns oghemz demo content that can't be done in seedOghemzProfile:
 *  - 2 marketplace products (Academic Success Templates + Miniature Canvas Art)
 *  - 1 freelancing service (AI Prompt Engineering & Automation)
 *  - Reassigns latest hackathon post (GreenTech Hack) to oghemz
 *  - Adds 1 mentorship question by oghemz
 *  - Assigns 6 interests to oghemz
 *  - Adds skills to oghemz profile
 * Idempotency: skips if oghemz already has marketplace products.
 */
export async function seedOghemzContent(): Promise<void> {
  const client = await pool.connect();
  try {
    const oghemzRes = await client.query<{ id: number }>(
      `SELECT id FROM users WHERE username = 'oghemz' LIMIT 1`
    );
    const oghemzId = oghemzRes.rows[0]?.id;
    if (!oghemzId) return;

    // Idempotency check — skip if oghemz already has products
    const prodCheck = await client.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM marketplace_products WHERE seller_id = $1`,
      [oghemzId]
    );
    if (parseInt(prodCheck.rows[0]?.count ?? "0", 10) > 0) return;

    console.log("[seed-oghemz-content] Seeding oghemz content...");

    // 1. Reassign 2 marketplace products to oghemz
    await client.query(
      `UPDATE marketplace_products SET seller_id = $1
       WHERE title IN ('Academic Success Templates (Digital)', 'Miniature Canvas Art')`,
      [oghemzId]
    );

    // 2. Reassign AI Prompt Engineering freelance service to oghemz
    await client.query(
      `UPDATE freelance_services SET provider_id = $1
       WHERE title = 'AI Prompt Engineering & Automation'`,
      [oghemzId]
    );

    // 3. Reassign latest hackathon (GreenTech Hack) to oghemz
    await client.query(
      `UPDATE posts SET author_id = $1
       WHERE kind = 'hackathon' AND body LIKE '%GreenTech Hack%'`,
      [oghemzId]
    );

    // 4. Add mentorship question (skip if already exists)
    const mqCheck = await client.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM mentorship_questions WHERE author_id = $1`,
      [oghemzId]
    );
    if (parseInt(mqCheck.rows[0]?.count ?? "0", 10) === 0) {
      await client.query(
        `INSERT INTO mentorship_questions (author_id, title, body, tags, is_solved, created_at)
         VALUES ($1,$2,$3,$4,false,NOW() - INTERVAL '3 hours')`,
        [
          oghemzId,
          "How do I get started with open-source contributions as a 1st year student?",
          "I am a 1st year IC student and I have heard a lot about open-source but I have no idea where to begin. My coding skills are basic — I can write simple Python programs and understand C. Is it too early to contribute? How do I find a good project, pick an issue, and make my first pull request without embarrassing myself? Are there any beginner-friendly repositories you would recommend for someone from an electronics/IoT background?",
          ["open-source", "github", "beginner", "career"],
        ]
      );
    }

    // 5. Assign interests to oghemz
    const interestNames = [
      "IoT & Embedded Systems", "Machine Learning", "Open Source",
      "Cricket", "Startups & Innovation", "Competitive Programming",
    ];
    for (const name of interestNames) {
      await client.query(
        `INSERT INTO user_interests (user_id, interest_id)
         SELECT $1, id FROM interests WHERE name = $2
         ON CONFLICT DO NOTHING`,
        [oghemzId, name]
      );
    }

    // 6. Skills
    await client.query(
      `UPDATE users SET skills = $1 WHERE id = $2`,
      [["Python", "IoT", "Arduino", "C Programming", "Data Analytics", "Machine Learning"], oghemzId]
    );

    console.log("[seed-oghemz-content] ✅ Done");
  } catch (err) {
    console.error("[seed-oghemz-content] ❌ Failed:", err);
  } finally {
    client.release();
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// OGHEMZ DIRECT MESSAGES
// ─────────────────────────────────────────────────────────────────────────────
import { OGHEMZ_DM_CHATS, OGHEMZ_NOTIFICATIONS } from "./data/demo-dms.js";

/**
 * seedOghemzDMs()
 * Seeds 6 direct-message conversations for oghemz:
 *   1. Badminton banter (oghemz ↔ arjunsh)
 *   2. DBMS + hackathon chat (oghemz ↔ nikhilj)
 *   3. Marketplace inquiry TO oghemz (priyaml)
 *   4. Freelance inquiry TO oghemz (rahulvk)
 *   5. oghemz asks about kavyar's product
 *   6. Disabled chat — oghemz sends 3 msgs to geethap, no reply
 * Idempotency: skips if messages table already has rows involving oghemz.
 */
export async function seedOghemzDMs(): Promise<void> {
  const client = await pool.connect();
  try {
    // Idempotency: skip if oghemz already has DMs
    const oghemzRes = await client.query<{ id: number }>(
      `SELECT id FROM users WHERE username = 'oghemz' LIMIT 1`
    );
    const oghemzId = oghemzRes.rows[0]?.id;
    if (!oghemzId) return;

    const existing = await client.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM messages
       WHERE sender_id = $1 OR recipient_id = $1`,
      [oghemzId]
    );
    if (parseInt(existing.rows[0]?.count ?? "0", 10) > 0) return;

    console.log("[seed-oghemz-dms] Seeding DM conversations...");

    // Build username→id map for all participants
    const usernames = new Set<string>();
    for (const conv of Object.values(OGHEMZ_DM_CHATS)) {
      for (const [s, r] of conv.messages) { usernames.add(s); usernames.add(r); }
      if (conv.pendingFollow) { usernames.add(conv.pendingFollow.from); usernames.add(conv.pendingFollow.to); }
    }
    const res = await client.query<{ id: number; username: string }>(
      `SELECT id, username FROM users WHERE username = ANY($1)`,
      [Array.from(usernames)]
    );
    const idOf: Record<string, number> = {};
    for (const row of res.rows) idOf[row.username] = row.id;

    // Insert pending follow for disabled chat
    for (const conv of Object.values(OGHEMZ_DM_CHATS)) {
      if (conv.pendingFollow) {
        const fromId = idOf[conv.pendingFollow.from];
        const toId   = idOf[conv.pendingFollow.to];
        if (fromId && toId) {
          await client.query(
            `INSERT INTO follows (follower_id, followee_id, status, created_at)
             VALUES ($1, $2, 'pending', NOW() - INTERVAL '120 hours')
             ON CONFLICT DO NOTHING`,
            [fromId, toId]
          );
        }
      }
    }

    // Insert all messages
    let total = 0;
    for (const conv of Object.values(OGHEMZ_DM_CHATS)) {
      for (const [senderU, recipientU, body, minutesAgo] of conv.messages) {
        const senderId    = idOf[senderU];
        const recipientId = idOf[recipientU];
        if (!senderId || !recipientId) continue;
        await client.query(
          `INSERT INTO messages (sender_id, recipient_id, body, kind, read, created_at)
           VALUES ($1, $2, $3, 'text', true, NOW() - ($4 || ' minutes')::interval)`,
          [senderId, recipientId, body, minutesAgo]
        );
        total++;
      }
    }

    // Mark the disabled-chat messages as unread (to show the locked state clearly)
    const geethapRes = await client.query<{ id: number }>(
      `SELECT id FROM users WHERE username = 'geethap' LIMIT 1`
    );
    const geethapId = geethapRes.rows[0]?.id;
    if (geethapId) {
      await client.query(
        `UPDATE messages SET read = false
         WHERE sender_id = $1 AND recipient_id = $2`,
        [oghemzId, geethapId]
      );
    }

    console.log(`[seed-oghemz-dms] ✅ Done — ${total} messages across ${Object.keys(OGHEMZ_DM_CHATS).length} conversations`);
  } catch (err) {
    console.error("[seed-oghemz-dms] ❌ Failed:", err);
  } finally {
    client.release();
  }
}

/**
 * seedOghemzNotifications()
 * Seeds 8 demo notifications for oghemz (4 unread, 4 read).
 * Idempotency: skips if oghemz already has notifications.
 */
export async function seedOghemzNotifications(): Promise<void> {
  const client = await pool.connect();
  try {
    const oghemzRes = await client.query<{ id: number }>(
      `SELECT id FROM users WHERE username = 'oghemz' LIMIT 1`
    );
    const oghemzId = oghemzRes.rows[0]?.id;
    if (!oghemzId) return;

    const existing = await client.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM notifications WHERE recipient_id = $1`,
      [oghemzId]
    );
    if (parseInt(existing.rows[0]?.count ?? "0", 10) > 0) return;

    console.log("[seed-oghemz-notifs] Seeding notifications...");

    // Build actor id map
    const actorUsernames = OGHEMZ_NOTIFICATIONS.map(([u]) => u);
    const res = await client.query<{ id: number; username: string }>(
      `SELECT id, username FROM users WHERE username = ANY($1)`,
      [actorUsernames]
    );
    const idOf: Record<string, number> = {};
    for (const row of res.rows) idOf[row.username] = row.id;

    let count = 0;
    for (const [actorUsername, type, postId, read, minutesAgo] of OGHEMZ_NOTIFICATIONS) {
      const actorId = idOf[actorUsername];
      if (!actorId) continue;
      await client.query(
        `INSERT INTO notifications (recipient_id, actor_id, type, post_id, read, created_at)
         VALUES ($1, $2, $3, $4, $5, NOW() - ($6 || ' minutes')::interval)`,
        [oghemzId, actorId, type, postId, read, minutesAgo]
      );
      count++;
    }

    console.log(`[seed-oghemz-notifs] ✅ Done — ${count} notifications`);
  } catch (err) {
    console.error("[seed-oghemz-notifs] ❌ Failed:", err);
  } finally {
    client.release();
  }
}
