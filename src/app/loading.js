// Bottom-right loading spinner, like the one between missions.
export default function Loading() {
  return (
    <div className='min-h-[70vh]' role='status'>
      <div className='fixed bottom-6 right-6 z-50 flex items-center gap-3 font-ui text-xl font-bold uppercase tracking-wider hud-text-sm'>
        Loading
        <span className='h-7 w-7 animate-spin rounded-full border-[3px] border-white/25 border-t-white' />
      </div>
    </div>
  )
}
