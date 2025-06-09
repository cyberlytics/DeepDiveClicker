namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Net;

[ApiController]
[Route("[controller]")]

public class UserController(DataContext context) : Controller
{
    [HttpGet]
    public UserContainer GetUser(String user)
    {
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);

        if (existingUser is null)
        {
            return null;
        }

        return new UserContainer(existingUser.Name, existingUser.Email);
    }

    [HttpPut]
    public IActionResult UpdateUser(String user, String newUsername, String newEmail)
    {
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);

        if (existingUser is null)
        {
            return this.StatusCode(StatusCodes.Status404NotFound);
        }

        existingUser.Email = newEmail;
        existingUser.Name = newUsername;

        context.SaveChanges();

        return this.StatusCode((int)HttpStatusCode.OK);
    }

    [HttpDelete]
    public IActionResult DeleteUser(String user)
    {
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);

        if (existingUser is null)
        {
            return this.StatusCode(StatusCodes.Status404NotFound);
        }

        context.Users.Remove(existingUser);

        return this.StatusCode((int)HttpStatusCode.OK);
    }
}
