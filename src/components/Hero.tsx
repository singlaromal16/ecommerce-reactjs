function Hero() {
  return (
    <section className="bg-green-50">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-green-500 font-semibold mb-4">
            NEW COLLECTION 2026
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Discover Your
            <span className="text-green-500"> Style</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Discover amazing products, great prices and a shopping experience
            designed for you.
          </p>

          <a
            href="#products"
            className="inline-block mt-8 bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Shop Now
          </a>
        </div>

        {/* Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Modern clothing store"
            className="w-full h-80 md:h-[450px] object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
