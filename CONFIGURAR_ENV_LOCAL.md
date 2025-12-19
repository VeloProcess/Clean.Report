# ⚡ Configuração Rápida do .env.local

## 🚀 Passo a Passo

### Opção 1: Usar o Script (Mais Fácil)

```powershell
cd front-end
.\configurar-env.ps1
```

Depois edite o arquivo `.env.local` e adicione sua chave do Supabase.

### Opção 2: Criar Manualmente

1. **Crie o arquivo** `front-end/.env.local`

2. **Cole o seguinte conteúdo:**

```env
# URL do backend
NEXT_PUBLIC_API_URL=http://localhost:3001

# Configurações do Supabase (para autenticação)
NEXT_PUBLIC_SUPABASE_URL=https://aazmzlwlvrsallyjrgtk.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon_public_aqui
```

3. **Obtenha a chave do Supabase:**
   - Acesse: https://supabase.com/dashboard
   - Vá em **Settings** → **API**
   - Copie a **anon public key** (não a service_role!)
   - Cole no lugar de `sua_chave_anon_public_aqui`

4. **Reinicie o servidor Next.js:**
   ```powershell
   npm run dev
   ```

## ✅ Verificar se Funcionou

Após configurar, você deve ver no console do navegador:
- ✅ Sem erros sobre "supabaseUrl is required"
- ✅ Página carrega normalmente

Se ainda aparecer erro, verifique:
- ✅ Arquivo está em `front-end/.env.local` (não `.env`)
- ✅ Variáveis começam com `NEXT_PUBLIC_`
- ✅ Não há espaços extras ou aspas nas variáveis
- ✅ Servidor foi reiniciado após criar/editar o arquivo

## 📖 Mais Informações

Veja `CONFIGURAR_AUTENTICACAO.md` para detalhes completos sobre autenticação.

