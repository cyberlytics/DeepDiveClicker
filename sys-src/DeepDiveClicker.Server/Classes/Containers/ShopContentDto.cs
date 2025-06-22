
using Data.Model;

namespace DeepDiveClicker.Server.Classes.Containers;
public class ShopContentDto
{
    public IEnumerable<Item> AvailableItems { get; set; } = [];
    public IEnumerable<Item> PurchasedItems { get; set; } = [];

    public long CurrentScore { get; set; }
}

