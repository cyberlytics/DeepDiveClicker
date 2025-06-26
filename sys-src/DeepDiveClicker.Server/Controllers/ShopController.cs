namespace DeepDiveClicker.Server.Controllers;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.Classes.Containers;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("[controller]")]
[Authorize]
public class ShopController(DataContext context) : ControllerBase
{
    /// <summary>
    /// Creates the shop for a user and returns it.
    /// </summary>
    /// <param name="username">the users id.</param>
    [HttpGet]
    public ActionResult<ShopContentDto> GetShopContent(string username)
    {
        // check if users exists
        User? user = context.Users.FirstOrDefault(x => x.Name == username);
        if (user is null)
        {
            this.NotFound("User not found");
            return this.NotFound(new { message = "User not found" });
        }

        return ShopBuilder.BuildShopContent(context, user!);
    }

    /// <summary>
    /// Handles an item purchase
    /// </summary>
    /// <param name="username">The user.</param>
    /// <param name="itemname">The item to purchase.</param>
    [HttpPost]
    public IActionResult BuyItem(string username, string itemname)
    {
        // confirm if both ids are correct.
        User? user = context.Users.FirstOrDefault(x => x.Name == username);
        Item? item = context.Items.FirstOrDefault(x => x.Name == itemname);

        if (user is null || item is null)
            return this.NotFound("User or item not found");

        // check the funds.
        if (user.Score < item.Price)
            return this.Unauthorized("Insufficient funds");

        // check if the user already owns the item.
        if (user.Items?.Contains(item) ?? false)
            return this.BadRequest("Item already owned");

        // do the transaction.
        user.Score -= item.Price;
        user.Items.Add(item);
        context.SaveChanges();

        return this.Ok();
    }
}
