import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Helper to escape backticks or handle multiline strings cleanly if needed.
// Since we are using backticks for strings, we just paste the content directly.

const PROMPTS = [
  {
    key: 'PROMPT_1',
    name: 'Especificação Padrão',
    body: `## PROMPT 1
## Especificação: {{appName}}

**Escopo:** Aplicação web para {{nicheLabel}}
**Tipo:** {{appTypeLabel}}
**Target:** {{targetAudience}}
**Tema:** {{colorSchemeLabel}}

---

### Features Core
{{featuresBulletList}}

---

### Requisitos Técnicos

**Frontend:**
- Framework: React ou Next.js
- Responsivo (mobile-first)
- Design system {{colorSchemeLabel}}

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

Criar implementação completa seguindo esta especificação.`
  },
  {
    key: 'PROMPT_2',
    name: 'Estilo Narrativo',
    body: `## PROMPT 2
Preciso de um aplicativo web completo voltado para {{nicheLabel}}.

O projeto se chama "{{appName}}" e é do tipo {{appTypeLabel}}, direcionado para {{targetAudience}}. A identidade visual deve seguir um esquema {{colorSchemeLabel}}.

As principais funcionalidades que o sistema deve ter são:
{{featuresBulletList}}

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

Desenvolva a aplicação completa com todas as páginas e componentes necessários.`
  },
  {
    key: 'PROMPT_3',
    name: 'Moderno e Detalhado',
    body: `## PROMPT 3
Desenvolva uma aplicação web moderna para o segmento de {{nicheLabel}}.

📋 DETALHES DO PROJETO:
• Nome: {{appName}}
• Categoria: {{appTypeLabel}}
• Audiência: {{targetAudience}}
• Segmento: {{nicheLabel}}
• Paleta visual: {{colorSchemeLabel}}

⚡ FUNCIONALIDADES REQUERIDAS:
{{featuresBulletList}}

🛠 STACK TÉCNICA:
- Interface moderna e responsiva usando React ou Next.js
- API backend robusta (REST ou GraphQL)
- Banco de dados relacional (PostgreSQL/MySQL)
- Sistema de autenticação seguro
- Painel administrativo completo
- Estilo visual {{colorSchemeLabel}} com design profissional

📱 TELAS DO SISTEMA:
• Página inicial (landing page)
• Login e registro de usuários
• Dashboard principal
• Gerenciamento de pedidos
• Configurações da conta
• Perfil do usuário

🗄 MODELAGEM DE DADOS:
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

Implemente o projeto completo com todas as funcionalidades descritas.`
  },
  {
    key: 'PROMPT_ALL',
    name: 'Completo (All Options)',
    body: `## PROMPT ALL OPTIONS 1
## Especificação: {{appName}}

**Escopo:** Aplicação web para {{nicheLabel}}
**Tipo:** {{appTypeLabel}}
**Target:** {{targetAudience}}
**Tema:** {{colorSchemeLabel}}

---

### Features Core
{{featuresBulletList}}

---

### Requisitos Técnicos

**Frontend:**
- Framework: React ou Next.js
- Responsivo (mobile-first)
- Design system {{colorSchemeLabel}}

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

Criar implementação completa seguindo esta especificação.`
  }
]

async function main() {
  console.log('Seeding Prompt Templates...')
  for (const p of PROMPTS) {
    await prisma.promptTemplate.upsert({
      where: { key: p.key },
      update: {
        name: p.name,
        body: p.body
      },
      create: p
    })
    console.log(`- Upserted ${p.key}`)
  }
  console.log('Done.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
