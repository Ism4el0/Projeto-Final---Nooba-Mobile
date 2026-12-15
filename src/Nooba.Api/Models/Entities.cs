using System.ComponentModel.DataAnnotations;

namespace Nooba.Api.Models;

public class Paciente
{
    public int Id { get; set; }

    [Required, MaxLength(120)]
    public string Nome { get; set; } = string.Empty;

    [Required, MaxLength(60)]
    public string Login { get; set; } = string.Empty;

    [Required, MaxLength(120)]
    public string Email { get; set; } = string.Empty;

    [MaxLength(14)]
    public string? CpfMascarado { get; set; }

    [MaxLength(80)]
    public string? ConvenioNome { get; set; }

    [MaxLength(80)]
    public string? ConvenioPlano { get; set; }

    [MaxLength(40)]
    public string? Carteirinha { get; set; }

    public DateTime CriadoEm { get; set; } = DateTime.UtcNow;

    public List<ExameLaudo> Laudos { get; set; } = new();
    public List<Agendamento> Agendamentos { get; set; } = new();
    public List<AvaliacaoNps> AvaliacoesNps { get; set; } = new();
}

public class ExameLaudo
{
    public int Id { get; set; }
    public int PacienteId { get; set; }
    public Paciente? Paciente { get; set; }

    [Required, MaxLength(160)]
    public string Procedimento { get; set; } = string.Empty;

    [Required, MaxLength(30)]
    public string DataExame { get; set; } = string.Empty;

    /// <summary>ready ou pending</summary>
    [Required, MaxLength(20)]
    public string Status { get; set; } = "pending";

    [Required, MaxLength(60)]
    public string StatusDescricao { get; set; } = "Em processamento";

    public bool TemPdf { get; set; }
    public bool PodeConsultarDocx { get; set; }

    [MaxLength(300)]
    public string? UrlDocumentoDemonstracao { get; set; }
}

public class Agendamento
{
    public int Id { get; set; }
    public int PacienteId { get; set; }
    public Paciente? Paciente { get; set; }

    [Required, MaxLength(80)]
    public string Especialidade { get; set; } = "Otorrinolaringologia";

    [Required, MaxLength(80)]
    public string Unidade { get; set; } = "Iguatemi";

    [Required, MaxLength(120)]
    public string Profissional { get; set; } = string.Empty;

    [Required, MaxLength(20)]
    public string DataConsulta { get; set; } = string.Empty;

    [Required, MaxLength(10)]
    public string HoraConsulta { get; set; } = string.Empty;

    [Required, MaxLength(30)]
    public string Status { get; set; } = "Confirmado";

    public DateTime CriadoEm { get; set; } = DateTime.UtcNow;
}

public class AvaliacaoNps
{
    public int Id { get; set; }
    public int PacienteId { get; set; }
    public Paciente? Paciente { get; set; }

    [Range(0, 10)]
    public int Nota { get; set; }

    [MaxLength(80)]
    public string Unidade { get; set; } = "Iguatemi";

    [MaxLength(500)]
    public string? Comentario { get; set; }

    public DateTime RegistradoEm { get; set; } = DateTime.UtcNow;
}

public class PreparoExame
{
    public int Id { get; set; }

    [Required, MaxLength(140)]
    public string Nome { get; set; } = string.Empty;

    [Required, MaxLength(160)]
    public string Unidades { get; set; } = "Iguatemi, Alphaville, Litoral";

    [Required, MaxLength(1200)]
    public string Orientacoes { get; set; } = string.Empty;
}
