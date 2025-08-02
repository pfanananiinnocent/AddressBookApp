
using Microsoft.EntityFrameworkCore;
using AddressBook.API.Models;

namespace AddressBook.API.Data
{
    public class AddressBookContext : DbContext
    {
        public AddressBookContext(DbContextOptions<AddressBookContext> options) : base(options) { }

        public DbSet<Contact> Contacts { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Contact>().HasData(
                new Contact { Id = 1, FirstName = "Pfano", LastName = "DoeMukwevho", Email = "johnPfano@test.com", PhoneNumber = "0728712345678" },
                new Contact { Id = 2, FirstName = "Inno", LastName = "Smith", Email = "Inno@example.com", PhoneNumber = "09876540823456787321" }
            );
        }
    }
}
