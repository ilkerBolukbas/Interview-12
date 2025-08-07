import React, { useState } from "react";

const INITIAL_LIST = [
  { name: "Domates", value: 55.0 },
  { name: "Marul", value: 25.5 },
  { name: "Ekmek", value: 10.99 },
];

function App() {
  return <ItemValueList />;
}

const ItemValueList = () => {
  const [items, setItems] = useState(INITIAL_LIST);
  const [name, setName] = useState("");
  const [value, setValue] = useState("");

  const isValueValid = (val) => {
    const num = parseFloat(val);
    return !isNaN(num) && num >= 0 && /^\d+(\.\d{1,2})?$/.test(val);
  };

  const handleAdd = () => {
    if (name.trim() !== "" && isValueValid(value)) {
      setItems([...items, { name, value: parseFloat(value) }]);
      setName("");
      setValue("");
    }
  };

  const handleRemove = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const isFormValid = name.trim() !== "" && isValueValid(value);

  return (
    <div style={{ maxWidth: 400, margin: "0 auto" }}>
      <h2>Ürün Listesi</h2>
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Ürün adı"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Fiyat"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          step="0.01"
          min="0"
        />
        <button onClick={handleAdd} disabled={!isFormValid}>
          Ekle
        </button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item, index) => (
          <li
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "6px",
              borderBottom: "1px solid #ccc",
              paddingBottom: "4px",
            }}
          >
            <span>{item.name}</span>
            <span>${item.value.toFixed(2)}</span>
            <button
              onClick={() => handleRemove(index)}
              style={{
                color: "red",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ItemValueList;
