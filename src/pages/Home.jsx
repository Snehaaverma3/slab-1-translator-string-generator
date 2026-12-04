import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Slab 1 Workspace</h1>
        <p className="text-slate-600">
          Choose a utility below to translate text or generate random strings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          to="/translator"
          className="block p-6 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-indigo-400 transition"
        >
          <h2 className="text-xl font-semibold text-slate-900 mb-1">
            Text Translator
          </h2>
          <p className="text-sm text-slate-600">
            Translate English text into other languages using RapidAPI.
          </p>
        </Link>

        <Link
          to="/generator"
          className="block p-6 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-indigo-400 transition"
        >
          <h2 className="text-xl font-semibold text-slate-900 mb-1">
            Random String Generator
          </h2>
          <p className="text-sm text-slate-600">
            Generate customizable random strings quickly.
          </p>
        </Link>
      </div>
    </div>
  );
}
