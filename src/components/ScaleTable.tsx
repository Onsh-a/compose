const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII"];

export default function ScaleTable({ notes }: { notes: string[] }) {
  return (
    <div className="scale">
      <h2 className="scale__title">Current scale:</h2>
      <table className="scale__table">
        <tbody>
          <tr>
            <td>Step:</td>
            {notes.map((_, index) => (
              <td key={index}>{romanNumerals[index]}</td>
            ))}
          </tr>
          <tr>
            <td>Note:</td>
            {notes.map((note) => (
              <td key={note}>{note}</td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
