export default function DisplayFormat({ model, size }: { model: string; size: string }) {
  const square = model === "Spark Q+";
  return <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4">
    <div className={`flex max-h-full items-center justify-center rounded-lg border-4 border-slate-700 bg-navy shadow-lg ${square ? "aspect-square w-2/3" : "aspect-video w-full"}`}>
      <div className="p-2 text-center text-white"><span className="block text-xl font-semibold">{size}</span><span className="mt-1 block text-xs">{square ? "1:1" : "16:9"}</span></div>
    </div>
    <span className="text-xs text-slate-500">Formatdarstellung</span>
  </div>;
}
