namespace DeepdiveClicker.Tests;

using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services;
using System.Text;
public abstract class TestClassBase
{
    protected TestingContext context;
    protected AuthenticatorService authenticatorService;
    protected TokenProviderService tokenService;

    protected virtual void InitServices()
    {
        context = new();
        authenticatorService = new(context);
        tokenService = new(new JwtSettings(Encoding.UTF8.GetBytes("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"), "DeepDiveClicker", "Gamer", 1440));
        try
        {
            this.context.Users.AddRange(
                    new() { Name = "a", Password = this.authenticatorService.Encrypt("passwort1"), Score = 500, Email = "abc" },
                    new() { Name = "b", Password = this.authenticatorService.Encrypt("passwort2"), Score = 3 },
                    new() { Name = "c", Password = this.authenticatorService.Encrypt("passwort3"), Score = 500 },
                    new() { Name = "d", Password = this.authenticatorService.Encrypt("passwort4"), Score = 500 }
                    );
            this.context.SaveChanges();

            this.context.Fishs.AddRange(new(), new(), new());
        }
        catch { }

        try
        {
            Item i1 = new() { Name = "a", Price = 5 };
            Item i2 = new() { Name = "b", Price = 10, UnlockRequirement = i1 };
            Item i3 = new() { Name = "c", Price = 15, UnlockRequirement = i2 };
            Item i4 = new() { Name = "d", Price = 20 };

            this.context.Items.AddRange(i1, i2, i3, i4);
            this.context.SaveChanges();
        }
        catch { }
    }

    internal static string GenerateRandomString(int lenght)
    {
        Random random = new();
        const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        return new([.. Enumerable.Repeat(chars, lenght).Select(s => s[random.Next(s.Length)])]);
    }
}
