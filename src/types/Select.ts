import type { InstrumentOption } from "./Instrument";
import type { ScaleOption } from "./Scale";

export type SelectOption = ScaleOption | InstrumentOption | string;

export type SelectProps = {
  options: SelectOption[];
  value?: SelectOption;
  onChange: (value: SelectOption) => void;
};
