namespace DeepDiveClicker.Server.SMTP;

using System.Net;
using System.Net.Mail;

/// <summary>
/// Extension of the standard <see cref="SmtpClient"/>.
/// </summary>
public class CustomSmtpClient : SmtpClient
{
    /// <summary>
    /// Initializes a new instance of the <see cref="CustomSmtpClient"/> class.
    /// </summary>
    /// <param name="server">The url of the smtp server.</param>
    /// <param name="port">The port of the smtp server.</param>
    /// <param name="mailAdress">The mail adress to use as sender.</param>
    /// <param name="password">The password to log in as <paramref name="mailAdress"/>.
    public CustomSmtpClient(string server, int port, string mailAdress, string password)
        : base(server, port)
    {
        Credentials = new NetworkCredential(mailAdress, password);
        MailAdress = new(mailAdress, "DeepDiveClicker Info");
        EnableSsl = true;
    }

    /// <summary>
    /// Gets or sets the mailadress used by this client.
    /// </summary>
    private MailAddress MailAdress { get; set; }

    /// <summary>
    /// Sends an email.
    /// </summary>
    /// <param name="subject">The subject of the mail.</param>
    /// <param name="body">The content of the mail.</param>
    /// <param name="to">A list containing the adresses to send the mails to as main recipients.</param>
    /// <param name="cc">A list containing the adresses to send the mails to as CC.</param>
    /// <param name="bcc">A list containing the adresses to send the mails to as BCC.</param>
    /// <returns>Whether the sending was successfull.</returns>
    public void Send(string subject, string body, List<string>? to = null, List<string>? cc = null, List<string>? bcc = null)
    {
        MailMessage message = new()
        {
            From = MailAdress,
            Body = body,
            Subject = subject,
        };
        to?.ForEach(x => message.To.Add(new(x)));
        cc?.ForEach(x => message.CC.Add(new(x)));
        bcc?.ForEach(x => message.Bcc.Add(new(x)));

        this.Send(message);
    }

    /// <summary>
    /// Sends an email.
    /// </summary>
    /// <param name="subject">The subject of the mail.</param>
    /// <param name="htmlBody">The html content of the mail.</param>
    /// <param name="to">A list containing the adresses to send the mails to as main recipients.</param>
    /// <param name="cc">A list containing the adresses to send the mails to as CC.</param>
    /// <param name="bcc">A list containing the adresses to send the mails to as BCC.</param>
    /// <returns>Whether the sending was successfull.</returns>
    public void SendHtml(string subject, string htmlBody, List<string>? to = null, List<string>? cc = null, List<string>? bcc = null)
    {
        MailMessage message = new()
        {
            From = MailAdress,
            Body = htmlBody,
            IsBodyHtml = true,
            Subject = subject,
        };
        to?.ForEach(x => message.To.Add(new(x)));
        cc?.ForEach(x => message.CC.Add(new(x)));
        bcc?.ForEach(x => message.Bcc.Add(new(x)));

        //this.Send(message);
    }
}
