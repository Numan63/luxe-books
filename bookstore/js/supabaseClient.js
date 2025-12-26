import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';

// Initialize the client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Simple connection test function
export async function testConnection() {
    const { data, error } = await supabase
        .from('books')
        .select('*')
        .limit(1);

    if (error) {
        console.error('❌ Connection Failed:', error);
    } else {
        console.log('✅ Connection Successful! Data:', data);
    }
}