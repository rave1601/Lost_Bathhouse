export function SootlingArtwork({ clean = false }: { clean?: boolean }) {
  return (
    <div
      className={`sootling-art${clean ? " is-clean" : ""}`}
      role="img"
      aria-label={clean
        ? "The clean Sootling beams happily, its round shadow body free of mud and algae."
        : "The Sootling, a round shadow spirit with glowing eyes, coated in swamp mud and trailing algae."}
    >
      <div className="sootling-fallback" aria-hidden="true">
        <span className="sootling-sprout sprout-left" /><span className="sootling-sprout sprout-right" />
        <span className="sootling-algae algae-one" /><span className="sootling-algae algae-two" /><span className="sootling-algae algae-three" />
        <span className="sootling-mud mud-one" /><span className="sootling-mud mud-two" /><span className="sootling-mud mud-three" /><span className="sootling-mud mud-four" />
        <span className="sootling-eye eye-left"><i /></span><span className="sootling-eye eye-right"><i /></span>
        <span className="sootling-mouth" />
        <span className="sootling-drip drip-one" /><span className="sootling-drip drip-two" />
      </div>
    </div>
  );
}
