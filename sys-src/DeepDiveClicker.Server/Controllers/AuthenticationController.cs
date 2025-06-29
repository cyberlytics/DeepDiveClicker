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
    /// <summary>
    /// Verifies a login and returns a corresponding action result.
    /// </summary>
    /// <param name="content">The login credential.</param>
    /// <returns>A actionresult, indicating whether the authentication was successfull.</returns>
    [HttpPost]
    public IActionResult Login([FromBody] LoginContainer content)
    {
        User? user = context.Users.FirstOrDefault(x => x.Name == content.Username);

        // if the credentials are valid and the email is verificated return a jwt
        if (authService.Validate(content) && user?.EmailVerificationToken == null)
            return Ok(new
            {
                Token = tokenService.GenerateToken(content.Username),
                User = new
                {
                    user.Name,
                    user.Email,
                    user.Score,
                    user.Items,
                }
            });

        // if the credentials are wrong return 418
        else if (user?.EmailVerificationToken == null)
            return StatusCode(StatusCodes.Status418ImATeapot);

        // if the email isnt verified yet, send 401
        else
            return StatusCode(StatusCodes.Status401Unauthorized);
    }

    /// <summary>
    /// Creates a new user.
    /// </summary>
    /// <param name="newUser">Contains the relevant info about the user to create.</param>
    /// <returns>a code indicating whether the account was created or not.</returns>
    [HttpPost("Create")]
    public IActionResult CreateUser([FromBody] NewUserContainer newUser)
    {
        // if the username exists send 409
        if (context.Users.Any(x => x.Name == newUser.Username))
            return this.StatusCode((int)HttpStatusCode.Conflict, "Username already exists");

        // generate a mail verification token and save the new user to the db.
        string verificationToken = EmailVerificator.GenerateVerificationToken();
        context.Users.Add(new User
        {
            Name = newUser.Username,
            Email = newUser.Email,
            Password = authService.Encrypt(newUser.Password),
            EmailVerificationToken = verificationToken
        });

        // parametrize the html string for this specified user.
        string verificationUrl = Request.GetDisplayUrl().Replace("/Create", "/Verify");
        string html = string.Format(VerificationMail.VerificationHtml, verificationUrl, newUser.Username, newUser.Email, verificationToken);

        // send the mail to the user for verification
        eMailService.SendHtml("DeepDiveClicker - E-Mail verifizieren", html, [newUser.Email]);

        // save and send success statuscode.
        context.SaveChanges();
        return this.StatusCode((int)HttpStatusCode.OK);
    }

    /// <summary>
    /// Endpoint for email confirmation.
    /// </summary>
    /// <param name="request">The form sent from the email-html.</param>
    /// <returns>Response with statuscode.....</returns>
    [HttpPost("Verify")]
    public IActionResult ConfirmEmail([FromForm] EmailConfirmationContainer request)
    {
        if (EmailVerificator.VerifyToken(request, context, out string message))
            return Ok(message);

        return Unauthorized(message);
    }
}
