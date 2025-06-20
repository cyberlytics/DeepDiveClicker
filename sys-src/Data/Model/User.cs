namespace Data.Model;

using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;

/// <summary>
/// Represents a User in the database.
/// </summary>
[PrimaryKey(nameof(Name))]
public class User
{

    /// <summary>
    /// Gets or sets the name of the user.
    /// </summary>
    public string Name { get; set; }

    /// <summary>
    /// Gets or sets the email of the user.
    /// </summary>
    public string Email { get; set; }

    /// <summary>
    /// Gets or sets pending email verification token.
    /// </summary>
    [JsonIgnore]
    public string? EmailVerificationToken { get; set; }

    /// <summary>
    /// Gets or sets the password of the user.
    /// </summary>
    public string Password { get; set; }

    /// <summary>
    /// Gets or sets whether or not the user has admin rights.
    /// </summary>
    public bool HasAdminRights { get; set; }

    /// <summary>
    /// Gets or sets the score of the user. 
    /// </summary>
    public long Score { get; set; }

    /// <summary>
    /// Gets or sets the items of the user. 
    /// </summary>
    [JsonIgnore]
    public virtual List<Item> Items { get; set; } = [];

    /// <summary>
    /// Gets or sets time of the last logout
    /// </summary>
    public DateTime LastLogout { get; set; }
}