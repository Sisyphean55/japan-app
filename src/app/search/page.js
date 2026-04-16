// app/search/page.tsx

export default function SearchPage() {
  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">
        Buscar experiencias
      </h1>

      <input
        placeholder="Buscar lugares, actividades..."
        className="w-full border rounded-md p-2"
      />

      <div className="text-sm text-muted-foreground">
        Resultados aparecerán acá
      </div>
    </div>
  );
}