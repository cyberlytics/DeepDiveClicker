namespace DeepdiveClicker.Tests.Tests;

using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Controllers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

public class AuthenticationUtilityTests : TestClassBase
{
    protected readonly AuthenticationController controller;
    public AuthenticationUtilityTests() : base() 
    { 
        this.controller = new(authenticatorService, tokenService, this.context, null); 
    }

    [Fact]
    public void Encrypt_Returns_Hashed_Value()
    {
        Dictionary<string, string> passwords = [];
        for (int i = 0; i < 10; i++)
        {
            string password = this.GenerateRandomString(i * 5);
            passwords.Add(password, this.authenticatorService.Encrypt(password));
        }

        Assert.False(passwords.Any(p => p.Value.Length != 64), "Any hash doesnt have the SHA256-typical length of 64 byte");
        Assert.False(passwords.Any(x => this.authenticatorService.Encrypt(x.Key) != x.Value), "Hash result differs while re hashing");
        Assert.False(passwords.Values.Any(x => passwords.Values.Count(y => y == x) > 1), "Hash value reoccurrs");
    }

    [Fact]
    public void Validate_Returns_True_When_Credentials_Match() => Assert.True(this.authenticatorService.Validate(new LoginContainer("c", "passwort3")));

    [Fact]
    public void Validate_Returns_False_When_User_Does_Not_Exists() => Assert.False(this.authenticatorService.Validate(new LoginContainer("e", "")));

    [Fact]
    public void Validate_Should_Return_false_When_Password_Is_Wrong() => Assert.False(this.authenticatorService.Validate(new LoginContainer("a", "passwort2")));

    private string GenerateRandomString(int lenght)
    {
        Random random = new();
        const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        return new([.. Enumerable.Repeat(chars, lenght).Select(s => s[random.Next(s.Length)])]);
    }

    [Fact]
    public void CreateUser_Should_Return_BadRequest_When_User_Already_Exists()
    {
        var result = this.controller.CreateUser(new NewUserContainer("a", "EmailFuerA", "PasswortFuerA"));
        var statusResult = Assert.IsType<ObjectResult>(result);
        Assert.Equal(StatusCodes.Status409Conflict, statusResult.StatusCode);
        Assert.True(this.context.Users.Any(x => x.Name == "a"), "User a should still exist.");
    }
    [Fact]
    public void CreateUser_Should_Throw_When_EmailService_Is_Null_But_Still_Create_User()
    {
        var ex = Assert.Throws<NullReferenceException>(() =>
        {
            this.controller.CreateUser(new NewUserContainer("f", "EmailFuerF", "PasswortFuerF"));
        });
        Assert.NotNull(ex);
        Assert.True(this.context.Users.Any(x => x.Name == "f"), "User f should still have been created.");
    }
}