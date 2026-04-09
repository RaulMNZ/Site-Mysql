import React, { useState, useEffect } from 'react';
import './App.css';
import mysqlIcon from './assets/mysql-icon.png';

function App() {
  const [expandedCard, setExpandedCard] = useState(null);

  // Troca o Favicon da aba do navegador
  useEffect(() => {
    const link = document.querySelector("link[rel~='icon']");
    if (link) {
      link.href = mysqlIcon;
    }
  }, []);

  const cardData = [
    {
      id: 1,
      title: "Arquitetura e Motores",
      summary: "Explore o poder do InnoDB e o armazenamento estruturado.",
      full: "O MySQL utiliza uma arquitetura multicamadas líder de mercado. O motor InnoDB é o padrão ouro, oferecendo suporte total a transações ACID, chaves estrangeiras e recuperação automática de falhas. Ele utiliza isolamento multiversão (MVCC) e buffers de memória otimizados para garantir que operações de leitura e escrita em larga escala não gerem gargalos, suportando bilhões de linhas com integridade absoluta."
    },
    {
      id: 2,
      title: "Otimização de Performance",
      summary: "Consultas ultrarrápidas com Indexação e HeatWave.",
      full: "Para atingir latência zero, o MySQL utiliza um Otimizador de Consultas avançado que seleciona o plano de execução mais eficiente. Com o MySQL HeatWave, é possível processar cargas analíticas (OLAP) diretamente no banco de dados sem ETL, acelerando consultas em até 1000 vezes. O uso estratégico de índices B-Tree e o particionamento de tabelas garantem que a escalabilidade seja horizontal e eficiente."
    },
    {
      id: 3,
      title: "Segurança Enterprise",
      summary: "Proteção contra ameaças e conformidade global.",
      full: "A segurança é o pilar do MySQL Enterprise. Ele inclui o Transparent Data Encryption (TDE) para proteger dados em repouso e o MySQL Enterprise Firewall para barrar ataques de SQL Injection em tempo real. Com ferramentas de Auditoria e Mascaramento de Dados, sua empresa atende facilmente aos requisitos da LGPD e GDPR, garantindo que informações sensíveis nunca sejam expostas indevidamente."
    }
  ];

  return (
    <div className="mysql-portal">
      {/* HEADER SUPERIOR */}
      <nav className="header-nav">
        <div className="nav-container">
          <img src="https://www.mysql.com/common/logos/logo-mysql-170x115.png" alt="MySQL Logo" className="logo" />
          <div className="search-bar">
            <input type="text" placeholder="Buscar documentação técnica..." />
          </div>
          <div className="nav-menu">
            <span>Community</span>
            <span>Enterprise</span>
            <span>Cloud</span>
          </div>
        </div>
      </nav>

      <div className="status-bar">
        <span>Monitoramento Global: MySQL 8.4 LTS - Sistemas Operacionais Online</span>
      </div>

      <main className="portal-body">
        {/* DASHBOARD CENTRAL (REFORMULADO) */}
        <section className="central-dashboard">
          <div className="dashboard-header">
            <h2>Ecossistema Integrado de Dados</h2>
            <p>Gerenciamento unificado para desenvolvedores e administradores de sistemas.</p>
          </div>
          
          <div className="dashboard-grid">
            <div className="db-item">
              <div className="db-tag">FERRAMENTA</div>
              <h4>MySQL Workbench</h4>
              <p>Design, modelagem, geração e administração de bancos de dados em uma única interface visual de alta performance.</p>
            </div>
            <div className="db-item">
              <div className="db-tag">AVANÇADO</div>
              <h4>MySQL Shell</h4>
              <p>Interface moderna com suporte nativo a JavaScript, Python e SQL para automação de tarefas e DevOps.</p>
            </div>
            <div className="db-item">
              <div className="db-tag">NUVEM</div>
              <h4>Autopilot HeatWave</h4>
              <p>Machine Learning integrado para automação de provisionamento, carregamento de dados e execução de queries.</p>
            </div>
            <div className="db-item">
              <div className="db-tag">CONECTOR</div>
              <h4>Router & Fabric</h4>
              <p>Middleware inteligente para roteamento de tráfego e alta disponibilidade em clusters InnoDB nativos.</p>
            </div>
          </div>
        </section>

        {/* CARDS EXPANSÍVEIS (RODAPÉ) */}
        <section className="info-cards-grid">
          {cardData.map((card) => (
            <div 
              key={card.id} 
              className={`interactive-card ${expandedCard === card.id ? 'expanded' : ''}`}
            >
              <div className="card-trigger" onClick={() => setExpandedCard(expandedCard === card.id ? null : card.id)}>
                <div className="arrow-icon">▲</div>
                <h3>{card.title}</h3>
              </div>
              
              <div className="card-content-wrapper">
                <p className="summary-desc">{card.summary}</p>
                {expandedCard === card.id && (
                  <div className="detailed-info">
                    <hr />
                    <p>{card.full}</p>
                    <button className="doc-button">Acessar Documentação</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;