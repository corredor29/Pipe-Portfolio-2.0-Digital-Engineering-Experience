using System.Runtime.InteropServices.JavaScript;
using Domain.ValueObject.Inventories.Inventory;
return;
// StockQuantity.cs es el archivo de SmartInventory, sin cambios.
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
    private static bool Falla<T>(Action accion) where T : Exception
    {
        try { accion(); return false; } catch (T) { return true; }
    }
}
