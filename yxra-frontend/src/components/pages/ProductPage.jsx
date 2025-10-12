import { useParams } from "react-router-dom";
import { products } from "../../data/products";

function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id) ?? products[0];

  return (
    <main className="px-4 sm:px-6 lg:px-10 py-8 min-h-[70vh]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-gray-200 bg-white aspect-[3/4] overflow-hidden">
          <img src={product.image} alt={product.title} className="w-full h-full object-cover"/>
        </div>
        <div className="space-y-4">
          <h1 className="text-2xl md:text-3xl font-serif">{product.title}</h1>
          <p className="text-sm text-gray-600">{product.brand}</p>
          <p className="text-xl">£{product.price}</p>
          <div className="space-x-2">
            {product.sizes.map((s) => (
              <button key={s} className="border px-3 py-1 text-sm">{s}</button>
            ))}
          </div>
          <p className="text-gray-700 text-sm leading-relaxed">{product.description}</p>
          <button className="bg-black text-white px-6 py-2">Go to Checkout</button>
        </div>
      </div>
    </main>
  );
}

export default ProductPage;
