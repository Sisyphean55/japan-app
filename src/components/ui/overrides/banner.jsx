export function Banner() {
  return (
    <div className="relative w-full h-full">
      <img
        src="/img/hero.jpeg"
        alt="Viaje"
        className="w-full h-full object-cover"
      />

      {/* overlay suave */}
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
}