import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const db = new MongoClient(process.env.MONGODB_URI).db(process.env.DB_NAME);

const googleConfigured = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
 
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
      requireLocalEmailVerified: false,
    },
  },
  ...(googleConfigured && { socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } } }),
  user: { additionalFields: {
    role: { type: "string", defaultValue: "customer", input: false },
    active: { type: "boolean", defaultValue: true, input: false },
    phone: { type: "string", required: false },
  } },
  plugins: [jwt()],
});
