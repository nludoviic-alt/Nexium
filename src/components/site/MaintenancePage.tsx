export function MaintenancePage() {
  return (
    <div className="fixed inset-0 z-[9999] flex min-h-svh w-full items-center justify-center overflow-hidden bg-[#0b0d10] px-6 text-center text-white select-none">
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(16,185,129,0.12) 0%, rgba(16,185,129,0.025) 55%, transparent 78%)",
        }}
      />

      <h1 className="relative z-10 text-4xl font-black uppercase tracking-tight leading-[1.06] sm:text-6xl md:text-7xl">
        <span className="block text-white mb-1.5">Site en</span>
        <span className="block bg-gradient-to-r from-[#10B981] via-[#34D399] to-[#10B981] bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(16,185,129,0.3)]">
          Maintenance
        </span>
      </h1>
    </div>
  );
}
