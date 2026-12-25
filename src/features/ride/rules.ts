interface Rules {
  /** "ok|<stock que queda>" o "<excepción>|<mensaje>". */
  Vender(stock: number, amount: number): string;
  /** Una línea "ok|nombre" o "mal|nombre" por prueba. */
  Probar(): string;
  /** "ok|<odontólogo>", "fuera|" o "lleno|". */
  Agendar(minutes: number, busy: string): string;
}
interface Runtime {
  dotnet: {
    create(): Promise<{
      getAssemblyExports(name: string): Promise<{ Reglas: Rules }>;
    }>;
  };
}
let loading: Promise<Rules> | undefined;

/** .NET se descarga con la primera compra, no al abrir la página. */
export function rules(): Promise<Rules> {
  loading ??= (async () => {
    const url = new URL('/dotnet/_framework/dotnet.js', window.location.href);
    const { dotnet } = (await import(/* @vite-ignore */ url.href)) as Runtime;
    const { getAssemblyExports } = await dotnet.create();
    return (await getAssemblyExports('Reglas')).Reglas;
  })().catch((error: unknown) => {
    loading = undefined;
    throw error;
  });
  return loading;
}
