import { MongoClient } from 'mongodb';
import 'dotenv/config'
const client = new MongoClient(`mongodb://${process.env.DB_USER}:${process.env.DB_PASS}@ac-6rplgmi-shard-00-00.v048sfc.mongodb.net:27017,ac-6rplgmi-shard-00-01.v048sfc.mongodb.net:27017,ac-6rplgmi-shard-00-02.v048sfc.mongodb.net:27017/?ssl=true&replicaSet=atlas-9k822k-shard-0&authSource=admin`);
export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

 export const db = client.db('railwayDB')