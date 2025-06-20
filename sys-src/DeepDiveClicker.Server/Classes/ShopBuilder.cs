using Data;
using Data.Model;

namespace DeepDiveClicker.Server.Classes;

public static class ShopBuilder
{
    public static IEnumerable<Item> BuildShop(List<Item> items, User user)
        => items.Where(x => !x.Users.Contains(user))
            .Where(x => user.Items.Contains(x.UnlockRequirement) || x.UnlockRequirement == null);
}
