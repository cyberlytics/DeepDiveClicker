using Data;
using Data.Model;
using DeepDiveClicker.Server.Classes;
using DeepDiveClicker.Server.Services;
using DeepDiveClicker.Server.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();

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
builder.Services.AddScoped<ITokenProviderService, TokenProviderService>();
builder.Services.AddScoped<IEMailService, EMailService>();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<DataContext>();

    // Füge Basis-Items hinzu, falls die Tabelle leer ist
    if (!context.Items.Any())
    {
        context.Items.AddRange(
            new Item { Name = "Gold Multiplikator", Price = 1, Picture = [], AdditionalDepth = 0, PassiveIncome = 12 },
            new Item { Name = "Erscheindauer", Price = 150, Picture = [], AdditionalDepth = 0, PassiveIncome = 0 },
            new Item { Name = "Automatisches Netz", Price = 2000, Picture = [], PassiveIncome = 5 }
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
