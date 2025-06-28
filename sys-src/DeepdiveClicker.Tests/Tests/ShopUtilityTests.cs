namespace DeepdiveClicker.Tests.Tests;

using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Controllers;
using Microsoft.AspNetCore.Mvc;

public class ShopUtilityTests : TestClassBase
{
    private ShopController controller;

    protected override void InitServices()
    {
        base.InitServices();
        this.controller = new(this.context);
    }

    [Fact]
    public void Shop_For_New_User_Loads_Correctly()
    {
        InitServices();
        var dto = ShopBuilder.BuildShopContent(this.context, this.context.Users.First(x => x.Name == "d"));

        Assert.True(this.context.Items.Where(x => x.UnlockRequirement == null).All(x => dto.AvailableItems.Contains(x)));
        Assert.Empty(dto.PurchasedItems);
    }

    [Fact]
    public void Shop_With_All_Purchased_Items_Loads_Correctly()
    {
        InitServices();
        foreach (var item in this.context.Items)
            try { this.controller.BuyItem("a", item.Name); } catch { }
        var user = this.context.Users.First(x => x.Name == "a");
        var dto = ShopBuilder.BuildShopContent(this.context, user);
        Assert.False(dto.AvailableItems.Any(), "Still available items");
        Assert.True(this.context.Items.All(x => dto.PurchasedItems.Contains(x)), "Not all items purchased");
        Assert.True(dto.CurrentScore == user.Score, "Money was not removed correctly");
    }

    [Fact]
    public void Purchase_When_User_Is_Broke()
    {
        InitServices();
        var user = this.context.Users.First(x => x.Name == "b");
        try { this.controller.BuyItem(user.Name, "a"); } catch { }
        Assert.True(user.Score > 0, "Money was removed when the user doesnt have enough.");
        Assert.False(user.Items.Any(x => x.Name == "a"), "Item was added.");
    }

    [Fact]
    public void Purchase_Item_Twice()
    {
        InitServices();
        var user = this.context.Users.First(x => x.Name == "c");
        long score = user.Score;
        try { this.controller.BuyItem(user.Name, "d"); } catch { }
        try { this.controller.BuyItem(user.Name, "d"); } catch { }
        long scoreAfter = user.Score;

        Assert.True(scoreAfter + context.Items.First(x => x.Name == "d").Price == score, "The wrong amount of money was removed");
        Assert.False(user.Items.Count(x => x.Name == "d") == 2, "Item was bought twice.");
    }

    [Fact]
    public void Purchase_Item_That_Does_Not_Exist()
    {
        InitServices();
        var user = this.context.Users.First(x => x.Name == "c");
        long score = user.Score;
        var result = this.controller.BuyItem(user.Name, "NotExistingItem");
        long scoreAfter = user.Score;

        Assert.IsType<NotFoundObjectResult>(result);
        Assert.Equal(score, scoreAfter);
        Assert.DoesNotContain(user.Items, x => x.Name == "NotExistingItem");
    }

    [Fact]
    public void NonexistentUser_Cannot_Buy_Item()
    {
        InitServices();
        var result = this.controller.BuyItem("NotExistingUser", "a");

        Assert.False(this.context.Users.Any(x => x.Name == "NotExistingUser"));
        Assert.IsType<NotFoundObjectResult>(result);
    }

    [Fact]
    public void GetShopContent_ReturnsShopContent_WhenUserExists()
    {
        InitServices();

        var result = this.controller.GetShopContent("a");

        Assert.IsType<ShopContentDto>(result.Value);
        Assert.True(result.Value.AvailableItems.Count() > 0);

    }

    [Fact]
    public void GetShopContent_ReturnsNotFound_WhenUserDoesNotExist()
    {
        InitServices();

        var result = this.controller.GetShopContent("NotFound");


        var okResult = Assert.IsType<NotFoundObjectResult>(result.Result);
        Assert.Equal(okResult.StatusCode, 404);
        Assert.Equal(okResult.Value, "User not found");
    }
}
