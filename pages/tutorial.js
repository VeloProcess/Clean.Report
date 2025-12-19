import Sidebar from '../components/Sidebar';
import AuthGuard from '../components/AuthGuard';
import styles from '../styles/Tutorial.module.css';

export default function Tutorial() {
  return (
    <AuthGuard>
      <div className={styles.container}>
        <Sidebar />
        <main className={styles.main}>
        <h1 className={styles.title}>📚 Tutorial - Como Usar o Sistema</h1>
        
        <div className={styles.content}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>1️⃣ O que é este sistema?</h2>
            <p className={styles.text}>
              Este sistema processa automaticamente planilhas Excel (.xlsx) que contêm muitas colunas desnecessárias, 
              filtrando e organizando apenas as colunas importantes conforme o tipo de relatório selecionado.
            </p>
            <div className={styles.highlightBox}>
              <strong>Resultado:</strong> Você recebe um arquivo Excel limpo e organizado, pronto para análise!
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>2️⃣ Tipos de Relatórios Disponíveis</h2>
            <div className={styles.cardGrid}>
              <div className={styles.card}>
                <h3>📞 Chamadas</h3>
                <p>Processa relatórios de chamadas telefônicas, mantendo apenas as colunas essenciais como:</p>
                <ul>
                  <li>Chamada, Operador, Data, Hora</li>
                  <li>Data/Hora Atendimento</li>
                  <li>Tempos (URA, Espera, Falado, Total)</li>
                  <li>Fila, Telefone Entrada</li>
                  <li>Perguntas do questionário</li>
                </ul>
              </div>

              <div className={styles.card}>
                <h3>⏸️ Pausas</h3>
                <p>Processa relatórios de pausas dos operadores, mantendo:</p>
                <ul>
                  <li>Operador, Ramal, Fila</li>
                  <li>Data e Horário Inicial/Final</li>
                  <li>Duração e Motivo da Pausa</li>
                  <li>Informações de evento e fila</li>
                </ul>
              </div>

              <div className={styles.card}>
                <h3>🎫 Octadesk (Tickets)</h3>
                <p>Processa relatórios de tickets do sistema Octadesk:</p>
                <ul>
                  <li>Número e Assunto do ticket</li>
                  <li>Datas (entrada, primeira resposta, resolução)</li>
                  <li>Tempos de atendimento</li>
                  <li>Usuário criador e responsável</li>
                  <li>Avaliações e categorias</li>
                </ul>
              </div>

              <div className={styles.card}>
                <h3>📊 Pesquisa Octa</h3>
                <p>Mantém <strong>TODAS</strong> as colunas do arquivo original sem filtrar.</p>
                <p className={styles.note}>Use quando precisar manter todas as informações do relatório.</p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>3️⃣ Passo a Passo - Como Processar um Relatório</h2>
            
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepContent}>
                <h3>Selecione o Tipo de Relatório</h3>
                <p>No dropdown, escolha o tipo de relatório que você quer processar:</p>
                <ul>
                  <li><strong>Chamadas</strong> - Para relatórios de chamadas telefônicas</li>
                  <li><strong>Pausas</strong> - Para relatórios de pausas dos operadores</li>
                  <li><strong>Octadesk</strong> - Para relatórios de tickets</li>
                  <li><strong>Pesquisa Octa</strong> - Para manter todas as colunas</li>
                </ul>
                <div className={styles.tip}>
                  💡 <strong>Dica:</strong> Escolha o tipo correto! Cada tipo tem colunas específicas que serão mantidas.
                </div>
              </div>
            </div>

            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepContent}>
                <h3>Selecione o Arquivo Excel</h3>
                <p>Após selecionar o tipo, clique em "Selecionar arquivo .xlsx" e escolha seu arquivo.</p>
                <div className={styles.requirements}>
                  <strong>Requisitos do arquivo:</strong>
                  <ul>
                    <li>✅ Formato: <code>.xlsx</code> (Excel 2007 ou superior)</li>
                    <li>✅ Tamanho máximo: 10MB</li>
                    <li>✅ Deve conter pelo menos uma planilha com dados</li>
                    <li>✅ Primeira linha deve conter os cabeçalhos das colunas</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepContent}>
                <h3>Verifique as Informações</h3>
                <p>Após selecionar o arquivo, você verá:</p>
                <ul>
                  <li>Nome do arquivo selecionado</li>
                  <li>Tamanho do arquivo</li>
                </ul>
                <div className={styles.warning}>
                  ⚠️ <strong>Atenção:</strong> Certifique-se de que o arquivo está correto antes de processar!
                </div>
              </div>
            </div>

            <div className={styles.step}>
              <div className={styles.stepNumber}>4</div>
              <div className={styles.stepContent}>
                <h3>Clique em "Processar Arquivo"</h3>
                <p>O sistema irá:</p>
                <ol>
                  <li>Validar o arquivo (tipo e tamanho)</li>
                  <li>Ler todas as colunas presentes</li>
                  <li>Filtrar apenas as colunas esperadas para o tipo selecionado</li>
                  <li>Reordenar as colunas na ordem correta</li>
                  <li>Validar colunas obrigatórias</li>
                  <li>Gerar novo arquivo Excel tratado</li>
                </ol>
                <div className={styles.tip}>
                  ⏳ <strong>Tempo de processamento:</strong> Geralmente leva alguns segundos, dependendo do tamanho do arquivo.
                </div>
              </div>
            </div>

            <div className={styles.step}>
              <div className={styles.stepNumber}>5</div>
              <div className={styles.stepContent}>
                <h3>Download Automático</h3>
                <p>Quando o processamento terminar:</p>
                <ul>
                  <li>✅ O arquivo tratado será baixado automaticamente</li>
                  <li>✅ Você verá uma mensagem de sucesso</li>
                  <li>✅ Estatísticas do processamento serão exibidas (linhas e colunas processadas)</li>
                </ul>
                <div className={styles.successBox}>
                  <strong>Nome do arquivo:</strong> O arquivo baixado terá o nome original + "_tratado_" + data/hora
                  <br />
                  <strong>Exemplo:</strong> relatorio_chamadas_tratado_2024-01-15T10-30-45.xlsx
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>4️⃣ Entendendo o Resultado</h2>
            <div className={styles.infoBox}>
              <h3>O que acontece com as colunas?</h3>
              <ul>
                <li><strong>Colunas esperadas:</strong> São mantidas e reordenadas conforme o mapeamento</li>
                <li><strong>Colunas extras:</strong> São automaticamente ignoradas (não geram erro)</li>
                <li><strong>Colunas obrigatórias ausentes:</strong> Geram erro e impedem o processamento</li>
                <li><strong>Linhas incompletas:</strong> São tratadas (células faltantes preenchidas com vazio)</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>5️⃣ Solução de Problemas</h2>
            
            <div className={styles.problem}>
              <h3>❌ Erro: "Colunas obrigatórias ausentes"</h3>
              <p><strong>Solução:</strong> Verifique se o arquivo contém todas as colunas obrigatórias para o tipo selecionado. 
              O nome das colunas deve corresponder exatamente (case-insensitive).</p>
            </div>

            <div className={styles.problem}>
              <h3>❌ Erro: "Apenas arquivos .xlsx são permitidos"</h3>
              <p><strong>Solução:</strong> Certifique-se de que o arquivo está no formato .xlsx. 
              Se estiver em .xls, abra no Excel e salve como .xlsx.</p>
            </div>

            <div className={styles.problem}>
              <h3>❌ Erro: "Arquivo muito grande"</h3>
              <p><strong>Solução:</strong> O tamanho máximo é 10MB. Divida o arquivo em partes menores ou remova dados desnecessários.</p>
            </div>

            <div className={styles.problem}>
              <h3>❌ Erro: "Arquivo Excel está vazio"</h3>
              <p><strong>Solução:</strong> Verifique se o arquivo contém dados. A primeira linha deve ter os cabeçalhos das colunas.</p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>6️⃣ Dicas Importantes</h2>
            <div className={styles.tipsList}>
              <div className={styles.tipCard}>
                <strong>📋 Prepare seu arquivo:</strong>
                <p>Certifique-se de que a primeira linha contém os cabeçalhos das colunas. Não deixe linhas em branco antes dos cabeçalhos.</p>
              </div>
              
              <div className={styles.tipCard}>
                <strong>🔍 Verifique os nomes das colunas:</strong>
                <p>Os nomes das colunas devem corresponder aos nomes esperados. O sistema é case-insensitive (não diferencia maiúsculas/minúsculas).</p>
              </div>
              
              <div className={styles.tipCard}>
                <strong>💾 Faça backup:</strong>
                <p>Sempre mantenha uma cópia do arquivo original antes de processar, caso precise consultar os dados originais.</p>
              </div>
              
              <div className={styles.tipCard}>
                <strong>📊 Verifique o resultado:</strong>
                <p>Após o download, abra o arquivo tratado e verifique se todas as colunas esperadas estão presentes e corretas.</p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>7️⃣ Exemplo Prático</h2>
            <div className={styles.example}>
              <p><strong>Cenário:</strong> Você tem um relatório de Chamadas com 50 colunas, mas precisa apenas de 14 colunas específicas.</p>
              <ol>
                <li>Selecione "Chamadas" no dropdown</li>
                <li>Faça upload do arquivo com 50 colunas</li>
                <li>Clique em "Processar Arquivo"</li>
                <li>Receba um arquivo novo com apenas as 14 colunas necessárias, organizadas na ordem correta</li>
              </ol>
              <div className={styles.resultBox}>
                <strong>Resultado:</strong> Arquivo limpo e pronto para análise, sem colunas desnecessárias!
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>✅ Pronto para Começar!</h2>
            <p className={styles.finalText}>
              Agora você já sabe como usar o sistema. Volte para a página principal e comece a processar seus relatórios!
            </p>
            <a href="/" className={styles.backButton}>
              ← Voltar para a Página Principal
            </a>
          </section>
        </div>
      </main>
    </div>
    </AuthGuard>
  );
}

