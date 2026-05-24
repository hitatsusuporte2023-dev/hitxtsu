import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { PublicProfile } from "@/components/profile/PublicProfile";
import { ProfileSettings } from "@/types/profile";

export default async function PublicProfilePage({ params }: { params: { username: string } }) {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase.from("profile_settings").select("*").eq("username", params.username).maybeSingle();

  if (!data) notFound();

  return <PublicProfile settings={data as ProfileSettings} />;
}
