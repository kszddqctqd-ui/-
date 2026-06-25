export function BgTemple() {
  return (
    <div
      className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-[0.20]"
      style={{ backgroundImage: "url('/temple/temple-mountain.svg')" }}
    />
  );
}

export function BgRadial() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background: 'radial-gradient(ellipse at 50% 50%, rgba(10,6,4,0.55) 0%, rgba(10,6,4,0.35) 30%, transparent 60%, rgba(10,6,4,0.6) 100%)',
      }}
    />
  );
}

export function BgGoldTop() {
  return (
    <div className="fixed inset-x-0 top-0 z-0 h-32 bg-gradient-to-b from-gold/15 to-transparent" />
  );
}
