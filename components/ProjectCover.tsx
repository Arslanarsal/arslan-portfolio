// Designed cover for case studies that have no screenshot.
// Shows the system as a simple left-to-right flow of its main parts,
// so the card stays honest (no fake UI) but still reads at a glance.

type Props = {
  name: string;
  flow: string[];
  size?: 'card' | 'hero';
};

export default function ProjectCover({ name, flow, size = 'card' }: Props) {
  const steps = flow.slice(0, 4);
  const hero = size === 'hero';

  return (
    <div
      role="img"
      aria-label={`${name}: ${steps.join(' to ')}`}
      className="absolute inset-0 overflow-hidden bg-gradient-to-br from-accent/15 via-elevated to-background"
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
          backgroundSize: hero ? '40px 40px' : '28px 28px',
        }}
      />
      <div className="absolute -top-16 -right-16 w-56 h-56 bg-accent/20 rounded-full blur-3xl" />

      <div
        className={`relative h-full flex items-center justify-center ${
          hero ? 'px-10' : 'px-5'
        }`}
      >
        <div className="flex flex-col items-center">
          {hero && (
            <span className="mb-6 text-xs font-mono uppercase tracking-[0.2em] text-muted">
              How it flows
            </span>
          )}
          <div className="flex flex-wrap items-center justify-center gap-y-3">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center">
                <span
                  className={`rounded-xl border border-accent/30 bg-background/70 backdrop-blur font-mono text-accent whitespace-nowrap ${
                    hero
                      ? 'px-4 py-2.5 text-sm md:px-6 md:py-4 md:text-lg shadow-lg shadow-accent/10'
                      : 'px-2.5 py-1.5 text-[11px]'
                  }`}
                >
                  {step}
                </span>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className={`text-accent/60 ${
                      hero ? 'mx-3 text-lg md:mx-5 md:text-2xl' : 'mx-1.5 text-xs'
                    }`}
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
