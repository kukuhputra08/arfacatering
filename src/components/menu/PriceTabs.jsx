export default function PriceTabs({ tiers, activeIndex, onSelect }) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {tiers.map((tier, index) => {
        const isActive = index === activeIndex
        return (
          <button
            key={tier.price}
            type="button"
            onClick={() => onSelect(index)}
            className={
              'rounded-full border-2 px-6 py-2 text-sm font-semibold transition-colors ' +
              (isActive
                ? 'border-primary bg-primary text-white'
                : 'border-primary/40 text-primary hover:border-primary')
            }
          >
            {tier.price}
          </button>
        )
      })}
    </div>
  )
}
