"use client"

import { useState } from "react"

export default function Home() {
  const [inverted, setInverted] = useState(false)
  const [showCeo, setShowCeo] = useState(false)

  return (
    <div
      className={`min-h-screen flex flex-col font-serif ${inverted ? "bg-black text-white" : "bg-white text-black"}`}
    >
      {/* Header */}
      <header className="text-center pt-6 pb-4">
        <p className="text-sm tracking-widest font-bold mb-1">OFFICIAL WEB PAGE</p>
        <h1 className="text-6xl font-bold tracking-tight mb-2">BLARCO</h1>
        <p className="text-base font-bold">Riga, Saktas iela 24 - 2</p>
        <p className="text-base font-bold">LV-1035, Latvia</p>
      </header>

      <div className={`w-full border-t-[3px] ${inverted ? "border-white" : "border-black"}`} />

      {/* Main Content */}
      <main className="flex-1 text-center px-4 pt-8">
        <p className="text-base font-bold mb-6">SIA BLARCO - Investment holding company based in Riga, Latvia</p>
        <p className="text-base font-bold mb-0">For any questions, please contact us using the following details -</p>
        <p className="text-base font-bold mb-6">info@siablarco.com</p>
        {showCeo && <p className="text-base font-bold">CEO, Chairman - Artjoms Blohins, +371 27077828</p>}
      </main>

      <div className="flex justify-center gap-4 py-4">
        <button
          onClick={() => setInverted(!inverted)}
          className={`px-4 py-2 font-bold border-2 ${inverted ? "border-white text-white hover:bg-white hover:text-black" : "border-black text-black hover:bg-black hover:text-white"} transition-colors`}
        >
          {inverted ? "Light Mode" : "Dark Mode"}
        </button>
        <button
          onClick={() => setShowCeo(!showCeo)}
          className={`px-4 py-2 font-bold border-2 ${inverted ? "border-white text-white hover:bg-white hover:text-black" : "border-black text-black hover:bg-black hover:text-white"} transition-colors`}
        >
          {showCeo ? "Hide CEO" : "Show CEO"}
        </button>
      </div>

      {/* Footer */}
      <footer className="mt-auto">
        <div className={`w-full border-t-[3px] ${inverted ? "border-white" : "border-black"}`} />
        <div className="py-4 text-center">
          <p className="text-base font-bold">Copyright 2021-2026. SIA BLARCO</p>
        </div>
      </footer>
    </div>
  )
}
