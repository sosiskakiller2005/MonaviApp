using Microsoft.EntityFrameworkCore;
using MonaviApi.Models;

namespace MonaviApi.Data
{
    public class DataContext : DbContext
    {
        public DbSet<Category> Categories { get; set; }
        public DbSet<Subcategory> Subcategories { get; set; }
        public DbSet<Service> Services { get; set; }
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
            Database.Migrate();
        }

    }
}
