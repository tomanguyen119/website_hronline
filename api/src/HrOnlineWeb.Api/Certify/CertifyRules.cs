using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;

namespace HrOnlineWeb.Api.Certify;

public static partial class CertifyRules
{
    public const int GraceSeconds = 30;
    public const int MaxAttemptsPerEmailPerDay = 3;
    public const int MaxAttemptsPerIpPerDay = 10;
    public const string ConsentVersion = "certify-2026-12";
    public static readonly LocalText Issuer = new("Hệ thống đánh giá HROnline", "HROnline Assessment System");
    private const string Crockford = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

    /// <summary>Score bands of a certification attempt (pass ≥ 80%).</summary>
    public static string? Band(int percent) => percent >= 90 ? "xuat-sac" : percent >= 80 ? "vung-vang" : null;

    /// <summary>HRO-YYYY-XXXXXXXX with 8 random Crockford base32 characters (no I, L, O, U).</summary>
    public static string NewCode(DateTime utc)
    {
        Span<byte> b = stackalloc byte[8];
        RandomNumberGenerator.Fill(b);
        var sb = new StringBuilder($"HRO-{utc:yyyy}-");
        foreach (var x in b) sb.Append(Crockford[x & 31]);
        return sb.ToString();
    }

    [GeneratedRegex(@"^HRO(\d{4})([0-9A-HJKMNP-TV-Z]{8})$")] private static partial Regex CodeRx();

    /// <summary>Normalises a typed code: case-insensitive, spaces and dashes optional, O→0 and I/L→1 after the HRO prefix.</summary>
    public static string? NormaliseCode(string? input)
    {
        if (string.IsNullOrWhiteSpace(input) || input.Length > 40) return null;
        var s = new string(input.Where(char.IsLetterOrDigit).ToArray()).ToUpperInvariant();
        if (s.Length < 3) return null;
        var prefix = s[..3].Replace('0', 'O');
        var rest = s[3..].Replace('O', '0').Replace('I', '1').Replace('L', '1');
        var m = CodeRx().Match(prefix + rest);
        return m.Success ? $"HRO-{m.Groups[1].Value}-{m.Groups[2].Value}" : null;
    }

    public static string VerifyPath(string code, string locale) => (locale == "en" ? "/en/verify-certificate?ma=" : "/xac-thuc-chung-nhan?ma=") + code;
    public static string CertificatePath(string code, string locale) => (locale == "en" ? "/en/certificate?ma=" : "/chung-nhan?ma=") + code;

    public static string TokenHash(string token) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(token))).ToLowerInvariant();
    public static string NewToken() => Convert.ToBase64String(RandomNumberGenerator.GetBytes(32)).TrimEnd('=').Replace('+', '-').Replace('/', '_');

    /// <summary>Fisher–Yates with a cryptographic RNG.</summary>
    public static void Shuffle<T>(IList<T> list)
    {
        for (var i = list.Count - 1; i > 0; i--)
        {
            var j = RandomNumberGenerator.GetInt32(i + 1);
            (list[i], list[j]) = (list[j], list[i]);
        }
    }
}

/// <summary>Keyed hash of an e-mail address (attempt limits): HMAC-SHA256 with Security:EmailHashKey, falling back to Security:IpHashSalt.</summary>
public sealed class EmailHasher(IConfiguration config)
{
    private readonly byte[] _key = Encoding.UTF8.GetBytes(config["Security:EmailHashKey"] is { Length: > 0 } k ? k : config["Security:IpHashSalt"] ?? "");

    public string Hash(string email)
    {
        var data = Encoding.UTF8.GetBytes("certify:" + email.Trim().ToLowerInvariant());
        return Convert.ToHexString(_key.Length > 0 ? HMACSHA256.HashData(_key, data) : SHA256.HashData(data)).ToLowerInvariant();
    }
}
