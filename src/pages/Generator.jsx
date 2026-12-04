import { useState, useCallback, useEffect } from "react";

export default function Generator() {
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [randomString, setRandomString] = useState("");
  const [copied, setCopied] = useState(false);

  const generateString = useCallback(() => {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+-=[]{}";

    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      result += chars[randomIndex];
    }
    setRandomString(result);
    setCopied(false);
  }, [length, includeNumbers, includeSymbols]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(randomString);
    setCopied(true);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-5">
      <h1 className="text-2xl font-bold">Random String Generator</h1>

      <div className="flex items-center gap-2">
        <input
          type="text"
          readOnly
          value={randomString}
          className="w-full p-3 border rounded-lg font-mono bg-slate-100"
        />
        <button
          onClick={copyToClipboard}
          className="px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div className="space-y-3">
        <label className="block font-medium">Length: {length}</label>
        <input
          type="range"
          min={6}
          max={32}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full"
        />

        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
            />
            Include Numbers
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
            />
            Include Symbols
          </label>
        </div>
      </div>

      <button
        onClick={generateString}
        className="w-full py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
      >
        Generate New String
      </button>
    </div>
  );
}
