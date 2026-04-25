// MobileNumberInput.jsx
import React, { useState } from "react";

export default function MobileNumberInput({ onSendOtp }) {
  const [mobile, setMobile] = useState("");

  const handleSubmit = () => {
    if (!/^\d{10}$/.test(mobile)) {
      alert("Enter valid 10-digit mobile number");
      return;
    }
    onSendOtp(mobile);
  };

  return (
    <div>
      <h2>Register</h2>
      <input
        type="text"
        placeholder="Enter mobile number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />
      <button onClick={handleSubmit}>Send OTP</button>
    </div>
  );
}