namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Net;

[ApiController]
[Route("[controller]")]

public class ScoreController(DataContext context) : Controller
{
    [HttpPut]
    public IActionResult SetScore(String user, long score)
    {
        User? existingUser = context.Users.FirstOrDefault(info => info.Name == user);
        if (existingUser is null)
        {
            return this.StatusCode(StatusCodes.Status404NotFound);
        }
        
        existingUser.Score = score;

        context.SaveChanges();
        
        return this.StatusCode((int)HttpStatusCode.OK);
    } 
}

