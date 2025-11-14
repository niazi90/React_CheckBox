import React, { useState } from "react";
import "./checkbox.css";

const Checkbox = () => {
  const [checkbox, setCheckbox] = useState([]);

  const handleCheck = (event) => {
    const { value, checked } = event.target;

    if (checked) {
      setCheckbox([...checkbox, value]);
    } else {
      setCheckbox(checkbox.filter((item) => item !== value));
    }
  };

  return (
    <div className="checkbox-container">
      <h2>Select Your Skills</h2>

      <label className="custom-checkbox">
        <input type="checkbox" value="html" onChange={handleCheck} />
        <span className="checkmark"></span>
        HTML
      </label>

      <label className="custom-checkbox">
        <input type="checkbox" value="css" onChange={handleCheck} />
        <span className="checkmark"></span>
        CSS
      </label>

      <label className="custom-checkbox">
        <input type="checkbox" value="javascript" onChange={handleCheck} />
        <span className="checkmark"></span>
        JavaScript
      </label>

      <label className="custom-checkbox">
        <input type="checkbox" value="react" onChange={handleCheck} />
        <span className="checkmark"></span>
        React
      </label>

      <h3>Selected: {checkbox.join(", ")}</h3>
    </div>
  );
};

export default Checkbox;
