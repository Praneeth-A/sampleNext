import { getUsersCollection } from "@/lib/mongodb";

export default async function handler(req, res) {
  const users = await getUsersCollection();

  if (req.method === "PUT") {
    const { currentUsername, newUsername, newPassword } = req.body || {};

    if (!currentUsername || !newUsername || !newPassword) {
      return res.status(400).json({ error: "All fields are required." });
    }

    if (newUsername.length < 3 || newUsername.length > 20) {
      return res.status(400).json({ error: "Username must be 3-20 characters long." });
    }

    if (/\s/.test(newUsername)) {
      return res.status(400).json({ error: "Username cannot contain spaces." });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters." });
    }

    try {
      const existing = await users.findOne({ username: currentUsername });
      if (!existing) {
        return res.status(404).json({ error: "User not found." });
      }

      if (newUsername !== currentUsername) {
        const usernameTaken = await users.findOne({ username: newUsername });
        if (usernameTaken) {
          return res.status(400).json({ error: "New username is already taken." });
        }
      }

      await users.updateOne(
        { username: currentUsername },
        { $set: { username: newUsername, password: newPassword } }
      );

      return res.status(200).json({
        message: "Profile updated.",
        username: newUsername,
      });
    } catch (err) {
      console.error("Profile update error:", err);
      return res.status(500).json({ error: "Internal server error." });
    }
  }

  if (req.method === "DELETE") {
    const { username } = req.body || {};

    if (!username) {
      return res.status(400).json({ error: "Username is required." });
    }

    try {
      const result = await users.deleteOne({ username });

      if (result.deletedCount === 0) {
        return res.status(404).json({ error: "User not found." });
      }

      return res.status(200).json({ message: "Account deleted." });
    } catch (err) {
      console.error("Profile delete error:", err);
      return res.status(500).json({ error: "Internal server error." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
