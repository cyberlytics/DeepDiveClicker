using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.Services;
using DeepDiveClicker.Server.Services.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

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

// Database and Services
builder.Services.AddDbContext<DataContext>(o =>
    o.UseLazyLoadingProxies().UseNpgsql(AppSettings.DatabaseConnectionString));

builder.Services.AddScoped<IAuthenticatorService, AuthenticatorService>();
builder.Services.AddScoped<ITokenProviderService, TokenProviderService>();
builder.Services.AddScoped<IEMailService, EMailService>();

var app = builder.Build();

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