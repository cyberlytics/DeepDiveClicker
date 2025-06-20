# How to Entity Framework
## Install dotnet entity framework utility
execute `**dotnet tool install --global dotnet-ef --version 9.***`

## Preperations PostgreSQL
- Install PostgreSQL
- Configure User with username="Username" and password="Password"
- Create database with name "deep-dive-clicker" 
### <a name="push">Push DB-Model on PostgreSQL
- Open Developer Powershell (VS22: View > Terminal or ctrl + ö)
- Navigate to the "..\sys-src\Data"-folder (cd = change directory)
- execute `dotnet ef database update`
- the latest migration in Server > Model > Migrations is applied on your PostgreSQL Database

## Update Database
- Make changes to datamodel
- **If any relations are changed adjust MiniManagerContext.OnModelCreating(modelBuilder)!!!**
- Repeat the first two steps in [Push DB-Model on PostgreSQL](push) chapter
- execute `dotnet ef migrations add *YourMigrationName*`
- after that check, if the migrations-content equals your changes
- execute `dotnet ef database update`
- the latest migration in Server > Model > Migrations is applied on your PostgreSQL Database