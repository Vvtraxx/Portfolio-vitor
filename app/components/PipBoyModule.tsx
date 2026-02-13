"use client"

import { useEffect, useState } from "react"

export default function PipBoyModule() {
  const [booted, setBooted] = useState(false)
  const [mode, setMode] = useState<"nuclear" | "stealth">("nuclear")
  const [hp, setHp] = useState(0)
  const [xp, setXp] = useState(0)
  const [skill, setSkill] = useState(0)

  // Boot animation
  useEffect(() => {
    const timer = setTimeout(() => setBooted(true), 1200)

    // Stats animation
    let h = 0
    let x = 0
    let s = 0

    const interval = setInterval(() => {
      if (h < 90) setHp(++h)
      if (x < 70) setXp(++x)
      if (s < 85) setSkill(++s)
    }, 20)

    // Boot sound
    const audio = new Audio("/boot.mp3")
    audio.volume = 0.4
    audio.play().catch(() => {})

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [])

  return (
    <div className={`pipboy-container ${mode}`}>

      <div className="pipboy-header">
        VAULT-117 • ID: VK-2099
        <button
          className="mode-toggle"
          onClick={() =>
            setMode(mode === "nuclear" ? "stealth" : "nuclear")
          }
        >
          MODE
        </button>
      </div>

      <div className="pipboy-screen">

        {!booted && <div className="boot-screen">INITIALIZING...</div>}

        {booted && (
          <>
            <img
              src="/sua-foto.png"
              className="pipboy-image hologram"
              alt="Vitor"
            />

            <div className="radar"></div>

            <div className="energy-bar">
              <div className="energy-fill"></div>
            </div>

            <div className="pipboy-stats">
              <p>HP {hp}%</p>
              <p>XP {xp}%</p>
              <p>SKILL {skill}%</p>
            </div>

            <div className="terminal">
              <p className="typing">
                STATUS: ONLINE...
              </p>
            </div>

            <div className="particles"></div>
            <div className="scanline"></div>
            <div className="crt-noise"></div>
          </>
        )}
      </div>
    </div>
  )
}
