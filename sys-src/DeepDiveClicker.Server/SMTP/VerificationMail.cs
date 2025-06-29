namespace DeepDiveClicker.Server.SMTP;

public static class VerificationMail
{
    /// <summary>
    /// Contains the html to send as mail to a new registered user.
    /// </summary>
    public const string VerificationHtml =
    "<!DOCTYPE html>" +
   "<html lang=\"de\">" +
       "<head>" +
           "<meta charset=\"UTF-8\">" +
           "<style>" +
               " .body {{ background: linear-gradient(to bottom, #a0e7ff, #0077b6); color: #fff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; text-align: center; padding: 50px; height: 900px; overflow-x: hidden; }}" +
               " .container {{ background: rgba(0, 0, 50, 0.4); border-radius: 20px; padding: 30px; max-width: 400px; margin: auto; box-shadow: 0 0 20px rgba(0, 0, 0, 0.4); position: relative; z-index: 2; }}" +
               " h1 {{ font-size: 2em; }}" +
               " .fish-icon {{ font-size: 3em; margin-bottom: 10px; }}" +
               " button {{ background-color: #00b4d8; color: white; border: none; padding: 15px 30px; font-size: 1em; border-radius: 30px; cursor: pointer; margin-top: 20px; transition: background-color 0.3s ease; }}" +
               " button:hover {{ background-color: #0096c7; }} " +
           "</style>" +
       "</head>" +
       "<body> " +
           "<div class=\"body\">" +
               "<div class=\"container\">" +
                   "<div class=\"fish-icon\">🐠</div>" +
                   "<h1>Verifiziere deine E-Mail</h1>" +
                   "<p>Hallo {1}! Bitte bestätige deine E-Mail, um in die Tiefen des Meeres einzutauchen.</p>" +
                   "<form action=\"{0}\" method=\"POST\">" +
                       "<input type=\"hidden\" name=\"username\" value=\"{1}\">" +
                       "<input type=\"hidden\" name=\"email\" value=\"{2}\">" +
                       "<input type=\"hidden\" name=\"token\" value=\"{3}\">" +
                       "<button type=\"submit\">E-Mail bestätigen</button>" +
                   "</form>" +
               "</div>" +
           "</div>" +
       "</body>" +
   "</html>";
}
