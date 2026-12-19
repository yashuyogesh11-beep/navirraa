"use server";

import { revalidatePath } from "next/cache";
import type { EnquiryActionResult } from "@/lib/admin-types";
import { isEnquiryStatus, type EnquiryStatus } from "@/lib/enquiries";
import { getAdminSession } from "@/lib/supabase/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const UNAUTHORIZED = "You are not authorized to perform this action. Please sign in again.";
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function revalidateEnquiryViews() {
  revalidatePath("/admin");
  revalidatePath("/admin/enquiries");
}

export async function updateEnquiryStatus(enquiryId: string, status: string): Promise<EnquiryActionResult> {
  // Re-check authorization in the action itself; never rely on the UI alone.
  const session = await getAdminSession();
  if (!session) return { ok: false, error: UNAUTHORIZED };

  if (typeof enquiryId !== "string" || !UUID_REGEX.test(enquiryId)) {
    return { ok: false, error: "Invalid enquiry reference." };
  }
  if (!isEnquiryStatus(status)) {
    return { ok: false, error: "Choose a valid enquiry status." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, error: "Supabase is not configured. Check the server environment variables." };
  }

  const { data, error } = await supabase
    .from("enquiries")
    .update({ status })
    .eq("id", enquiryId)
    .select("id, status, updated_at")
    .maybeSingle();

  if (error) {
    return { ok: false, error: "Could not update the enquiry status. Please try again." };
  }
  if (!data) {
    return { ok: false, error: "Enquiry not found or you do not have permission to update it." };
  }

  revalidateEnquiryViews();
  return {
    ok: true,
    message: `Status updated to ${status}.`,
    status: data.status as EnquiryStatus,
    updatedAt: data.updated_at as string,
  };
}

export async function deleteEnquiry(enquiryId: string): Promise<EnquiryActionResult> {
  const session = await getAdminSession();
  if (!session) return { ok: false, error: UNAUTHORIZED };

  if (typeof enquiryId !== "string" || !UUID_REGEX.test(enquiryId)) {
    return { ok: false, error: "Invalid enquiry reference." };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { ok: false, error: "Supabase is not configured. Check the server environment variables." };
  }

  const { data, error } = await supabase
    .from("enquiries")
    .delete()
    .eq("id", enquiryId)
    .select("id")
    .maybeSingle();

  if (error) {
    return { ok: false, error: "Could not delete the enquiry. Please try again." };
  }
  if (!data) {
    return { ok: false, error: "Enquiry not found or you do not have permission to delete it." };
  }

  revalidateEnquiryViews();
  return { ok: true, message: "Enquiry deleted permanently." };
}
