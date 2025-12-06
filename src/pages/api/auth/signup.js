import { getUsersCollection } from "@/lib/mongodb";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { username, password } = req.body || {};

  // Basic validation
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required." });
  }

  if (username.length < 3 || username.length > 20) {
    return res.status(400).json({ error: "Username must be 3-20 characters long." });
  }

  if (/\s/.test(username)) {
    return res.status(400).json({ error: "Username cannot contain spaces." });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters." });
  }

  try {
    const users = await getUsersCollection();

    const existing = await users.findOne({ username });
    if (existing) {
      return res.status(400).json({ error: "Username already exists." });
    }

    // NOTE: For real apps, hash the password (e.g., bcrypt) instead of storing plain text.
    await users.insertOne({
      username,
      password,
      createdAt: new Date(),
    });

    return res.status(201).json({ message: "User created successfully." });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
}
