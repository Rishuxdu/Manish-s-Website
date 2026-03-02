import { Link } from "react-router-dom";
import perfumes from "../src/data/product";

export default function Products() {
  return (
    <section className="py-10">

  <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">

    {perfumes.map((item) => (
  <Link
    to={`/product/${item.id}`}
    key={item.id}
    className="block p-1"
  >

        <div className="bg-white shadow-sm hover:shadow-md transition duration-300">

          <img
            src={item.image}
            alt={item.name}
            className="w-full aspect-square object-cover"
          />

          <div className="py-3 text-center">
            <h3 className="text-sm font-semibold tracking-wide">
              {item.name}
            </h3>

            <p className="text-gray-500 text-xs mt-1 italic">
              {item.tagline}
            </p>
          </div>

        </div>

      </Link>
    ))}

  </div>

</section>
  );
}