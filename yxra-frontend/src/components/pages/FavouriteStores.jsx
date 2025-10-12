const logos = [
  { name: "Bershka", url: "https://upload.wikimedia.org/wikipedia/commons/5/59/Bershka_logo.svg" },
  { name: "Abercrombie & Fitch", url: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Abercrombie_%26_Fitch_logo_%282017%29.svg" },
  { name: "AllSaints", url: "https://upload.wikimedia.org/wikipedia/commons/4/4b/AllSaints_logo.svg" },
  { name: "Adidas", url: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" },
  { name: "Barbour", url: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Barbour_logo.svg" },
];

function FavouriteStores() {
  return (
    <main className="px-4 sm:px-6 lg:px-10 py-6 min-h-[70vh] grid grid-cols-12 gap-6">
      <aside className="col-span-12 md:col-span-3 border p-4 bg-white h-fit">
        <h3 className="font-serif text-xl mb-4">Filter by</h3>
        <div className="space-y-4 text-sm">
          <div>
            <div className="flex justify-between"><span>Price</span><span>£0 - £300</span></div>
            <input type="range" min="0" max="300" className="w-full" />
          </div>
          <div>
            <p className="font-medium">Category</p>
            <div className="flex gap-2 mt-2 flex-wrap">
              {["Dresses","Tops","Bottoms","Shoes"].map((c)=> (
                <label key={c} className="flex items-center gap-2">
                  <input type="checkbox"/> {c}
                </label>
              ))}
            </div>
          </div>
        </div>
      </aside>
      <section className="col-span-12 md:col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-6 items-center">
        {logos.map((l) => (
          <div key={l.name} className="border border-gray-200 bg-white p-6 flex items-center justify-center aspect-video">
            <img src={l.url} alt={l.name} className="max-h-16 object-contain"/>
          </div>
        ))}
      </section>
    </main>
  );
}

export default FavouriteStores;
