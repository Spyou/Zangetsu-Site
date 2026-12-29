/**
 * Public Supabase auth configuration, copied verbatim from the live
 * zangetsu.online recovery script. Only public anon keys live here;
 * reset sessions are isolated and never persisted.
 */
export const authConfig = {
  cloud: {
    url: 'https://eogwzrlfoercfwcfwlmv.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvZ3d6cmxmb2VyY2Z3Y2Z3bG12Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzNjgzODIsImV4cCI6MjA5OTk0NDM4Mn0.qr-nHnB9vb7BodP55XJ9-6Rwp__eOGCS6txhLiuWVZw',
    issuer: 'https://eogwzrlfoercfwcfwlmv.supabase.co/auth/v1',
  },
  vps: {
    url: 'https://sb.zangetsu.online',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk0ODIwNzM3LCJleHAiOjIxMTAxODA3Mzd9.S8o9Tc1kJ3P2Af7rWDrjI6XghG21J7y_XINgB9iAg3w',
    issuer: 'https://sb.zangetsu.online/auth/v1',
  },
  sdkUrl: 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2',
} as const
