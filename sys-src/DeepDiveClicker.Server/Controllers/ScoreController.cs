namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Net;

[ApiController]
[Route("[controller]")]
[Authorize]
public class ScoreController(DataContext context) : Controller
{
    /// <summary>
    /// Sets a new score for a certain user.
    /// </summary>
    /// <param name="user">The username to set the score for.</param>
    /// <param name="score">The new score for the user.</param>
    [HttpPut]
    public IActionResult SetScore(String user, long score)
    {
        // search user and return 404 if he doesnt exist.
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);
        if (existingUser is null)
            return this.StatusCode(StatusCodes.Status404NotFound);

        // set score and save changes.
        existingUser.Score = score;
        context.SaveChanges();

        return this.StatusCode((int)HttpStatusCode.OK);
    }
}



