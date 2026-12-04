import { useState } from "react";
import axios from "axios";

const LANGUAGES = [
  { code: "hi", name: "Hindi" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "ja", name: "Japanese" },
];

export default function Translator() {
  const [inputText, setInputText] = useState("");
  const [targetLang, setTargetLang] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTranslate = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setLoading(true);
    setError("");
    setTranslatedText("");

    try {
      const response = await axios.post(
        import.meta.env.VITE_RAPIDAPI_URL,
        null,
        {
          params: {
            from: "en",
            to: targetLang,
            query: inputText,
          },
          headers: {
            "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
            "X-RapidAPI-Host": import.meta.env.VITE_RAPIDAPI_HOST,
          },
        }
      );

      setTranslatedText(
        response.data.translation ||
          response.data.trans ||
          response.data.translated_text ||
          response.data.translatedText ||
          JSON.stringify(response.data)
      );
    } catch (err) {
      setError("Translation failed. Check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md space-y-5">
      <h1 className="text-2xl font-bold">English Text Translator</h1>

      <form onSubmit={handleTranslate} className="space-y-4">
        <textarea
          rows={4}
          placeholder="Enter English text to translate..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div className="flex flex-wrap items-center gap-4">
          <select
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
            className="p-2.5 border rounded-lg bg-white"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? "Translating..." : "Translate"}
          </button>
        </div>
      </form>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      {translatedText && (
        <div className="p-4 bg-slate-100 rounded-lg border">
          <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
            Translated Output
          </p>
          <p className="text-lg font-medium">{translatedText}</p>
        </div>
      )}
    </div>
  );
}
