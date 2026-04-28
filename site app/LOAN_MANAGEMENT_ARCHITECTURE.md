# Arquitetura do Aplicativo de Gestão de Empréstimos

## 1. VISÃO GERAL DO PROJETO

### Objetivo
Desenvolver uma plataforma SaaS moderna para gestão de empréstimos, com foco em:
- Dashboard intuitivo com visualização de fluxo de caixa
- Gestão centralizada de contratos de empréstimo
- Calendário interativo de pagamentos
- Monitoramento de inadimplência
- Autenticação segura

### Stack Tecnológico Recomendado

**Frontend:**
- React 18+ com TypeScript
- Tailwind CSS para styling
- Recharts para gráficos
- React Router para navegação
- Zustand ou Context API para state management

**Backend:**
- Node.js com Express ou NestJS
- PostgreSQL para dados transacionais
- Redis para cache e sessões
- JWT para autenticação

**Infraestrutura:**
- Docker para containerização
- AWS/GCP para hospedagem
- CI/CD com GitHub Actions

---

## 2. ESTRUTURA DE PASTAS RECOMENDADA

```
loan-management-app/
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   ├── LoginScreen.jsx
│   │   │   │   ├── ForgotPassword.jsx
│   │   │   │   └── BiometricAuth.jsx
│   │   │   ├── Dashboard/
│   │   │   │   ├── DashboardLayout.jsx
│   │   │   │   ├── MetricCard.jsx
│   │   │   │   ├── CashFlowChart.jsx
│   │   │   │   └── QuickStats.jsx
│   │   │   ├── Calendar/
│   │   │   │   ├── PaymentCalendar.jsx
│   │   │   │   ├── CalendarDay.jsx
│   │   │   │   └── PaymentModal.jsx
│   │   │   ├── Loans/
│   │   │   │   ├── LoansList.jsx
│   │   │   │   ├── LoanCard.jsx
│   │   │   │   ├── LoanDetail.jsx
│   │   │   │   └── LoanForm.jsx
│   │   │   ├── Common/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── Button.jsx
│   │   │   │   └── Modal.jsx
│   │   │   └── Charts/
│   │   │       ├── BarChart.jsx
│   │   │       └── LineChart.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── CalendarPage.jsx
│   │   │   ├── LoansPage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useLoan.js
│   │   │   └── useDashboard.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── loanService.js
│   │   ├── store/
│   │   │   ├── authStore.js
│   │   │   ├── loanStore.js
│   │   │   └── uiStore.js
│   │   ├── styles/
│   │   │   ├── globals.css
│   │   │   └── tailwind.config.js
│   │   ├── utils/
│   │   │   ├── formatters.js
│   │   │   ├── validators.js
│   │   │   └── dateHelpers.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── loanController.js
│   │   │   ├── paymentController.js
│   │   │   └── dashboardController.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Loan.js
│   │   │   ├── Payment.js
│   │   │   └── LoanInstallment.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── loans.js
│   │   │   ├── payments.js
│   │   │   └── dashboard.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validators.js
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── loanService.js
│   │   │   └── paymentService.js
│   │   ├── database/
│   │   │   ├── migrations/
│   │   │   ├── seeds/
│   │   │   └── connection.js
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   ├── jwt.js
│   │   │   └── email.js
│   │   └── index.js
│   ├── .env.example
│   ├── package.json
│   └── docker-compose.yml
│
├── docs/
│   ├── API_SPEC.md
│   ├── DATABASE_SCHEMA.md
│   ├── DEPLOYMENT.md
│   └── USER_GUIDE.md
│
└── README.md
```

---

## 3. PALETA DE CORES (SaaS Financeiro)

```css
/* Cores Primárias */
--primary-blue: #185FA5      /* Azul Corporativo */
--primary-dark: #0C447C      /* Azul Escuro */
--primary-light: #E6F1FB     /* Azul Claro */

/* Cores Neutras */
--white: #FFFFFF
--gray-50: #F9FAFB
--gray-100: #F3F4F6
--gray-200: #E5E7EB
--gray-400: #9CA3AF
--gray-600: #4B5563
--gray-800: #1F2937
--gray-900: #111827

/* Status Colors */
--success-green: #10B981    /* Verde - Pago */
--warning-yellow: #F59E0B   /* Amarelo - Pendente */
--danger-red: #EF4444       /* Vermelho - Atrasado */
--info-blue: #3B82F6        /* Azul - Informativo */

/* Variações */
--success-bg: #ECFDF5
--warning-bg: #FFFBEB
--danger-bg: #FEE2E2
--info-bg: #EFF6FF
```

---

## 4. COMPONENTS PRINCIPAIS

### 4.1 Tela de Login (Auth)
**Localização:** `src/components/Auth/LoginScreen.jsx`

**Características:**
- Email e senha com validação
- Link para recuperação de senha
- Botão de login biométrico (quando disponível)
- Design responsivo e minimalista
- Indicador de força de senha
- Esquema de erro/sucesso claro

**Props esperadas:** `onSubmit`, `isLoading`, `error`

### 4.2 Dashboard Principal
**Localização:** `src/components/Dashboard/DashboardLayout.jsx`

**Componentes filhos:**
- `QuickStats.jsx` - Cards com KPIs
- `CashFlowChart.jsx` - Gráfico de projeção
- `RecentActivity.jsx` - Atividades recentes

**KPIs mostrados:**
- Total Emprestado
- Valor a Receber (mês)
- Taxa de Inadimplência
- Próximos Vencimentos

### 4.3 Calendário de Pagamentos
**Localização:** `src/components/Calendar/PaymentCalendar.jsx`

**Features:**
- Navegação mês/ano
- Cores por status (Verde=Pago, Amarelo=Pendente, Vermelho=Atrasado)
- Modal com detalhes do pagamento ao clicar
- Integração com API em tempo real

### 4.4 Gestão de Empréstimos
**Localização:** `src/components/Loans/LoansList.jsx`

**Exibição:**
- Lista ou grid de cards
- Progresso visual (ex: 5/12 parcelas)
- Nome do cliente
- Status e data de vencimento
- Filtros por status/cliente

---

## 5. MODELOS DE DADOS (Database Schema)

### User
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(20),
  document_id VARCHAR(20),
  biometric_enabled BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP
);
```

### Loan
```sql
CREATE TABLE loans (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  borrower_name VARCHAR(255) NOT NULL,
  borrower_document VARCHAR(20),
  principal_amount DECIMAL(15, 2) NOT NULL,
  annual_interest_rate DECIMAL(5, 2),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status ENUM('active', 'closed', 'defaulted') DEFAULT 'active',
  total_installments INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Installment
```sql
CREATE TABLE installments (
  id UUID PRIMARY KEY,
  loan_id UUID REFERENCES loans(id),
  installment_number INT,
  due_date DATE NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  interest DECIMAL(15, 2) DEFAULT 0,
  paid_amount DECIMAL(15, 2) DEFAULT 0,
  status ENUM('pending', 'paid', 'overdue') DEFAULT 'pending',
  paid_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Payment
```sql
CREATE TABLE payments (
  id UUID PRIMARY KEY,
  installment_id UUID REFERENCES installments(id),
  amount DECIMAL(15, 2) NOT NULL,
  payment_date TIMESTAMP NOT NULL,
  payment_method ENUM('transfer', 'card', 'cash') DEFAULT 'transfer',
  reference_number VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 6. FLUXO DE AUTENTICAÇÃO

1. **Login Screen** → Entrada de email/senha
2. **Validação** → Backend valida credenciais
3. **JWT Token** → Backend retorna token JWT
4. **Storage** → Frontend armazena em localStorage/sessionStorage
5. **Protected Routes** → Middleware verifica token a cada requisição
6. **Logout** → Remove token e redireciona para login

---

## 7. WIREFRAMES DAS TELAS

### Tela de Login
```
┌─────────────────────────────────┐
│                                 │
│     LOAN MANAGEMENT             │
│                                 │
│  ┌─────────────────────────┐   │
│  │ Email                   │   │
│  │ [___________________]   │   │
│  │                         │   │
│  │ Senha                   │   │
│  │ [___________________]   │   │
│  │                         │   │
│  │ [Esqueceu a senha?]     │   │
│  │                         │   │
│  │  [Entrar]     [👆 Bio]  │   │
│  └─────────────────────────┘   │
│                                 │
└─────────────────────────────────┘
```

### Dashboard Principal
```
┌───────────────────────────────────────────────┐
│  Dashboard              [User] [Settings]      │
├───────────────────────────────────────────────┤
│                                               │
│  Total Emprestado     Receber (Mês)  Inadim. │
│  R$ 1.250.000         R$ 85.000       2.3%   │
│                                               │
├───────────────────────────────────────────────┤
│  Projeção 6 Meses (Gráfico de Barras)        │
│  ████ ████ ███ ███ ██ ██                     │
│  Jan  Feb  Mar Apr May Jun                   │
├───────────────────────────────────────────────┤
│  Atividades Recentes                         │
│  • Pagamento recebido - João Silva (05/11)   │
│  • Cobrança automática - Maria (04/11)       │
└───────────────────────────────────────────────┘
```

---

## 8. CICLO DE DESENVOLVIMENTO

### Phase 1: Setup & Auth (2 semanas)
- Configurar projeto React + Tailwind
- Implementar autenticação (Login/Logout)
- Setup banco de dados

### Phase 2: Core Features (4 semanas)
- Dashboard com gráficos
- Gestão de empréstimos (CRUD)
- Calendário de pagamentos

### Phase 3: Refinement (2 semanas)
- Testes unitários
- Optimização de performance
- UI/UX polish

### Phase 4: Deployment (1 semana)
- Docker setup
- Deploy em produção
- Documentação final

---

## 9. CONSIDERAÇÕES DE SEGURANÇA

1. **Autenticação:** JWT com refresh tokens
2. **Senhas:** Hashear com bcrypt (custo ≥ 12)
3. **HTTPS:** Obrigatório em produção
4. **CORS:** Whitelist de domínios
5. **Rate Limiting:** Max 5 tentativas login/5min
6. **Validação:** Server-side em todas as inputs
7. **Dados Sensíveis:** Nunca expor em logs/erros
8. **Biométrico:** Usar APIs nativas (WebAuthn)

---

## 10. PERFORMANCE & OPTIMIZATION

- **Code Splitting:** Lazy loading de páginas
- **Caching:** Redis para dados estáticos
- **Images:** Usar WebP com fallback
- **Bundle:** Target < 200KB gzipped
- **API:** Implementar pagination/cursor
- **Queries:** Index em foreign keys e status

