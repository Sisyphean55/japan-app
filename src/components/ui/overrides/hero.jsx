import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <div className="text-center max-w-xl space-y-4">
      <h1 className="text-2xl md:text-4xl font-bold">
        Organizá tu viaje sin caos
      </h1>

      <p className="text-sm md:text-base text-muted-foreground">
        Todo en un solo lugar para no perder info entre chats.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button size="lg">Crear itinerario</Button>
        <Button variant="secondary" size="lg">
          Ver ejemplo
        </Button>
      </div>
    </div>
  );
}