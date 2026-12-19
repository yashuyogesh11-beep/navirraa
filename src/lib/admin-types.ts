import type { EnquiryStatus } from "./enquiries";

export interface SignInState {
  error: string;
}

export type EnquiryActionResult =
  | {
      ok: true;
      message: string;
      status?: EnquiryStatus;
      updatedAt?: string;
    }
  | {
      ok: false;
      error: string;
    };
