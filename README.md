# Journal System

Journal System is a small content publishing web application (blog) built with ASP.NET Core (MVC) and Entity Framework Core. It provides features for creating, listing, and reading posts, category management, user authentication/roles (Admin and User), image upload for posts, and comment submission. The project is configured for development with seeded roles and users.

## Tech stack

a. .NET 9 (net9.0)  
b. C# 13  
c. ASP.NET Core MVC (Controllers + Views)  
d. Entity Framework Core (SQL Server)  
e. ASP.NET Core Identity for authentication and roles  
f. Bootstrap 5 for styling  
g. TinyMCE rich text editor

## Repository layout (important files)

a. `Program.cs` � app startup, DI, services, routing and seeding invocation  
b. `Journal System.csproj` � project configuration  
c. `Data/AppDbContext.cs` � EF Core DbContext (contains DbSet<Post>, DbSet<Category>, DbSet<Comment> etc.)  
d. `Data/DatabaseSeeder.cs` � seeds roles and default users  
e. `Controllers/` � MVC controllers; e.g. `PostController`, `AuthController`  
f. `Views/` � Razor views for pages (`Views/Post/Index.cshtml`, `Views/Post/Create.cshtml`, etc.)  
g. `wwwroot/` � static assets (CSS, JS, images, lib)

## Quick start (development)

### Prerequisites

a. .NET 9 SDK installed  
b. SQL Server accessible (LocalDB or full SQL Server)  
c. Visual Studio 2022 or VS Code (recommended)

### Setup

a. Clone the repository.  
b. Update the connection string named `DefaultConnection` in `appsettings.json` (or your environment-specific config) to point to your SQL Server instance.

   Example `appsettings.json` connection string:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=Journal SystemDb;Trusted_Connection=True;MultipleActiveResultSets=true"
   }
   ```

c. Run EF Core migrations and update the database (if the project includes migrations):
   ```bash
   dotnet ef database update --project Journal System.csproj
   ```

   If migrations are not present, the app will create schema on first run if configured to do so in `AppDbContext`.

d. Run the application:
   ```bash
   dotnet run
   ```

   Or open the solution in Visual Studio and press __F5__.

### Seeding and default credentials

The project runs `DatabaseSeeder` at startup (see `Program.cs`). By default, it creates two roles (`Admin`, `User`) and two users if they do not exist:

- Admin
  - Email/UserName: `admin@example.com`
  - Password: `Admin@123`

- Regular user
  - Email/UserName: `user@example.com`
  - Password: `User@123`

**Notes:**
- The seeder will not overwrite existing users. To force recreate the admin account in development, delete the entry for the admin user in the `AspNetUsers` table or modify the seeder to recreate or reset the password (development only).

### Authentication & authorization

- Identity is configured in `Program.cs`. Cookies are used for authentication and sign-in paths are configured to `Auth/SignIn` and `Auth/AccessDenied`.
- `PostController` has a class-level `[Authorize(Roles = "Admin")]` attribute, with some actions overridden by `[AllowAnonymous]` when appropriate (e.g., `Detail`, `blogs`).

### File uploads

- Feature images are uploaded to `wwwroot/images` via `PostController.UploadFileToFolder`.
- Allowed extensions are `.jpg`, `.jpeg`, `.png` and request size limit is set to 10 MB in `Program.cs`.

## Common commands and tips

- Use `dotnet ef migrations add <Name>` and `dotnet ef database update` for schema changes.
- To reset admin password in development use `UserManager.GeneratePasswordResetTokenAsync` and `ResetPasswordAsync` or delete the admin user so the seeder recreates it.

## Razor views and client scripts

- Views live under `Views/` and are standard Razor views (`.cshtml`).
- The site uses TinyMCE (`Create.cshtml`) for content authoring and AOS + Bootstrap + custom `site.js` for interactivity.

## Coding conventions & contributing

- Add an `.editorconfig` to enforce code formatting (project currently does not include one). Suggested rules: 4-space indentation, C# conventions for naming, file headers as needed.
- If you plan to accept contributions, create `CONTRIBUTING.md` with PR guidelines, review process, and required checks.

## Testing and quality

- Add unit and integration tests (xUnit or NUnit) targeting controllers, services, and data access.
- Use in-memory EF provider (InMemory) or test SQL instance for integration tests.

## Deployment

- For production deployment, update the database connection string, enable HTTPS, configure a production-ready storage for uploaded images (e.g., Azure Blob Storage), and secure secrets with user secrets or environment variables.
- Ensure Identity password rules and account lockout are tightened for production.

## Security notes

- Passwords are hashed (one-way). You cannot recover a plaintext password from the stored hash.
- Do NOT leave seeder code that recreates accounts or hard-coded passwords in production.

## License

Include an open-source license if you intend to publish this project publicly.

---

If you want, I can also generate:
- A full `README.md` file (ready to add to the repo). 
- `CONTRIBUTING.md` with PR and code style rules.
- A recommended `.editorconfi    g` matching project preferences.
