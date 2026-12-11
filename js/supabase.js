import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const SUPABASE_URL = 'https://nhymrdfcrcrmwppdqsgo.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_c2p4AtY9gWQYyJ9PGNfr5w_CuIY4zU2';
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export async function profileFor(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('user_id,full_name,role')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export function formatMoney(value) {
  const [integer, cents = '00'] = (Number(value) || 0).toFixed(2).split('.');
  return `R$${integer.padStart(2, '0')},${cents}`;
}

export function safeImageUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}
