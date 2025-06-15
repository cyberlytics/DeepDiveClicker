namespace DeepDiveClicker.Server.Services;

using DeepDiveClicker.Server.SMTP;
using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.Services.Interfaces;

/// <summary>
/// Provides email utility.
/// </summary>
public class EMailService : IEMailService
{
    private readonly CustomSmtpClient client;

    /// <summary>
    /// Initializes a new instance of the <see cref="EMailService"/> class.
    /// </summary>
    /// <param name="loggingService">The logging service.</param>
    public EMailService()
        => client = new(
            AppSettings.SmtpServer!,
            AppSettings.SmtpPort,
            AppSettings.MailAdress!,
            AppSettings.MailPassword!);

    /// <inheritdoc/>
    public void Send(string subject, string body, List<string>? to = null, List<string>? cc = null, List<string>? bcc = null)
        => client.Send(subject, body, to, cc, bcc);

    /// <inheritdoc/>
    public void SendHtml(string subject, string bodyHtml, List<string>? to = null, List<string>? cc = null, List<string>? bcc = null)
        => client.SendHtml(subject, bodyHtml, to, cc, bcc);
}
