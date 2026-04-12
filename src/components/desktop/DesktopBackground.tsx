export function DesktopBackground() {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(109,40,217,0.15),transparent_32%),radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_30%),linear-gradient(140deg,#04070f_0%,#0b1223_28%,#10172b_52%,#0e2133_75%,#08101d_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.08),transparent_0.6%),radial-gradient(circle_at_72%_28%,rgba(255,255,255,0.05),transparent_0.5%),radial-gradient(circle_at_50%_100%,rgba(14,165,233,0.16),transparent_36%)] opacity-80" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '42px 42px',
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_18%,transparent_78%,rgba(0,0,0,0.35))]" />
    </>
  )
}
