/**
 * Rich symmetrical South Indian temple heritage framing for the emerging ivory
 * invitation reveal sheet. Layers the repository's existing transparent
 * artwork (mandapam, gopurams, banana leaf jasmine garlands, brass lamps,
 * embroidery weave) with a radiating lotus-kolam mandala and carved corner
 * filigree so the background feels ceremonial and abundant around the
 * handwritten "Rahul Weds Oviya" calligraphy.
 */
export function TempleRevealDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Rich antique-gold kolam embroidery weave across the warm ivory cotton paper */}
      <div
        className="absolute inset-0 opacity-[0.34]"
        style={{
          backgroundImage: 'url(/images/art/embroidery-pattern.svg)',
          backgroundSize: '230px 230px',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Subtle temple mandapam architecture spanning delicately behind the calligraphy */}
      <img
        src="/images/art/mandapam.webp"
        alt=""
        draggable={false}
        className="absolute bottom-[4%] left-1/2 w-[112vw] max-w-[920px] -translate-x-1/2 object-contain opacity-[0.17] sm:bottom-[3%] sm:w-[86vw] sm:opacity-[0.2]"
      />

      {/* Radiating sacred lotus-kolam mandala centered directly behind the cursive names */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 360 360"
          className="h-[min(86vw,540px)] w-[min(86vw,540px)] text-[#9A7137]/[0.18]"
          fill="none"
        >
          <circle cx="180" cy="180" r="168" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 5" />
          <circle cx="180" cy="180" r="154" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="180" cy="180" r="126" stroke="currentColor" strokeWidth="0.7" strokeDasharray="4 4" />
          <circle cx="180" cy="180" r="102" stroke="currentColor" strokeWidth="0.8" />
          {/* 8-petal sacred lotus halo */}
          <path d="M180 26C198 68 198 112 180 142C162 112 162 68 180 26Z" stroke="currentColor" strokeWidth="0.85" />
          <path d="M180 334C198 292 198 248 180 218C162 248 162 292 180 334Z" stroke="currentColor" strokeWidth="0.85" />
          <path d="M26 180C68 162 112 162 142 180C112 198 68 198 26 180Z" stroke="currentColor" strokeWidth="0.85" />
          <path d="M334 180C292 162 248 162 218 180C248 198 292 198 334 180Z" stroke="currentColor" strokeWidth="0.85" />
          <path d="M71 71C114 86 144 116 154 154C116 144 86 114 71 71Z" stroke="currentColor" strokeWidth="0.8" />
          <path d="M289 71C246 86 216 116 206 154C244 144 274 114 289 71Z" stroke="currentColor" strokeWidth="0.8" />
          <path d="M71 289C114 274 144 244 154 206C116 216 86 246 71 289Z" stroke="currentColor" strokeWidth="0.8" />
          <path d="M289 289C246 274 216 244 206 206C244 216 274 246 289 289Z" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Soft sunlit golden radial center glow so the calligraphy stays crisp & prominent */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 48% at 50% 48%, rgba(255, 252, 242, 0.86) 0%, rgba(251, 244, 228, 0.36) 58%, rgba(154, 113, 55, 0.12) 100%)',
        }}
      />

      {/* Double antique-gold hairline border */}
      <div className="absolute inset-2 border border-[#B9944E]/62 sm:inset-4" />
      <div className="absolute inset-3 border border-[#9A7137]/34 sm:inset-5" />

      {/* Ornate temple corner filigree brackets on all 4 corners */}
      {(['tl', 'tr', 'bl', 'br'] as const).map((corner) => {
        const posClass = {
          tl: 'top-3 left-3 sm:top-5 sm:left-5 rotate-0',
          tr: 'top-3 right-3 sm:top-5 sm:right-5 rotate-90',
          br: 'bottom-3 right-3 sm:bottom-5 sm:right-5 rotate-180',
          bl: 'bottom-3 left-3 sm:bottom-5 sm:left-5 -rotate-90',
        }[corner];
        return (
          <svg
            key={corner}
            viewBox="0 0 64 64"
            fill="none"
            className={`absolute h-11 w-11 text-[#9A7137]/65 sm:h-16 sm:w-16 ${posClass}`}
          >
            <path d="M2 52V10C2 5.58 5.58 2 10 2H52" stroke="currentColor" strokeWidth="1.2" />
            <path d="M8 40V11C8 9.34 9.34 8 11 8H40" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.8" />
            <path d="M8 8C17 8 22 13 22 22C13 22 8 17 8 8Z" stroke="currentColor" strokeWidth="1" />
            <path d="M24 2C26 8 30 10 36 10" stroke="currentColor" strokeWidth="0.85" />
            <path d="M2 24C8 26 10 30 10 36" stroke="currentColor" strokeWidth="0.85" />
            <circle cx="14" cy="14" r="1.8" fill="currentColor" />
            <circle cx="2" cy="56" r="1.6" fill="currentColor" />
            <circle cx="56" cy="2" r="1.6" fill="currentColor" />
          </svg>
        );
      })}

      {/* Ornate vertical temple pilaster side rails */}
      <div className="temple-side-rail temple-side-rail--left absolute inset-y-6 left-4 hidden sm:block md:left-7" />
      <div className="temple-side-rail temple-side-rail--right absolute inset-y-6 right-4 hidden sm:block md:right-7" />

      {/* Tall carved diamond temple borders along both mobile & desktop edges */}
      <svg
        viewBox="0 0 28 400"
        preserveAspectRatio="none"
        className="absolute inset-y-12 left-2.5 h-[calc(100%-6rem)] w-3.5 text-[#9A7137]/48 sm:left-6 sm:w-5"
        fill="none"
      >
        <line x1="6" y1="0" x2="6" y2="400" stroke="currentColor" strokeWidth="1" />
        <line x1="22" y1="0" x2="22" y2="400" stroke="currentColor" strokeWidth="1" />
        <path
          d="M14 14 L20 26 L14 38 L8 26 Z M14 68 L19 78 L14 88 L9 78 Z M14 122 L20 134 L14 146 L8 134 Z M14 254 L20 266 L14 278 L8 266 Z M14 312 L19 322 L14 332 L9 322 Z M14 362 L20 374 L14 386 L8 374 Z"
          stroke="currentColor"
          strokeWidth="0.95"
        />
        <circle cx="14" cy="200" r="4" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="14" cy="200" r="1.6" fill="currentColor" />
      </svg>

      <svg
        viewBox="0 0 28 400"
        preserveAspectRatio="none"
        className="absolute inset-y-12 right-2.5 h-[calc(100%-6rem)] w-3.5 text-[#9A7137]/48 sm:right-6 sm:w-5"
        fill="none"
      >
        <line x1="6" y1="0" x2="6" y2="400" stroke="currentColor" strokeWidth="1" />
        <line x1="22" y1="0" x2="22" y2="400" stroke="currentColor" strokeWidth="1" />
        <path
          d="M14 14 L20 26 L14 38 L8 26 Z M14 68 L19 78 L14 88 L9 78 Z M14 122 L20 134 L14 146 L8 134 Z M14 254 L20 266 L14 278 L8 266 Z M14 312 L19 322 L14 332 L9 322 Z M14 362 L20 374 L14 386 L8 374 Z"
          stroke="currentColor"
          strokeWidth="0.95"
        />
        <circle cx="14" cy="200" r="4" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="14" cy="200" r="1.6" fill="currentColor" />
      </svg>

      {/* Symmetrical carved temple gopurams framing left & right sides */}
      <img
        src="/images/art/gopuram.webp"
        alt=""
        draggable={false}
        className="absolute bottom-[3%] left-[-12%] w-[48vw] max-w-[345px] object-contain opacity-[0.34] sm:bottom-[3%] sm:left-[-3%] sm:w-[33vw] sm:opacity-[0.4] md:left-[2%]"
      />
      <img
        src="/images/art/gopuram.webp"
        alt=""
        draggable={false}
        className="absolute right-[-12%] bottom-[3%] w-[48vw] max-w-[345px] -scale-x-100 object-contain opacity-[0.34] sm:right-[-3%] sm:bottom-[3%] sm:w-[33vw] sm:opacity-[0.4] md:right-[2%]"
      />

      {/* Banana leaf & hanging jasmine garlands draping across top-left, top-center, and top-right with soft wind sway */}
      <img
        src="/images/art/leaves.webp"
        alt=""
        draggable={false}
        className="garland-sway-left absolute top-[-1%] left-[-4%] w-[44vw] max-w-[290px] object-contain opacity-[0.82] will-change-transform sm:left-0 sm:w-[27vw]"
      />
      <img
        src="/images/art/leaves.webp"
        alt=""
        draggable={false}
        className="garland-sway-left absolute top-[-3%] left-1/2 hidden w-[26vw] max-w-[260px] -translate-x-1/2 object-contain opacity-[0.45] will-change-transform md:block"
      />
      <img
        src="/images/art/leaves.webp"
        alt=""
        draggable={false}
        className="garland-sway-right absolute top-[-1%] right-[-4%] w-[44vw] max-w-[290px] -scale-x-100 object-contain opacity-[0.82] will-change-transform sm:right-0 sm:w-[27vw]"
      />

      {/* Traditional antique-gold brass kuthuvilakku temple lamps grounding both bottom corners */}
      <img
        src="/images/art/lamp-kolam.webp"
        alt=""
        draggable={false}
        className="absolute bottom-[3.5%] left-[3%] w-[24vw] max-w-[168px] object-contain opacity-[0.94] sm:bottom-[4%] sm:left-[6%] sm:w-[15vw]"
      />
      <img
        src="/images/art/lamp-kolam.webp"
        alt=""
        draggable={false}
        className="absolute right-[3%] bottom-[3.5%] w-[24vw] max-w-[168px] -scale-x-100 object-contain opacity-[0.94] sm:right-[6%] sm:bottom-[4%] sm:w-[15vw]"
      />

      {/* Subtle antique-gold bottom center flourish anchor */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 text-[#9A7137]/65 sm:bottom-5">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#9A7137]/55 sm:w-14" />
        <span className="text-[10px]">❖</span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#9A7137]/55 sm:w-14" />
      </div>
    </div>
  );
}
