import React, { useState } from 'react';

const LoanManagement = () => {
  const [loans, setLoans] = useState([
    {
      id: 1,
      clientName: 'João Silva Santos',
      principal: 50000,
      currentInstallment: 5,
      totalInstallments: 12,
      status: 'active',
      startDate: '2023-11-01',
      interestRate: 2.5,
      nextPaymentDate: '2024-12-05',
      totalPaid: 20833.33,
    },
    {
      id: 2,
      clientName: 'Maria Santos Costa',
      principal: 75000,
      currentInstallment: 8,
      totalInstallments: 24,
      status: 'active',
      startDate: '2023-05-15',
      interestRate: 2.2,
      nextPaymentDate: '2024-12-01',
      totalPaid: 25000,
    },
    {
      id: 3,
      clientName: 'Carlos Oliveira Mendes',
      principal: 30000,
      currentInstallment: 3,
      totalInstallments: 6,
      status: 'defaulted',
      startDate: '2024-07-10',
      interestRate: 3.0,
      nextPaymentDate: '2024-11-10',
      totalPaid: 10000,
    },
    {
      id: 4,
      clientName: 'Ana Paula Ferreira',
      principal: 100000,
      currentInstallment: 24,
      totalInstallments: 36,
      status: 'active',
      startDate: '2022-12-20',
      interestRate: 2.0,
      nextPaymentDate: '2024-12-20',
      totalPaid: 66666.67,
    },
    {
      id: 5,
      clientName: 'Roberto Gomes Silva',
      principal: 45000,
      currentInstallment: 12,
      totalInstallments: 12,
      status: 'closed',
      startDate: '2023-01-10',
      interestRate: 2.8,
      nextPaymentDate: null,
      totalPaid: 45000,
    },
    {
      id: 6,
      clientName: 'Juliana Martins Costa',
      principal: 60000,
      currentInstallment: 1,
      totalInstallments: 18,
      status: 'active',
      startDate: '2024-10-15',
      interestRate: 2.4,
      nextPaymentDate: '2024-11-15',
      totalPaid: 3333.33,
    },
  ]);

  const [filterStatus, setFilterStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // grid ou list

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getStatusInfo = (status) => {
    const statuses = {
      active: { label: 'Ativo', bg: 'bg-green-100', text: 'text-green-700', icon: '●' },
      closed: { label: 'Encerrado', bg: 'bg-blue-100', text: 'text-blue-700', icon: '✓' },
      defaulted: { label: 'Inadimplente', bg: 'bg-red-100', text: 'text-red-700', icon: '!' },
    };
    return statuses[status] || statuses.active;
  };

  const filteredLoans = filterStatus === 'all' 
    ? loans 
    : loans.filter(loan => loan.status === filterStatus);

  const stats = {
    total: loans.length,
    active: loans.filter(l => l.status === 'active').length,
    closed: loans.filter(l => l.status === 'closed').length,
    defaulted: loans.filter(l => l.status === 'defaulted').length,
    totalLent: loans.reduce((sum, l) => sum + l.principal, 0),
    totalReceived: loans.reduce((sum, l) => sum + l.totalPaid, 0),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">LoanPro</h1>
          </div>
        </div>
      </header>

      <main className="px-8 py-8">
        {/* Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Gestão de Empréstimos</h2>
          <p className="text-gray-600 mt-1">Acompanhe todos os seus contratos e parcelas</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-sm font-medium text-gray-600 mb-2">Total de Contratos</p>
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            <p className="text-xs text-gray-500 mt-2">{stats.active} ativos</p>
          </div>
          <div className="bg-white rounded-xl border border-blue-200 p-4">
            <p className="text-sm font-medium text-blue-600 mb-2">Total Emprestado</p>
            <p className="text-2xl font-bold text-blue-900">{formatCurrency(stats.totalLent)}</p>
          </div>
          <div className="bg-white rounded-xl border border-green-200 p-4">
            <p className="text-sm font-medium text-green-600 mb-2">Total Recebido</p>
            <p className="text-2xl font-bold text-green-900">{formatCurrency(stats.totalReceived)}</p>
          </div>
          <div className="bg-white rounded-xl border border-red-200 p-4">
            <p className="text-sm font-medium text-red-600 mb-2">Inadimplentes</p>
            <p className="text-3xl font-bold text-red-900">{stats.defaulted}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filterStatus === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Todos ({stats.total})
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filterStatus === 'active'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Ativos ({stats.active})
            </button>
            <button
              onClick={() => setFilterStatus('closed')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filterStatus === 'closed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Encerrados ({stats.closed})
            </button>
            <button
              onClick={() => setFilterStatus('defaulted')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filterStatus === 'defaulted'
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              Inadimplentes ({stats.defaulted})
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition ${
                viewMode === 'grid'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
              title="Vista em Grid"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition ${
                viewMode === 'list'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
              title="Vista em Lista"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredLoans.map((loan) => {
              const statusInfo = getStatusInfo(loan.status);
              const progress = (loan.currentInstallment / loan.totalInstallments) * 100;
              const monthlyPayment = loan.principal / loan.totalInstallments;

              return (
                <div
                  key={loan.id}
                  className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{loan.clientName}</h3>
                      <p className={`text-xs font-semibold px-2 py-1 rounded-full inline-block ${statusInfo.bg} ${statusInfo.text}`}>
                        {statusInfo.label}
                      </p>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.5 1.5H9.5V1a1 1 0 00-2 0v.5H6V1a1 1 0 00-2 0v.5H2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V3a2 2 0 00-2-2h-2V1a1 1 0 00-2 0v.5zM4 7a1 1 0 100 2 1 1 0 000-2zm1 4a1 1 0 110 2 1 1 0 010-2zm3 0a1 1 0 100 2 1 1 0 000-2zm4 0a1 1 0 110 2 1 1 0 010-2z" />
                      </svg>
                    </button>
                  </div>

                  {/* Details */}
                  <div className="space-y-3 mb-4 pb-4 border-b border-gray-100">
                    <div>
                      <p className="text-xs text-gray-600 uppercase tracking-wide mb-1">Valor Principal</p>
                      <p className="text-xl font-bold text-gray-900">{formatCurrency(loan.principal)}</p>
                    </div>
                    <div className="flex gap-6">
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide mb-1">Parcela Mensal</p>
                        <p className="font-semibold text-gray-900">{formatCurrency(monthlyPayment)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide mb-1">Taxa</p>
                        <p className="font-semibold text-gray-900">{loan.interestRate}% a.m.</p>
                      </div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-700">
                        Parcela {loan.currentInstallment} de {loan.totalInstallments}
                      </p>
                      <p className="text-sm font-bold text-blue-600">{Math.round(progress)}%</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-full transition-all duration-300 rounded-full"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4">
                    <div>
                      <p className="text-xs text-gray-600">Próximo vencimento</p>
                      <p className="font-semibold text-gray-900">
                        {loan.nextPaymentDate ? formatDate(loan.nextPaymentDate) : '—'}
                      </p>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition text-sm">
                      Detalhes
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Cliente</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Principal</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Progresso</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Taxa</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Vencimento</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLoans.map((loan, idx) => {
                    const statusInfo = getStatusInfo(loan.status);
                    const progress = (loan.currentInstallment / loan.totalInstallments) * 100;

                    return (
                      <tr
                        key={loan.id}
                        className={`border-b border-gray-100 hover:bg-gray-50 transition ${
                          idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                        }`}
                      >
                        <td className="px-6 py-4">
                          <p className="font-semibold text-gray-900">{loan.clientName}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-gray-900">{formatCurrency(loan.principal)}</p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="w-32">
                            <div className="flex items-center justify-between mb-1">
                              <p className="text-xs text-gray-600">{loan.currentInstallment}/{loan.totalInstallments}</p>
                              <p className="text-xs font-bold text-blue-600">{Math.round(progress)}%</p>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-full rounded-full"
                                style={{ width: `${progress}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-700">{loan.interestRate}% a.m.</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusInfo.bg} ${statusInfo.text}`}>
                            {statusInfo.label}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-700">
                            {loan.nextPaymentDate ? formatDate(loan.nextPaymentDate) : '—'}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-100 rounded transition">
                            Detalhes
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredLoans.length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="text-gray-600 mb-2">Nenhum empréstimo encontrado</p>
            <p className="text-gray-500 text-sm">Altere os filtros ou crie um novo empréstimo</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default LoanManagement;
