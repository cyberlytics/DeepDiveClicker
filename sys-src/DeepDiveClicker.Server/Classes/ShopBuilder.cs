using Data;
using Data.Model;

namespace DeepDiveClicker.Server.Classes;
public static class ShopBuilder
{
    public static ShopContentDto BuildShopContent(DataContext context, User user)
    {
        var unlockedQuery = context.Items
            .Where(x => user.Items.Contains(x.UnlockRequirement) || x.UnlockRequirement == null);

        return new ShopContentDto
        {
            AvailableItems = unlockedQuery.Where(x => !x.Users.Contains(user)).ToList(),

            PurchasedItems = unlockedQuery.Where(x => x.Users.Contains(user)).ToList(),

            CurrentScore = user.Score
        };
    }
}