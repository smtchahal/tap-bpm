import { useUpdateOffer } from '../appUpdate'

export function UpdateToast() {
  const offer = useUpdateOffer()
  if (!offer) return null

  return (
    // data-panel keeps key presses on these buttons from counting as taps.
    <div
      data-panel
      role="status"
      className="absolute inset-x-4 top-[max(1rem,env(safe-area-inset-top))] z-40 mx-auto flex max-w-sm items-center gap-2 rounded-xl border border-white/10 bg-[#1c1c1c] py-2 pl-4 pr-2 text-sm text-white"
    >
      <p className="flex-1">New version ready</p>
      <button
        type="button"
        onClick={offer.apply}
        className="min-h-11 rounded-lg bg-violet-600 px-4 font-semibold"
      >
        Update
      </button>
      <button type="button" onClick={offer.dismiss} className="min-h-11 px-3 text-white/60">
        Not now
      </button>
    </div>
  )
}
