using Data;
using Data.Model;

namespace DeepDiveClicker.Server.Classes;
public static class ShopBuilder
{
    public static IEnumerable<Item> BuildShop(List<Item> items, User user)
        => items.Where(x => !x.Users.Contains(user))
            .Where(x => user.Items.Contains(x.UnlockRequirement) || x.UnlockRequirement == null);

        return new ShopContentDto
        {
            AvailableItems = unlockedQuery.Where(x => !x.Users.Contains(user)).ToList(),

            PurchasedItems = unlockedQuery.Where(x => x.Users.Contains(user)).ToList(),

            CurrentScore = user.Score
        };
    }
}