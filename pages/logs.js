import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import AuthGuard from '../components/AuthGuard';
import styles from '../styles/Logs.module.css';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export default function Logs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'success', 'error'

  useEffect(() => {
    fetchLogs();
    fetchStats();
  }, [filter]);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      setError('');
      
      const params = new URLSearchParams();
      if (filter !== 'all') {
        params.append('status', filter);
      }
      params.append('limit', '100');
      params.append('orderBy', 'created_at');
      params.append('order', 'desc');
      
      const response = await axios.get(`${API_URL}/api/logs?${params.toString()}`);
      
      if (response.data.success) {
        setLogs(response.data.data || []);
      } else {
        setError(response.data.error || 'Erro ao carregar logs');
        setLogs([]);
      }
    } catch (err) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.message.includes('Network Error') || err.code === 'ECONNREFUSED') {
        setError('Não foi possível conectar ao servidor. Verifique se o backend está rodando.');
      } else {
        setError('Erro ao carregar logs. Verifique se o Supabase está configurado.');
      }
      console.error('Erro ao buscar logs:', err);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/logs/stats`);
      if (response.data.success) {
        // Atualizar estatísticas se necessário
        return response.data.stats;
      }
    } catch (err) {
      console.error('Erro ao buscar estatísticas:', err);
    }
    return null;
  };

  const filteredLogs = logs.filter(log => {
    if (filter === 'all') return true;
    return log.status === filter;
  });

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <AuthGuard>
      <div className={styles.container}>
        <Sidebar />
        <main className={styles.main}>
        <h1 className={styles.title}>📊 Logs de Execução</h1>
        
        <div className={styles.filters}>
          <button
            className={`${styles.filterButton} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >
            Todos
          </button>
          <button
            className={`${styles.filterButton} ${filter === 'success' ? styles.active : ''}`}
            onClick={() => setFilter('success')}
          >
            ✅ Sucesso
          </button>
          <button
            className={`${styles.filterButton} ${filter === 'error' ? styles.active : ''}`}
            onClick={() => setFilter('error')}
          >
            ❌ Erros
          </button>
        </div>

        {loading ? (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Carregando logs...</p>
          </div>
        ) : error ? (
          <div className={styles.errorBox}>
            <h3>ℹ️ Informação</h3>
            <p>{error}</p>
            <div className={styles.infoBox}>
              <h4>Como visualizar os logs:</h4>
              <ol>
                <li>Acesse seu projeto no Supabase</li>
                <li>Vá em <strong>Table Editor</strong></li>
                <li>Selecione a tabela <strong>processing_logs</strong></li>
                <li>Você verá todos os logs de processamento com:
                  <ul>
                    <li>Nome do arquivo processado</li>
                    <li>Status (sucesso ou erro)</li>
                    <li>Mensagem de erro (se houver)</li>
                    <li>Número de linhas e colunas processadas</li>
                    <li>Data e hora do processamento</li>
                  </ul>
                </li>
              </ol>
            </div>
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Nenhum log encontrado.</p>
            <p className={styles.emptySubtext}>
              Os logs aparecerão aqui após processar arquivos.
            </p>
          </div>
        ) : (
          <div className={styles.logsTable}>
            <table>
              <thead>
                <tr>
                  <th>Data/Hora</th>
                  <th>Arquivo</th>
                  <th>Status</th>
                  <th>Linhas</th>
                  <th>Colunas</th>
                  <th>Mensagem</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log, index) => (
                  <tr key={index} className={log.status === 'error' ? styles.errorRow : styles.successRow}>
                    <td>{formatDate(log.created_at)}</td>
                    <td className={styles.filename}>{log.filename}</td>
                    <td>
                      <span className={`${styles.statusBadge} ${styles[log.status]}`}>
                        {log.status === 'success' ? '✅ Sucesso' : '❌ Erro'}
                      </span>
                    </td>
                    <td>{log.rows_processed || '-'}</td>
                    <td>{log.columns_processed || '-'}</td>
                    <td className={styles.message}>{log.message || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {logs.length > 0 && (
          <div className={styles.stats}>
            <div className={styles.statCard}>
              <h3>Total de Processamentos</h3>
              <p className={styles.statNumber}>{logs.length}</p>
            </div>
            <div className={styles.statCard}>
              <h3>Sucessos</h3>
              <p className={`${styles.statNumber} ${styles.success}`}>
                {logs.filter(l => l.status === 'success').length}
              </p>
            </div>
            <div className={styles.statCard}>
              <h3>Erros</h3>
              <p className={`${styles.statNumber} ${styles.error}`}>
                {logs.filter(l => l.status === 'error').length}
              </p>
            </div>
          </div>
        )}

        <a href="/" className={styles.backButton}>
          ← Voltar para a Página Principal
        </a>
      </main>
    </div>
    </AuthGuard>
  );
}

