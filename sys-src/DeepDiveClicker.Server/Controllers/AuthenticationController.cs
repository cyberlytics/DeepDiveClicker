namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Net;

[ApiController]
[Route("[controller]")]
public class AuthenticationController(IAuthenticatorService authService, ITokenProviderService tokenService, DataContext context) : Controller
{


    [HttpPost]
    public IActionResult Login([FromBody] LoginContainer content)
    {
        if (authService.Validate(content))
        {
            return Ok(new { Token = tokenService.GenerateToken(content.Username) });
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

        context.Users.Add(new User
        {
            Name = newUser.Username,
            Email = newUser.Email,
            Password = authService.Encrypt(newUser.Password)
        });
        context.SaveChanges();
        return this.StatusCode((int)HttpStatusCode.OK);
    }
}
