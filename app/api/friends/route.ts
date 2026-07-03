import { createClient } from "@/lib/supabase/server";
import type { FriendProfile } from "@/types";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data, error } = await supabase
      .from("friendships")
      .select(
        `
      friend_id,
      profiles!friendships_friend_id_fkey (
        id,
        full_name,
        email,
        avatar_color
      )
    `,
      )
      .eq("user_id", user.id);

    if (error)
      return NextResponse.json({ error: error.message }, { status: 500 });

    type ProfileRow = {
      id: string;
      full_name: string | null;
      email: string;
      avatar_color: string | null;
    };

    const friends: FriendProfile[] = (data ?? [])
      .map((row) => row.profiles as unknown as ProfileRow | null)
      .filter((p): p is ProfileRow => p !== null)
      .map((p) => ({
        id: p.id,
        full_name: p.full_name ?? "",
        email: p.email,
        avatar_color: p.avatar_color,
      }))
      .sort((a, b) => a.full_name.localeCompare(b.full_name));

    return NextResponse.json({ friends });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch friends";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// POST /api/friends
export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "A valid email is required" },
        { status: 400 },
      );
    }

    const { data: targetProfile, error: profileError } = await supabase
      .from("profiles")
      .select("id, full_name, email, avatar_color")
      .eq("email", email)
      .single();

    if (profileError || !targetProfile) {
      return NextResponse.json(
        { error: "No user with this email has signed in to SplitMate" },
        { status: 404 },
      );
    }

    if (targetProfile.id === user.id) {
      return NextResponse.json(
        { error: "You cannot add yourself as a friend" },
        { status: 400 },
      );
    }

    const { data: existing } = await supabase
      .from("friendships")
      .select("user_id")
      .eq("user_id", user.id)
      .eq("friend_id", targetProfile.id)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "Already in your friends list" },
        { status: 400 },
      );
    }

    const { error: insertError } = await supabase
      .from("friendships")
      .insert({ user_id: user.id, friend_id: targetProfile.id });

    if (insertError) {
      return NextResponse.json(
        { error: insertError.message },
        { status: 500 },
      );
    }

    const friend: FriendProfile = {
      id: targetProfile.id,
      full_name: targetProfile.full_name ?? "",
      email: targetProfile.email,
      avatar_color: targetProfile.avatar_color,
    };

    return NextResponse.json({ friend }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to add friend";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
