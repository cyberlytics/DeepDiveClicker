namespace DeepdiveClicker.Tests.Tests;

using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Controllers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.IdentityModel.Tokens.Jwt;
using System.Text.Json;

public class AuthenticationUtilityTests : TestClassBase
{
    protected AuthenticationController controller;

    protected override void InitServices()
    {
        base.InitServices();
        this.controller = new(authenticatorService, tokenService, this.context, null);
    }

    [Fact]
    public void Encrypt_Returns_Hashed_Value()
    {
        InitServices();
        Dictionary<string, string> passwords = [];
        for (int i = 0; i < 10; i++)
        {
            string password = GenerateRandomString(i * 5);
            passwords.Add(password, this.authenticatorService.Encrypt(password));
        }

        Assert.False(passwords.Any(p => p.Value.Length != 64), "Any hash doesnt have the SHA256-typical length of 64 byte");
        Assert.False(passwords.Any(x => this.authenticatorService.Encrypt(x.Key) != x.Value), "Hash result differs while re hashing");
        Assert.False(passwords.Values.Any(x => passwords.Values.Count(y => y == x) > 1), "Hash value reoccurrs");
    }

    [Fact]
    public void Validate_Returns_True_When_Credentials_Match()
    {
        InitServices();
        Assert.True(this.authenticatorService.Validate(new LoginContainer("c", "passwort3")));
    }

    [Fact]
    public void Validate_Returns_False_When_User_Does_Not_Exists()
    {
        InitServices();
        Assert.False(this.authenticatorService.Validate(new LoginContainer("e", "")));
    }

    [Fact]
    public void Validate_Should_Return_false_When_Password_Is_Wrong()
    {
        InitServices();
        Assert.False(this.authenticatorService.Validate(new LoginContainer("a", "passwort2")));
    }

    [Fact]
    public void CreateUser_Should_Return_BadRequest_When_User_Already_Exists()
    {
        InitServices();
        var result = this.controller.CreateUser(new NewUserContainer("a", "EmailFuerA", "PasswortFuerA"));
        var statusResult = Assert.IsType<ObjectResult>(result);
        Assert.Equal(StatusCodes.Status409Conflict, statusResult.StatusCode);
        Assert.True(this.context.Users.Any(x => x.Name == "a"), "User a should still exist.");
    }

    [Fact]
    public void CreateUser_Should_Throw_When_EmailService_Is_Null_And_Not_Create_User()
    {
        InitServices();
        var ex = Assert.Throws<NullReferenceException>(() =>
        {
            this.controller.CreateUser(new NewUserContainer("f", "EmailFuerF", "PasswortFuerF"));
        });
        Assert.NotNull(ex);
        Assert.False(this.context.Users.Any(x => x.Name == "f"), "User f should still have been created.");
    }

    [Fact]
    public void Login_Succeeds()
    {


        InitServices();
        var result = this.controller.Login(new LoginContainer("a", "passwort1"));
        var statusResult = Assert.IsType<OkObjectResult>(result);
        var str = JsonSerializer.Deserialize<IJustWannaGetTheToken>(JsonSerializer.Serialize(statusResult.Value));
        JwtSecurityToken token = new JwtSecurityTokenHandler().ReadJwtToken(str.Token);
        Assert.Equal("DeepDiveClicker", token.Issuer);
        Assert.Equal("Gamer", token.Audiences.First());
    }

    [Fact]
    public void Login_Rejected_FalseCredential()
    {
        InitServices();
        var result = this.controller.Login(new LoginContainer("a", "password2"));
        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal(StatusCodes.Status418ImATeapot, statusResult.StatusCode);
    }

    [Fact]
    public void Login_Rejected_Mail_Not_Validated()
    {
        InitServices();
        context.Users.Add(new() { Name = "hallo", EmailVerificationToken = "not verified", Password = this.authenticatorService.Encrypt("") });
        context.SaveChanges();
        var result = this.controller.Login(new LoginContainer("hallo", ""));
        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal(StatusCodes.Status401Unauthorized, statusResult.StatusCode);
    }
    class IJustWannaGetTheToken
    {
        public string Token { get; set; }
    }
}