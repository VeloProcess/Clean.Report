import { createClient } from '@supabase/supabase-js';

/**
 * Cliente Supabase para o frontend
 * Usa variáveis de ambiente públicas (NEXT_PUBLIC_*)
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Validação das variáveis de ambiente
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Variáveis do Supabase não configuradas.');
  console.warn('📝 Crie o arquivo front-end/.env.local com:');
  console.warn('   NEXT_PUBLIC_SUPABASE_URL=sua_url');
  console.warn('   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave');
  console.warn('📖 Veja CONFIGURAR_AUTENTICACAO.md para mais detalhes');
} else {
  // Log de debug (apenas mostra primeiros e últimos caracteres da chave)
  const maskedKey = supabaseAnonKey.length > 20 
    ? `${supabaseAnonKey.substring(0, 10)}...${supabaseAnonKey.substring(supabaseAnonKey.length - 10)}`
    : '***';
  console.log('✅ Supabase configurado:', {
    url: supabaseUrl,
    keyPreview: maskedKey,
    keyLength: supabaseAnonKey.length
  });
}

// Cria cliente apenas se as variáveis estiverem configuradas
// Caso contrário, cria um cliente dummy que não quebra a aplicação
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : createClient('https://placeholder.supabase.co', 'placeholder-key', {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
      }
    });

