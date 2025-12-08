import { getUsersCollection } from "@/lib/mongodb";

export default async function handler(req, res) {
  const users = await getUsersCollection();

  if (req.method === "GET") {
    const list = await users
      .find({ role: { $nin: ['admin'] }})
      .project({ password: 0 }) // don't send password
      .sort({ createdAt: -1 })
      .toArray();

    return res.status(200).json(list);
  }

  if (req.method === "DELETE") {
    const { username } = req.body || {};
    if (!username) {
      return res.status(400).json({ error: "Username is required." });
    }

    const result = await users.deleteOne({ username });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "User not found." });
    }

    return res.status(200).json({ message: "User deleted." });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
