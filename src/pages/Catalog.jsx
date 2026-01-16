import { useState } from "react";
import { products } from "../data/products";
import { Link } from "react-router-dom";
const Catalog = () => {
  const [search, setSearch] = useState("");

  //Filtering Logic
  const filteredProduct = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Product Catalog</h1>
      <input
        type="text"
        placeholder="Search Product..."
        className="w-full p-3 border rounded-lg mb-8 focus:ring-2 focus:ring-blue-500 outline-none"
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProduct.map((product) => (
          <div
            key={product.id}
            className="p-4 border rounded-xl hover:shadoe-lg transition"
          >
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-500">{product.price} THB</p>
            <Link to={`/product/${product.id}`}>View Details ⟶</Link>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Catalog;
