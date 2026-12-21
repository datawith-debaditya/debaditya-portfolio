export default function Character() {
  return (
    <svg
      viewBox="0 0 460 470"
      role="img"
      aria-label="Anime character seen from behind, sitting on a glass ledge beside a laptop and a black cat, looking at the sky"
    >
      <defs>
        <clipPath id="cj">
          <path d="M168 236C136 246 124 296 126 344L130 412H322L326 344C328 296 316 246 284 236 262 224 190 224 168 236Z" />
        </clipPath>
        <clipPath id="ch">
          <path d="M158 158C146 116 158 76 196 62 204 42 232 36 242 52 276 48 300 78 298 112L322 108 303 132C306 152 300 168 292 186L286 170 276 200 266 180 252 208 240 184 222 210 212 184 196 204 188 180 172 194 170 172 150 182Z" />
        </clipPath>
        <linearGradient id="scr" x2="1" y2="1">
          <stop stopColor="#12337e" />
          <stop offset="1" stopColor="#0b1638" />
        </linearGradient>
      </defs>
      <g stroke="#0b1638" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        {/* laptop */}
        <path d="M14 300 100 314 106 402 22 396Z" fill="#dfe9fb" />
        <path d="M22 309 93 321 98 393 29 388Z" fill="url(#scr)" strokeWidth="2" />
        <g strokeWidth="4">
          <path d="M34 327 56 331" stroke="#ff5a45" />
          <path d="M63 332 82 335" stroke="#8fdcff" />
          <path d="M41 342 74 347" stroke="#ffe08a" />
          <path d="M42 356 60 358M67 359 84 361" stroke="#fff" />
          <path d="M36 370 64 373" stroke="#ff5a45" />
        </g>
        <path d="M18 396 112 402 130 412H8Z" fill="#b9cdf0" />
        {/* hips */}
        <path d="M138 384H314L322 412H130Z" fill="#1c2f66" />
        {/* arms */}
        <path
          d="M160 240C128 250 112 292 100 336 94 362 90 382 90 398L122 402C128 376 138 352 150 332Z"
          fill="#ff6a52"
        />
        <path
          d="M292 240C324 250 340 292 352 336 358 362 362 382 362 398L330 402C324 376 314 352 302 332Z"
          fill="#d63c30"
        />
        <path d="M92 396C88 404 88 412 96 412H120C126 410 124 402 121 398Z" fill="#ffd2b5" />
        <path d="M360 396C364 404 364 412 356 412H332C326 410 328 402 331 398Z" fill="#eeb08f" />
        {/* jacket */}
        <path
          d="M168 236C136 246 124 296 126 344L130 412H322L326 344C328 296 316 246 284 236 262 224 190 224 168 236Z"
          fill="#ff6a52"
        />
        <g clipPath="url(#cj)" stroke="none">
          <path d="M262 224C300 270 280 340 296 412H340V224Z" fill="#d63c30" />
          <path d="M120 372C180 388 250 384 330 366V420H120Z" fill="#d63c30" />
          <path d="M120 394H330V420H120Z" fill="#fff" />
          <path d="M268 394H330V420H262Z" fill="#c3d3f2" />
          <path d="M262 224C300 270 280 340 296 412H340V224Z" fill="url(#hd)" opacity=".16" />
        </g>
        <path
          d="M150 332C146 350 146 366 150 380M302 332C308 350 306 366 302 378M184 372C196 378 206 380 218 380"
          fill="none"
          strokeWidth="3"
        />
        <circle cx="222" cy="322" r="37" fill="#fff" strokeWidth="3" />
        <text
          x="222"
          y="333"
          textAnchor="middle"
          fontFamily="Zen Maru Gothic,sans-serif"
          fontWeight="700"
          fontSize="30"
          fill="#0b1638"
          stroke="none"
        >
          開発
        </text>
        {/* neck, hood, headphones */}
        <path d="M204 176H252V238H204Z" fill="#eeb08f" />
        <path
          d="M166 238C172 212 196 206 206 220 220 232 240 232 252 218 264 206 286 214 290 238 284 272 254 284 228 284 202 284 174 272 166 238Z"
          fill="#ff7f66"
        />
        <path d="M186 246C206 262 250 262 272 244" fill="none" strokeWidth="3" />
        {/* head */}
        <path
          d="M158 158C146 116 158 76 196 62 204 42 232 36 242 52 276 48 300 78 298 112L322 108 303 132C306 152 300 168 292 186L286 170 276 200 266 180 252 208 240 184 222 210 212 184 196 204 188 180 172 194 170 172 150 182Z"
          fill="#1b2a5c"
        />
        <g clipPath="url(#ch)" stroke="none">
          <path d="M262 40C290 90 270 150 250 214H330V40Z" fill="#101a40" />
          <path
            d="M164 118 176 98 182 112 198 88 206 106 222 82 232 102 246 86 250 108 238 122 226 112 212 130 202 116 188 134 180 122 166 138Z"
            fill="#6d93ea"
          />
        </g>
        <path d="M196 62C186 70 180 80 178 88M242 52C232 56 226 64 224 72" fill="none" strokeWidth="3" />
        <path d="M152 138C142 76 180 34 228 34 278 34 312 74 304 138" fill="none" strokeWidth="15" />
        <path d="M152 138C142 76 180 34 228 34 278 34 312 74 304 138" fill="none" stroke="#fff" strokeWidth="8" />
        <rect x="138" y="122" width="24" height="50" rx="12" fill="#fff" />
        <rect x="294" y="122" width="24" height="50" rx="12" fill="#c3d3f2" />
        {/* cat */}
        <path d="M408 404C410 436 424 444 420 462 416 474 400 470 402 460" fill="none" strokeWidth="15" />
        <path
          d="M408 404C410 436 424 444 420 462 416 474 400 470 402 460"
          fill="none"
          stroke="#25346b"
          strokeWidth="8"
        />
        <path
          d="M382 412C372 376 384 350 394 342L390 312 404 322H420L434 312 430 342C442 352 452 378 442 412Z"
          fill="#25346b"
        />
        <path
          d="M424 322 434 312 430 342C442 352 452 378 442 412H424C436 380 430 350 424 322Z"
          fill="#101a40"
          stroke="none"
        />
        <path d="M396 344C406 350 420 350 429 344" fill="none" stroke="#ff5a45" strokeWidth="6" />
      </g>
    </svg>
  );
}
