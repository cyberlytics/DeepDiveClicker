using Data;
using Data.Model;
using Microsoft.AspNetCore.Mvc;

namespace DeepDiveClicker.Server.Controllers;

[ApiController]
[Route("[controller]")]
public class FishController(DataContext context) : Controller
{
    /// <summary>
    /// gets the fish.
    /// </summary>
    /// <returns>The fish.</returns>
    [HttpGet]
    public IEnumerable<Fish> GetFishs() => context.Fishs;
}
