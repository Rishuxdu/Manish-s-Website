const perfumes = [
  { name: "White Oud", tagline: "Pure elegance in every drop.", image: "/images/white-oud.jpg" },
  { name: "White Musk", tagline: "Soft. Clean. Addictive.", image: "/images/white-musk.jpg" },
  { name: "Musk Rijali", tagline: "Royal depth with timeless warmth.", image: "/images/musk-rijali.jpg" },
  { name: "Mitti", tagline: "Earthy calm after the first rain.", image: "/images/mitti.jpg" },
  { name: "White Jesmine", tagline: "Floral purity with graceful charm.", image: "/images/white-jesmine.jpg" },
  { name: "Red Rose", tagline: "Bold romance in every note.", image: "/images/red-rose.jpg" },
  { name: "Velvet Musk", tagline: "Smooth luxury that lingers.", image: "/images/velvet-musk.jpg" },
  { name: "Levender French", tagline: "Calm sophistication with a French touch.", image: "/images/levender-french.jpg" },
  { name: "Sandalwood", tagline: "Deep woody richness for true connoisseurs.", image: "/images/sandalwood.jpg" },
  { name: "Firdaus", tagline: "Fresh green serenity.", image: "/images/firdaus.jpg" },
  { name: "Red Oud", tagline: "Dark intensity with fiery character.", image: "/images/red-oud.jpg" },
  { name: "Yellow Oud", tagline: "Warm golden aura of luxury.", image: "/images/yellow-oud.jpg" },
  { name: "Gucci Flora", tagline: "Playful floral elegance.", image: "/images/gucci-flora.jpg" },
  { name: "Agr Oud", tagline: "Rare depth for bold personalities.", image: "/images/agr-oud.jpg" },
  { name: "Khus", tagline: "Cooling freshness with earthy strength.", image: "/images/khus.jpg" },
  
  { name: "Kasturi Musk", tagline: "Traditional musk with royal depth.", image: "/images/kasturi-musk.jpg" },
  { name: "Parijat", tagline: "Delicate floral grace.", image: "/images/parijat.jpg" },
  { name: "Motiya", tagline: "Classic jasmine elegance.", image: "/images/motiya.jpg" },
  { name: "Purple Oud", tagline: "Mysterious and unforgettable.", image: "/images/purple-oud.jpg" },
  { name: "Sandalimitti", tagline: "Earth meets wood in perfect harmony.", image: "/images/sandalimitti.jpg" },
];
export default function Products() {
  return (
    <section className="py-10">

  <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">

    {perfumes.map((item, index) => (
      <div key={index} className="p-1">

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

      </div>
    ))}

  </div>

</section>
  );
}