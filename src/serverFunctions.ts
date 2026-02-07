import { redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getSupabaseServerClient } from "./utils/supabase";
import type { Post } from "./types";

export const getUser = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = getSupabaseServerClient();
  const { data, error: _error } = await supabase.auth.getUser();

  if (!data.user?.email) {
    return null;
  }

  return {
    ...data.user,
  };
});

export const login = createServerFn({ method: "POST" })
  .inputValidator((d: { email: string; password: string }) => d)
  .handler(async ({ data }) => {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      return {
        error: true,
        message: error.message,
      };
    }
  });

export const logout = createServerFn().handler(async () => {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return {
      error: true,
      message: error.message,
    };
  }

  throw redirect({
    href: "/",
  });
});

export const signup = createServerFn({ method: "POST" })
  .inputValidator(
    (d: { email: string; password: string; redirectUrl?: string }) => d
  )
  .handler(async ({ data }) => {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });
    if (error) {
      return {
        error: true,
        message: error.message,
      };
    }

    throw redirect({
      href: data.redirectUrl || "/",
    });
  });

export const signInWithGoogle = createServerFn({ method: "POST" }).handler(
  async () => {
    const supabase = getSupabaseServerClient();

    const baseUrl = process.env.BASE_URL || "http://localhost:3000";
    const redirectTo = `${baseUrl}/auth-callback`;

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
      },
    });

    if (error) {
      return {
        error: true,
        message: error.message,
      };
    }

    return {
      url: data.url,
    };
  }
);

export const handleGoogleCallback = createServerFn({ method: "POST" })
  .inputValidator((d: { code: string }) => d)
  .handler(async ({ data }) => {
    const supabase = getSupabaseServerClient();

    const { error } = await supabase.auth.exchangeCodeForSession(data.code);

    if (error) {
      return {
        error: true,
        message: error.message,
      };
    }

    return { success: true };
  });

/**
 * Example server functions for posts
 * Requires a supabase table called "posts" with the following columns:
 * - id: string
 * - title: string
 * - content: string
 * - created_at: string
 * - updated_at: string
 * - author_id: string
 */

export const getPosts = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.from("posts").select("*");

  if (error) {
    return {
      error: true,
      message: error.message,
    };
  }

  return data as Post[];
});

export const createPost = createServerFn({ method: "POST" })
  .inputValidator((d: { title: string; content: string }) => d)
  .handler(async ({ data }) => {
    const supabase = getSupabaseServerClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();
    if (userError || !user) {
      return { error: true, message: "Not authenticated" };
    }
    const { error } = await supabase.from("posts").insert({
      title: data.title,
      content: data.content,
      author_id: user.id,
    });
    if (error) {
      return { error: true, message: error.message };
    }

    return data as Post;
  });

export const deletePost = createServerFn({ method: "POST" })
  .inputValidator((d: { id: string }) => d)
  .handler(async ({ data }) => {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase.from("posts").delete().eq("id", data.id);

    if (error) {
      return {
        error: true,
        message: error.message,
      };
    }

    return data as Post;
  });
