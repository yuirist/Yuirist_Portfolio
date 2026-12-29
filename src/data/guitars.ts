export const guitars = [
  {
    id: "nexg-2",
    brand: "Enya",
    name: "Nexg 2",
    subtitle: "Smart Acoustic-Electric Guitar",
    image: "/guitar1.png",
    width: 1025,
    height: 1534,
    // Black edges, so the photo fades into the black background.
    className: "bg-black text-white",
    imageClassName:
      "[mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)]",
    hotspots: [
      {
        x: 25.6,
        y: 10.8,
        title: "Custom Gold Tuning Machines",
        description:
          "Precision 18:1 ratio gold tuners for rock-solid stability in alternate fingerstyle tunings.",
      },
      {
        x: 38.5,
        y: 33.9,
        title: "Carbon Fiber Composite Body & Neck",
        description:
          "Seamless acoustic-electric carbon fiber frame engineered for maximum resonance and pitch stability.",
      },
      {
        x: 51.5,
        y: 77.6,
        title: "Color Touchscreen & DSP",
        description:
          "Onboard high-definition touchscreen for selecting onboard effects, drum tracks, loopers, and custom EQ presets.",
      },
      {
        x: 68.3,
        y: 65.2,
        title: "80W AR Bluetooth Speaker System",
        description:
          "Integrated high-fidelity speaker system delivering full acoustic projection without external amplification.",
      },
    ],
  },
  {
    id: "nova-go-sonic",
    brand: "Enya",
    name: "Nova Go Sonic",
    subtitle: "Smart Electric Guitar",
    image: "/guitar2.jpg",
    width: 365,
    height: 547,
    className: "bg-[#2ccad8] text-ink",
    imageClassName: "rounded-3xl",
    hotspots: [
      {
        x: 42.2,
        y: 7.9,
        title: "Precision Tuning Machines",
        description:
          "Custom black die-cast tuners designed for rock-solid tuning stability in alternate fingerstyle & electric tunings.",
      },
      {
        x: 47.7,
        y: 31.7,
        title: "Carbon Fiber Composite Neck & Fretboard",
        description:
          "Weatherproof and ultra-durable carbon fiber construction that stays perfectly straight regardless of temperature or humidity changes.",
      },
      {
        x: 50,
        y: 61.1,
        title: "Dual Humbucker Pickup System",
        description:
          "High-output humbuckers combined with built-in DSP for versatile acoustic simulations and high-gain electric tones.",
      },
      {
        x: 52.5,
        y: 86.2,
        title: "Smart DSP Effects & Built-In Speaker",
        description:
          "Integrated wireless speaker powered by an onboard S1 DSP chip with built-in effects (Overdrive, Delay, Reverb, Chorus) for playing anywhere.",
      },
    ],
  },
  {
    id: "jalur-gemilang",
    brand: "Tiger Rogen",
    name: "The Jalur Gemilang",
    subtitle: "Acoustic Guitar",
    image: "/guitar3.jpg",
    width: 480,
    height: 640,
    className: "bg-[#e9c06a] text-ink",
    imageClassName: "rounded-3xl",
    hotspots: [
      {
        x: 50.8,
        y: 6.6,
        title: "Classic Mahogany Headstock & Tuners",
        description:
          "Traditional 3+3 tuning peg setup with smooth gearing for delicate acoustic fingerstyle adjustments.",
      },
      {
        x: 51.5,
        y: 63.8,
        title: "Solid Spruce Top & Custom Rosette",
        description:
          "Solid Sitka Spruce top delivering warm, organic resonance and clear note articulation for fingerpicking.",
      },
      {
        x: 64.2,
        y: 56.6,
        title: "Venetian Cutaway & Pickup",
        description:
          "Provides easy access to higher frets with an under-saddle piezo pickup system for natural acoustic amplifications.",
      },
    ],
  },
] as const;
