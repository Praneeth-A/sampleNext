import { getMoviesCollection } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export default async function handler(req, res) {
  const movies = await getMoviesCollection();

  if (req.method === "GET") {
    const { city, seller } = req.query;

    const filter = {};
    if (city) filter.city = city;
    if (seller) filter.sellerUsername = seller;

    const list = await movies.find(filter).sort({ createdAt: -1 }).toArray();
    return res.status(200).json(list);
  }

  if (req.method === "POST") {
    const { name, imageUrl, city, sellerUsername } = req.body || {};

    if (!name || !imageUrl || !city || !sellerUsername) {
      return res.status(400).json({ error: "All fields are required." });
    }

    await movies.insertOne({
      name,
      imageUrl,
      city,
      sellerUsername,
      createdAt: new Date(),
    });

    return res.status(201).json({ message: "Movie created." });
  }

  if (req.method === "PUT") {
    const { id, name, imageUrl, city } = req.body || {};

    if (!id || !name || !imageUrl || !city) {
      return res.status(400).json({ error: "All fields are required." });
    }

    await movies.updateOne(
      { _id: new ObjectId(id) },
      { $set: { name, imageUrl, city } }
    );

    return res.status(200).json({ message: "Movie updated." });
  }

  if (req.method === "DELETE") {
    const { id } = req.body || {};
    if (!id) {
      return res.status(400).json({ error: "Movie id is required." });
    }

    await movies.deleteOne({ _id: new ObjectId(id) });
    return res.status(200).json({ message: "Movie deleted." });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
