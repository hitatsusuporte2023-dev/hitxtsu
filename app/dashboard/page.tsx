import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createDefaultSettings } from "@/lib/defaults";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { ProfileSettings } from "@/types/profile";

export default async function DashboardPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const username = (user.user_metadata.username as string | undefined) || user.email?.split("@")[0] || `user-${user.id.slice(0, 8)}`;

  const { data } = await supabase.from("profile_settings").select("*").eq("user_id", user.id).maybeSingle();

  let settings = data as ProfileSettings | null;
  if (!settings) {
    settings = createDefaultSettings(user.id, username);
    await supabase.from("profile_settings").upsert(settings, { onConflict: "user_id" });
  }

  const { data: analyticsRows } = await supabase
    .from("profile_analytics")
    .select("duration_seconds,referrer")
    .eq("profile_username", settings.username)
    .order("created_at", { ascending: false })
    .limit(300);

  const visits = analyticsRows?.length || 0;
  const avgDuration = visits ? Math.round((analyticsRows || []).reduce((sum, row) => sum + (row.duration_seconds || 0), 0) / visits) : 0;
  const refCount = new Map<string, number>();
  (analyticsRows || []).forEach((row) => {
    const ref = row.referrer || "direct";
    refCount.set(ref, (refCount.get(ref) || 0) + 1);
  });
  const topReferrer = [...refCount.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "direct";

  return <DashboardClient initial={settings} analytics={{ visits, avgDuration, topReferrer }} />;
}
