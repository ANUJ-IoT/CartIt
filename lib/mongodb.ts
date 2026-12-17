import mongoose from "mongoose";

const URI = process.env.MONGO_URI;

if (!URI) {
  throw new Error("Please define MONGO_URI in your .env.local file");
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached = (globalThis.mongooseCache ??= {
  conn: null,
  promise: null,
});

// Function to connect to MongoDB
async function connectToDatabase(): Promise<typeof mongoose> {
  // Return the existing connection if available
  if (cached.conn) {
    return cached.conn;
  }

  // Create a connection promise if one doesn't exist
  if (!cached.promise) {
    cached.promise = mongoose.connect(URI!).then((mongoose) => mongoose);
  }

  try {
    // Wait for the connection to complete
    cached.conn = await cached.promise;
  } catch (error) {
    // Allow another attempt if the connection fails
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectToDatabase;
