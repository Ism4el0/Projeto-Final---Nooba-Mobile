# NOOBA Mobile — Projeto Final (Sprint 04: Implantação e Documentação)

Aplicação web/mobile do **NOOBA (Núcleo de Otorrino da Bahia)** composta por uma **API REST em ASP.NET Core (.NET 10)** com **Entity Framework Core** (PostgreSQL em produção / SQLite em desenvolvimento), documentação interativa via **Swagger** e **Frontend PWA em React + TypeScript + Vite** com o redesign UX/UI da marca.

> **Aviso de privacidade e escopo do repositório:** Este repositório público é um **esboço acadêmico / versão demonstrativa** do aplicativo, utilizando exclusivamente dados fictícios de demonstração. O aplicativo real em produção é mantido e executado em um **repositório privado separado**, pois integra-se diretamente aos endpoints e APIs internas do sistema da clínica e trata informações sensíveis (incluindo resultados de exames de pacientes atendidos), em conformidade com a LGPD e as políticas de segurança da informação da clínica. Nenhuma credencial, token ou dado real de paciente está incluído neste repositório.

---

## Ambiente de Produção (Online)

- **Frontend (Vercel):** `https://nooba-mobile-frontend.vercel.app`
- **API em produção (Render):** `https://nooba-mobile-api.onrender.com`
- **Documentação interativa (Swagger):** `https://nooba-mobile-api.onrender.com/swagger`
- **Healthcheck (API + PostgreSQL Supabase):** `https://nooba-mobile-api.onrender.com/api/health`

### Credenciais de Demonstração (Dados Fictícios)
Para testar o aplicativo web em `https://nooba-mobile-frontend.vercel.app`:
- **Login:** `demo`
- **Senha:** `teste`

---

## Tecnologias Utilizadas

### Backend (`src/Nooba.Api`)
- **C# / .NET 10** — ASP.NET Core Web API
- **Entity Framework Core 10** — ORM relacional
- **PostgreSQL (`Npgsql`)** — Banco de dados em nuvem (produção)
- **SQLite** — Banco de dados local para execução rápida sem configuração extra
- **Swashbuckle / Swagger** — Documentação e testes interativos em `/swagger`
- **Docker** — Containerização para deploy em nuvem (Render, Railway, Azure)

### Frontend (`frontend/`)
- **React 19 + TypeScript + Vite 6**
- **PWA (`vite-plugin-pwa`)**
- **Design System NOOBA** (paleta `#8B1D41`, `#6B1330`, `#F5A67F`, `#FAF7F5`, tipografia Plus Jakarta Sans / Loew)

---

## Estrutura do Projeto

```text
Projeto-Final-Nooba-Mobile/
├── Dockerfile                        # Imagem Docker da API ASP.NET Core
├── .env.example                      # Modelo de variáveis de ambiente
├── README.md                         # Documentação técnica
├── docs/
│   ├── DOCUMENTACAO-FUNCIONAL.md     # Objetivo, regras de negócio e funcionalidades
│   └── prototipo-redesign-ux-ui.html # Protótipo de referência UX/UI
├── src/
│   └── Nooba.Api/                    # API ASP.NET Core + EF Core + Swagger
│       ├── Controllers/
│       ├── Data/
│       ├── Models/
│       └── Program.cs
└── frontend/                         # Frontend PWA React + TypeScript + Vite
```

---

## Instruções de Execução Local

### Pré-requisitos
- **.NET SDK 10.0+**
- **Node.js 20+** (para o frontend)

### 1. Executar a API (ASP.NET Core + Banco de Dados)
```bash
cd src/Nooba.Api
dotnet run
```
- Por padrão em ambiente local, a API cria automaticamente o banco SQLite `nooba_mobile.db` e popula dados fictícios de demonstração.
- Acesse o Swagger em: `http://localhost:5000/swagger` (ou a porta exibida no terminal).
- Healthcheck: `GET /api/health`

### 2. Executar o Frontend
```bash
cd frontend
npm ci
npm run dev
```
- Acesse em: `http://127.0.0.1:5173/`

---

## Implantação em Produção (Nuvem)

### Variáveis de Ambiente
Configure no provedor de nuvem (ex.: **Render**, **Railway** ou **Azure App Service**):

| Variável | Descrição | Exemplo |
| --- | --- | --- |
| `DATABASE_URL` | Connection string PostgreSQL (Neon, Supabase, Render) | `postgresql://user:pass@host:5432/nooba?sslmode=require` |
| `FRONTEND_URL` | Origens permitidas no CORS (separadas por vírgula) | `https://nooba-mobile.vercel.app` |
| `ASPNETCORE_URLS` | Endereço/porta de escuta no container | `http://+:8080` |

### Deploy via Docker (Render / Railway)
1. Conecte o repositório `Ism4el0/Projeto-Final---Nooba-Mobile` na plataforma escolhida.
2. Selecione o ambiente **Docker** (o `Dockerfile` na raiz já faz build e publish da `Nooba.Api`).
3. Configure `DATABASE_URL` apontando para o banco PostgreSQL em nuvem e `FRONTEND_URL` com a URL do frontend.
4. Após o deploy, valide online acessando `https://<sua-api>/swagger` e `GET https://<sua-api>/api/health`.

---

## Endpoints da API

| Método | Endpoint | Descrição |
| --- | --- | --- |
| `GET` | `/api/health` | Status da API e conectividade com o banco de dados |
| `GET` | `/api/pacientes` | Lista pacientes cadastrados |
| `GET` | `/api/pacientes/{id}` | Consulta detalhes de um paciente por ID |
| `POST` | `/api/pacientes` | Cadastra um novo paciente |
| `GET` | `/api/laudos?pacienteId=1&status=all` | Lista laudos (PDF e DOCX) do paciente com filtro opcional |
| `GET` | `/api/laudos/{id}/link` | Retorna link validado de visualização do laudo pronto (PDF/DOCX) |
| `GET` | `/api/agendamentos?pacienteId=1` | Lista agendamentos de consulta do paciente |
| `POST` | `/api/agendamentos` | Registra um novo agendamento |
| `DELETE` | `/api/agendamentos/{id}` | Cancela um agendamento existente |
| `GET` | `/api/nps` | Lista avaliações NPS e média consolidada |
| `POST` | `/api/nps` | Registra nova avaliação NPS (nota de 0 a 10) |
| `GET` | `/api/preparos?q=termo` | Lista orientações de preparo para exames com busca textual |

---

## Documentação Funcional

Consulte [docs/DOCUMENTACAO-FUNCIONAL.md](docs/DOCUMENTACAO-FUNCIONAL.md) para o detalhamento completo de objetivo do sistema, regras de negócio e funcionalidades principais.
