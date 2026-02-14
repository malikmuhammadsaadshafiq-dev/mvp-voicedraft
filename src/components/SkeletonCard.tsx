'use client'

export function SkeletonCard() {
  return (
    <div className="bg-white/[.07] backdrop-blur-xl rounded-2xl border border-white/[.1] p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full skeleton-shimmer rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 skeleton-shimmer rounded" />
          <div className="h-3 w-1/2 skeleton-shimmer rounded" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full skeleton-shimmer rounded" />
        <div className="h-3 w-5/6 skeleton-shimmer rounded" />
        <div className="h-3 w-4/6 skeleton-shimmer rounded" />
      </div>
      <div className="flex gap-2 pt-2">
        <div className="h-6 w-16 skeleton-shimmer rounded-full" />
        <div className="h-6 w-20 skeleton-shimmer rounded-full" />
      </div>
    </div>
  )
}