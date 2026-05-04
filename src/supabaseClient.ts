import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nsaovclstvcgmilevkmb.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5zYW92Y2xzdHZjZ21pbGV2a21iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2MTUzNzksImV4cCI6MjA5MTE5MTM3OX0.EbnSqhF8kdIP7DojUMEK7NyqN6u6doQs1KKdGiIil1k';
// Browser Console mein check karne ke liye
console.log("Supabase URL:", supabaseUrl);
export const supabase = createClient(supabaseUrl, supabaseAnonKey);