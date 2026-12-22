// Creates (or resets) the first admin account.
//
//   npm run seed:admin
//
// Reads MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD from .env or .env.local.
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const { MONGODB_URI, ADMIN_NAME = "AskBeulah Admin", ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error("Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in .env first.");
  process.exit(1);
}
if (ADMIN_PASSWORD.length < 8 || !/[A-Za-z]/.test(ADMIN_PASSWORD) || !/\d/.test(ADMIN_PASSWORD)) {
  console.error("ADMIN_PASSWORD needs at least 8 characters, with a letter and a number.");
  process.exit(1);
}

await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
const users = mongoose.connection.collection("users");

const email = ADMIN_EMAIL.trim().toLowerCase();
const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
const now = new Date();

const existing = await users.findOne({ email });
if (existing && existing.role !== "admin") {
  console.error(`${email} is already registered as a consultant. Use a different admin email.`);
  await mongoose.disconnect();
  process.exit(1);
}

if (existing) {
  await users.updateOne({ email }, { $set: { passwordHash, name: ADMIN_NAME, status: "active", updatedAt: now } });
  console.log(`Updated the password for admin ${email}.`);
} else {
  await users.insertOne({
    name: ADMIN_NAME,
    email,
    phone: "",
    passwordHash,
    role: "admin",
    status: "active",
    emailVerifiedAt: now,
    approvedAt: now,
    approvedBy: null,
    lastLoginAt: null,
    createdAt: now,
    updatedAt: now,
    __v: 0,
  });
  console.log(`Created admin ${email}. Log in at /admin/login.`);
}

await mongoose.disconnect();
