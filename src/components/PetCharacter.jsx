import { useId } from "react";

const PALETTES = {
  bubbles: {
    top: "#FFFDFB",
    bottom: "#F3E6EC",
    stroke: "#B39CA9",
    accent: "#F8BBD0",
    eggSpot: "#F5C6D6",
    label: "Playful white bunny",
    headTop: 108,
    eyeY: 173,
    eyeSpan: 32,
    cheekY: 191,
    cheekSpan: 48,
    mouthY: 193,
  },
  nibbles: {
    top: "#FFA970",
    bottom: "#E76E3C",
    stroke: "#9E4F32",
    accent: "#FFF4E8",
    dark: "#66392B",
    eggSpot: "#F49A6A",
    label: "Mischievous orange fox",
    headTop: 112,
    eyeY: 172,
    eyeSpan: 33,
    cheekY: 190,
    cheekSpan: 48,
    mouthY: 192,
  },
  pebble: {
    top: "#CAD7F4",
    bottom: "#9FB2DF",
    stroke: "#7286B2",
    flipper: "#B4E3D9",
    belly: "#FFF3D2",
    beak: "#F7AE82",
    eggSpot: "#B4C6EE",
    label: "Determined pastel penguin",
    headTop: 106,
    eyeY: 164,
    eyeSpan: 28,
    cheekY: 180,
    cheekSpan: 44,
    mouthY: 182,
  },
  coco: {
    top: "#E2B993",
    bottom: "#C49166",
    stroke: "#8B5E3F",
    snout: "#A46F4B",
    eggSpot: "#D9AC84",
    label: "Relaxed brown capybara",
    headTop: 122,
    eyeY: 165,
    eyeSpan: 42,
    cheekY: 187,
    cheekSpan: 55,
    mouthY: 193,
  },
  poppy: {
    top: "#FFC9DF",
    bottom: "#F79EC4",
    stroke: "#C76792",
    gills: "#F471A6",
    belly: "#FFE6F1",
    eggSpot: "#F9B2D0",
    label: "Optimistic pink axolotl",
    headTop: 106,
    eyeY: 162,
    eyeSpan: 33,
    cheekY: 178,
    cheekSpan: 48,
    mouthY: 178,
  },
};

export default function PetCharacter({
  character = "bubbles",
  level = 2,
  mood = "happy",
  equipped,
  egg = false,
  celebrate = false,
  className = "",
}) {
  const gradient = useId().replace(/:/g, "");
  const key = PALETTES[character] ? character : "bubbles";
  const p = PALETTES[key];
  const isEgg = egg || level === 1;
  const sleepy = mood === "sleepy";
  const topY = isEgg ? 82 : p.headTop;

  return (
    <svg
      viewBox="0 0 360 330"
      className={`pet-character ${celebrate ? "celebrate" : ""} ${className}`}
      role="img"
      aria-label={`${p.label}${isEgg ? " in a sleepy spotted egg" : ""}${equipped ? ` wearing a ${equipped}` : ""}`}
    >
      <defs>
        <linearGradient id={gradient} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={p.top} />
          <stop offset="100%" stopColor={p.bottom} />
        </linearGradient>
      </defs>
      <ellipse
        cx="180"
        cy="293"
        rx="88"
        ry="13"
        fill="#76608B"
        opacity=".12"
        className="pet-shadow"
      />
      <g className={`pet-body ${sleepy ? "pet-sleepy" : ""}`}>
        {isEgg ? (
          <>
            <path
              d="M90 212C90 144 139 74 180 74C221 74 270 144 270 212C270 302 90 302 90 212Z"
              fill={`url(#${gradient})`}
              stroke={p.stroke}
              strokeWidth="3"
            />
            <path
              d="M94 214l22-13 20 11 20-15 24 14 23-13 21 14 20-10 24 14"
              fill="none"
              stroke={p.stroke}
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity=".28"
            />
            <ellipse
              cx="134"
              cy="138"
              rx="12"
              ry="16"
              transform="rotate(28 134 138)"
              fill={p.eggSpot}
              opacity=".85"
            />
            <ellipse
              cx="222"
              cy="152"
              rx="10"
              ry="14"
              transform="rotate(-24 222 152)"
              fill={p.eggSpot}
              opacity=".85"
            />
            <ellipse
              cx="145"
              cy="252"
              rx="14"
              ry="10"
              fill={p.top}
              opacity=".75"
            />
            <ellipse
              cx="230"
              cy="239"
              rx="10"
              ry="13"
              fill={p.top}
              opacity=".65"
            />
            <path
              d="M158 96q14-10 23-7"
              fill="none"
              stroke="white"
              strokeWidth="7"
              strokeLinecap="round"
              opacity=".7"
            />
            {/* Sleepy eyes on egg */}
            <path
              d="M142 182q9 6 18 0M200 182q9 6 18 0"
              fill="none"
              stroke="#403446"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <ellipse cx="132" cy="196" rx="11" ry="6" fill="#F4A8B8" opacity=".65" />
            <ellipse cx="228" cy="196" rx="11" ry="6" fill="#F4A8B8" opacity=".65" />
            <path
              d="M172 198q8 8 16 0"
              fill="none"
              stroke="#403446"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            {/* BUBBLES (Playful Bunny) */}
            {key === "bubbles" && (
              <>
                {/* Bunny Ears */}
                <path
                  d="M138 124C122 86 124 46 144 46C162 46 164 88 158 118Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                <path
                  d="M142 114C133 88 134 59 145 59C154 59 155 88 151 112Z"
                  fill={p.accent}
                />
                <path
                  d="M222 124C238 86 236 46 216 46C198 46 196 88 202 118Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                <path
                  d="M218 114C227 88 226 59 215 59C206 59 205 88 209 112Z"
                  fill={p.accent}
                />
                {/* Feet */}
                <ellipse
                  cx="146"
                  cy="275"
                  rx="20"
                  ry="12"
                  fill={p.bottom}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                <ellipse
                  cx="214"
                  cy="275"
                  rx="20"
                  ry="12"
                  fill={p.bottom}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Chubby Body */}
                <path
                  d="M126 226C116 254 134 277 180 277C226 277 244 254 234 226C228 206 214 198 180 198C146 198 132 206 126 226Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Little Arms */}
                <path
                  d="M128 219C106 222 103 242 119 246C128 248 135 240 137 231"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M232 219C254 222 257 242 241 246C232 248 225 240 223 231"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Round Fluffy Head */}
                <ellipse
                  cx="180"
                  cy="168"
                  rx="68"
                  ry="59"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Belly */}
                <ellipse cx="180" cy="245" rx="30" ry="20" fill="#FFFFFF" opacity=".6" />
              </>
            )}

            {/* NIBBLES (Mischievous Fox) */}
            {key === "nibbles" && (
              <>
                {/* Fluffy Fox Tail */}
                <path
                  d="M214 252C264 268 308 232 297 188C290 164 266 172 254 196C245 214 234 234 214 240Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M294 185C298 197 293 213 282 220C276 205 278 190 294 185Z"
                  fill={p.accent}
                />
                {/* Fox Ears */}
                <path
                  d="M117 148C105 104 114 70 128 68C144 68 156 98 160 122Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M124 134C118 106 123 84 131 83C140 83 147 104 150 121Z"
                  fill={p.accent}
                />
                <path
                  d="M243 148C255 104 246 70 232 68C216 68 204 98 200 122Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M236 134C242 106 237 84 229 83C220 83 213 104 210 121Z"
                  fill={p.accent}
                />
                {/* Paws / Feet */}
                <ellipse
                  cx="148"
                  cy="274"
                  rx="17"
                  ry="11"
                  fill={p.dark}
                  stroke={p.stroke}
                  strokeWidth="2.5"
                />
                <ellipse
                  cx="212"
                  cy="274"
                  rx="17"
                  ry="11"
                  fill={p.dark}
                  stroke={p.stroke}
                  strokeWidth="2.5"
                />
                {/* Body */}
                <path
                  d="M135 218C124 252 142 276 180 276C218 276 236 252 225 218C218 200 205 196 180 196C155 196 142 200 135 218Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Cream Chest Bib */}
                <path
                  d="M158 214C155 242 164 265 180 265C196 265 205 242 202 214Z"
                  fill={p.accent}
                />
                {/* Front Legs */}
                <path
                  d="M148 228v38M212 228v38"
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Fox Head */}
                <path
                  d="M111 168C111 128 142 110 180 110C218 110 249 128 249 168C249 198 222 216 180 216C138 216 111 198 111 168Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Cream Cheek Patches */}
                <path
                  d="M113 175C128 168 152 180 180 213C144 214 118 200 113 175Z"
                  fill={p.accent}
                />
                <path
                  d="M247 175C232 168 208 180 180 213C216 214 242 200 247 175Z"
                  fill={p.accent}
                />
              </>
            )}

            {/* PEBBLE (Determined Penguin) */}
            {key === "pebble" && (
              <>
                {/* Penguin Feet */}
                <ellipse
                  cx="144"
                  cy="275"
                  rx="22"
                  ry="11"
                  fill={p.beak}
                  stroke={p.stroke}
                  strokeWidth="2.8"
                />
                <ellipse
                  cx="216"
                  cy="275"
                  rx="22"
                  ry="11"
                  fill={p.beak}
                  stroke={p.stroke}
                  strokeWidth="2.8"
                />
                {/* Mint Flippers */}
                <path
                  d="M107 188C82 208 77 242 92 248C105 253 116 232 119 214Z"
                  fill={p.flipper}
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M253 188C278 208 283 242 268 248C255 253 244 232 241 214Z"
                  fill={p.flipper}
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                {/* Plump Penguin Body */}
                <path
                  d="M106 206C106 142 135 106 180 106C225 106 254 142 254 206C254 256 226 276 180 276C134 276 106 256 106 206Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Cream Face + Belly */}
                <path
                  d="M126 168C126 142 146 132 162 142C171 148 189 148 198 142C214 132 234 142 234 168C234 182 225 191 229 208C236 244 214 268 180 268C146 268 124 244 131 208C135 191 126 182 126 168Z"
                  fill={p.belly}
                />
              </>
            )}

            {/* COCO (Relaxed Capybara) */}
            {key === "coco" && (
              <>
                {/* Small Round Ears */}
                <ellipse
                  cx="126"
                  cy="126"
                  rx="13"
                  ry="15"
                  transform="rotate(-22 126 126)"
                  fill={p.snout}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                <ellipse
                  cx="228"
                  cy="125"
                  rx="13"
                  ry="15"
                  transform="rotate(22 228 125)"
                  fill={p.snout}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Stubby Capybara Legs */}
                <ellipse
                  cx="136"
                  cy="270"
                  rx="18"
                  ry="13"
                  fill={p.bottom}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                <ellipse
                  cx="224"
                  cy="270"
                  rx="18"
                  ry="13"
                  fill={p.bottom}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Cozy Plump Body */}
                <path
                  d="M95 218C95 162 122 120 180 120C238 120 267 162 267 218C267 259 235 274 180 274C125 274 95 259 95 218Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Front Paws */}
                <path
                  d="M148 250v22M212 250v22"
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Big Rounded Cocoa Snout */}
                <ellipse
                  cx="180"
                  cy="183"
                  rx="33"
                  ry="25"
                  fill={p.snout}
                  stroke={p.stroke}
                  strokeWidth="2.5"
                />
                {/* Nostrils */}
                <ellipse cx="168" cy="175" rx="3.2" ry="4.5" fill="#4E3121" />
                <ellipse cx="192" cy="175" rx="3.2" ry="4.5" fill="#4E3121" />
              </>
            )}

            {/* POPPY (Optimistic Axolotl) */}
            {key === "poppy" && (
              <>
                {/* Tail curving on right */}
                <path
                  d="M224 248C268 258 292 228 272 206C258 192 238 214 226 232Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Left Frilly Gills */}
                <path
                  d="M116 144C82 126 70 138 78 150C86 159 102 156 113 156C78 156 68 172 79 182C90 190 105 178 114 170C84 182 80 198 92 203C103 207 113 191 120 180Z"
                  fill={p.gills}
                  stroke={p.stroke}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                {/* Right Frilly Gills */}
                <path
                  d="M244 144C278 126 290 138 282 150C274 159 258 156 247 156C282 156 292 172 281 182C270 190 255 178 246 170C276 182 280 198 268 203C257 207 247 191 240 180Z"
                  fill={p.gills}
                  stroke={p.stroke}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                {/* Sitting Legs */}
                <ellipse
                  cx="142"
                  cy="266"
                  rx="18"
                  ry="14"
                  fill={p.bottom}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                <ellipse
                  cx="218"
                  cy="266"
                  rx="18"
                  ry="14"
                  fill={p.bottom}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                {/* Plump Body */}
                <path
                  d="M134 218C124 252 142 273 180 273C218 273 236 252 226 218C218 198 204 194 180 194C156 194 142 198 134 218Z"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
                <ellipse cx="180" cy="240" rx="28" ry="22" fill={p.belly} />
                {/* Cute Little Arms */}
                <path
                  d="M134 214C114 220 112 241 127 244C135 245 142 238 144 228"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M226 214C246 220 248 241 233 244C225 245 218 238 216 228"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Smooth Wide Head */}
                <ellipse
                  cx="180"
                  cy="162"
                  rx="68"
                  ry="55"
                  fill={`url(#${gradient})`}
                  stroke={p.stroke}
                  strokeWidth="3"
                />
              </>
            )}

            {/* SHARED EYES, CHEEKS & MOUTH */}
            <g className="pet-eyes">
              {sleepy ? (
                <>
                  <path
                    d={`M${180 - p.eyeSpan - 9} ${p.eyeY}q9 6 18 0M${180 + p.eyeSpan - 9} ${p.eyeY}q9 6 18 0`}
                    fill="none"
                    stroke="#36283D"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <ellipse
                    cx={180 - p.eyeSpan}
                    cy={p.eyeY}
                    rx={key === "poppy" ? 7.5 : 10}
                    ry={key === "poppy" ? 9 : 12}
                    fill="#2D2234"
                  />
                  <ellipse
                    cx={180 + p.eyeSpan}
                    cy={p.eyeY}
                    rx={key === "poppy" ? 7.5 : 10}
                    ry={key === "poppy" ? 9 : 12}
                    fill="#2D2234"
                  />
                  <circle
                    cx={180 - p.eyeSpan + 3}
                    cy={p.eyeY - 4}
                    r={key === "poppy" ? 2.4 : 3.5}
                    fill="white"
                  />
                  <circle
                    cx={180 + p.eyeSpan + 3}
                    cy={p.eyeY - 4}
                    r={key === "poppy" ? 2.4 : 3.5}
                    fill="white"
                  />
                  {key !== "poppy" && (
                    <>
                      <circle
                        cx={180 - p.eyeSpan - 3}
                        cy={p.eyeY + 3.5}
                        r="1.7"
                        fill="white"
                        opacity=".8"
                      />
                      <circle
                        cx={180 + p.eyeSpan - 3}
                        cy={p.eyeY + 3.5}
                        r="1.7"
                        fill="white"
                        opacity=".8"
                      />
                    </>
                  )}
                </>
              )}
            </g>

            {/* Rosy Cheeks */}
            <ellipse
              cx={180 - p.cheekSpan}
              cy={p.cheekY}
              rx="12"
              ry="6.5"
              fill={key === "poppy" ? "#F787B5" : "#F39DB1"}
              opacity=".65"
            />
            <ellipse
              cx={180 + p.cheekSpan}
              cy={p.cheekY}
              rx="12"
              ry="6.5"
              fill={key === "poppy" ? "#F787B5" : "#F39DB1"}
              opacity=".65"
            />

            {/* Character-specific Noses & Smiles */}
            {key === "pebble" ? (
              <ellipse
                cx="180"
                cy={p.mouthY - 4}
                rx="13"
                ry="8.5"
                fill={p.beak}
                stroke={p.stroke}
                strokeWidth="2.4"
              />
            ) : key === "coco" ? (
              <path
                d="M180 181v10M172 194q8 6 16 0"
                fill="none"
                stroke="#4E3121"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            ) : (
              <>
                {key === "bubbles" && (
                  <ellipse cx="180" cy="184" rx="4" ry="2.8" fill="#EB8DA7" />
                )}
                {key === "nibbles" && (
                  <ellipse cx="180" cy="183" rx="4.5" ry="3.2" fill="#47281F" />
                )}
                {mood === "excited" || celebrate ? (
                  <path
                    d={`M169 ${p.mouthY - 3}q11 0 22 0-2 20-11 18-9-2-11-18`}
                    fill="#D96B8D"
                    stroke="#3A2B40"
                    strokeWidth="2.5"
                  />
                ) : key === "poppy" ? (
                  <path
                    d={`M164 ${p.mouthY - 2}q16 14 32 0`}
                    fill="none"
                    stroke="#B84B7A"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d={`M170 ${p.mouthY}q5 7 10 0 5 7 10 0`}
                    fill="none"
                    stroke="#3A2B40"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                )}
              </>
            )}

            {/* Level 3+ Sprout */}
            {level >= 3 && (
              <g transform={`translate(0, ${topY - 107})`}>
                <path
                  d="M177 107q-12-25 5-28 15 3 1 28"
                  fill="#A2CBA3"
                  stroke="#6C9C77"
                  strokeWidth="2.5"
                />
                <path
                  d="M177 107q17-28 28-16-1 17-23 18"
                  fill="#BFE0B0"
                  stroke="#6C9C77"
                  strokeWidth="2.5"
                />
              </g>
            )}

            {/* Level 4+ Cozy Badge/Scarf */}
            {level >= 4 && (
              <path
                d="M145 215q35 16 70 0l-6 24-29 10-29-10Z"
                fill="#F7C780"
                stroke="#C69B64"
                strokeWidth="2"
              />
            )}

            {/* Level 5+ Crown or Equipped Crown */}
            {(equipped === "crown" || (level >= 5 && equipped !== "hat")) && (
              <g transform={`translate(0, ${topY - 100})`}>
                <path
                  d="M148 100l-9-35 23 15 18-25 18 25 23-15-9 35Z"
                  fill="#F5CE72"
                  stroke="#BD934D"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <circle cx="180" cy="86" r="4.5" fill="#C49EDE" />
              </g>
            )}

            {/* Equipped Party Hat */}
            {equipped === "hat" && (
              <g transform={`translate(0, ${topY - 110})`}>
                <path
                  d="M150 111l32-66 30 66Z"
                  fill="#F4B39D"
                  stroke="#B88387"
                  strokeWidth="2.8"
                />
                <path
                  d="M161 89l30-24M153 105l48-28"
                  stroke="#FDE5A0"
                  strokeWidth="6"
                />
                <circle cx="182" cy="45" r="7.5" fill="#C0A4E5" />
              </g>
            )}
          </>
        )}

        {sleepy && (
          <text
            x="265"
            y="104"
            fill="#86709D"
            fontFamily="Nunito, sans-serif"
            fontSize="23"
            fontWeight="800"
            className="sleep-z"
          >
            z Z
          </text>
        )}
      </g>

      {celebrate && (
        <g className="pet-sparkles" fill="#BA91DF">
          <path d="M61 116l5 12 12 5-12 5-5 12-5-12-12-5 12-5ZM298 175l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
          <circle cx="285" cy="105" r="5" fill="#EDB58C" />
          <circle cx="75" cy="234" r="4" fill="#94C8A6" />
        </g>
      )}
    </svg>
  );
}
