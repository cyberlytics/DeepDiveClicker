namespace DeepDiveClicker.Server.Classes;

using Microsoft.Extensions.Configuration;

/// <summary>
/// Deserialized appsettings.json.
/// </summary>
internal static class AppSettings
{
    private static IConfigurationRoot config = new ConfigurationBuilder().AddJsonFile("appsettings.json").Build();

    /// <summary>
    /// Gets the url to the database server.
    /// </summary>
    internal static string? DatabaseServer => config.GetSection("Database")["Server"];

    /// <summary>
    /// Gets the name of the database on the database server.
    /// </summary>
    internal static string? DatabaseName => config.GetSection("Database")["DatabaseName"];

    /// <summary>
    /// Gets the user to log in as on the database server.
    /// </summary>
    internal static string? DatabaseUser => config.GetSection("Database")["User"];

    /// <summary>
    /// Gets the password to use for login on the database server.
    /// </summary>
    internal static string? DatabasePassword => config.GetSection("Database")["Password"];

    /// <summary>
    /// Gets the connection string for the database context.
    /// </summary>
    internal static string DatabaseConnectionString
        => $"Host={DatabaseServer};Database={DatabaseName};Username={DatabaseUser};Password={DatabasePassword}";
}
