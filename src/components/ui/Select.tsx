import { useEffect, useRef, useState } from "react";

export type SelectOption = { value: string; name: string };
type SelectProps = {
  options: SelectOption[] | string[];
  value?: SelectOption | string;
  onChange: (value: SelectOption | string) => void;
};

const getLabel = (option: SelectOption | string) =>
  typeof option === "string" ? option : option.name;
const getKey = (option: SelectOption | string) =>
  typeof option === "string" ? option : option.value;

export default function Select({ options, value, onChange }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);
  const selectedValue = value ?? options[0];

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      )
        setIsOpen(false);
    };
    document.addEventListener("click", closeOnOutsideClick);
    return () => document.removeEventListener("click", closeOnOutsideClick);
  }, []);

  return (
    <div className={`ui-select ${isOpen ? "active" : ""}`} ref={selectRef}>
      <button
        className="ui-select__selected"
        onClick={() => setIsOpen((open) => !open)}
      >
        {getLabel(selectedValue)}
      </button>
      {isOpen && (
        <div className="ui-select__options">
          {options.map((option) => (
            <button
              className="option"
              key={getKey(option)}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
            >
              {getLabel(option)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
