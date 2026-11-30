export function CleaningRoomArtwork() {
  return (
    <div className="cleaning-room-art" aria-hidden="true">
      <div className="room-fallback">
        <div className="washroom-wall" />
        <div className="washroom-beam beam-horizontal" />
        <div className="washroom-beam beam-vertical beam-left" />
        <div className="washroom-beam beam-vertical beam-right" />
        <div className="washroom-window"><span /><i /></div>
        <div className="washroom-shelf"><i /><i /><i /><i /><i /><i /></div>
        <div className="washroom-lantern lantern-left"><span /></div>
        <div className="washroom-lantern lantern-right"><span /></div>
        <div className="washroom-steam steam-left" />
        <div className="washroom-steam steam-right" />
        <div className="washroom-tub"><span /><i /><i /><i /><b /></div>
        <div className="washroom-bucket bucket-left"><i /><span /><b /></div>
        <div className="washroom-bucket bucket-right"><i /><span /><b /></div>
        <div className="washroom-brush brush-one"><i /></div>
        <div className="washroom-brush brush-two"><i /></div>
        <div className="washroom-sponge"><i /></div>
        <div className="washroom-floor" />
        <div className="washroom-water"><i /><i /><i /></div>
        <div className="washroom-shadows" />
      </div>
      <div className="washroom-atmosphere" />
    </div>
  );
}
