import React from "react";


type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

function SearchBar({ value, onChange }: SearchBarProps) {
 
  function handleInputChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    onChange(event.target.value);
  }

  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      className="w-full border px-3 py-2 rounded-md"
      value={value}
      onChange={handleInputChange}
    />
  );
}

export default SearchBar;
