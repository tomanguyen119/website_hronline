using System.Net;

namespace HrOnlineWeb.Api.Certify;

/// <summary>Certificate e-mail. Signed by the assessment system (no person); says plainly that the certificate is not a degree.</summary>
public static class CertifyEmail
{
    private static string E(string? s) => WebUtility.HtmlEncode(s ?? "");

    public static (string Subject, string Html) Build(string locale, string fullName, string examTitle, int score, int total, int percent, string band, string code, string certificateUrl, string verifyUrl)
    {
        var vi = locale != "en";
        var bandText = vi ? (band == "xuat-sac" ? "Xuất sắc" : "Vững vàng") : (band == "xuat-sac" ? "Excellent" : "Proficient");
        var subject = vi ? $"Chứng nhận HROnline {code} – {examTitle}" : $"HROnline certificate {code} – {examTitle}";
        var body = vi
            ? $"""
              <p>Xin chào {E(fullName)},</p>
              <p>Bạn đã hoàn thành bài đánh giá <strong>{E(examTitle)}</strong> với kết quả <strong>{E(bandText)} · {score}/{total} câu đúng ({percent}%)</strong>.</p>
              <p>Mã chứng nhận: <strong>{E(code)}</strong></p>
              <p><a href="{E(certificateUrl)}" style="color:#2878C8;font-weight:bold">Xem và in chứng nhận</a> · <a href="{E(verifyUrl)}" style="color:#2878C8">Trang xác thực</a></p>
              <p style="color:#64748b;font-size:13px">Chứng nhận được hệ thống đánh giá trực tuyến HROnline cấp tự động khi hoàn thành bài đánh giá; không phải văn bằng, chứng chỉ thuộc hệ thống giáo dục quốc dân. Bất kỳ ai cũng có thể kiểm tra tính hợp lệ bằng mã trên tại trang xác thực.</p>
              <p style="color:#64748b;font-size:13px">Bạn nhận được e-mail này vì đã đồng ý nhận chứng nhận khi nộp bài trên website HROnline. Nếu không phải bạn, vui lòng bỏ qua e-mail.</p>
              <p>Hệ thống đánh giá HROnline</p>
              """
            : $"""
              <p>Hello {E(fullName)},</p>
              <p>You have completed the <strong>{E(examTitle)}</strong> assessment with the result <strong>{E(bandText)} · {score}/{total} correct ({percent}%)</strong>.</p>
              <p>Certificate code: <strong>{E(code)}</strong></p>
              <p><a href="{E(certificateUrl)}" style="color:#2878C8;font-weight:bold">View and print the certificate</a> · <a href="{E(verifyUrl)}" style="color:#2878C8">Verification page</a></p>
              <p style="color:#64748b;font-size:13px">This certificate is issued automatically by the HROnline online assessment system on completing the assessment; it is not a degree or qualification of the national education system. Anyone can check that it is valid with the code above on the verification page.</p>
              <p style="color:#64748b;font-size:13px">You received this e-mail because you asked for a certificate when submitting the assessment on the HROnline website. If this was not you, please ignore it.</p>
              <p>HROnline Assessment System</p>
              """;
        return (subject, Shell(vi ? "Chứng nhận hoàn thành bài đánh giá" : "Assessment completion certificate", body));
    }

    private static string Shell(string title, string body) => $"""
        <!doctype html><html><body style="margin:0;background:#E8F5FC;font-family:Inter,Arial,Helvetica,sans-serif;color:#0B2545">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;border:1px solid #D6E6F2">
        <tr><td style="padding:20px 28px;font-size:22px;font-weight:bold;letter-spacing:1px"><span style="color:#2878C8">HR</span><span style="color:#00A99D">ONLINE</span></td></tr>
        <tr><td style="height:3px;line-height:3px;font-size:0;background-color:#14BBA6">&nbsp;</td></tr>
        <tr><td style="padding:28px"><h1 style="font-size:20px;margin:0 0 16px;color:#0B2545">{E(title)}</h1>{body}</td></tr>
        <tr><td bgcolor="#0B2545" style="background-color:#0B2545;color:#CBD5E1;padding:16px 28px;font-size:12px">HROnline · Hệ thống đánh giá HROnline / HROnline Assessment System</td></tr>
        </table></td></tr></table></body></html>
        """;
}
