export default class Guitar {
  constructor(guitarCanvas: HTMLCanvasElement) {
    this.canvas = guitarCanvas;
    this.ctx = this.canvas.getContext("2d");
  }

  private canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D | null;
  private isSharp: boolean | unknown;
  private root: string | unknown;
  private scale: string[] = [];
  notesOnString: string[][] = [];
  isToRender: boolean[][] = [];
  width = 800;
  height = 280;

  _guitarStrings: { [index: string]: string[][] } = {
    sharp: [
      [
        "E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
        "A#",
        "B",
        "C",
        "C#",
        "D",
        "D#",
        "E",
        "F",
        "F#",
      ], // first
      [
        "B",
        "C",
        "C#",
        "D",
        "D#",
        "E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
        "A#",
        "B",
        "C",
        "C#",
      ],
      [
        "G",
        "G#",
        "A",
        "A#",
        "B",
        "C",
        "C#",
        "D",
        "D#",
        "E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
      ],
      [
        "D",
        "D#",
        "E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
        "A#",
        "B",
        "C",
        "C#",
        "D",
        "D#",
        "E",
      ],
      [
        "A",
        "A#",
        "B",
        "C",
        "C#",
        "D",
        "D#",
        "E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
        "A#",
        "B",
      ],
      [
        "E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
        "A#",
        "B",
        "C",
        "C#",
        "D",
        "D#",
        "E",
        "F",
        "F#",
      ],
    ],
    flat: [
      [
        "E",
        "F",
        "G♭",
        "G",
        "A♭",
        "A",
        "B♭",
        "B",
        "C",
        "D♭",
        "D",
        "E♭",
        "E",
        "F",
        "G♭",
      ],
      [
        "B",
        "C",
        "D♭",
        "D",
        "E♭",
        "E",
        "F",
        "G♭",
        "G",
        "A♭",
        "A",
        "B♭",
        "B",
        "C",
        "D♭",
      ],
      [
        "G",
        "A♭",
        "A",
        "B♭",
        "B",
        "C",
        "D♭",
        "D",
        "E♭",
        "E",
        "F",
        "G♭",
        "G",
        "A♭",
        "A",
      ],
      [
        "D",
        "E♭",
        "E",
        "F",
        "G♭",
        "G",
        "A♭",
        "A",
        "B♭",
        "B",
        "C",
        "D♭",
        "D",
        "E♭",
        "E",
      ],
      [
        "A",
        "B♭",
        "B",
        "C",
        "D♭",
        "D",
        "E♭",
        "E",
        "F",
        "G♭",
        "G",
        "A♭",
        "A",
        "B♭",
        "B",
      ],
      [
        "E",
        "F",
        "G♭",
        "G",
        "A♭",
        "A",
        "B♭",
        "B",
        "C",
        "D♭",
        "D",
        "E♭",
        "E",
        "F",
        "G♭",
      ],
    ],
  };

  _setIsSharp(isSharp: boolean): void {
    this.isSharp = isSharp;
  }

  _defineIsSharp(scale: string[]): void {
    const note = scale.find((note) => note.length > 1);
    if (!note) {
      this._setIsSharp(true);
      return;
    }
    this._setIsSharp(note.split("")[1] === "#");
  }

  _getStrings() {
    return this._guitarStrings[this.isSharp ? "sharp" : "flat"];
  }

  renderGuitar(scale: string[]) {
    this.scale = scale;
    this.root = scale[0];
    this._defineIsSharp(scale);
    this.canvasGuitarSetup();
    this.getNotesOnFretBoard();
    this.renderGuitarNotes();
  }

  canvasGuitarSetup() {
    if (!this.ctx) {
      throw new Error("No canvas available");
    }
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.scale(6, 6);
    this.ctx.globalCompositeOperation = "source-over";
    this.ctx.lineWidth = 0.4;
    const x_coord = 8;
    const y_coord = 3;
    const fretboardWidth = 120;
    const fretboardHeight = 35;
    const y_coord_string = 3.3;
    const x_fret = x_coord;
    const y_fret = y_coord;
    this.ctx.strokeStyle = "#454957";
    this.ctx.fillStyle = "#242831";
    this.ctx.strokeRect(x_coord, y_coord, fretboardWidth, fretboardHeight);
    this.ctx.fillRect(x_coord, y_coord, fretboardWidth, fretboardHeight);

    for (let i = 2; i <= 36; i += 6) {
      // generate strings
      this.ctx.strokeStyle = "#676e7f";
      this.ctx.moveTo(x_coord, y_coord_string + i);
      this.ctx.lineTo(x_coord + 120, y_coord_string + i);
      this.ctx.stroke();
    }

    for (let i = 8; i <= 119; i += 8) {
      // generate frets
      this.ctx.moveTo(x_fret + i, y_fret);
      this.ctx.lineTo(x_fret + i, y_fret + fretboardHeight);
      this.ctx.stroke();
    }

    // sets fret numbers
    const step = 8.5;
    this.ctx.font = "4px Nunito, sans-serif";
    this.ctx.fillStyle = "#979ba9";
    this.ctx.fillText("5", x_coord + step * 4 + 1, 43);
    this.ctx.fillText("7", x_coord + step * 6, 43);
    this.ctx.fillText("9", x_coord + step * 8 - 1, 43);
    this.ctx.fillText("12", x_coord + step * 11 - 4, 43);
  }

  getNotesOnFretBoard() {
    for (let i = 0; i < 6; i++) {
      this.notesOnString[i] = this._getStrings()[i].filter((item) =>
        this.scale.includes(item),
      );
      this.isToRender[i] = this._getStrings()[i].map((item) =>
        this.notesOnString[i].includes(item),
      );
    }
  }

  renderGuitarNotes() {
    if (!this.ctx) throw new Error("No canvas available");
    this.ctx.save();
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";
    let y_coord = -0.5;
    for (let i = 0; i < 6; i++) {
      let x_coord = -4;
      y_coord += 6;

      for (let j = 0; j < 15; j++) {
        if (!this.isToRender[i][j]) {
          x_coord += 8; // if note is absent
        } else {
          this.ctx.beginPath();
          this.ctx.arc(x_coord + 8, y_coord, 2.2, 0, 2 * Math.PI);
          this.ctx.fillStyle =
            this._getStrings()[i][j] !== this.root ? "#b5e5ce" : "#baacff";
          this.ctx.fill();
          this.ctx.beginPath();
          const note = this._getStrings()[i][j];
          this.ctx.font =
            note.length > 1
              ? "700 2.5px Nunito, sans-serif"
              : "700 3px Nunito, sans-serif";
          this.ctx.fillStyle = "#161923";
          this.ctx.fillText(
            note,
            x_coord + 8,
            y_coord,
            3.6,
          );
          x_coord += 8;
        }
      }
    }
    this.ctx.restore();
  }
}
