using System.Reflection;
using System.Text.Json;

namespace HrOnlineWeb.Api.Certify;

public sealed record BankText(string Q, string[] Options, string Explain, string Ref);
public sealed record BankQuestion(string Id, int Answer, BankText Vi, BankText En)
{
    public BankText For(string locale) => locale == "en" ? En : Vi;
}
public sealed record LocalText(string Vi, string En)
{
    public string For(string locale) => locale == "en" ? En : Vi;
}
public sealed record Bank(string Key, string Version, LocalText Title, int PassPercent, int QuestionsPerAttempt, int Minutes, BankQuestion[] Questions);

/// <summary>
/// The certification question banks (Certify/bank/*.json, built by web/scripts/knowledge/build-quizzes.mjs), embedded in the
/// assembly. They are never sent to the browser as a whole: an attempt gets 20 random questions with shuffled options and no answers.
/// </summary>
public sealed class CertifyBank
{
    private static readonly JsonSerializerOptions Json = new() { PropertyNameCaseInsensitive = true };
    public IReadOnlyDictionary<string, Bank> Exams { get; }
    /// <summary>Display order of the exams (same as the practice quizzes on the website).</summary>
    public static readonly string[] Order = ["labour-law", "insurance", "pit", "cb", "recruitment"];

    public CertifyBank()
    {
        var asm = Assembly.GetExecutingAssembly();
        var d = new Dictionary<string, Bank>();
        foreach (var name in asm.GetManifestResourceNames().Where(n => n.Contains(".Certify.bank.") && n.EndsWith(".json")))
        {
            using var s = asm.GetManifestResourceStream(name)!;
            var b = JsonSerializer.Deserialize<Bank>(s, Json) ?? throw new InvalidOperationException($"Bad bank {name}");
            if (b.Questions.Length < b.QuestionsPerAttempt) throw new InvalidOperationException($"Bank {b.Key} has fewer questions than an attempt needs");
            foreach (var q in b.Questions)
                if (q.Vi.Options.Length != 4 || q.En.Options.Length != 4 || q.Answer is < 0 or > 3) throw new InvalidOperationException($"Bad question {q.Id}");
            d[b.Key] = b;
        }
        Exams = d;
    }

    public IEnumerable<Bank> Ordered => Order.Where(Exams.ContainsKey).Select(k => Exams[k]).Concat(Exams.Values.Where(b => !Order.Contains(b.Key)));
}
