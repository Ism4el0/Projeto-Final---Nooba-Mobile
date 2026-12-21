using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Nooba.Api.Data;
using Nooba.Api.Models;

namespace Nooba.Api.Controllers;

[ApiController]
[Route("api/health")]
public class HealthController(NoobaDbContext db) : ControllerBase
{
    /// <summary>Verifica saúde da API e conectividade com o banco de dados relacional.</summary>
    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var canConnect = await db.Database.CanConnectAsync();
        return Ok(new
        {
            status = canConnect ? "ok" : "degraded",
            service = "NOOBA Mobile API (ASP.NET Core)",
            database = db.Database.ProviderName,
            connected = canConnect,
            timestamp = DateTime.UtcNow
        });
    }
}

[ApiController]
[Route("api/pacientes")]
public class PacientesController(NoobaDbContext db) : ControllerBase
{
    /// <summary>Lista pacientes cadastrados no ambiente de demonstração.</summary>
    [HttpGet]
    public async Task<IActionResult> List()
    {
        var list = await db.Pacientes
            .AsNoTracking()
            .Select(p => new { p.Id, p.Nome, p.Login, p.Email, p.ConvenioNome, p.ConvenioPlano, p.CriadoEm })
            .ToListAsync();
        return Ok(list);
    }

    /// <summary>Consulta detalhes de um paciente pelo ID.</summary>
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var p = await db.Pacientes.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
        return p is null ? NotFound(new { error = "Paciente não encontrado." }) : Ok(p);
    }

    /// <summary>Cadastra um novo paciente de teste no banco de dados.</summary>
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Paciente input)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        if (await db.Pacientes.AnyAsync(p => p.Login == input.Login))
            return Conflict(new { error = "Login já cadastrado." });

        input.Id = 0;
        input.CriadoEm = DateTime.UtcNow;
        db.Pacientes.Add(input);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = input.Id }, input);
    }
}

[ApiController]
[Route("api/laudos")]
public class LaudosController(NoobaDbContext db) : ControllerBase
{
    /// <summary>Lista laudos (PDF e DOCX) de um paciente.</summary>
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] int pacienteId = 1, [FromQuery] string? status = null)
    {
        var query = db.Laudos.AsNoTracking().Where(l => l.PacienteId == pacienteId);
        if (!string.IsNullOrWhiteSpace(status) && status != "all")
            query = query.Where(l => l.Status == status);
        var items = await query.OrderByDescending(l => l.Id).ToListAsync();
        return Ok(new { results = items });
    }

    /// <summary>Retorna o link validado de visualização (PDF ou DOCX) para um laudo pronto.</summary>
    [HttpGet("{id:int}/link")]
    public async Task<IActionResult> GetLink(int id)
    {
        var laudo = await db.Laudos.AsNoTracking().FirstOrDefaultAsync(l => l.Id == id);
        if (laudo is null) return NotFound(new { error = "Laudo não encontrado." });
        if (laudo.Status != "ready" || (!laudo.TemPdf && !laudo.PodeConsultarDocx))
            return Conflict(new { error = "Documento ainda não disponível para visualização." });

        return Ok(new
        {
            id = laudo.Id,
            formato = laudo.TemPdf ? "pdf" : "docx",
            url = laudo.UrlDocumentoDemonstracao
        });
    }
}

[ApiController]
[Route("api/agendamentos")]
public class AgendamentosController(NoobaDbContext db) : ControllerBase
{
    /// <summary>Lista agendamentos de um paciente.</summary>
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] int pacienteId = 1)
    {
        var list = await db.Agendamentos.AsNoTracking()
            .Where(a => a.PacienteId == pacienteId)
            .OrderBy(a => a.DataConsulta)
            .ThenBy(a => a.HoraConsulta)
            .ToListAsync();
        return Ok(list);
    }

    /// <summary>Registra um novo agendamento de consulta.</summary>
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Agendamento input)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        if (!await db.Pacientes.AnyAsync(p => p.Id == input.PacienteId))
            return NotFound(new { error = "Paciente não encontrado." });

        input.Id = 0;
        input.Status = "Confirmado";
        input.CriadoEm = DateTime.UtcNow;
        db.Agendamentos.Add(input);
        await db.SaveChangesAsync();
        return Created($"/api/agendamentos/{input.Id}", input);
    }

    /// <summary>Cancela um agendamento existente.</summary>
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Cancel(int id)
    {
        var item = await db.Agendamentos.FirstOrDefaultAsync(a => a.Id == id);
        if (item is null) return NotFound(new { error = "Agendamento não encontrado." });
        db.Agendamentos.Remove(item);
        await db.SaveChangesAsync();
        return NoContent();
    }
}

[ApiController]
[Route("api/nps")]
public class NpsController(NoobaDbContext db) : ControllerBase
{
    /// <summary>Lista avaliações NPS registradas e resumo agregado.</summary>
    [HttpGet]
    public async Task<IActionResult> List()
    {
        var items = await db.AvaliacoesNps.AsNoTracking()
            .OrderByDescending(n => n.RegistradoEm)
            .ToListAsync();
        var media = items.Count > 0 ? Math.Round(items.Average(x => x.Nota), 2) : 0;
        return Ok(new { total = items.Count, media, avaliacoes = items });
    }

    /// <summary>Registra uma avaliação NPS (nota de 0 a 10) no banco de dados.</summary>
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] AvaliacaoNps input)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        if (!await db.Pacientes.AnyAsync(p => p.Id == input.PacienteId))
            return NotFound(new { error = "Paciente não encontrado." });

        input.Id = 0;
        input.RegistradoEm = DateTime.UtcNow;
        db.AvaliacoesNps.Add(input);
        await db.SaveChangesAsync();
        return Created($"/api/nps/{input.Id}", input);
    }
}

[ApiController]
[Route("api/preparos")]
public class PreparosController(NoobaDbContext db) : ControllerBase
{
    /// <summary>Lista orientações de preparo para exames do NOOBA (com busca opcional).</summary>
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] string? q = null)
    {
        var query = db.PreparosExames.AsNoTracking();
        if (!string.IsNullOrWhiteSpace(q))
        {
            var term = q.Trim().ToLower();
            query = query.Where(p => p.Nome.ToLower().Contains(term) || p.Orientacoes.ToLower().Contains(term));
        }
        return Ok(await query.OrderBy(p => p.Nome).ToListAsync());
    }
}

public record LoginRequest(string Login, string? Senha);

[ApiController]
[Route("api")]
public class PortalCompatController(NoobaDbContext db) : ControllerBase
{
    private const string SessionCookie = "nooba_demo_session";

    /// <summary>Autentica paciente de demonstração cadastrado no banco (login: demo / senha: teste).</summary>
    [HttpPost("auth/login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest input)
    {
        var login = input.Login?.Trim();
        var senha = input.Senha;
        if (string.IsNullOrWhiteSpace(login) || string.IsNullOrWhiteSpace(senha))
            return BadRequest(new { error = "Informe login e senha." });

        if (!string.Equals(login, "demo", StringComparison.OrdinalIgnoreCase) || senha != "teste")
            return Unauthorized(new { error = "Credenciais inválidas." });

        var paciente = await db.Pacientes.AsNoTracking().OrderBy(p => p.Id).FirstOrDefaultAsync();
        if (paciente is null)
            return Unauthorized(new { error = "Nenhum paciente de demonstração cadastrado." });

        Response.Cookies.Append(SessionCookie, paciente.Id.ToString(), new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.None,
            Expires = DateTimeOffset.UtcNow.AddHours(4)
        });

        return Ok(new { patient = MapPatient(paciente) });
    }

    /// <summary>Retorna o paciente da sessão atual.</summary>
    [HttpGet("auth/me")]
    public async Task<IActionResult> Me()
    {
        if (!Request.Cookies.TryGetValue(SessionCookie, out var rawId) || !int.TryParse(rawId, out var id))
            return Unauthorized(new { error = "Sessão não iniciada." });

        var paciente = await db.Pacientes.AsNoTracking().FirstOrDefaultAsync(p => p.Id == id);
        if (paciente is null) return Unauthorized(new { error = "Sessão inválida." });

        return Ok(new { patient = MapPatient(paciente) });
    }

    /// <summary>Encerra a sessão de demonstração.</summary>
    [HttpPost("auth/logout")]
    public IActionResult Logout()
    {
        Response.Cookies.Delete(SessionCookie, new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.None
        });
        return NoContent();
    }

    /// <summary>Lista resultados do paciente logado no formato consumido pelo frontend PWA.</summary>
    [HttpGet("results")]
    public async Task<IActionResult> Results()
    {
        if (!Request.Cookies.TryGetValue(SessionCookie, out var rawId) || !int.TryParse(rawId, out var id))
            return Unauthorized(new { error = "Sessão não iniciada." });

        var items = await db.Laudos.AsNoTracking()
            .Where(l => l.PacienteId == id)
            .OrderByDescending(l => l.Id)
            .Select(l => new
            {
                id = l.Id,
                procedimento = l.Procedimento,
                data = l.DataExame,
                status = l.Status,
                statusDescricao = l.StatusDescricao,
                temPdf = l.TemPdf,
                podeConsultarDocx = l.PodeConsultarDocx
            })
            .ToListAsync();

        return Ok(new { results = items });
    }

    /// <summary>Retorna URL segura de demonstração para visualização de laudo pronto.</summary>
    [HttpGet("results/{id:int}/link")]
    public async Task<IActionResult> ResultLink(int id)
    {
        if (!Request.Cookies.TryGetValue(SessionCookie, out var rawId) || !int.TryParse(rawId, out var pacienteId))
            return Unauthorized(new { error = "Sessão não iniciada." });

        var laudo = await db.Laudos.AsNoTracking()
            .FirstOrDefaultAsync(l => l.Id == id && l.PacienteId == pacienteId);
        if (laudo is null) return NotFound(new { error = "Laudo não encontrado." });
        if (laudo.Status != "ready" || (!laudo.TemPdf && !laudo.PodeConsultarDocx))
            return Conflict(new { error = "Documento ainda não disponível." });

        return Ok(new { url = "https://nooba-mobile-frontend.vercel.app/laudo-demonstracao.pdf" });
    }

    /// <summary>Catálogo de especialidades de demonstração para agendamento.</summary>
    [HttpGet("scheduling/especialidades")]
    public IActionResult SchedulingSpecialties() => Ok(new
    {
        status = "active",
        specialties = new[]
        {
            new { key = "otorrino", name = "Otorrinolaringologia", status = "active" },
            new { key = "cabeca-pescoco", name = "Cabeça e Pescoço", status = "active" }
        }
    });

    /// <summary>Lista profissionais fictícios de demonstração para agendamento.</summary>
    [HttpGet("scheduling/profissionais")]
    public IActionResult SchedulingDoctors([FromQuery] string especialidade = "otorrino") => Ok(new
    {
        especialidade,
        procedimento = new { id = 1123, nome = "CONSULTA OTORRINOLARINGOLOGIA" },
        plano = new { id = 1, nome = "Plano Padrão", operadora = "Planserv" },
        profissionais = new[]
        {
            new { id = 1, nome = "Dr. Carlos Mendes (Demo)", crm = "00000" },
            new { id = 2, nome = "Dra. Ana Paula Souza (Demo)", crm = "00001" },
            new { id = 3, nome = "Dra. Mariana Costa (Demo)", crm = "00002" },
            new { id = 4, nome = "Dr. Ricardo Almeida (Demo)", crm = "00003" }
        }
    });

    /// <summary>Lista horários disponíveis fictícios para demonstração.</summary>
    [HttpGet("scheduling/disponibilidade")]
    public IActionResult SchedulingAvailability(
        [FromQuery] string especialidade = "otorrino",
        [FromQuery] string? inicio = null,
        [FromQuery] string? fim = null,
        [FromQuery] int? profissionalId = null)
    {
        var dataBase = string.IsNullOrWhiteSpace(inicio) ? DateTime.UtcNow.ToString("yyyy-MM-dd") : inicio;
        var slots = new[]
        {
            new { id_agenda = 101, data = dataBase, hora = "09:00", medicoId = 1, medicoNome = "Dr. Carlos Mendes (Demo)", localNome = "NOOBA Iguatemi", procedimentoNome = "CONSULTA OTORRINOLARINGOLOGIA" },
            new { id_agenda = 102, data = dataBase, hora = "10:30", medicoId = 2, medicoNome = "Dra. Ana Paula Souza (Demo)", localNome = "NOOBA Alphaville", procedimentoNome = "CONSULTA OTORRINOLARINGOLOGIA" },
            new { id_agenda = 103, data = dataBase, hora = "14:00", medicoId = 3, medicoNome = "Dra. Mariana Costa (Demo)", localNome = "NOOBA Litoral", procedimentoNome = "CONSULTA OTORRINOLARINGOLOGIA" },
            new { id_agenda = 104, data = dataBase, hora = "16:30", medicoId = 4, medicoNome = "Dr. Ricardo Almeida (Demo)", localNome = "NOOBA Iguatemi", procedimentoNome = "CONSULTA OTORRINOLARINGOLOGIA" }
        };
        var filtrados = profissionalId.HasValue ? slots.Where(s => s.medicoId == profissionalId.Value).ToArray() : slots;
        return Ok(new
        {
            especialidade,
            inicio = dataBase,
            fim = string.IsNullOrWhiteSpace(fim) ? dataBase : fim,
            slots = filtrados
        });
    }

    private static object MapPatient(Paciente p) => new
    {
        id = p.Id,
        id_paciente = p.Id,
        nome = p.Nome,
        email = p.Email,
        cpf = p.CpfMascarado,
        convenio = string.IsNullOrWhiteSpace(p.ConvenioNome)
            ? null
            : new { nome = p.ConvenioNome, plano = p.ConvenioPlano, carteirinha = p.Carteirinha }
    };
}

