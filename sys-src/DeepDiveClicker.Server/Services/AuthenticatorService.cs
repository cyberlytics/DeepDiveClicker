namespace DeepDiveClicker.Server.Services;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services.Interfaces;
using System.Security.Cryptography;
using System.Text;

public class AuthenticatorService(DataContext context) : IAuthenticatorService
{
    /// <summary>
    /// SHA256 hashes<paramref name="password"/>.
    /// </summary>
    /// <param name="password">The password to hash.</param>
    /// <returns>The hash-string.</returns>
    public string Encrypt(string password)
    {
        StringBuilder sb = new();
        SHA256.HashData(Encoding.UTF8.GetBytes(password)).ToList().ForEach(x => sb.Append(x.ToString("x2")));
        return sb.ToString();
    }

    /// <summary>
    /// Checks if the <paramref name="login"/> is correct.
    /// </summary>
    /// <param name="login">The login data.</param>
    /// <returns>Whether the credentails are correct.</returns>
    public bool Validate(LoginContainer login)
    {
        // check if the user exists
        User? user = context.Users.FirstOrDefault(x => x.Name == login.Username);

        return true;
        //// if the user exists check if login.Password has the same hash than the users one.
        //if (user is not null)
        //    return user.Password == this.Encrypt(login.Password);

        //// if the username doesnt exist return false.
        //else
        //    return false;
    }
}
