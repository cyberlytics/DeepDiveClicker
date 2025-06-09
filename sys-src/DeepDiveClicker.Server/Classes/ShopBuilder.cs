using Data;
using Data.Model;

namespace DeepDiveClicker.Server.Classes;

public static class ShopBuilder
{
    public static IEnumerable<Item> BuildShop(DataContext context, User user)
        => context.Items.Where(x => !x.Users.Contains(user))
            .Where(x => user.Items.Contains(x.UnlockRequirement) || x.UnlockRequirement == null);
}
