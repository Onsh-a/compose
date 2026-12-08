import { useMemo, useState } from "react";
import Chord from "js/helpers/Chord";
import RootNotes from "components/RootNotes";
import CanvasView from "components/CanvasView";

export default function ChordApplicaturePage() {
  const chord = useMemo(() => new Chord(), []);
  const [root, setRoot] = useState("C");
  const [isSharp, setIsSharp] = useState(true);
  const [chordType, setChordType] = useState("major");
  const updateAccidental = (nextIsSharp: boolean) => {
    chord.setIsSharp(nextIsSharp);
    setIsSharp(nextIsSharp);
    setRoot(
      chord.getNotes().find((note) => note === root) || chord.getNotes()[0],
    );
  };

  return (
    <section className="container applicature">
      <h2 className="applicature-title">Chord Applicature</h2>
      <div className="applicature-root">
        <h4>Choose root:</h4>
        <div className="applicature-root__alter">
          <button
            className={isSharp ? "active" : ""}
            onClick={() => updateAccidental(true)}
          >
            Sharp
          </button>
          <button
            className={!isSharp ? "active" : ""}
            onClick={() => updateAccidental(false)}
          >
            Flat
          </button>
        </div>
        <RootNotes notes={chord.getNotes()} root={root} onChange={setRoot} />
      </div>
      <div className="applicature-type">
        <h4>Choose chord type:</h4>
        <div className="applicature-type__types">
          {chord.getPatterns().map((type) => (
            <button
              key={type}
              className={type === chordType ? "active" : ""}
              onClick={() => setChordType(type)}
            >
              {type.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>
      <CanvasView
        className="applicature-chord"
        notes={chord.calcChord(root, chordType)}
        instrument="piano"
      />
    </section>
  );
}
