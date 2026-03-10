const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Post = require("./models/Post");

async function seed() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/skillverse");
    console.log("✅ Connected to MongoDB");

    // Optional: clear old seeded mentors (only these emails)
    const seedEmails = [
      "aisha@skillverse.com",
      "arjun@skillverse.com",
      "neha@skillverse.com",
      "rahul@skillverse.com",
      "priya@skillverse.com",
      "kabir@skillverse.com",
      "sana@skillverse.com",
      "vivek@skillverse.com"
    ];

    await User.deleteMany({ email: { $in: seedEmails } });
    await Post.deleteMany({ author: { $in: ["Aisha Khan","Arjun Mehta","Neha Verma","Rahul Sharma","Priya Singh","Kabir Jain","Sana Ali","Vivek Gupta"] } });

    const passwordPlain = "mentor123";
    const hashed = await bcrypt.hash(passwordPlain, 10);

    const mentors = [
      {
        name: "Aisha Khan",
        email: "aisha@skillverse.com",
        bio: "Frontend mentor focused on clean UI, accessibility, and modern web design.",
        avatar: "https://i.pravatar.cc/300?img=5",
        skills: [
          { title: "HTML & CSS Mastery", category: "Web Development", description: "Build responsive layouts, clean components, and modern UI patterns." },
          { title: "JavaScript for Beginners", category: "Web Development", description: "Core JS concepts, DOM, events, and building interactive pages." },
          { title: "UI Design Basics", category: "Design", description: "Spacing, typography, color theory, and UI consistency for products." }
        ]
      },
      {
        name: "Arjun Mehta",
        email: "arjun@skillverse.com",
        bio: "Backend mentor. APIs, MongoDB, authentication, and scalable Node.js apps.",
        avatar: "https://i.pravatar.cc/300?img=12",
        skills: [
          { title: "Node.js + Express API", category: "Web Development", description: "Create REST APIs with validation, error handling, and best practices." },
          { title: "MongoDB & Mongoose", category: "Web Development", description: "Schemas, relations, aggregation, and performance tips." },
          { title: "Auth & Sessions", category: "Web Development", description: "Login/register, bcrypt, sessions, protected routes." }
        ]
      },
      {
        name: "Neha Verma",
        email: "neha@skillverse.com",
        bio: "Mentor for communication & confidence—presentations, interviews, and speaking.",
        avatar: "https://i.pravatar.cc/300?img=32",
        skills: [
          { title: "Public Speaking Foundations", category: "Public Speaking", description: "Confidence, body language, and speaking structure." },
          { title: "Interview Communication", category: "Public Speaking", description: "Answer frameworks, clarity, and storytelling for interviews." },
          { title: "Presentation Skills", category: "Public Speaking", description: "Slides, delivery, and handling Q&A professionally." }
        ]
      },
      {
        name: "Rahul Sharma",
        email: "rahul@skillverse.com",
        bio: "Full-stack mentor. Build complete web apps from UI to database.",
        avatar: "https://i.pravatar.cc/300?img=15",
        skills: [
          { title: "Full-Stack Project Setup", category: "Web Development", description: "Project structure, routing, MVC, and deployment-ready setup." },
          { title: "EJS Templates + Express", category: "Web Development", description: "Dynamic pages with partials, routes, and controllers." },
          { title: "Debugging Like a Pro", category: "Web Development", description: "Fix common errors: Cannot GET, view lookup, undefined variables." }
        ]
      },
      {
        name: "Priya Singh",
        email: "priya@skillverse.com",
        bio: "Cooking mentor. Simple, tasty, and beginner-friendly recipes.",
        avatar: "https://i.pravatar.cc/300?img=47",
        skills: [
          { title: "Cooking Basics", category: "Cooking", description: "Knife skills, seasoning, heat control, and kitchen confidence." },
          { title: "Indian Home Cooking", category: "Cooking", description: "Everyday curries, dals, and quick meals." },
          { title: "Healthy Meal Prep", category: "Cooking", description: "Plan, prep, and cook balanced meals for the week." }
        ]
      },
      {
        name: "Kabir Jain",
        email: "kabir@skillverse.com",
        bio: "Photography mentor. Composition, lighting, and editing workflows.",
        avatar: "https://i.pravatar.cc/300?img=22",
        skills: [
          { title: "Photography Composition", category: "Photography", description: "Rule of thirds, framing, depth, and storytelling shots." },
          { title: "Lighting for Photos", category: "Photography", description: "Natural light, indoor light, and basic setups." },
          { title: "Photo Editing Basics", category: "Photography", description: "Editing workflow, colors, and improving photos quickly." }
        ]
      },
      {
        name: "Sana Ali",
        email: "sana@skillverse.com",
        bio: "Graphic design mentor. Branding, posters, and clean modern visuals.",
        avatar: "https://i.pravatar.cc/300?img=44",
        skills: [
          { title: "Graphic Design Essentials", category: "Graphic Design", description: "Typography, layout, and visual hierarchy." },
          { title: "Branding Basics", category: "Graphic Design", description: "Logo, color palette, and brand consistency." },
          { title: "Poster & Social Media Design", category: "Graphic Design", description: "Create attractive posters and posts with modern design rules." }
        ]
      },
      {
        name: "Vivek Gupta",
        email: "vivek@skillverse.com",
        bio: "Mentor for productivity and learning systems—build habits that stick.",
        avatar: "https://i.pravatar.cc/300?img=67",
        skills: [
          { title: "Learning How to Learn", category: "Productivity", description: "Study techniques, planning, and retention strategies." },
          { title: "Time Management", category: "Productivity", description: "Priorities, schedules, and beating procrastination." },
          { title: "Goal Setting", category: "Productivity", description: "Create clear goals and track progress with simple systems." }
        ]
      }
    ];

    // Insert Users
    const userDocs = await User.insertMany(
      mentors.map(m => ({
        name: m.name,
        email: m.email,
        password: hashed,
        bio: m.bio,
        avatar: m.avatar
      }))
    );

    // Insert Posts (skills)
    const posts = mentors.flatMap(m =>
      m.skills.map(s => ({
        title: s.title,
        description: s.description,
        category: s.category,
        author: m.name,
        likes: Math.floor(Math.random() * 50),
        views: Math.floor(Math.random() * 200)
      }))
    );

    await Post.insertMany(posts);

    console.log("✅ Seed complete!");
    console.log("Mentor login password for all seeded mentors:", passwordPlain);
    console.log("Open: /mentors and /explore");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seed();