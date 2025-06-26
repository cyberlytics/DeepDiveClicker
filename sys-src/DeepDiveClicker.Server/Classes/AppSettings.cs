namespace DeepDiveClicker.Server.Classes;

using Microsoft.Extensions.Configuration;

/// <summary>
/// Deserialized appsettings.json.
/// </summary>
internal static class AppSettings
{
    /// <summary>
    /// Aquire appsettings.json from working directory.
    /// </summary>
    private static readonly IConfigurationRoot config = new ConfigurationBuilder().AddJsonFile("appsettings.json").Build();

    /// <summary>
    /// Gets the url to the database server.
    /// </summary>
    internal static string? DatabaseServer => config.GetSection("Database")["Server"];


    /// <summary>
    /// Gets the url to the database server.
    /// </summary>
    internal static string? DatabasePort => config.GetSection("Database")["Port"];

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

    /// <summary>
    /// Gets the url to the database server.
    /// </summary>
    internal static string? SmtpServer => config.GetSection("Smtp")["Server"];

    /// <summary>
    /// Gets the smpt port.
    /// </summary>
    internal static int SmtpPort => int.Parse(config.GetSection("Smtp")["Port"] ?? "587");

    /// <summary>
    /// Gets the email adress to use as sender.
    /// </summary>
    internal static string? MailAdress => config.GetSection("Smtp")["MailAdress"];

    /// <summary>
    /// Gets the password for the email adress.
    /// </summary>
    internal static string? MailPassword => config.GetSection("Smtp")["Password"];
}
