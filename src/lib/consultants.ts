import "server-only";
import { randomReferralCode } from "./auth/crypto";
import { User } from "./models/User";

export async function generateUniqueReferralCode() {
  for (let i = 0; i < 8; i++) {
    const code = randomReferralCode();
    if (!(await User.exists({ referralCode: code }))) return code;
  }
  throw new Error("Could not generate a unique referral code");
}

export const naira = (n: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
