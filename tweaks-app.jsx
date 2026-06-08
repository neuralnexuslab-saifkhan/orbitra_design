/* ============================================================
   ORBITRA — Tweaks panel (React island)
   Applies accent color, fonts, and motion to the vanilla page
   via CSS variables + a body class.
   ============================================================ */

// inject alternative font families so the swaps are available
(function injectFonts() {
  var l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Sora:wght@400;500;600;700&family=Syne:wght@600;700;800&family=Figtree:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
  document.head.appendChild(l);
})();

const ACCENTS = {
  Violet:   { a: '#7c3aed', l: '#a78bfa', rgb: '124,58,237' },
  Indigo:   { a: '#4f56e8', l: '#9aa0f8', rgb: '79,86,232' },
  Azure:    { a: '#2563eb', l: '#93c5fd', rgb: '37,99,235' },
  Emerald:  { a: '#0d9488', l: '#5eead4', rgb: '13,148,136' },
  Magenta:  { a: '#c026d3', l: '#ec7bf6', rgb: '192,38,211' }
};

const DISPLAY_FONTS = {
  'Clash Display': "'Clash Display', sans-serif",
  'Space Grotesk': "'Space Grotesk', sans-serif",
  'Sora':          "'Sora', sans-serif",
  'Syne':          "'Syne', sans-serif"
};

const BODY_FONTS = {
  'DM Sans':            "'DM Sans', system-ui, sans-serif",
  'Figtree':            "'Figtree', system-ui, sans-serif",
  'Plus Jakarta Sans':  "'Plus Jakarta Sans', system-ui, sans-serif"
};

const ORBITRA_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "Violet",
  "displayFont": "Clash Display",
  "bodyFont": "DM Sans",
  "motion": true
}/*EDITMODE-END*/;

function OrbitraTweaks() {
  const { useTweaks, TweaksPanel, TweakSection, TweakSelect, TweakColor, TweakToggle } = window;
  const [t, setTweak] = useTweaks(ORBITRA_TWEAK_DEFAULTS);

  React.useEffect(() => {
    const root = document.documentElement;
    const ac = ACCENTS[t.accent] || ACCENTS.Violet;
    root.style.setProperty('--accent', ac.a);
    root.style.setProperty('--accent-light', ac.l);
    root.style.setProperty('--accent-glow', 'rgba(' + ac.rgb + ',0.5)');
    root.style.setProperty('--accent-soft', 'rgba(' + ac.rgb + ',0.12)');
    root.style.setProperty('--accent-border', 'rgba(' + ac.rgb + ',0.28)');
  }, [t.accent]);

  React.useEffect(() => {
    document.documentElement.style.setProperty('--font-display', DISPLAY_FONTS[t.displayFont] || DISPLAY_FONTS['Clash Display']);
  }, [t.displayFont]);

  React.useEffect(() => {
    document.documentElement.style.setProperty('--font-body', BODY_FONTS[t.bodyFont] || BODY_FONTS['DM Sans']);
  }, [t.bodyFont]);

  React.useEffect(() => {
    document.body.classList.toggle('motion-off', !t.motion);
  }, [t.motion]);

  // map accent names → swatch colors for the color control
  const accentSwatches = Object.keys(ACCENTS).map((k) => ACCENTS[k].a);
  const accentByHex = {};
  Object.keys(ACCENTS).forEach((k) => { accentByHex[ACCENTS[k].a] = k; });

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Brand" />
      <TweakColor
        label="Accent"
        value={(ACCENTS[t.accent] || ACCENTS.Violet).a}
        options={accentSwatches}
        onChange={(hex) => setTweak('accent', accentByHex[hex] || 'Violet')}
      />
      <TweakSection label="Typography" />
      <TweakSelect
        label="Display font"
        value={t.displayFont}
        options={Object.keys(DISPLAY_FONTS)}
        onChange={(v) => setTweak('displayFont', v)}
      />
      <TweakSelect
        label="Body font"
        value={t.bodyFont}
        options={Object.keys(BODY_FONTS)}
        onChange={(v) => setTweak('bodyFont', v)}
      />
      <TweakSection label="Motion" />
      <TweakToggle
        label="Animations"
        value={t.motion}
        onChange={(v) => setTweak('motion', v)}
      />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<OrbitraTweaks />);
