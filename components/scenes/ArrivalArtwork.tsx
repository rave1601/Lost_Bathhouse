export function ArrivalArtwork() {
  return (
    <div className="arrival-world" aria-hidden="true">
      <div className="arrival-sky" />
      <div className="arrival-moon" />
      <div className="arrival-ridge arrival-ridge-far" />
      <div className="arrival-ridge arrival-ridge-near" />
      <div className="arrival-forest arrival-forest-far" />
      <div className="arrival-bathhouse">
        <div className="arrival-roof"><i /><i /><i /></div>
        <div className="arrival-building">
          <span className="bathhouse-sign">湯</span>
          <i /><i /><i /><i /><i />
        </div>
        <div className="arrival-foundation" />
      </div>
      <div className="arrival-steam arrival-steam-one" />
      <div className="arrival-steam arrival-steam-two" />
      <div className="arrival-water" />
      <div className="arrival-bank arrival-bank-front" />
      <div className="witch-placement">
        <div className="witch-fallback">
          <div className="witch-hat"><span /></div>
          <div className="witch-hair"><i /><i /><i /><i /><i /></div>
          <div className="witch-face">
            <i className="witch-brow witch-brow-left" /><i className="witch-brow witch-brow-right" />
            <i className="witch-eye witch-eye-left" /><i className="witch-eye witch-eye-right" />
            <i className="witch-nose" /><i className="witch-cheek witch-cheek-left" /><i className="witch-cheek witch-cheek-right" />
            <i className="witch-smile" />
          </div>
          <div className="witch-neck" />
          <div className="witch-sleeve witch-sleeve-left" /><div className="witch-sleeve witch-sleeve-right" />
          <div className="witch-robe">
            <i className="witch-collar" /><i className="witch-brooch" />
            <span className="robe-embroidery embroidery-one">✦</span><span className="robe-embroidery embroidery-two">✧</span><span className="robe-embroidery embroidery-three">✦</span>
            <i className="robe-hem" />
          </div>
          <div className="witch-hand witch-hand-left" /><div className="witch-hand witch-hand-right" />
          <div className="witch-cane"><i /></div>
        </div>
      </div>
      <div className="arrival-foreground arrival-foreground-left" />
      <div className="arrival-foreground arrival-foreground-right" />
      <div className="arrival-particles" />
      <div className="arrival-vignette" />
    </div>
  );
}
