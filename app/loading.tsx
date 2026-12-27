export default function Loading() {
  return (
    <main>
      <div role="status" className="loading-screen flex items-center justify-center text-white">
        <p className="home-label motion-safe:animate-pulse">Seite wird geladen</p>
      </div>
    </main>
  );
}
