// src/lib/supabase.js
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://bgcyuhzzshqapqrpmzgm.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnY3l1aHp6c2hxYXBxcnBtemdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA2MzQ3NjAsImV4cCI6MjA3NjIxMDc2MH0.or85nczcT6CA5fjqRwSenqGlR6m9xz4nKwjZ7K2qpN0";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
