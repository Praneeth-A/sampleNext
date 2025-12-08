import { getUsersCollection } from "@/lib/mongodb";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required." });
  }

  try {
    const users = await getUsersCollection();
    const user = await users.findOne({ username });

    if (!user || user.password !== password) {
      return res.status(400).json({ error: "Invalid username or password." });
    }

    return res.status(200).json({
      message: "Login successful.",
      username: user.username,
      role: user.role || "user",
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
}
