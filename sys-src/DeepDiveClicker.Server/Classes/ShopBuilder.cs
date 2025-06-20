namespace DeepDiveClicker.Server.Classes;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;

public static class ShopBuilder
{
    public static ShopContentDto BuildShopContent(DataContext context, User user)
    {
        var unlockedQuery = context.Items
            .Where(x => user.Items.Contains(x.UnlockRequirement) || x.UnlockRequirement == null);

        return new ShopContentDto
        {
            AvailableItems = [.. unlockedQuery.Where(x => !x.Users.Contains(user))],

            PurchasedItems = [.. unlockedQuery.Where(x => x.Users.Contains(user))],

            CurrentScore = user.Score
        };
    }

}