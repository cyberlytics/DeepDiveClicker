namespace DeepDiveClicker.Server.Services;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services.Interfaces;
using System.Security.Cryptography;
using System.Text;

public class AuthenticatorService(DataContext context) : IAuthenticatorService
{
    public string Encrypt(string password)
    {
        using SHA256 sha = SHA256.Create();
        StringBuilder sb = new StringBuilder();

        sha.ComputeHash(Encoding.UTF8.GetBytes(password)).ToList().ForEach(x => sb.Append(x.ToString("x2")));
        return sb.ToString();
    }

    public bool Validate(LoginContainer login)
    {
        User? user = context.Users.FirstOrDefault(x => x.Name == login.Username);
        if (user is not null)
            return user.Password == this.Encrypt(login.Password);
        else
            return false;
    }
}
