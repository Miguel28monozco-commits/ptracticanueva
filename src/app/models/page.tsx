export default function ModelsPage() {
  const models = [
    {
      id: 1,
      name: "Velocity R1",
      category: "Supersport",
      price: "$18,999",
      specs: "200 HP | 998cc",
      gradient: "from-zinc-800 to-black",
    },
    {
      id: 2,
      name: "Velocity CR-X",
      category: "Cafe Racer",
      price: "$14,500",
      specs: "110 HP | 890cc",
      gradient: "from-zinc-800 to-black",
    },
    {
      id: 3,
      name: "Velocity Strider",
      category: "Touring",
      price: "$21,000",
      specs: "150 HP | 1250cc",
      gradient: "from-zinc-800 to-black",
    },
    {
      id: 4,
      name: "Velocity Nighthawk",
      category: "Cruiser",
      price: "$16,200",
      specs: "125 HP | 1100cc",
      gradient: "from-zinc-800 to-black",
    },
  ];

  return (
    <div className="flex flex-col flex-1 pb-24">
      <div className="w-full bg-zinc-950 py-20 border-b border-zinc-800">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Our <span className="text-[#ea580c]">Models</span></h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Discover our lineup of precision-engineered machines. Each model is crafted with obsessive attention to detail.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 pt-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {models.map((model) => (
            <div 
              key={model.id} 
              className={`relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br ${model.gradient} p-8 group hover:border-zinc-600 transition-all duration-500 min-h-[300px] flex flex-col justify-between`}
            >
              {/* Decorative background element */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#ea580c]/5 rounded-full blur-3xl group-hover:bg-[#ea580c]/10 transition-colors duration-500"></div>
              
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="text-[#ea580c] font-semibold text-sm uppercase tracking-wider">{model.category}</span>
                  <h2 className="text-3xl font-bold mt-1 mb-2">{model.name}</h2>
                  <p className="text-zinc-400 font-mono text-sm">{model.specs}</p>
                </div>
                <div className="text-xl font-medium">{model.price}</div>
              </div>
              
              <div className="relative z-10 mt-12 flex justify-between items-end">
                <button className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm font-medium transition-colors">
                  View Details
                </button>
                <div className="w-32 h-20 bg-zinc-800/50 rounded-lg flex items-center justify-center opacity-50 border border-zinc-700/50">
                  <span className="text-xs text-zinc-500">Image Placeholder</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
