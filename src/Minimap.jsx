import { useId } from 'react'
import './minimap.css'

// Simplified north-up coastline. The beacon marks Sengkang in the northeast.
const island = 'M10 103 7 94 11 89 10 80 15 75 16 69 23 68 29 58 35 57 37 52 46 48 50 53 53 47 63 42 72 40 79 45 81 50 85 49 88 56 94 54 97 61 103 56 110 54 117 60 117 65 123 63 130 66 138 61 144 61 154 70 153 80 150 84 135 85 117 90 103 96 99 101 94 101 93 95 89 99 85 105 76 102 71 104 65 99 59 98 53 92 50 95 47 87 42 93 39 87 36 91 30 89 26 96 22 92 21 101 16 99 18 110 12 115 9 111Z'
const roads = 'M8 95 28 82 48 82 60 78 70 84 92 81 108 78 126 78 143 68 M23 91 48 87 64 94 78 97 90 99 102 93 130 84 150 80 M55 39 62 56 61 66 60 78 65 94 M65 51 76 51 84 61 104 64 117 70 129 71 134 76 139 83 M88 62 91 75 92 81 86 92 90 99 M106 65 103 79 102 93 M49 82 47 66 54 57 62 56 M63 80 79 86 86 92 M69 99 77 90 85 81 87 70 102 71 117 77 122 86'

export function Minimap() {
  const id = useId()
  const paint = name => `url(#${id}-${name})`

  return (
    <svg className="sg-minimap" viewBox="0 0 160 160" aria-hidden="true">
      <defs>
        <clipPath id={`${id}-rim`}><circle cx="80" cy="80" r="78" /></clipPath>
        <clipPath id={`${id}-land`}><path d={island} /></clipPath>
        <pattern id={`${id}-blocks`} width="11" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
          <rect width="11" height="13" fill="#dddeda" />
          <path d="M0 0H11V13 M0 6H11 M4 6V13" stroke="#fdfbf3" strokeWidth="1.3" fill="none" />
        </pattern>
        <pattern id={`${id}-sea`} width="30" height="25" patternUnits="userSpaceOnUse">
          <path d="M4 8h5m8 11h7" stroke="#d0faff" strokeWidth="1.7" />
        </pattern>
      </defs>

      <g clipPath={paint('rim')}>
        <rect width="160" height="160" fill="#85dcf4" />
        <rect width="160" height="160" fill={paint('sea')} />
        <g transform="translate(5 5) scale(.94)">
          {/* Johor and the islands off Singapore's coast */}
          <g fill="#a6deb5" stroke="#ddfaff" strokeWidth="1.5">
            <path d="M0 0H160V52L145 48 132 45 125 34 113 32 109 40 101 36 96 42 84 40 80 36 69 32 55 36 43 44 31 46 24 54 13 59 8 68 0 68Z" />
            <path d="M117 54 126 49 134 52 140 57 129 57 124 60Z M144 51 159 54V63L149 60Z M68 108 75 105 83 108 78 113 70 111Z M26 105 39 95 47 98 52 106 47 110 41 106 32 111Z M50 123 54 115 61 114 59 122 54 125Z M75 122 80 119 82 125 77 129Z" />
          </g>
          <path d="M14 52 40 37 54 37 62 47 M38 7 46 27 54 37 70 26 95 31 121 13 142 27" stroke="#f9faf0" strokeWidth="3" fill="none" />
          <path d={island} stroke="#e5feff" strokeWidth="3" fill={paint('blocks')} />
          <g clipPath={paint('land')}>
            <path fill="#87d8a6" d="M9 74 36 49 48 46 46 65 38 76 18 78Z M61 68 71 54 82 59 86 68 79 78 71 77 66 81Z M88 49 108 52 103 61 93 63Z M111 75 119 69 125 73 122 76Z M58 96 68 92 79 93 74 99Z M129 84 141 67 153 77Z" />
            <path fill="#91ddf6" d="M28 70 34 59 34 66 39 62 35 71Z M68 69 75 62 73 70 80 68 78 73 70 74Z M78 48 84 56 81 66 80 57 76 55Z" />
            <path d={roads} stroke="#b3b9c1" strokeWidth="3.4" fill="none" />
            <path d={roads} stroke="#fffef4" strokeWidth="2.4" fill="none" />
            <path d="M140 79 145 68M145 80 150 69" stroke="#fff" strokeWidth="1.5" />
          </g>

          <g transform="translate(105 65)">
            <circle r="10" fill="#234afa" fillOpacity=".22" />
            <circle className="sg-beacon" r="9" fill="none" stroke="#284efa" strokeWidth="1.8" />
            <circle r="8.5" fill="#1a274b" />
            <circle r="6.6" stroke="white" strokeWidth="2.4" fill="#254cff" />
          </g>
        </g>
      </g>

      <circle cx="80" cy="80" r="74" fill="none" stroke="#fffef5" strokeWidth="2" />
      <g fill="none" stroke="#18192b">
        <circle cx="80" cy="80" r="77" strokeWidth="5" />
        <path d="M4 80h8m136 0h8M80 148v8" strokeWidth="3" />
        <path d="M26 26l4 4m100 100 4 4M26 134l4-4m100-100 4-4" strokeWidth="2.4" />
      </g>
      <circle cx="80" cy="16" r="13" fill="#18192b" />
      <path d="M73 9h3v2h2v3h2v2h2v2h2V9h3v14h-3v-2h-3v-3h-2v-2h-3v7h-3Z" fill="#fffef5" />
    </svg>
  )
}
