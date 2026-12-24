using System.Runtime.InteropServices.JavaScript;
using Application.Services.Schedule;
using Domain.Entities.Schedule;
using Domain.ValueObject.Inventories.Inventory;
return;
// StockQuantity.cs (SmartInventory) y AvailabilityRules.cs (NexusOdonto) van sin cambios.
public partial class Reglas
{
    [JSExport]
    internal static string Vender(int stock, int cantidad)
    {
        try { return $"ok|{new StockQuantity(stock).Decrease(cantidad).Value}"; }
        catch (Exception e) { return $"{e.GetType().Name}|{e.Message}"; }
    }
    [JSExport]
    internal static string Probar()
    {
        var pruebas = new (string Nombre, Func<bool> Caso)[]
        {
            ("Vender 1 de 1 deja 0", () => new StockQuantity(1).Decrease(1) == StockQuantity.Zero),
            ("No vende lo que no hay", () => Falla<InvalidOperationException>(() => StockQuantity.Zero.Decrease(1))),
            ("No acepta vender 0", () => Falla<ArgumentException>(() => new StockQuantity(3).Decrease(0))),
            ("El stock nunca es negativo", () => Falla<ArgumentException>(() => new StockQuantity(-1))),
        };
        return string.Join('\n', pruebas.Select(p => $"{(p.Caso() ? "ok" : "mal")}|{p.Nombre}"));
    }
    // Lunes a viernes de 8:00 a 18:00, con almuerzo de 12:00 a 14:00.
    private static readonly AvailabilityEntity Jornada = new()
    {
        StartDay = 1,
        EndDay = 5,
        StartTime = new(8, 0),
        LunchStartTime = new(12, 0),
        LunchEndTime = new(14, 0),
        EndTime = new(18, 0),
    };
    /// <summary>
    /// Reparte como el AppointmentService de NexusOdonto: primero el preferido y después
    /// cualquier otro libre. "ocupados" tiene una letra por odontólogo: 1 ya tiene cita.
    /// </summary>
    [JSExport]
    internal static string Agendar(int minutos, string ocupados)
    {
        // Un miércoles cualquiera.
        var inicio = new DateTime(2027, 1, 6).AddMinutes(minutos);
        if (!AvailabilityRules.IsWithinAvailability(inicio, inicio.AddMinutes(30), Jornada)) return "fuera|";
        var libre = ocupados.IndexOf('0');
        return libre < 0 ? "lleno|" : $"ok|{libre + 1}";
    }
    private static bool Falla<T>(Action accion) where T : Exception
    {
        try { accion(); return false; } catch (T) { return true; }
    }
}
