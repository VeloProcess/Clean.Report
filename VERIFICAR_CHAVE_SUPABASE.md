# 🔍 Como Verificar se a Chave do Supabase Está Correta

## ❌ Erro: "invalid api key" ou "401 Unauthorized"

Se você está recebendo esse erro, siga estes passos:

### 1. Verificar se o arquivo `.env.local` existe

```powershell
cd front-end
Test-Path .env.local
```

Deve retornar `True`. Se retornar `False`, crie o arquivo.

### 2. Verificar o conteúdo do arquivo

Abra `front-end/.env.local` e verifique:

```env
NEXT_PUBLIC_SUPABASE_URL=https://aazmzlwlvrsallyjrgtk.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_aqui
```

**Importante:**
- ✅ Não deve ter espaços ao redor do `=`
- ✅ Não deve ter aspas (`"` ou `'`)
- ✅ A chave deve estar completa (é muito longa!)
- ✅ Deve começar com `NEXT_PUBLIC_`

### 3. Obter a chave correta do Supabase

1. Acesse: https://supabase.com/dashboard
2. Selecione seu projeto
3. Vá em **Settings** → **API**
4. Na seção **Project API keys**, copie a chave **anon public** (não a service_role!)

A chave deve ser algo como:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhenptemx3bHZyc2FsbHlqcmd0ayIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzM0NTY3ODkwLCJleHAiOjIwNTAxNDM4OTB9.xxxxx...
```

**Características da chave correta:**
- É muito longa (centenas de caracteres)
- Começa com `eyJ` (é um JWT)
- Está na seção **anon public**, não **service_role**

### 4. Reiniciar o servidor Next.js

**CRUCIAL:** Após criar ou editar `.env.local`, você DEVE reiniciar o servidor:

```powershell
# Pare o servidor (Ctrl+C)
# Depois reinicie:
cd front-end
npm run dev
```

O Next.js só lê variáveis de ambiente na inicialização!

### 5. Verificar no console do navegador

Abra o DevTools (F12) → Console e procure por:

```
✅ Supabase configurado: { url: '...', keyPreview: '...', keyLength: XXX }
```

Se aparecer isso, a configuração está correta.

### 6. Verificar no console do servidor

No terminal onde o Next.js está rodando, você não deve ver:
- ❌ "Variáveis do Supabase não configuradas"
- ❌ Erros relacionados a Supabase

## 🔧 Troubleshooting

### Problema: Chave parece estar correta mas ainda dá erro

**Solução:**
1. Verifique se copiou a chave completa (ela é muito longa!)
2. Verifique se não há espaços extras ou quebras de linha
3. Verifique se está usando a chave **anon public**, não **service_role**
4. Reinicie o servidor Next.js

### Problema: Variáveis não estão sendo lidas

**Solução:**
1. Certifique-se de que o arquivo está em `front-end/.env.local` (não `.env`)
2. Certifique-se de que as variáveis começam com `NEXT_PUBLIC_`
3. Reinicie o servidor Next.js completamente

### Problema: Chave funciona no backend mas não no frontend

**Solução:**
- Backend usa: `SUPABASE_KEY` (sem `NEXT_PUBLIC_`)
- Frontend usa: `NEXT_PUBLIC_SUPABASE_ANON_KEY` (com `NEXT_PUBLIC_`)
- São arquivos diferentes: `back-end/.env` e `front-end/.env.local`

## ✅ Checklist Final

- [ ] Arquivo `.env.local` existe em `front-end/`
- [ ] Chave copiada completa do Supabase Dashboard
- [ ] Chave é a **anon public**, não service_role
- [ ] Sem espaços ou aspas ao redor dos valores
- [ ] Variáveis começam com `NEXT_PUBLIC_`
- [ ] Servidor Next.js foi reiniciado após editar `.env.local`
- [ ] Console do navegador mostra "Supabase configurado"

Se todos os itens estão marcados e ainda há erro, verifique se a chave foi revogada no Supabase Dashboard.

