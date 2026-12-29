import { MongoClient, type Db } from "mongodb";

const globalForMongo = globalThis as unknown as { _mongo?: Promise<MongoClient> };

export function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  const pending = globalForMongo._mongo ??= new MongoClient(uri, { serverSelectionTimeoutMS: 8000 }).connect();
  return pending.then(c => c.db("biozest"), error => {
    if (globalForMongo._mongo === pending) delete globalForMongo._mongo;
    throw error;
  });
}
