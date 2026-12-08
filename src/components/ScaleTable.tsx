import type { ScaleNotesProps } from "types/Components";

const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII"];

export default function ScaleTable({ notes }: ScaleNotesProps) {
  return (
    <div className="scale">
      <div className="scale__heading">
        <h2 className="scale__title">Scale notes</h2>
        <span className="scale__count">{notes.length} notes</span>
      </div>
      <ol className="scale__notes" aria-label="Notes in scale order">
        {notes.map((note, index) => (
          <li
            key={index}
            className={index === 0 ? "scale__note scale__note--root" : "scale__note"}
          >
            <span className="scale__pitch">{note}</span>
            <span className="scale__degree">
              {index === 0 ? "Root" : romanNumerals[index]}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
