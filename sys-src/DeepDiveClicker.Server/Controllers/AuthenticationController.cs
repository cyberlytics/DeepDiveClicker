namespace DeepDiveClicker.Server.Controllers;

using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

public class AuthenticationController(IAuthenticatorService authService, ITokenProviderService tokenService) : Controller
{


    [HttpPost]
    public IActionResult Login([FromBody] LoginContainer content)
    {

    }
}
