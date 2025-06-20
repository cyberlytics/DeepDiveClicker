namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("[controller]")]
public class ShopController(DataContext context) : ControllerBase
{
    [HttpGet]
    public IEnumerable<Item> GetShopContent(string username)
    {
        User? user = context.Users.FirstOrDefault(x => x.Name == username);
        if (user is null)
        {
            this.NotFound("User not found");
            return [];
        }

        return ShopBuilder.BuildShop([.. context.Items], user!);
    }

    [HttpPost]
    public IActionResult BuyItem(string username, string itemname)
    {
        User? user = context.Users.FirstOrDefault(x => x.Name == username);
        Item? item = context.Items.FirstOrDefault(x => x.Name == itemname);

        if (user is null || item is null)
            return this.NotFound("User or item not found");

        if (user.Money < item.Price)
            return this.Unauthorized("Insufficient funds");

        user.Money -= item.Price;
        user.Items.Add(item);
        context.SaveChanges();

        return this.Ok();
    }
}
