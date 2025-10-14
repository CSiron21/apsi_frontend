import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function loginUser (email, password) {
  const {data, error} = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    console.error('Error logging in:', error.message);
    return { user: null, error };
  }

  console.log('User logged in:', data.user);
  return { user: data.user, error: null };
}

export async function registerUser (email, password) {
    const {data, error} = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      console.error('Error registering:', error.message);
      return { user: null, error };
    }

    console.log('User registered:', data.user);
    return { user: data.user, error: null };
}