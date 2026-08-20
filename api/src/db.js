import mongoose from 'mongoose';
import dns from 'node:dns';

dns.setServers((process.env.DNS_SERVERS || '8.8.8.8,1.1.1.1').split(',').map((server) => server.trim()));

let cached = globalThis.__smartLeadDb;

if (!cached) {
  cached = globalThis.__smartLeadDb = { connection: null, promise: null };
}

export async function connectDb() {
  if (cached.connection) return cached.connection;

  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required.');
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI).then((mongooseInstance) => mongooseInstance);
  }

  cached.connection = await cached.promise;
  return cached.connection;
}
