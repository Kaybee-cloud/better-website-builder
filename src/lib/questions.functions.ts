import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import type { Question } from "./learning";
export const questionSchema = z.object({
  id: z.string().uuid().optional(),
  prompt: z.string().trim().min(1).max(500),
  options: z.array(z.string().trim().min(1).max(300)).length(4),
  correct: z.number().int().min(0).max(3),
  group: z.enum(["basic", "deeper"]),
  explanation: z.string().trim().min(1).max(2000),
});
export const getQuestions = createServerFn({ method: "GET" }).handler(async () => {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const client = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  const output: Question[] = [];
  let offset = 0;
  while (true) {
    const { data, error } = await client
      .from("assessment_questions")
      .select("id,prompt,options,correct,question_group,explanation")
      .order("position")
      .order("id")
      .range(offset, offset + 199);
    if (error) throw new Error("Questions could not load. Please try again.");
    if (!data.length) break;
    for (const row of data) {
      const parsed = questionSchema.parse({ ...row, group: row.question_group });
      output.push({ ...parsed, id: row.id });
    }
    offset += data.length;
  }
  return output;
});
export const editorAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error) throw new Error("Editor access could not be checked.");
    return data === true;
  });
export const saveQuestion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(questionSchema)
  .handler(async ({ data, context }) => {
    const { data: allowed } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!allowed) throw new Error("Only an authorised editor can change questions.");
    const row = {
      prompt: data.prompt,
      options: data.options,
      correct: data.correct,
      question_group: data.group,
      explanation: data.explanation,
    };
    const result = data.id
      ? await context.supabase.from("assessment_questions").update(row).eq("id", data.id)
      : await context.supabase.from("assessment_questions").insert(row);
    if (result.error) throw new Error("The question could not be saved. Please try again.");
    return { ok: true };
  });
export const removeQuestion = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data, context }) => {
    const { data: allowed } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!allowed) throw new Error("Only an authorised editor can remove questions.");
    const { error } = await context.supabase
      .from("assessment_questions")
      .delete()
      .eq("id", data.id);
    if (error) throw new Error("The question could not be removed.");
    return { ok: true };
  });
