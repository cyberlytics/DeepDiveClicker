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
        var builder = WebApplication.CreateBuilder(args);

        // Add services to the container.

        builder.Services.AddControllers().AddJsonOptions(o => o.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter())); ;

        builder.Services.AddCors(opt =>
        {
            opt.AddPolicy("Dev", p => p
                .WithOrigins("http://localhost:56336")
                .AllowAnyHeader()
                .AllowAnyMethod());
        });


        // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
        builder.Services.AddEndpointsApiExplorer();
        builder.Services.AddSwaggerGen();

        builder.Services.AddDbContext<DataContext>(o => o.UseLazyLoadingProxies().UseNpgsql(AppSettings.DatabaseConnectionString));
        builder.Services.AddScoped<IAuthenticatorService, AuthenticatorService>();
        builder.Services.AddScoped<ITokenProviderService, TokenProviderService>(x => new TokenProviderService(GetJwtSettings(builder.Configuration)));
        builder.Services.AddScoped<IEMailService, EMailService>();

        var app = builder.Build();

        using (var scope = app.Services.CreateScope())
        {
            var services = scope.ServiceProvider;
            var context = services.GetRequiredService<DataContext>();

            // In case there are no items, these dummy items get lodaded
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
                    new Item { Name = "Dummy-Angel", Price = 1, Picture = [], AdditionalDepth = 0, PassiveIncome = 1, AdditionalLifespan = 0, UpgradeType = UpgradeType.PassiveIncome },
                    new Item { Name = "Dummy-U-Boot Version 2", Price = 1, Picture = [], AdditionalDepth = 2, PassiveIncome = 0, AdditionalLifespan = 0, UpgradeType = UpgradeType.DepthIncreaser, UnlockRequirement = firstSub },
                    new Item { Name = "Dummy-Lebensdauer", Price = 1, Picture = [], AdditionalDepth = 0, PassiveIncome = 0, AdditionalLifespan = 30, UpgradeType = UpgradeType.Lifespan }
                );
                context.SaveChanges();
            }
        }

        app.UseDefaultFiles();
        app.UseStaticFiles();

        // Configure the HTTP request pipeline.
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }

        app.UseHttpsRedirection();

        app.UseCors("Dev");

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
}