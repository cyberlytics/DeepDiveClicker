namespace DeepDiveClicker.Server.Classes;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;

public static class EmailVerificator
{

    internal static string GenerateVerificationToken()
    {
        Random random = new();
        const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        string token = new([.. Enumerable.Repeat(chars, 20).Select(s => s[random.Next(s.Length)])]);
        return token;
    }

    internal static bool VerifyToken(EmailConfirmationContainer container, DataContext context, out string message)
    {
        User user = context.Users.FirstOrDefault(x => x.Name == container.Username);
        if (user is not null && user.EmailVerificationToken == container.Token)
        {
            user.EmailVerificationToken = null;
            context.SaveChanges();
            message = "E-Mail erfolgreich bestätigt.";
            return true;
        }
        else if (user is null)
        {
            message = "Nutzer exisitiert nicht.";
            return false;
        }
        else if (string.IsNullOrEmpty(user.EmailVerificationToken))
        {
            message = "Nutzer bereits verifiziert.";
            return false;
        }

        message = "Ungültiger Validationstoken.";
        return false;
    }
}
