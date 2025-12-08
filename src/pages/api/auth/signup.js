import { getUsersCollection } from "@/lib/mongodb";

const ALLOWED_ROLES = ["user", "seller", "admin"]; // admin via hidden page

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { username, password, role = "user" } = req.body || {};

  // Basic validation
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required." });
  }

  if (username.length < 3 || username.length > 20) {
    return res.status(400).json({ error: "Username must be 3–20 characters long." });
  }

  if (/\s/.test(username)) {
    return res.status(400).json({ error: "Username cannot contain spaces." });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters." });
  }

  if (!ALLOWED_ROLES.includes(role)) {
    return res.status(400).json({ error: "Invalid role." });
  }

  try {
    const users = await getUsersCollection();

    const existing = await users.findOne({ username });
    if (existing) {
      return res.status(400).json({ error: "Username already exists." });
    }

    await users.insertOne({
      username,
      password, // NOTE: plain text for demo ONLY
      role,
      createdAt: new Date(),
    });

    return res.status(201).json({ message: "User created successfully." });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
}
