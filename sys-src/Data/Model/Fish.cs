namespace Data.Model;

using Microsoft.EntityFrameworkCore;

/// <summary>
/// Represents a fish in the database.
/// </summary>
public class Fish
{
    /// <summary>
    /// Gets or sets the id of the fish.
    /// </summary>
    public int Id { get; set; }
    /// <summary>
    /// Gets or sets the picture of the fish.
    /// </summary>
    public byte[] Picture { get; set; }

    /// <summary>
    /// Gets or sets the highest depth a fish can spawn in.
    /// </summary>
    public int HighestDepth { get; set; }

    /// <summary>
    /// Gets or sets the lowest depth a fish can spawn in.
    /// </summary>
    public int LowestDepth { get; set; }

    /// <summary>
    /// Gets or sets the probability at with a fish spawns.
    /// </summary>
    public float Probability { get; set; }

    /// <summary>
    /// Gets or sets the width of the fish.
    /// </summary>
    public int Width { get; set; }

    /// <summary>
    /// Gets or sets the height of the fish.
    /// </summary>
    public int Height { get; set; }

    /// <summary>
    /// Gets or sets the reward for clicking the fish.
    /// </summary>
    public int Reward { get; set; }
}