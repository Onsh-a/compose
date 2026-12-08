export type ScaleNotesProps = {
  notes: string[];
};

export type RootNotesProps = {
  notes: string[];
  root: string;
  onChange: (note: string) => void;
};

export type CanvasViewProps = {
  notes: string[];
  instrument: string;
  className?: string;
};
