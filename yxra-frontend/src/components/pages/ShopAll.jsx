import { Link } from "react-router-dom";
import { products } from "../../data/products";

function ShopAll() {
  return (
    <main className="min-h-[70vh] px-4 sm:px-6 lg:px-10 py-6 grid grid-cols-12 gap-6">
      {/* Filters */}
      <aside className="col-span-12 md:col-span-3 border border-gray-200 p-4 bg-white h-fit sticky top-4">
        <h3 className="font-serif text-xl mb-3">Filter by</h3>
        <div className="space-y-3 text-sm">
          <div>
            <div className="flex justify-between"><span>Price</span><span>£0 - £300</span></div>
            <input type="range" min="0" max="300" className="w-full" />
          </div>
          <div>
            <p className="font-medium">Size</p>
            <div className="grid grid-cols-4 gap-2 mt-2">
              {["XS","S","M","L","XL"].map((s)=> (
                <label key={s} className="flex items-center gap-2 text-gray-700">
                  <input type="checkbox" /> {s}
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="font-medium">Brand</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {["ALLSAINTS","BERSHKA","ASOS","ABERCROMBIE"].map((b)=> (
                <span key={b} className="px-2 py-1 border text-xs">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Grid */}
      <section className="col-span-12 md:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <Link
            to={`/product/${p.id}`}
            key={p.id}
            className="group border border-gray-200 bg-white hover:shadow-md transition"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
            </div>
            <div className="p-2">
              <p className="text-xs text-gray-600">{p.brand}</p>
              <p className="text-sm">{p.title}</p>
              <p className="font-medium">£{p.price}</p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}

export default ShopAll;
