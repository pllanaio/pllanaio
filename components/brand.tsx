// The transparent area in the original LP artwork forms the square frame.
export function Mark() {
  // eslint-disable-next-line @next/next/no-img-element -- Fixed, pre-optimized LP artwork shared by all logo sizes.
  return <img decoding="async" src="/logo.png" width={468} height={466} className="lp-mark" loading="eager" alt="" />;
}

export function Brand() {
  return <span className="home-brand"><Mark /><span>pllana<span>.</span>io</span></span>;
}
