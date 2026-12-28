
import { useState } from "react";

export default function Home() {
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  // Function to generate password
  function generatePassword() {
    const capital = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const small = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const special = "@#$%&*!";

    const allCharacters = capital + small + numbers + special;

    // Add one character from each group
    let newPassword =
      capital[Math.floor(Math.random() * capital.length)] +
      small[Math.floor(Math.random() * small.length)] +
      numbers[Math.floor(Math.random() * numbers.length)] +
      special[Math.floor(Math.random() * special.length)];

    // Fill remaining 4 characters
    for (let i = 0; i < 4; i++) {
      newPassword += allCharacters[
        Math.floor(Math.random() * allCharacters.length)
      ];
    }

    // Shuffle the password
    newPassword = newPassword
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");

    setPassword(newPassword);
    setCopied(false);
  }

  // Function to copy password
  async function copyPassword() {
    if (password) {
      await navigator.clipboard.writeText(password);
      setCopied(true);
    }
  }

  return (
    <div className="password-page">
      <h1>Password Generator</h1>
      <p>Create a strong and secure password</p>

      <div className="password-box">
        <h3>Your Password</h3>

        <input
          type="text"
          value={password}
          placeholder="Click Generate Password"
          readOnly
        />

        <button onClick={generatePassword}>
          Generate Password
        </button>

        <button onClick={copyPassword}>
          {copied ? "Copied!" : "Copy Password"}
        </button>

        <h4>Password Requirements</h4>
        <p>✓ 8 Characters</p>
        <p>✓ Capital Letters (A-Z)</p>
        <p>✓ Small Letters (a-z)</p>
        <p>✓ Numbers (0-9)</p>
        <p>✓ Special Characters (@, #, $, %)</p>
      </div>
    </div>
  );
}
