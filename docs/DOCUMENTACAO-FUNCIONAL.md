# Documentação Funcional — NOOBA Mobile

## 1. Objetivo do Sistema

O **NOOBA Mobile** tem como objetivo centralizar e simplificar a jornada digital do paciente do **Núcleo de Otorrino da Bahia (NOOBA)** em dispositivos móveis e navegadores web. A solução permite consultar resultados de exames (PDF e DOCX), acompanhar agendamentos, acessar orientações de preparo para procedimentos e registrar avaliações de satisfação (NPS), com persistência em banco de dados relacional e API REST documentada.

---

## 2. Regras de Negócio

1. **Identificação única de paciente:** cada paciente possui um `Login` único no banco de dados. Tentativas de cadastro duplicado retornam `HTTP 409 Conflict`.
2. **Disponibilização controlada de laudos (PDF e DOCX):**
   - Um laudo só pode ter seu link de visualização emitido (`GET /api/laudos/{id}/link`) quando seu status for `ready` e houver documento disponível (`TemPdf = true` ou `PodeConsultarDocx = true`).
   - Laudos em processamento (`pending`) retornam `HTTP 409 Conflict` e não expõem URL de arquivo.
3. **Integridade referencial em agendamentos e NPS:**
   - Só é possível criar agendamentos (`POST /api/agendamentos`) ou registrar avaliações NPS (`POST /api/nps`) para pacientes existentes (`PacienteId` válido); caso contrário, a API retorna `HTTP 404 Not Found`.
4. **Faixa válida de avaliação NPS:**
   - A nota de recomendação deve estar obrigatoriamente entre **0 e 10** (`[Range(0, 10)]`). Valores fora do intervalo são rejeitados com `HTTP 400 Bad Request`.
5. **Privacidade e separação de ambientes:**
   - O ambiente acadêmico/demonstração utiliza dados fictícios e variáveis de ambiente (`DATABASE_URL`, `FRONTEND_URL`) para separar desenvolvimento local (SQLite) de produção em nuvem (PostgreSQL).

---

## 3. Funcionalidades Principais

| Módulo | Funcionalidade | Endpoints Associados |
| --- | --- | --- |
| **Monitoramento** | Verificação de saúde da API e conexão ativa com o banco de dados | `GET /api/health` |
| **Pacientes** | Listagem, consulta detalhada e cadastro de pacientes | `GET /api/pacientes`, `GET /api/pacientes/{id}`, `POST /api/pacientes` |
| **Laudos (PDF/DOCX)** | Consulta de resultados com filtro por status (`all`, `ready`, `pending`) e geração controlada de link | `GET /api/laudos`, `GET /api/laudos/{id}/link` |
| **Agendamentos** | Consulta, criação e cancelamento de agendamentos por unidade e especialidade | `GET /api/agendamentos`, `POST /api/agendamentos`, `DELETE /api/agendamentos/{id}` |
| **Satisfação (NPS)** | Registro de notas de 0 a 10 com comentário opcional e cálculo automático da média | `GET /api/nps`, `POST /api/nps` |
| **Preparo de Exames** | Catálogo pesquisável de orientações clínicas por exame e unidade de atendimento | `GET /api/preparos` |
