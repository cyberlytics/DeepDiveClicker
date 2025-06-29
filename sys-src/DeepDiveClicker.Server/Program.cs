using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Services;
using DeepDiveClicker.Server.Services.Interfaces;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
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

        var jwtSettings = GetJwtSettings(builder.Configuration);

        builder.Services.AddDbContext<DataContext>(o => o.UseLazyLoadingProxies().UseNpgsql(AppSettings.DatabaseConnectionString));
        builder.Services.AddScoped<IAuthenticatorService, AuthenticatorService>();
        builder.Services.AddScoped<ITokenProviderService, TokenProviderService>(x => new TokenProviderService(jwtSettings));
        builder.Services.AddScoped<IEMailService, EMailService>();

        ConfigureAuthorization(builder, jwtSettings);

        WebApplication app = builder.Build();

        // fills the database with dummy data, if configured in appsettings.json
        using (var scope = app.Services.CreateScope())
            FillDatabase(scope.ServiceProvider.GetRequiredService<DataContext>(), builder.Configuration, scope.ServiceProvider.GetRequiredService<IAuthenticatorService>());
        // Database seeding
        using (var scope = app.Services.CreateScope())
        {
            var services = scope.ServiceProvider;
            var context = services.GetRequiredService<DataContext>();
        }

        // Configure the HTTP request pipeline
        app.UseDefaultFiles();
        app.UseStaticFiles();
        // Configure the HTTP request pipeline
        app.UseDefaultFiles();
        app.UseStaticFiles();

        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }

        // Apply CORS policy - Single call
        app.UseCors("AllowReactApp");

        app.UseHttpsRedirection();
        app.UseAuthorization();
        app.UseHttpsRedirection();
        app.UseAuthorization();

        app.MapControllers();
        app.MapFallbackToFile("/index.html");
        app.MapControllers();
        app.MapFallbackToFile("/index.html");

        app.Run();
    }

    /// <summary>
    /// Reads the jwt section from appsettings and deserializes it to an object.
    /// </summary>
    /// <param name="config">The configuration of the builder.</param>
    /// <returns></returns>
    private static JwtSettings GetJwtSettings(IConfiguration config)
    {

        IConfigurationSection jwtSection = config.GetSection("Jwt");
        return new(Encoding.UTF8.GetBytes(jwtSection["Key"]), jwtSection["Issuer"], jwtSection["Audience"], Convert.ToDouble(jwtSection["DurationInMinutes"]));
    }

    /// <summary>
    /// Configures the authService.
    /// </summary>
    /// <param name="builder">The builder of the server.</param>
    /// <param name="jwtSettings">The jwt configuration from the appsettings.</param>
    private static void ConfigureAuthorization(WebApplicationBuilder builder, JwtSettings jwtSettings)
    {
        builder.Services.AddAuthentication(cfg =>
        {
            // configure default authentication schemes.
            cfg.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
            cfg.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            cfg.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
        }).AddJwtBearer(x =>
        {
            // if in debug allow http requests without encryption.
#if DEBUG
            x.RequireHttpsMetadata = false;
#endif
            x.SaveToken = false;

            // configure which parameters should be checked upon validation.
            x.TokenValidationParameters = new TokenValidationParameters
            {
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = new SymmetricSecurityKey(jwtSettings.Key),
                ValidateIssuer = true,
                ValidIssuer = jwtSettings.Issuer,
                ValidateAudience = true,
                ValidAudience = jwtSettings.Audience,
                ClockSkew = TimeSpan.Zero
            };
        });
    }

    /// <summary>
    /// Creates automatic dummy data for testing reasons and pushes them to db, if the appsettings are configured for it.
    /// </summary>
    /// <param name="context">The datacontext.</param>
    /// <param name="config">The configuration of the builder.</param>
    private static void FillDatabase(DataContext context, IConfiguration config, IAuthenticatorService authService)
    {
        IConfigurationSection startupSection = config.GetSection("StartupOptions");
        bool fillDummyData = bool.Parse(startupSection["FillDummyData"]);

        if (fillDummyData && context.Users.Count() < 3 && context.Items.Count() < 10)
        {
            context.Users.AddRange(
                new()
                {
                    Name = "Tick",
                    Password = authService.Encrypt("123456789"),
                    Score = 10000,
                },
                new()
                {
                    Name = "Trick",
                    Password = authService.Encrypt("123456789"),
                    Score = 100000,
                },
                new()
                {
                    Name = "Track",
                    Password = authService.Encrypt("123456789"),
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
                PassiveIncome = 1,
                UpgradeType = UpgradeType.PassiveIncome,
                Price = 100,

            };
            Item fr2 = new()
            {
                Name = "Fishing Rod Level 2",
                PassiveIncome = 5,
                UpgradeType = UpgradeType.PassiveIncome,
                UnlockRequirement = fr1,
                Price = 500,
            };
            Item fr3 = new()
            {
                Name = "Fishing Rod Level 3",
                PassiveIncome = 50,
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