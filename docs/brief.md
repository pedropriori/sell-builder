## Funcionalidades:
- CRUD para cadastro e login simples, sem muita autenticação.

### Opções de preenchimento do usuário:
- Nome do App (caixa de texto)
- Tipo de App (seleção única)
	- Opções:
	- Sistema de Delivery
	- Agenda de Horários
	- Cardápio Digital
	- CRM Simples
	- Sistema de Orçamentos
	- Vitrine de Serviços
	- E-commerce
	- Portal de Notícias
	- Outro (caixa de texto)

- Público-Alvo (caixa de texto)
- Nicho/Segmento (seleção única):
	- Restaurantes
	- Gelatos (Açateria/Sorveteria)
	- Clínicas de Estética
	- Academias
	- Empresas de Serviços
	- Petshop
	- Hamburguerias
	- Espetinhos
	- Clínicas Odontológicas
	- Salões de Beleza
	- Lojas de Varejo
	- Área de Advocacia
	- Outro (caixa de texto)

- Esquema de Cores:
	- Mais Escuro
	- Mais Claro
	- Focado em Azul
	- Toque de Dourado
	- Verde Natural
	- Roxo Premium

- Funcionalidades (várias seleções):
	- Cadastro de Clientes
	- Cardápio Digital
	- Sistema de Pedidos
	- Notificações por E-mail
	- Dashboard Administrativo
	- Cadastro de Produtos/Serviços
	- Agendamento Online
	- Sistema de Pagamentos
	- Notificações por Whatsapp
	- Relatórios e Análises

### Buscar Clientes
Utiliza uma API pública que consulta e busca por locais e empresas que se encaixem aos filtros do input.

- Cidade (texto, ex.: São Paulo)
- Estado (seleção)
- Tipo de Estabelecimento (os mesmos do nicho/segmento da segmento)
- Porte do Estabelecimento (filtrar por tamanho para encontrar micro empreendedores mais acessíveis): todos os portes, pequenos / micro, grande porte
- Quantos clientes para buscar: 5, 10, 15, 20

### Projetos Recentes
Salva todas as informações sobre projetos gerados, como prompts e dados de clientes

EXEMPLOS DE PROMPTS GERADOS:

## PROMPT 1
## Especificação: {appName}

**Escopo:** Aplicação web para {nicho/segmento}
**Tipo:** {tipoDeApp}
**Target:** {publicVariable}
**Tema:** {corDoApp}

---

### Features Core (lista as features selecionadas)
- Sistema de Pedidos
- Sistema de Pagamentos

---

### Requisitos Técnicos

**Frontend:**
- Framework: React ou Next.js
- Responsivo (mobile-first)
- Design system roxo premium

**Backend:**
- API: REST ou GraphQL
- Auth: Sistema completo de autenticação
- Admin: Dashboard administrativo

**Database:**
- Engine: PostgreSQL/MySQL
- Tabelas: Usuários e autenticação, Restaurantes (dados principais do negócio), Pedidos

---

### Screens
1. Página inicial (landing page)
2. Login e registro de usuários
3. Dashboard principal
4. Gerenciamento de pedidos
5. Configurações da conta
6. Perfil do usuário

---

### Standards
- [ ] Código documentado
- [ ] Form validation
- [ ] User feedback (toasts/alerts)
- [ ] Loading states
- [ ] Error handling
- [ ] Responsive design

---

Criar implementação completa seguindo esta especificação.

## PROMPT 2
Preciso de um aplicativo web completo voltado para restaurantes.

O projeto se chama "{appName}" e é do tipo sistema de delivery, direcionado para {publicvariable}. A identidade visual deve seguir um esquema verde natural.

As principais funcionalidades que o sistema deve ter são:
- Sistema de Pedidos
- Sistema de Pagamentos
- Cardápio Digital

Para a parte técnica, utilize uma stack moderna com:
→ Frontend responsivo em React/Next.js
→ Backend com API RESTful ou GraphQL  
→ Database PostgreSQL ou MySQL
→ Autenticação de usuários integrada
→ Dashboard administrativo funcional

O sistema precisa das seguintes telas:
→ Página inicial (landing page)
→ Login e registro de usuários
→ Dashboard principal
→ Gerenciamento de pedidos
→ Configurações da conta
→ Perfil do usuário

A estrutura do banco de dados deve contemplar:
→ Usuários e autenticação
→ Restaurantes (dados principais do negócio)
→ Pedidos

Requisitos de qualidade:
→ Código limpo e bem estruturado
→ Validação de dados em formulários
→ Mensagens de feedback ao usuário
→ Loading states nas operações
→ Tratamento adequado de erros
→ Design responsivo para todos os dispositivos

Desenvolva a aplicação completa com todas as páginas e componentes necessários.

## PROMPT 3
Desenvolva uma aplicação web moderna para o segmento de restaurantes.

📋 DETALHES DO PROJETO:
• Nome: {appName}
• Categoria: Sistema de Delivery
• Audiência: {publicVariable}
• Segmento: Restaurantes
• Paleta visual: Verde Natural

⚡ FUNCIONALIDADES REQUERIDAS:
- Sistema de Pedidos
- Sistema de Pagamentos
- Cardápio Digital

🛠️ STACK TÉCNICA:
- Interface moderna e responsiva usando React ou Next.js
- API backend robusta (REST ou GraphQL)
- Banco de dados relacional (PostgreSQL/MySQL)
- Sistema de autenticação seguro
- Painel administrativo completo
- Estilo visual verde natural com design profissional

📱 TELAS DO SISTEMA:
• Página inicial (landing page)
• Login e registro de usuários
• Dashboard principal
• Gerenciamento de pedidos
• Configurações da conta
• Perfil do usuário

🗄️ MODELAGEM DE DADOS:
• Usuários e autenticação
• Restaurantes (dados principais do negócio)
• Pedidos

✨ BOAS PRÁTICAS:
- Código organizado e documentado
- Validações em todos os formulários
- Feedback visual para ações do usuário
- Estados de carregamento
- Gestão de erros
- Layout mobile-first

Implemente o projeto completo com todas as funcionalidades descritas.

## PROMPT ALL OPTIONS 1
## Especificação: {appName}

**Escopo:** Aplicação web para restaurantes
**Tipo:** Sistema de Delivery
**Target:** {publicVariable}
**Tema:** Verde Natural

---

### Features Core
- Sistema de Pedidos
- Sistema de Pagamentos
- Cardápio Digital
- Cadastro de Produtos/Serviços
- Agendamento Online
- Notificações por WhatsApp
- Relatórios e Análises
- Dashboard Administrativo
- Notificações por E-mail
- Cadastro de Clientes

---

### Requisitos Técnicos

**Frontend:**
- Framework: React ou Next.js
- Responsivo (mobile-first)
- Design system verde natural

**Backend:**
- API: REST ou GraphQL
- Auth: Sistema completo de autenticação
- Admin: Dashboard administrativo

**Database:**
- Engine: PostgreSQL/MySQL
- Tabelas: Usuários e autenticação, Restaurantes (dados principais do negócio), Clientes, Produtos/Serviços, Agendamentos, Pedidos

---

### Screens
1. Página inicial (landing page)
2. Login e registro de usuários
3. Dashboard principal
4. Gerenciamento de clientes
5. Gerenciamento de produtos/serviços
6. Sistema de agendamentos
7. Gerenciamento de pedidos
8. Configurações da conta
9. Perfil do usuário

---

### Standards
- [ ] Código documentado
- [ ] Form validation
- [ ] User feedback (toasts/alerts)
- [ ] Loading states
- [ ] Error handling
- [ ] Responsive design

---

Criar implementação completa seguindo esta especificação.