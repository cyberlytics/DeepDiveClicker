namespace Data;

using Microsoft.EntityFrameworkCore;
using Data.Model;

/// <inheritdoc/>
public class DataContext(DbContextOptions<DataContext> options = null) : DbContext(options ?? new ())
{
    /// <summary>
    /// Gets or sets the <see cref="User"/>s in the db.
    /// </summary>
    public DbSet<User> Users { get; set; }

    /// <summary>
    /// Gets or sets the <see cref="Item"/>s in the db.
    /// </summary>
    public DbSet<Item> Items { get; set; }

    /// <summary>
    /// Gets or sets the <see cref="Fish"/>s in the db.
    /// </summary>
    public DbSet<Fish> Fishs { get; set; }

    /// <inheridoc/>
    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseLazyLoadingProxies().UseNpgsql("Host=localhost;Database=deep-dive-clicker;Username=Username;Password=Password");
    }

    /// <inheridoc/>
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasMany(e => e.Items).WithMany(e => e.Users);
    }
}
