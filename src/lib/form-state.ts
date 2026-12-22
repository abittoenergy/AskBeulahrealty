export type FormState = {
  error?: string;
  success?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  /** Echoed back so inputs keep what the user typed after a failed submit. */
  values?: Record<string, string>;
  /** Lets the UI offer a follow-up (e.g. "resend verification email"). */
  code?: "unverified";
};

export const initialState: FormState = {};
