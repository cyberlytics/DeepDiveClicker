namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services.Interfaces;
using DeepDiveClicker.Server.SMTP;
using Microsoft.AspNetCore.Http.Extensions;
using Microsoft.AspNetCore.Mvc;
using System.Net;

[ApiController]
[Route("[controller]")]
public class AuthenticationController(IAuthenticatorService authService, ITokenProviderService tokenService,
    DataContext context, IEMailService eMailService) : Controller
{


    [HttpPost]
    public IActionResult Login([FromBody] LoginContainer content)
    {
        User? user = context.Users.FirstOrDefault(x => x.Name == content.Username);
        if (authService.Validate(content) && user?.EmailVerificationToken == null)
        {
            return Ok(new { Token = tokenService.GenerateToken(content.Username) });
        }
        else if(user?.EmailVerificationToken == null)
        {
            return StatusCode(StatusCodes.Status418ImATeapot);
        }
        else
        {
            return StatusCode(StatusCodes.Status401Unauthorized);
        }
    }

    [HttpPost("Create")]
    public IActionResult CreateUser([FromBody] NewUserContainer newUser)
    {
        if (context.Users.Any(x => x.Name == newUser.Username))
            return this.StatusCode((int)HttpStatusCode.Conflict, "Username already exists");
        string verificationToken = EmailVerificator.GenerateVerificationToken();
        context.Users.Add(new User
        {
            Name = newUser.Username,
            Email = newUser.Email,
            Password = authService.Encrypt(newUser.Password),
            EmailVerificationToken = verificationToken
        });
        context.SaveChanges();

        try
        {
            string verificationUrl = Request.GetDisplayUrl().Replace("/Create", "/Verify");
            string html = string.Format(VerificationMail.VerificationHtml, verificationUrl, newUser.Username, newUser.Email, verificationToken);

            eMailService.SendHtml("DeepDiveClicker - E-Mail verifizieren", html, [newUser.Email]);

            return this.StatusCode((int)HttpStatusCode.OK);
        }
        catch (Exception exc)
        {
            context.Users.Remove(context.Users.First(x => x.Name == newUser.Username));
            context.SaveChanges();
            return this.StatusCode((int)HttpStatusCode.InternalServerError);
        }
    }

    [HttpPost("Verify")]
    public IActionResult ConfirmEmail([FromForm] EmailConfirmationContainer request)
    {
        if (EmailVerificator.VerifyToken(request, context, out string message))
        {
            return Ok(message);
        }

        return Unauthorized(message);
    }
}
