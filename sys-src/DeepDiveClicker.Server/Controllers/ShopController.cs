namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.Classes.Containers;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("[controller]")]
public class ShopController(DataContext context) : ControllerBase
{
    [HttpGet]
    public ActionResult<ShopContentDto> GetShopContent(string username)
    {
        User? user = context.Users.FirstOrDefault(x => x.Name == username);
        if (user is null)
        {
            this.NotFound("User not found");
            return this.NotFound(new { message = "User not found" });
        }

        return ShopBuilder.BuildShopContent(context, user!);
    }

    [HttpPost]
    public IActionResult BuyItem(string username, string itemname)
    {
        User? user = context.Users.FirstOrDefault(x => x.Name == username);
        Item? item = context.Items.FirstOrDefault(x => x.Name == itemname);

        if (user is null || item is null)
            return this.NotFound("User or item not found");

        if (user.Score < item.Price)
            return this.Unauthorized("Insufficient funds");

        if (user.Items?.Contains(item) ?? false)
            return this.BadRequest("Item already owned");

        user.Score -= item.Price;
        user.Items.Add(item);
        context.SaveChanges();

        return this.Ok();
    }
}
