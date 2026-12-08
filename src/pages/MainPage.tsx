import { useMemo, useState } from "react";
import Scale from "js/helpers/Scale";
import scales from "js/data/scales";
import instruments from "js/data/instruments";
import RootNotes from "components/RootNotes";
import Select from "components/ui/Select";
import type { SelectOption } from "types/Select";
import ScaleTable from "components/ScaleTable";
import CanvasView from "components/CanvasView";

export default function MainPage() {
  const [root, setRoot] = useState("C");
  const [scaleType, setScaleType] = useState("major");
  const [isSharp, setIsSharp] = useState(true);
  const [instrument, setInstrument] = useState("guitar");
  const scale = useMemo(
    () => new Scale(root, scaleType, isSharp),
    [root, scaleType, isSharp],
  );
  const notes = scale.getScale();
  const updateAccidental = (nextIsSharp: boolean) => {
    const convertedScale = new Scale(root, scaleType, isSharp);
    convertedScale.setIsSharp(nextIsSharp);
    setRoot(convertedScale.getScale()[0]);
    setIsSharp(nextIsSharp);
  };

  return (
    <>
      <section className="container">
        <div className="select-root select-wrapper">
          <h2 className="select-root__title">Choose the root note:</h2>
          <RootNotes notes={scale.getNotes()} root={root} onChange={setRoot} />
          <div className="select-root alter">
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
        </div>
        <div className="settings">
          <Select
            options={scales}
            value={scales.find((option) => option.value === scaleType)}
            onChange={(option) => setScaleType((option as SelectOption).value)}
          />
          <Select
            options={instruments}
            value={instruments.find((option) => option.value === instrument)}
            onChange={(option) => setInstrument((option as SelectOption).value)}
          />
        </div>
      </section>
      <section className="container">
        <ScaleTable notes={notes} />
      </section>
      <section className="container">
        <CanvasView notes={notes} instrument={instrument} />
      </section>
    </>
  );
}
