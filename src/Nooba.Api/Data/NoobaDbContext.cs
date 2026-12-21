using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage;
using Nooba.Api.Models;

namespace Nooba.Api.Data;

public class NoobaDbContext(DbContextOptions<NoobaDbContext> options) : DbContext(options)
{
    public DbSet<Paciente> Pacientes => Set<Paciente>();
    public DbSet<ExameLaudo> Laudos => Set<ExameLaudo>();
    public DbSet<Agendamento> Agendamentos => Set<Agendamento>();
    public DbSet<AvaliacaoNps> AvaliacoesNps => Set<AvaliacaoNps>();
    public DbSet<PreparoExame> PreparosExames => Set<PreparoExame>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Paciente>()
            .HasIndex(p => p.Login)
            .IsUnique();

        modelBuilder.Entity<ExameLaudo>()
            .HasOne(e => e.Paciente)
            .WithMany(p => p.Laudos)
            .HasForeignKey(e => e.PacienteId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Agendamento>()
            .HasOne(a => a.Paciente)
            .WithMany(p => p.Agendamentos)
            .HasForeignKey(a => a.PacienteId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<AvaliacaoNps>()
            .HasOne(n => n.Paciente)
            .WithMany(p => p.AvaliacoesNps)
            .HasForeignKey(n => n.PacienteId)
            .OnDelete(DeleteBehavior.Cascade);
    }

    public static async Task SeedAsync(NoobaDbContext db)
    {
        await db.Database.EnsureCreatedAsync();

        // Em bancos gerenciados como Supabase, schemas internos já existem e EnsureCreatedAsync
        // não cria as tabelas do modelo. Criamos explicitamente se "Pacientes" ainda não existir.
        try
        {
            await db.Pacientes.AnyAsync();
        }
        catch
        {
            var creator = db.Database.GetService<IRelationalDatabaseCreator>();
            await creator.CreateTablesAsync();
        }

        if (!await db.Pacientes.AnyAsync())
        {
            var paciente = new Paciente
            {
                Nome = "Paciente Demonstração NOOBA",
                Login = "demo.nooba",
                Email = "paciente.demo@nooba.example",
                CpfMascarado = "***.456.789-**",
                ConvenioNome = "Planserv",
                ConvenioPlano = "Plano Padrão",
                Carteirinha = "000123456789"
            };
            db.Pacientes.Add(paciente);
            await db.SaveChangesAsync();

            db.Laudos.AddRange(
                new ExameLaudo
                {
                    PacienteId = paciente.Id,
                    Procedimento = "Audiometria Tonal e Vocal",
                    DataExame = "10/12/2026",
                    Status = "ready",
                    StatusDescricao = "Disponível",
                    TemPdf = true,
                    PodeConsultarDocx = false,
                    UrlDocumentoDemonstracao = "/docs/laudo-demonstracao.pdf"
                },
                new ExameLaudo
                {
                    PacienteId = paciente.Id,
                    Procedimento = "Videolaringoscopia",
                    DataExame = "12/12/2026",
                    Status = "ready",
                    StatusDescricao = "Laudo pronto",
                    TemPdf = false,
                    PodeConsultarDocx = true,
                    UrlDocumentoDemonstracao = "/docs/laudo-demonstracao.docx"
                },
                new ExameLaudo
                {
                    PacienteId = paciente.Id,
                    Procedimento = "Polissonografia Basal",
                    DataExame = "14/12/2026",
                    Status = "pending",
                    StatusDescricao = "Em processamento",
                    TemPdf = false,
                    PodeConsultarDocx = false
                }
            );

            db.AvaliacoesNps.Add(new AvaliacaoNps
            {
                PacienteId = paciente.Id,
                Nota = 10,
                Unidade = "Iguatemi",
                Comentario = "Atendimento ágil e acolhedor."
            });
        }

        var pacienteDemo = await db.Pacientes.OrderBy(p => p.Id).FirstOrDefaultAsync();
        if (pacienteDemo is not null && await db.Agendamentos.CountAsync() < 5)
        {
            var agendasFicticias = new[]
            {
                new Agendamento
                {
                    PacienteId = pacienteDemo.Id,
                    Especialidade = "Otorrinolaringologia",
                    Unidade = "Iguatemi",
                    Profissional = "Dr. Carlos Mendes (CRM-BA 00000)",
                    DataConsulta = "2026-12-22",
                    HoraConsulta = "09:30",
                    Status = "Confirmado"
                },
                new Agendamento
                {
                    PacienteId = pacienteDemo.Id,
                    Especialidade = "Fonoaudiologia — Audiometria",
                    Unidade = "Alphaville",
                    Profissional = "Dra. Ana Paula Souza (CRFa-BA 00001)",
                    DataConsulta = "2026-12-24",
                    HoraConsulta = "10:15",
                    Status = "Agendado"
                },
                new Agendamento
                {
                    PacienteId = pacienteDemo.Id,
                    Especialidade = "Otorrinolaringologia — Retorno",
                    Unidade = "Litoral",
                    Profissional = "Dra. Mariana Costa (CRM-BA 00002)",
                    DataConsulta = "2026-12-28",
                    HoraConsulta = "14:00",
                    Status = "Confirmado"
                },
                new Agendamento
                {
                    PacienteId = pacienteDemo.Id,
                    Especialidade = "Cirurgia de Cabeça e Pescoço",
                    Unidade = "Iguatemi",
                    Profissional = "Dr. Ricardo Almeida (CRM-BA 00003)",
                    DataConsulta = "2026-12-30",
                    HoraConsulta = "16:30",
                    Status = "Agendado"
                },
                new Agendamento
                {
                    PacienteId = pacienteDemo.Id,
                    Especialidade = "Otorrinolaringologia — Exame Videolaringoscopia",
                    Unidade = "Alphaville",
                    Profissional = "Dr. Carlos Mendes (CRM-BA 00000)",
                    DataConsulta = "2026-12-12",
                    HoraConsulta = "08:45",
                    Status = "Realizado"
                }
            };

            foreach (var agenda in agendasFicticias)
            {
                var existe = await db.Agendamentos.AnyAsync(a =>
                    a.PacienteId == agenda.PacienteId &&
                    a.DataConsulta == agenda.DataConsulta &&
                    a.HoraConsulta == agenda.HoraConsulta);
                if (!existe)
                {
                    db.Agendamentos.Add(agenda);
                }
            }
        }

        if (!await db.PreparosExames.AnyAsync())
        {
            db.PreparosExames.AddRange(
                new PreparoExame
                {
                    Nome = "Audiometria Tonal e Vocal",
                    Unidades = "Iguatemi, Alphaville, Litoral",
                    Orientacoes = "Repouso acústico de 14 horas antes do exame. Chegar com 15 minutos de antecedência portando documento com foto e solicitação médica."
                },
                new PreparoExame
                {
                    Nome = "Videolaringoscopia",
                    Unidades = "Iguatemi, Alphaville",
                    Orientacoes = "Jejum leve de 2 horas antes do exame para evitar náuseas. Informar uso de medicações contínuas."
                },
                new PreparoExame
                {
                    Nome = "Vectoeletronistagmografia (VENG)",
                    Unidades = "Iguatemi",
                    Orientacoes = "Suspender cafeína e bebidas alcoólicas 24h antes. Não usar maquiagem ou creme na região dos olhos no dia do exame."
                }
            );
        }

        await db.SaveChangesAsync();
    }
}
