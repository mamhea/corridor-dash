import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://tuamodrracfleqmxlmzy.supabase.co/";
const supabaseAnonKey = "sb_publishable_GbnLBlZAOHOjudD4SfJa0w_kiZ_xXq9";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
