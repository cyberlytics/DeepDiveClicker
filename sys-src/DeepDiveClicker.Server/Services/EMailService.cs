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

    /// <summary>
    /// Sneds an email.
    /// </summary>
    /// <param name="subject">The subject of the mail.</param>
    /// <param name="body">The content of the mail.</param>
    /// <param name="to">A list containing the adresses to send the mails to as main recipients.</param>
    /// <param name="cc">A list containing the adresses to send the mails to as CC.</param>
    /// <param name="bcc">A list containing the adresses to send the mails to as BCC.</param>
    /// <returns>Whether the sending was successfull.</returns>
    public void Send(string subject, string body, List<string>? to = null, List<string>? cc = null, List<string>? bcc = null)
        => client.Send(subject, body, to, cc, bcc);
}
