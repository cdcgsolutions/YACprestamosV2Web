using Microsoft.AspNetCore.Components.Authorization;
using MudBlazor.Services;
using WEB1.SandBox.Authentication;
using WEB1.SandBox.Configuration;
using WEB1.SandBox.Services;

var builder = WebApplication.CreateBuilder(args);
var configuration = builder.Configuration;

// 1. Componentes Razor Interactivos (.NET 10)
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents()
    .AddInteractiveWebAssemblyComponents();

// 2. Servicios de MudBlazor (UI Material Design)
builder.Services.AddMudServices();

// 3. Autenticación y Autorización con Redirección a /login
builder.Services.AddAuthentication(options =>
{
    options.DefaultScheme = "BlazorAuthScheme";
    options.DefaultChallengeScheme = "BlazorAuthScheme";
})
.AddCookie("BlazorAuthScheme", options =>
{
    options.LoginPath = "/login";
});

builder.Services.AddAuthorization();
builder.Services.AddCascadingAuthenticationState();
builder.Services.AddScoped<AuthenticationStateProvider, CustomAuthStateProvider>();
builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<ModuleService>();

// 4. Cliente HTTP para consumir tu API Backend desacoplada (WEB_API_N10)
builder.Services.AddHttpClient("BackendApi", client =>
{
    var baseUrl = configuration["Apis:Default"] ?? "https://localhost:7082/";
    client.BaseAddress = new Uri(baseUrl);
})
.ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler
{
    ServerCertificateCustomValidationCallback = (message, cert, chain, errors) => true
});

// 5. Configuración de Inyección de Dependencias
builder.Services.AddConfRN();
builder.Services.AddServiceModules(configuration);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseWebAssemblyDebugging();
}
else
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseAntiforgery();

// Manifest PWA dinámico: cambia automáticamente a íconos navideños del 1 al 31 de diciembre
app.Use(async (context, next) =>
{
    if (HttpMethods.IsGet(context.Request.Method) &&
        context.Request.Path.Equals("/manifest.json", StringComparison.OrdinalIgnoreCase))
    {
        var esDiciembre = DateTime.Now.Month == 12;
        var shortcutIcon = esDiciembre ? "iconos/icon-navidad-192.png" : "iconos/icon.png";
        var shortcutSize = esDiciembre ? "192x192" : "192x192";

        object[] icons = esDiciembre
            ? new object[]
            {
                new { src = "iconos/icon-navidad-192.png", sizes = "192x192", type = "image/png", purpose = "any" },
                new { src = "iconos/icon-navidad.png", sizes = "512x512", type = "image/png", purpose = "any" },
                new { src = "iconos/icon-navidad-maskable.png", sizes = "512x512", type = "image/png", purpose = "maskable" }
            }
            : new object[]
            {
                new { src = "iconos/icon.svg", sizes = "192x192 512x512", type = "image/svg+xml", purpose = "any maskable" },
                new { src = "iconos/icon.png", sizes = "512x512", type = "image/png", purpose = "any maskable" },
                new { src = "brand/logoyac.png", sizes = "512x512", type = "image/png", purpose = "any" }
            };

        var manifest = new
        {
            name = "YAC Préstamos - Sistema de Gestión",
            short_name = "YAC Préstamos",
            description = "Sistema integral de gestión y control financiero de préstamos, clientes y pagos",
            start_url = "/",
            scope = "/",
            display = "standalone",
            orientation = "portrait-primary",
            background_color = "#0f172a",
            theme_color = "#0d6efd",
            lang = "es-ES",
            categories = new[] { "finance", "productivity", "business" },
            icons,
            shortcuts = new[]
            {
                new
                {
                    name = "Préstamos",
                    short_name = "Préstamos",
                    description = "Gestión de créditos y registro de abonos",
                    url = "/prestamos",
                    icons = new[] { new { src = shortcutIcon, sizes = shortcutSize } }
                },
                new
                {
                    name = "Clientes",
                    short_name = "Clientes",
                    description = "Directorio de prestatarios",
                    url = "/clientes",
                    icons = new[] { new { src = shortcutIcon, sizes = shortcutSize } }
                },
                new
                {
                    name = "Dashboard",
                    short_name = "Dashboard",
                    description = "Métricas financieras y reportes",
                    url = "/dashboard",
                    icons = new[] { new { src = shortcutIcon, sizes = shortcutSize } }
                }
            }
        };

        context.Response.ContentType = "application/manifest+json; charset=utf-8";
        context.Response.Headers.CacheControl = "no-cache, no-store, must-revalidate";
        await context.Response.WriteAsJsonAsync(manifest);
        return;
    }

    await next();
});

app.MapStaticAssets();

app.UseAuthentication();
app.UseAuthorization();

// Componentes y Ensamblados de Módulos
app.AddComponentsModule();

app.Run();
