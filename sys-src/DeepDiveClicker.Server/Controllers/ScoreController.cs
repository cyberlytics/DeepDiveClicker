namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using Microsoft.AspNetCore.Mvc;
using System.Net;

[ApiController]
[Route("[controller]")]

public class ScoreController(DataContext context) : Controller
{

    [HttpPut]
    public IActionResult IncreaseScore(string user, long score)
    {
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);
        if (existingUser is null)
        {
            return this.StatusCode(StatusCodes.Status404NotFound);
        }
        
        existingUser.Score += score;
        existingUser.Money += score;

        context.SaveChanges();
        
        return this.StatusCode((int)HttpStatusCode.OK);
    } 
}

