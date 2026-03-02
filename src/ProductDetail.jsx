import { useParams } from "react-router-dom";
import perfumes from "../src/data/product";

export default function ProductDetail() {
  const { id } = useParams();

  const product = perfumes.find((item) => item.id === id);

  if (!product) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  return (
  <section className="bg-gray-50 min-h-screen">

    <div className="relative">
      <img
        src={product.image}
        alt={product.name}
        className="w-full object-cover"
      />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </div>

    <div className="max-w-4xl mx-auto px-6 -mt-10 relative z-10 bg-white rounded-t-3xl shadow-sm py-8">

      <h1 className="text-3xl font-bold">
        {product.name}
      </h1>

      <p className="text-gray-500 mt-2 italic">
        {product.tagline}
      </p>

      <p className="mt-6 whitespace-pre-line text-gray-700 leading-relaxed">
        {product.description}
      </p>

     

    </div>

  </section>
)
}