using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services;
using DeepDiveClicker.Server.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Text;
using System.Text.Json.Serialization;

internal class Program
{
    private static void Main(string[] args)
    {
        WebApplicationBuilder builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers().AddJsonOptions(o =>
    o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

// CORS Configuration - Single, comprehensive setup
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins(
                "http://localhost:3000",
                "http://localhost:5173",
                "http://localhost:56336",
                "http://localhost:56337",
                "http://localhost:58988"
              )
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

        // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
        builder.Services.AddEndpointsApiExplorer();
        builder.Services.AddSwaggerGen();

        builder.Services.AddDbContext<DataContext>(o => o.UseLazyLoadingProxies().UseNpgsql(AppSettings.DatabaseConnectionString));
        builder.Services.AddScoped<IAuthenticatorService, AuthenticatorService>();
        builder.Services.AddScoped<ITokenProviderService, TokenProviderService>(x => new TokenProviderService(GetJwtSettings(builder.Configuration)));
        builder.Services.AddScoped<IEMailService, EMailService>();

        WebApplication app = builder.Build();

        // fills the database with dummy data, if configured in appsettings.json
        using (var scope = app.Services.CreateScope())
            FillDatabase(scope.ServiceProvider.GetRequiredService<DataContext>(), builder.Configuration);
// Database seeding
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<DataContext>();

    // In case there are no items, these dummy items get loaded
    if (!context.Items.Any())
    {
        var firstSub = new Item
        {
            Name = "Dummy-U-Boot Version 1",
            Price = 1,
            Picture = Array.Empty<byte>(),
            AdditionalDepth = 1,
            PassiveIncome = 0,
            AdditionalLifespan = 0,
            UpgradeType = UpgradeType.DepthIncreaser
        };

        context.Items.AddRange(
            firstSub,
            new Item
            {
                Name = "Dummy-Angel",
                Price = 1,
                Picture = [],
                AdditionalDepth = 0,
                PassiveIncome = 1,
                AdditionalLifespan = 0,
                UpgradeType = UpgradeType.PassiveIncome
            },
            new Item
            {
                Name = "Dummy-U-Boot Version 2",
                Price = 1,
                Picture = [],
                AdditionalDepth = 2,
                PassiveIncome = 0,
                AdditionalLifespan = 0,
                UpgradeType = UpgradeType.DepthIncreaser,
                UnlockRequirement = firstSub
            },
            new Item
            {
                Name = "Dummy-Lebensdauer",
                Price = 1,
                Picture = [],
                AdditionalDepth = 0,
                PassiveIncome = 0,
                AdditionalLifespan = 30,
                UpgradeType = UpgradeType.Lifespan
            }
        );

        context.SaveChanges();
    }
}

// Configure the HTTP request pipeline
app.UseDefaultFiles();
app.UseStaticFiles();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Apply CORS policy - Single call
app.UseCors("AllowReactApp");

app.UseHttpsRedirection();
app.UseAuthorization();

app.MapControllers();
app.MapFallbackToFile("/index.html");

        app.Run();
    }

    private static JwtSettings GetJwtSettings(IConfiguration config)
    {

        IConfigurationSection jwtSection = config.GetSection("Jwt");
        return new(Encoding.UTF8.GetBytes(jwtSection["Key"]), jwtSection["Issuer"], jwtSection["Audience"], Convert.ToDouble(jwtSection["DurationInMinutes"]));
    }

    private static void FillDatabase(DataContext context, IConfiguration config)
    {
        IConfigurationSection startupSection = config.GetSection("StartupOptions");
        bool fillDummyData = bool.Parse(startupSection["FillDummyData"]);

        if (fillDummyData && context.Users.Count() < 3 && context.Items.Count() < 10)
        {
            context.Users.AddRange(
                new()
                {
                    Name = "Tick",
                    Score = 10000,
                },
                new()
                {
                    Name = "Trick",
                    Score = 100000,
                },
                new()
                {
                    Name = "Track",
                    Score = 1000000,
                });

            Item s1 = new()
            {
                Name = "Submarine Level 1",
                AdditionalDepth = 1,
                UpgradeType = UpgradeType.DepthIncreaser,
                Price = 100,

            };
            Item s2 = new()
            {
                Name = "Submarine Level 2",
                AdditionalDepth = 1,
                UpgradeType = UpgradeType.DepthIncreaser,
                UnlockRequirement = s1,
                Price = 500,
            };
            Item s3 = new()
            {
                Name = "Submarine Level 3",
                AdditionalDepth = 1,
                UpgradeType = UpgradeType.DepthIncreaser,
                UnlockRequirement = s2,
                Price = 5000,
            };
            Item s4 = new()
            {
                Name = "Submarine Level 4",
                AdditionalDepth = 1,
                UpgradeType = UpgradeType.DepthIncreaser,
                UnlockRequirement = s3,
                Price = 25000,
            };

            Item fr1 = new()
            {
                Name = "Fishing Rod Level 1",
                PassiveIncome = 10,
                UpgradeType = UpgradeType.PassiveIncome,
                Price = 100,

            };
            Item fr2 = new()
            {
                Name = "Fishing Rod Level 2",
                PassiveIncome = 50,
                UpgradeType = UpgradeType.PassiveIncome,
                UnlockRequirement = fr1,
                Price = 500,
            };
            Item fr3 = new()
            {
                Name = "Fishing Rod Level 3",
                PassiveIncome = 500,
                UpgradeType = UpgradeType.PassiveIncome,
                UnlockRequirement = fr2,
                Price = 5000,
            };

            Item b1 = new()
            {
                Name = "Bait Level 1",
                AdditionalLifespan = 3,
                UpgradeType = UpgradeType.Lifespan,
                Price = 5000,
            };
            Item b2 = new()
            {
                Name = "Bait Level 2",
                AdditionalDepth = 5,
                UpgradeType = UpgradeType.Lifespan,
                UnlockRequirement = b1,
                Price = 25000,
            };
            Item b3 = new()
            {
                Name = "Bait Level 3",
                AdditionalDepth = 10,
                UpgradeType = UpgradeType.Lifespan,
                UnlockRequirement = b2,
                Price = 75000,
            };

            context.Items.AddRange(s1, s2, s3, s4, fr1, fr2, fr3, b1, b2, b3);

            context.SaveChanges();
        }
    }
}