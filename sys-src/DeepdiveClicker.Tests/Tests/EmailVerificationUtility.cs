namespace DeepdiveClicker.Tests.Tests;

using Data.Model;
using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.SMTP;
using HtmlAgilityPack;

public class EmailVerificationUtility : TestClassBase
{
    protected override void InitServices()
    {
        base.InitServices();
        this.context.Users.Add(new()
        {
            Name = "f",
            Email = "hallo"
        });
        this.context.SaveChanges();
    }

    [Fact]
    public void Successfully_Verify_Token()
    {
        InitServices();
        User user = this.context.Users.First(x => x.Name == "f");
        user.EmailVerificationToken = EmailVerificator.GenerateVerificationToken();
        this.context.SaveChanges();

        Assert.True(EmailVerificator.VerifyToken(new(user.Name, user.Email, user.EmailVerificationToken), this.context, out string msg), "Verification was unsuccessfull Message: " + msg);
        Assert.True(user.EmailVerificationToken == null, "Token wasnt cleared successfully");
    }

    [Fact]
    public void Invalid_Token()
    {
        InitServices();
        User user = this.context.Users.First(x => x.Name == "f");
        user.EmailVerificationToken = EmailVerificator.GenerateVerificationToken();
        this.context.SaveChanges();

        Assert.False(EmailVerificator.VerifyToken(new(user.Name, user.Email, "Alles für die Testabdeckung!!!"), this.context, out string msg), "Verification was unsuccessfull Message: " + msg);
        Assert.False(user.EmailVerificationToken == null, "Token wasnt cleared successfully");
    }

    [Fact]
    public void Token_AlreadyVerified()
    {
        InitServices();
        Assert.False(EmailVerificator.VerifyToken(new("17", "hallo", EmailVerificator.GenerateVerificationToken()), this.context, out _), "Verification was mistakenly verified.");
    }

    [Fact]
    public void User_Doesnt_Exist()
    {
        InitServices();
        User user = this.context.Users.First(x => x.Name == "f");
        user.EmailVerificationToken = null;
        this.context.SaveChanges();

        Assert.False(EmailVerificator.VerifyToken(new(user.Name, user.Email, EmailVerificator.GenerateVerificationToken()), this.context, out _), "Verification was mistakenly verified.");
    }

    [Fact]
    public void EMail_Verification_Mail_Valid_HTML()
    {
        HtmlDocument doc = new();
        doc.LoadHtml(VerificationMail.VerificationHtml);

        Assert.False(doc.ParseErrors.Any(), "Email-Verification mail not a valid html");
    }
}
