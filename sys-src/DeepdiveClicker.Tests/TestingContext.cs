namespace DeepdiveClicker.Tests;

using Data;
using Microsoft.EntityFrameworkCore;

public class TestingContext : DataContext
{
    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseInMemoryDatabase(databaseName: TestClassBase.GenerateRandomString(15));
    }
}
