import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const Dashboard = () => {
  // Mock data - em produção vem da API
  const [dashboardData] = useState({
    totalBorrowed: 1250000,
    monthlyReceivable: 85000,
    defaultRate: 2.3,
    overdueDays: 45000,
  });

  // Dados de projeção para 6 meses
  const projectionData = [
    { month: 'Jan', projected: 85000, actual: 82000 },
    { month: 'Fev', projected: 78000, actual: 76500 },
    { month: 'Mar', projected: 92000, actual: null },
    { month: 'Abr', projected: 88000, actual: null },
    { month: 'Mai', projected: 79000, actual: null },
    { month: 'Jun', projected: 95000, actual: null },
  ];

  // Dados de atividades recentes
  const recentActivities = [
    { id: 1, type: 'payment', description: 'Pagamento recebido - João Silva', amount: '+ R$ 15.000', date: '05/11/2024' },
    { id: 2, type: 'reminder', description: 'Cobrança automática enviada - Maria Santos', amount: 'R$ 8.500', date: '04/11/2024' },
    { id: 3, type: 'alert', description: 'Parcela vencida - Carlos Oliveira', amount: 'R$ 5.200', date: '03/11/2024' },
    { id: 4, type: 'payment', description: 'Pagamento recebido - Ana Costa', amount: '+ R$ 12.000', date: '02/11/2024' },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">LoanPro</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
              JD
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-8 py-8">
        {/* Title Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600 mt-1">Visão geral da sua carteira de empréstimos</p>
        </div>

        {/* Metrics Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Borrowed */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-lg transition duration-300">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Total Emprestado</p>
                <h3 className="text-3xl font-bold text-gray-900">{formatCurrency(dashboardData.totalBorrowed)}</h3>
              </div>
              <div className="h-14 w-14 rounded-xl bg-blue-100 flex items-center justify-center">
                <svg className="h-8 w-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-green-600">↑ 12.5%</span>
              <span className="text-sm text-gray-500">vs mês anterior</span>
            </div>
          </div>

          {/* Monthly Receivable */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-green-300 hover:shadow-lg transition duration-300">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">A Receber (Mês)</p>
                <h3 className="text-3xl font-bold text-gray-900">{formatCurrency(dashboardData.monthlyReceivable)}</h3>
              </div>
              <div className="h-14 w-14 rounded-xl bg-green-100 flex items-center justify-center">
                <svg className="h-8 w-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                </svg>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-blue-600">12 contratos</span>
              <span className="text-sm text-gray-500">com vencimento</span>
            </div>
          </div>

          {/* Default Rate */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-orange-300 hover:shadow-lg transition duration-300">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Taxa de Inadimplência</p>
                <h3 className="text-3xl font-bold text-gray-900">{dashboardData.defaultRate.toFixed(1)}%</h3>
              </div>
              <div className="h-14 w-14 rounded-xl bg-orange-100 flex items-center justify-center">
                <svg className="h-8 w-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M13.477 14.89A6 6 0 15.047 6.75 6 6 0 0113.477 14.89z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-red-600">3 contratos</span>
              <span className="text-sm text-gray-500">em atraso</span>
            </div>
          </div>

          {/* Overdue Amount */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-red-300 hover:shadow-lg transition duration-300">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">Valor em Atraso</p>
                <h3 className="text-3xl font-bold text-gray-900">{formatCurrency(dashboardData.overdueDays)}</h3>
              </div>
              <div className="h-14 w-14 rounded-xl bg-red-100 flex items-center justify-center">
                <svg className="h-8 w-8 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-700">+15 dias</span>
              <span className="text-sm text-gray-500">em média</span>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* 6-Month Projection Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-1">Projeção de Recebimentos (6 Meses)</h3>
              <p className="text-sm text-gray-600">Comparativo entre valores projetados e recebidos</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={projectionData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={{ stroke: '#d1d5db' }}
                />
                <YAxis 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={{ stroke: '#d1d5db' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '20px' }}
                  formatter={(value) => value === 'projected' ? 'Projetado' : 'Recebido'}
                />
                <Bar dataKey="projected" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Projetado" />
                <Bar dataKey="actual" fill="#10b981" radius={[8, 8, 0, 0]} name="Recebido" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Ações Rápidas</h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-lg transition transform hover:scale-105">
                + Novo Empréstimo
              </button>
              <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 font-semibold rounded-xl hover:bg-gray-200 transition">
                Registrar Pagamento
              </button>
              <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 font-semibold rounded-xl hover:bg-gray-200 transition">
                Enviar Cobrança
              </button>
              <button className="w-full px-4 py-3 bg-gray-100 text-gray-900 font-semibold rounded-xl hover:bg-gray-200 transition">
                Relatórios
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">Atividades Recentes</h3>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={activity.id} className={`flex items-center justify-between py-4 ${index !== recentActivities.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <div className="flex items-center gap-4 flex-1">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    activity.type === 'payment' ? 'bg-green-100' :
                    activity.type === 'alert' ? 'bg-red-100' :
                    'bg-blue-100'
                  }`}>
                    <svg className={`h-6 w-6 ${
                      activity.type === 'payment' ? 'text-green-600' :
                      activity.type === 'alert' ? 'text-red-600' :
                      'text-blue-600'
                    }`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1V3a1 1 0 011-1h5a1 1 0 011 1v1h1V3a1 1 0 011 1v1h1a2 2 0 012 2v2a1 1 0 01-2 0V6H4v9a2 2 0 002 2h5a1 1 0 110 2H7a4 4 0 01-4-4V5a2 2 0 012-2h1V3a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.description}</p>
                    <p className="text-sm text-gray-500">{activity.date}</p>
                  </div>
                </div>
                <div className={`text-right font-semibold ${
                  activity.type === 'payment' ? 'text-green-600' :
                  activity.type === 'alert' ? 'text-red-600' :
                  'text-blue-600'
                }`}>
                  {activity.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
