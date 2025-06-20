namespace DeepDiveClicker.Server.Services.Interfaces;

public interface IEMailService
{
    /// <summary>
    /// Sends an email.
    /// </summary>
    /// <param name="subject">The subject of the mail.</param>
    /// <param name="body">The content of the mail.</param>
    /// <param name="to">A list containing the adresses to send the mails to as main recipients.</param>
    /// <param name="cc">A list containing the adresses to send the mails to as CC.</param>
    /// <param name="bcc">A list containing the adresses to send the mails to as BCC.</param>
    /// <returns>Whether the sending was successfull.</returns>
    void Send(string subject, string body, List<string>? to = null, List<string>? cc = null, List<string>? bcc = null);

    /// <summary>
    /// Sends an email containing a html.
    /// </summary>
    /// <param name="subject">The subject of the mail.</param>
    /// <param name="bodyHtml">The content of the mail.</param>
    /// <param name="to">A list containing the adresses to send the mails to as main recipients.</param>
    /// <param name="cc">A list containing the adresses to send the mails to as CC.</param>
    /// <param name="bcc">A list containing the adresses to send the mails to as BCC.</param>
    /// <returns>Whether the sending was successfull.</returns>
    void SendHtml(string subject, string bodyHtml, List<string>? to = null, List<string>? cc = null, List<string>? bcc = null);
}
