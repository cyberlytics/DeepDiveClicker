using DeepDiveClicker.Server.Classes.Containers;

namespace DeepDiveClicker.Server.Services.Interfaces;

public interface IAuthenticatorService
{
    string Encrypt(string password);

    bool Validate(LoginContainer login);
}
