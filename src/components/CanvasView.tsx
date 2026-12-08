import { useEffect, useRef } from "react";
import Guitar from "js/helpers/Guitar";
import Keyboard from "js/helpers/Keyboard";

type CanvasViewProps = {
  notes: string[];
  instrument: string;
  className?: string;
};

export default function CanvasView({
  notes,
  instrument,
  className = "",
}: CanvasViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderers = useRef<{ guitar: Guitar; keyboard: Keyboard } | null>(null);

  useEffect(() => {
    if (canvasRef.current)
      renderers.current = {
        guitar: new Guitar(canvasRef.current),
        keyboard: new Keyboard(canvasRef.current),
      };
  }, []);
  useEffect(() => {
    if (!renderers.current) return;
    if (instrument === "piano")
      renderers.current.keyboard.renderKeyboard(notes);
    else renderers.current.guitar.renderGuitar(notes);
  }, [notes, instrument]);

  return (
    <canvas
      className={`canvas scale-canvas ${className}`}
      ref={canvasRef}
      height="280"
      width="800"
    />
  );
}
