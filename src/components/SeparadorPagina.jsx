import './SeparadorPagina.css'

function SeparadorPagina() {
  return (
    <div className="separador-pagina" aria-hidden="true">
      <div className="separador-glow separador-glow-uno"></div>
      <div className="separador-glow separador-glow-dos"></div>

      <svg
        className="separador-svg"
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGradientBack" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--wave-cyan)" />
            <stop offset="45%" stopColor="var(--wave-blue-soft)" />
            <stop offset="100%" stopColor="var(--wave-purple-soft)" />
          </linearGradient>

          <linearGradient id="waveGradientFront" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--wave-blue-light)" />
            <stop offset="45%" stopColor="var(--wave-blue)" />
            <stop offset="100%" stopColor="var(--wave-purple)" />
          </linearGradient>

          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="25%" stopColor="var(--wave-line)" />
            <stop offset="70%" stopColor="var(--wave-line-purple)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>

        {/* Onda trasera con borde inferior curvo */}
        <path
          className="wave wave-back"
          d="
            M-40,118
            C140,40 320,55 500,125
            C675,193 835,185 1000,112
            C1160,42 1310,35 1480,88

            L1480,218

            C1300,238 1120,240 925,230
            C730,220 535,223 350,214
            C200,207 75,207 -40,214

            Z
          "
          fill="url(#waveGradientBack)"
        />

        {/* Onda frontal con borde inferior curvo */}
        <path
          className="wave wave-front"
          d="
            M-40,150
            C145,95 325,88 515,156
            C700,222 875,216 1040,160
            C1195,108 1325,102 1480,148

            L1480,235

            C1300,255 1125,256 940,245
            C735,233 540,237 335,229
            C190,224 70,224 -40,230

            Z
          "
          fill="url(#waveGradientFront)"
        />

        {/* Línea superior brillante */}
        <path
          className="wave-line"
          d="
            M-40,126
            C145,70 335,72 515,137
            C690,200 860,195 1025,132
            C1190,70 1325,68 1480,108
          "
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="3"
        />

        {/* Línea interna suave */}
        <path
          className="wave-line wave-line-two"
          d="
            M-40,170
            C160,118 350,112 535,174
            C720,235 890,228 1065,174
            C1220,128 1340,126 1480,160
          "
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="2"
        />

        {/* Línea inferior curva para que no se vea cortado */}
        <path
          className="wave-line wave-line-bottom"
          d="
            M-40,230
            C160,223 315,225 500,232
            C705,240 905,252 1105,244
            C1265,237 1370,230 1480,236
          "
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="2"
        />
      </svg>

      <div className="separador-particles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  )
}

export default SeparadorPagina