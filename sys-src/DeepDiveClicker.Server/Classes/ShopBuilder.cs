namespace DeepDiveClicker.Server.Classes;

using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes.Containers;

public static class ShopBuilder
{
    /// <summary>
    /// Creates a <see cref="ShopContentDto"/>.
    /// </summary>
    /// <param name="context">The dataContext.</param>
    /// <param name="user">The user to create the shop for.</param>
    /// <returns>The created <see cref="ShopContentDto"/>.</returns>
    public static ShopContentDto BuildShopContent(DataContext context, User user)
    {
        // find all items the user can unlock or have unlocked.
        var unlockedQuery = context.Items
            .Where(x => user.Items.Contains(x.UnlockRequirement) || x.UnlockRequirement == null);

        return new ShopContentDto
        {
            // get the part of the list, the user hasnt purchased.
            AvailableItems = [.. unlockedQuery.Where(x => !x.Users.Contains(user))],

            // get the part of the list, the user already purchased.
            PurchasedItems = [.. unlockedQuery.Where(x => x.Users.Contains(user))],

            // the score for value comparision.
            CurrentScore = user.Score
        };
    }

}