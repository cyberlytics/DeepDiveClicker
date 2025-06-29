namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;

[ApiController]
[Route("[controller]")]
[Authorize]
public class UserController(DataContext context) : Controller
{
    /// <summary>
    /// Returns userinfo.
    /// </summary>
    /// <param name="user">The user.</param>
    [HttpGet]
    public ActionResult<UserContainer> GetUser(string user)
    {
        // check if the user exists.
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);

        if (existingUser is null)
            return NotFound("User not found.");

        return Ok(new UserContainer(existingUser.Email));
    }

    /// <summary>
    /// Changes userdata
    /// </summary>
    /// <param name="user">The user.</param>
    /// <param name="changedElement">The new data.</param>
    [HttpPut]
    public IActionResult UpdateUser(string user, UserContainer changedElement)
    {
        // check if the user sexists.
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);

        if (existingUser is null)
            return this.StatusCode(StatusCodes.Status404NotFound);

        // change the data.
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
