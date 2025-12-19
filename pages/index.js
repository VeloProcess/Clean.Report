import { useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import AuthGuard from '../components/AuthGuard';
import styles from '../styles/Home.module.css';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Tipos de relatórios disponíveis
const REPORT_TYPES = [
  { value: 'chamadas', label: 'Chamadas' },
  { value: 'pausas', label: 'Pausas' },
  { value: 'octadesk', label: 'Octadesk' },
  { value: 'pesquisa_octa', label: 'Pesquisa Octa' }
];

export default function Home() {
  const [reportType, setReportType] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' ou 'error'
  const [stats, setStats] = useState(null);

  /**
   * Manipula seleção de arquivo
   */
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Valida extensão
      if (!selectedFile.name.toLowerCase().endsWith('.xlsx')) {
        setMessage('Apenas arquivos .xlsx são permitidos');
        setMessageType('error');
        setFile(null);
        return;
      }
      
      setFile(selectedFile);
      setMessage('');
      setMessageType('');
      setStats(null);
    }
  };

  /**
   * Processa o arquivo enviado
   */
  const handleProcess = async () => {
    if (!reportType) {
      setMessage('Por favor, selecione o tipo de relatório');
      setMessageType('error');
      return;
    }
    
    if (!file) {
      setMessage('Por favor, selecione um arquivo');
      setMessageType('error');
      return;
    }

    setLoading(true);
    setMessage('');
    setMessageType('');
    setStats(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('reportType', reportType);

      const response = await axios.post(`${API_URL}/api/upload`, formData, {
        responseType: 'blob',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          // Opcional: mostrar progresso de upload
        },
      });

      // Extrai estatísticas dos headers
      const rowsProcessed = response.headers['x-rows-processed'];
      const columnsProcessed = response.headers['x-columns-processed'];
      
      if (rowsProcessed && columnsProcessed) {
        setStats({
          rows: parseInt(rowsProcessed),
          columns: parseInt(columnsProcessed)
        });
      }

      // Cria blob e faz download automático
      const blob = new Blob([response.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Extrai nome do arquivo do header Content-Disposition
      const contentDisposition = response.headers['content-disposition'];
      let filename = 'arquivo_tratado.xlsx';
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
        if (filenameMatch) {
          filename = filenameMatch[1];
        }
      }
      
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setMessage('Arquivo processado e baixado com sucesso!');
      setMessageType('success');
      
    } catch (error) {
      let errorMessage = 'Erro ao processar arquivo';
      
      if (error.response) {
        // Tenta extrair mensagem de erro do response
        if (error.response.data instanceof Blob) {
          // Se a resposta é um blob, pode ser uma mensagem de erro
          const text = await error.response.data.text();
          try {
            const json = JSON.parse(text);
            errorMessage = json.error || errorMessage;
          } catch {
            errorMessage = errorMessage;
          }
        } else if (error.response.data?.error) {
          errorMessage = error.response.data.error;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setMessage(errorMessage);
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthGuard>
      <div className={styles.container}>
        <Sidebar />
        <main className={styles.main}>
        <h1 className={styles.title}>
          Sistema de Tratamento de Relatórios XLSX
        </h1>

        <p className={styles.description}>
          Envie uma planilha Excel bruta e receba um arquivo tratado com apenas as colunas corretas
        </p>

        {/* Cards informativos */}
        <div className={styles.infoCards}>
          <div className={styles.infoCard}>
            <div className={styles.cardIcon}>📊</div>
            <h3>4 Tipos de Relatórios</h3>
            <p>Chamadas, Pausas, Octadesk e Pesquisa Octa</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.cardIcon}>⚡</div>
            <h3>Processamento Rápido</h3>
            <p>Resultado em segundos</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.cardIcon}>✅</div>
            <h3>Filtragem Automática</h3>
            <p>Remove colunas desnecessárias automaticamente</p>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.cardIcon}>📥</div>
            <h3>Download Automático</h3>
            <p>Arquivo tratado baixado automaticamente</p>
          </div>
        </div>

        <div className={styles.uploadSection}>
          <div className={styles.selectWrapper}>
            <label htmlFor="reportType" className={styles.selectLabel}>
              Tipo de Relatório:
            </label>
            <select
              id="reportType"
              value={reportType}
              onChange={(e) => {
                setReportType(e.target.value);
                setFile(null);
                setMessage('');
                setMessageType('');
                setStats(null);
              }}
              className={styles.select}
              disabled={loading}
            >
              <option value="">Selecione o tipo de relatório</option>
              {REPORT_TYPES.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {reportType && (
            <div className={styles.fileInputWrapper}>
              <input
                type="file"
                id="fileInput"
                accept=".xlsx"
                onChange={handleFileChange}
                className={styles.fileInput}
                disabled={loading}
              />
              <label htmlFor="fileInput" className={styles.fileLabel}>
                {file ? file.name : 'Selecionar arquivo .xlsx'}
              </label>
            </div>
          )}

          {file && (
            <div className={styles.fileInfo}>
              <p>Arquivo selecionado: <strong>{file.name}</strong></p>
              <p>Tamanho: {(file.size / 1024).toFixed(2)} KB</p>
            </div>
          )}

          {reportType && file && (
            <button
              onClick={handleProcess}
              disabled={!file || loading}
              className={styles.processButton}
            >
              {loading ? 'Processando...' : 'Processar Arquivo'}
            </button>
          )}

          {loading && (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>Processando arquivo, aguarde...</p>
            </div>
          )}

          {message && (
            <div className={`${styles.message} ${styles[messageType]}`}>
              {message}
            </div>
          )}

          {stats && (
            <div className={styles.stats}>
              <h3>Estatísticas do Processamento:</h3>
              <div className={styles.statsGrid}>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Linhas processadas:</span>
                  <span className={styles.statValue}>{stats.rows}</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Colunas processadas:</span>
                  <span className={styles.statValue}>{stats.columns}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Informações adicionais */}
        <div className={styles.additionalInfo}>
          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>ℹ️ Como Funciona</h3>
            <div className={styles.stepsInfo}>
              <div className={styles.stepInfo}>
                <span className={styles.stepNumber}>1</span>
                <p>Selecione o tipo de relatório</p>
              </div>
              <div className={styles.stepInfo}>
                <span className={styles.stepNumber}>2</span>
                <p>Faça upload do arquivo Excel</p>
              </div>
              <div className={styles.stepInfo}>
                <span className={styles.stepNumber}>3</span>
                <p>O sistema processa automaticamente</p>
              </div>
              <div className={styles.stepInfo}>
                <span className={styles.stepNumber}>4</span>
                <p>Receba o arquivo tratado</p>
              </div>
            </div>
          </div>

          <div className={styles.infoSection}>
            <h3 className={styles.sectionTitle}>📋 Tipos de Relatórios</h3>
            <div className={styles.reportTypesInfo}>
              <div className={styles.reportTypeCard}>
                <strong>📞 Chamadas</strong>
                <p>14 colunas essenciais de relatórios de chamadas telefônicas</p>
              </div>
              <div className={styles.reportTypeCard}>
                <strong>⏸️ Pausas</strong>
                <p>16 colunas de relatórios de pausas dos operadores</p>
              </div>
              <div className={styles.reportTypeCard}>
                <strong>🎫 Octadesk</strong>
                <p>21 colunas de relatórios de tickets do sistema</p>
              </div>
              <div className={styles.reportTypeCard}>
                <strong>📊 Pesquisa Octa</strong>
                <p>Mantém todas as colunas do arquivo original</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    </AuthGuard>
  );
}

