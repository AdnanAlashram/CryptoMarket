interface Props {
    status: string
  }
  
  export default function ConnectionStatus({ status }: Props) {
    const config = {
      connected: { color: "bg-emerald-500", text: "Live", shadow: "shadow-emerald-500/50" },
      connecting: { color: "bg-amber-500", text: "Connecting", shadow: "shadow-amber-500/50" },
      disconnected: { color: "bg-rose-500", text: "Offline", shadow: "shadow-rose-500/50" },
    }
  
    const current = config[status as keyof typeof config] || config.disconnected
  
    return (
      <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700">
        <span className={`relative flex h-2 w-2`}>
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${current.color} opacity-75`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${current.color} ${current.shadow} shadow-sm`}></span>
        </span>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">
          {current.text}
        </span>
      </div>
    )
  }