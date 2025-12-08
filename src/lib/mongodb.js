import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const options = {};

if (!uri) {
  throw new Error("Please add your MONGODB_URI to .env.local");
}

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;

const getDb = async () => {
  const client = await clientPromise;
  const dbName = process.env.MONGODB_DB || "next_sample_db";
  return client.db(dbName);
};

export async function getUsersCollection() {
  const db = await getDb();
  return db.collection("users");
}

export async function getMoviesCollection() {
  const db = await getDb();
  return db.collection("movies");
}
