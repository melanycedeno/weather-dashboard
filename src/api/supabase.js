import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const getSensorData = async () => {
  const { data, error } = await supabase
    .from('datos_sensor')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Error Supabase:", error);
    return [];
  }
  return data;
};