// Paste your Supabase project values here (Supabase dashboard → Project Settings → API).
// The anon key is meant to be public. Security comes from the Row Level Security rules in supabase_setup.sql.
window.SUPABASE_URL = "https://pjxvrlywsgtxcmifcfyn.supabase.co";
window.SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBqeHZybHl3c2d0eGNtaWZjZnluIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5NjE2NDUsImV4cCI6MjExMjUzNzY0NX0.tl02DgsqP_ca3tbMalN9iPumXOhYqoSX3CweIx0BBew";
window.MATERIALS_BUCKET = "materials";
window.SUPABASE_CONFIGURED = !/YOUR-/.test(window.SUPABASE_URL + window.SUPABASE_ANON_KEY);

window.sb = null;
if (window.SUPABASE_CONFIGURED) {
  try {
    window.sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
  } catch (e) {
    console.error("Could not start Supabase. Check config.js and the script tag.", e);
  }
} else {
  console.warn("Notes are off until you fill in SUPABASE_URL and SUPABASE_ANON_KEY in config.js.");
}
