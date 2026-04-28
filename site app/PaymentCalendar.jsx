import React, { useState, useMemo } from 'react';

const PaymentCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 10, 1)); // Novembro 2024
  const [selectedDay, setSelectedDay] = useState(null);

  // Mock data de pagamentos por dia
  const paymentsByDay = {
    1: [
      { id: 1, clientName: 'João Silva', amount: 5000, status: 'paid', dueDate: '2024-11-01' },
      { id: 2, clientName: 'Maria Santos', amount: 3200, status: 'paid', dueDate: '2024-11-01' },
    ],
    5: [
      { id: 3, clientName: 'Carlos Oliveira', amount: 8500, status: 'pending', dueDate: '2024-11-05' },
    ],
    8: [
      { id: 4, clientName: 'Ana Costa', amount: 6000, status: 'overdue', dueDate: '2024-11-08' },
      { id: 5, clientName: 'Pedro Martins', amount: 4500, status: 'pending', dueDate: '2024-11-08' },
    ],
    12: [
      { id: 6, clientName: 'Juliana Ferreira', amount: 7200, status: 'pending', dueDate: '2024-11-12' },
    ],
    15: [
      { id: 7, clientName: 'Roberto Santos', amount: 5800, status: 'pending', dueDate: '2024-11-15' },
      { id: 8, clientName: 'Fernanda Silva', amount: 3400, status: 'overdue', dueDate: '2024-11-15' },
      { id: 9, clientName: 'Lucas Pereira', amount: 6100, status: 'paid', dueDate: '2024-11-15' },
    ],
    20: [
      { id: 10, clientName: 'Beatriz Costa', amount: 4900, status: 'pending', dueDate: '2024-11-20' },
    ],
    25: [
      { id: 11, clientName: 'Gustavo Mendes', amount: 9200, status: 'pending', dueDate: '2024-11-25' },
      { id: 12, clientName: 'Mariana Gomes', amount: 5600, status: 'pending', dueDate: '2024-11-25' },
    ],
    30: [
      { id: 13, clientName: 'Thiago Alves', amount: 7800, status: 'pending', dueDate: '2024-11-30' },
    ],
  };

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];

  // Calcular dias do mês
  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);

  // Gerar array de dias do calendário
  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  }, [firstDay, daysInMonth]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
    }).format(value);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return { bg: 'bg-green-100', border: 'border-green-300', text: 'text-green-700', label: 'Pago' };
      case 'pending':
        return { bg: 'bg-yellow-100', border: 'border-yellow-300', text: 'text-yellow-700', label: 'Pendente' };
      case 'overdue':
        return { bg: 'bg-red-100', border: 'border-red-300', text: 'text-red-700', label: 'Atrasado' };
      default:
        return { bg: 'bg-gray-100', border: 'border-gray-300', text: 'text-gray-700', label: 'N/A' };
    }
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    setSelectedDay(null);
  };

  const selectedDayPayments = selectedDay ? paymentsByDay[selectedDay] || [] : [];
  const selectedDayTotal = selectedDayPayments.reduce((sum, p) => sum + p.amount, 0);

  // Calcular totais do mês
  const monthStats = useMemo(() => {
    let paidTotal = 0, pendingTotal = 0, overdueTotal = 0;
    Object.values(paymentsByDay).forEach(dayPayments => {
      dayPayments.forEach(payment => {
        if (payment.status === 'paid') paidTotal += payment.amount;
        else if (payment.status === 'pending') pendingTotal += payment.amount;
        else if (payment.status === 'overdue') overdueTotal += payment.amount;
      });
    });
    return { paidTotal, pendingTotal, overdueTotal };
  }, [currentDate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">LoanPro</h1>
          </div>
        </div>
      </header>

      <main className="px-8 py-8">
        {/* Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Calendário de Pagamentos</h2>
          <p className="text-gray-600 mt-1">Acompanhe as datas de vencimento de suas parcelas</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Month Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-xl border border-green-200 p-4">
                <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-2">Pago</p>
                <p className="text-2xl font-bold text-green-700">{formatCurrency(monthStats.paidTotal)}</p>
              </div>
              <div className="bg-white rounded-xl border border-yellow-200 p-4">
                <p className="text-xs font-semibold text-yellow-600 uppercase tracking-wide mb-2">Pendente</p>
                <p className="text-2xl font-bold text-yellow-700">{formatCurrency(monthStats.pendingTotal)}</p>
              </div>
              <div className="bg-white rounded-xl border border-red-200 p-4">
                <p className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-2">Atrasado</p>
                <p className="text-2xl font-bold text-red-700">{formatCurrency(monthStats.overdueTotal)}</p>
              </div>
            </div>

            {/* Calendar Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-8">
                <button
                  onClick={handlePrevMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </h3>
                </div>

                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <svg className="h-6 w-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Days of Week Header */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {daysOfWeek.map((day) => (
                  <div key={day} className="text-center py-3 font-semibold text-gray-600 text-sm uppercase">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((day, index) => {
                  const dayPayments = day ? (paymentsByDay[day] || []) : [];
                  const hasPayments = dayPayments.length > 0;
                  const isPaid = dayPayments.every(p => p.status === 'paid');
                  const isPending = dayPayments.some(p => p.status === 'pending');
                  const isOverdue = dayPayments.some(p => p.status === 'overdue');
                  
                  let dayColor = 'bg-gray-50 text-gray-400';
                  let borderColor = 'border-gray-200';
                  let indicatorColor = '';

                  if (day) {
                    if (isOverdue) {
                      dayColor = 'bg-red-50 text-red-700 font-bold';
                      borderColor = 'border-red-200';
                      indicatorColor = 'bg-red-500';
                    } else if (isPending) {
                      dayColor = 'bg-yellow-50 text-yellow-700 font-bold';
                      borderColor = 'border-yellow-200';
                      indicatorColor = 'bg-yellow-500';
                    } else if (isPaid) {
                      dayColor = 'bg-green-50 text-green-700 font-bold';
                      borderColor = 'border-green-200';
                      indicatorColor = 'bg-green-500';
                    } else {
                      dayColor = 'bg-white text-gray-900';
                      borderColor = 'border-gray-200';
                    }
                  }

                  return (
                    <div key={index} className="aspect-square">
                      <button
                        onClick={() => day && setSelectedDay(selectedDay === day ? null : day)}
                        disabled={!day}
                        className={`w-full h-full rounded-lg border-2 transition relative flex flex-col items-center justify-center ${dayColor} ${borderColor} ${
                          day ? 'hover:shadow-md cursor-pointer' : 'cursor-default'
                        } ${selectedDay === day ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
                      >
                        {day && (
                          <>
                            <span className="text-lg font-bold">{day}</span>
                            {hasPayments && (
                              <div className="flex gap-1 mt-1">
                                {dayPayments.slice(0, 2).map((p, i) => (
                                  <div
                                    key={i}
                                    className={`h-1.5 w-1.5 rounded-full ${
                                      p.status === 'paid' ? 'bg-green-600' :
                                      p.status === 'overdue' ? 'bg-red-600' :
                                      'bg-yellow-600'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-6 mt-8 pt-8 border-t border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-green-500"></div>
                  <span className="text-sm text-gray-600">Pago</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                  <span className="text-sm text-gray-600">Pendente</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-600">Atrasado</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Selected Day Details */}
          <div>
            {selectedDay ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-24">
                <div className="mb-6">
                  <button
                    onClick={() => setSelectedDay(null)}
                    className="text-gray-500 hover:text-gray-700 transition"
                  >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <h3 className="text-2xl font-bold text-gray-900 mt-2">
                    {selectedDay} de {monthNames[currentDate.getMonth()]}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedDayPayments.length} {selectedDayPayments.length === 1 ? 'parcela' : 'parcelas'}
                  </p>
                </div>

                {/* Payments List */}
                <div className="space-y-3 mb-6">
                  {selectedDayPayments.map((payment) => {
                    const status = getStatusColor(payment.status);
                    return (
                      <div key={payment.id} className={`p-4 rounded-lg border-2 ${status.bg} ${status.border}`}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{payment.clientName}</h4>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${status.text} bg-white`}>
                            {status.label}
                          </span>
                        </div>
                        <p className="text-lg font-bold text-gray-900">{formatCurrency(payment.amount)}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Total */}
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200 mb-6">
                  <p className="text-sm font-medium text-blue-600 mb-1">Total do dia</p>
                  <p className="text-2xl font-bold text-blue-900">{formatCurrency(selectedDayTotal)}</p>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <button className="w-full px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition text-sm">
                    Registrar Pagamento
                  </button>
                  <button className="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition text-sm">
                    Enviar Cobrança
                  </button>
                  <button className="w-full px-4 py-2 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition text-sm">
                    Ver Detalhes
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-24 text-center">
                <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <p className="text-gray-600 text-sm">Clique em um dia para ver as parcelas com vencimento</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PaymentCalendar;
