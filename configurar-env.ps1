# Script para configurar variáveis de ambiente do frontend
Write-Host "🔧 Configurando variáveis de ambiente..." -ForegroundColor Cyan
Write-Host ""

$envFile = ".env.local"
$exampleFile = "env.local.example.txt"

# Verifica se já existe
if (Test-Path $envFile) {
    Write-Host "⚠️ Arquivo .env.local já existe!" -ForegroundColor Yellow
    $resposta = Read-Host "Deseja sobrescrever? (s/N)"
    if ($resposta -ne "s" -and $resposta -ne "S") {
        Write-Host "❌ Operação cancelada." -ForegroundColor Red
        exit
    }
}

# Cria o arquivo .env.local
$conteudo = @"
# URL do backend
NEXT_PUBLIC_API_URL=http://localhost:3001

# Configurações do Supabase (para autenticação)
# Para obter essas credenciais:
# 1. Acesse https://supabase.com/dashboard
# 2. Vá em Settings → API
# 3. Copie Project URL e anon public key
NEXT_PUBLIC_SUPABASE_URL=https://aazmzlwlvrsallyjrgtk.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon_public_aqui
"@

$conteudo | Out-File -FilePath $envFile -Encoding utf8

Write-Host "✅ Arquivo .env.local criado com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 IMPORTANTE: Edite o arquivo .env.local e adicione sua chave do Supabase:" -ForegroundColor Yellow
Write-Host "   1. Abra: front-end\.env.local" -ForegroundColor White
Write-Host "   2. Substitua 'sua_chave_anon_public_aqui' pela chave anon do Supabase" -ForegroundColor White
Write-Host "   3. Reinicie o servidor Next.js (npm run dev)" -ForegroundColor White
Write-Host ""
Write-Host "📖 Veja CONFIGURAR_AUTENTICACAO.md para mais detalhes" -ForegroundColor Cyan

