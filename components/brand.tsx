import Image from "next/image";

// The transparent area in the original LP artwork forms the square frame.
export function Mark() {
  return <Image src="/logo.png" width={468} height={466} className="lp-mark" unoptimized loading="eager" alt="" />;
}

export function Brand() {
  return <span className="home-brand"><Mark /><span>pllana<span>.</span>io</span></span>;
}
