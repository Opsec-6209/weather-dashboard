import { useState } from "react"
import { Search } from "lucide-react"

export default function SearchBar({ onSearch, loading, theme }) {
  const [value, setValue] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    if (value.trim()) onSearch(value)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto relative z-10">
      <div className={`
        flex items-center gap-3 px-5 py-3.5 rounded-2xl
        backdrop-blur-xl border transition-all duration-500
        ${theme.glassBg} ${theme.glassBorder}
        focus-within:border-white/40 focus-within:shadow-lg
      `}>
        <Search className={`w-5 h-5 flex-shrink-0 ${theme.textDim} transition-colors duration-500`} />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search city..."
          className={`
            flex-1 bg-transparent border-none outline-none text-lg font-medium
            placeholder:opacity-50 transition-colors duration-500
            ${theme.text}
          `}
          disabled={loading}
        />
        {loading && (
          <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"
            style={{ borderColor: theme.textDim.replace("text-", "").includes("white") ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.3)", borderTopColor: "transparent" }}
          />
        )}
      </div>
    </form>
  )
}
