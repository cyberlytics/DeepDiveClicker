namespace Data.Model;

using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;

/// <summary>
/// The types of upgrades available for items.
/// </summary>
public enum UpgradeType
{
    /// <summary>
    /// Extends the time fish are shown.
    /// </summary>
    Lifespan,

    /// <summary>
    /// Increases the depth of the ocean.
    /// </summary>
    DepthIncreaser,

    /// <summary>
    /// Generates passive income.
    /// </summary>
    PassiveIncome
}

/// <summary>
/// Represents a Item in the database.
/// </summary>
[PrimaryKey(nameof(Name))]
public class Item
{

    /// <summary>
    /// Gets or sets the name of the item.
    /// </summary>
    public string Name { get; set; }

    /// <summary>
    /// Gets or sets the price of the item.
    /// </summary>
    public int Price { get; set; }

    /// <summary>
    /// Gets or sets the picture of the item.
    /// </summary>
    public byte[] Picture { get; set; }

    /// <summary>
    /// Gets or sets the unlock requirement for an item.
    /// </summary>
    [JsonIgnore]
    public virtual Item UnlockRequirement { get; set; }

    /// <summary>
    /// Gets or sets additional depth the item provides. 
    /// </summary>
    public int AdditionalDepth { get; set; }

    /// <summary>
    /// Gets or sets passive income the item generates. 
    /// </summary>
    public int PassiveIncome { get; set; }

    /// <summary>
    /// Gets or sets the additional lifespan of the item.
    /// </summary>
    public double AdditionalLifespan { get; set; }

    /// <summary>
    /// Gets or sets the type of upgrade the user has.
    /// </summary>
    public UpgradeType UpgradeType { get; set; }

    /// <summary>
    /// Gets or sets the users that own the item. 
    /// </summary>
    [JsonIgnore]
    public virtual List<User> Users { get; set; }
}