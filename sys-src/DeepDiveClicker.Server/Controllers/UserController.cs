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
    public ActionResult<UserContainer> GetUser(string user)
    {
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);

        if (existingUser is null)
        {
            return NotFound("User not found."); 
        }

        return Ok(new UserContainer(existingUser.Email));
    }

    [HttpPut]
    public IActionResult UpdateUser(string user, UserContainer changedElement)
    {
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);

        if (existingUser is null)
        {
            return this.StatusCode(StatusCodes.Status404NotFound);
        }

        existingUser.Email = changedElement.Email;

        context.SaveChanges();

        return this.StatusCode((int)HttpStatusCode.OK);
    }

    [HttpDelete]
    public IActionResult DeleteUser(string user)
    {
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);

        if (existingUser is null)
        {
            return this.StatusCode(StatusCodes.Status404NotFound);
        }

        context.Users.Remove(existingUser);

        context.SaveChanges();

        return this.StatusCode((int)HttpStatusCode.OK);
    }
}
