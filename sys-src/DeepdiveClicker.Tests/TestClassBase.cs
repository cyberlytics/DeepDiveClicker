namespace DeepdiveClicker.Tests;

using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services;
using System.Text;
public abstract class TestClassBase
{
    protected readonly TestingContext context;
    protected readonly AuthenticatorService authenticatorService;
    protected readonly TokenProviderService tokenService;

    protected TestClassBase()
    {
        context = new();
        authenticatorService = new(context);
        tokenService = new(new JwtSettings(Encoding.UTF8.GetBytes("Hello World"), "DeepDiveClicker", "Gamer", 1440));
        InitDb();
    }

    private void InitDb()
    {
        try
        {
            this.context.Users.AddRange(
                    new() { Name = "a", Password = this.authenticatorService.Encrypt("passwort1"), Score = 500 },
                    new() { Name = "b", Password = this.authenticatorService.Encrypt("passwort2"), Score = 3 },
                    new() { Name = "c", Password = this.authenticatorService.Encrypt("passwort3"), Score = 500 },
                    new() { Name = "d", Password = this.authenticatorService.Encrypt("passwort4"), Score = 500 }
                    );
            this.context.SaveChanges();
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
}
