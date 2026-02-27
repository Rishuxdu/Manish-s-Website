export default function Footer() {
  const instaLink = "https://instagram.com/velvet_fragrance0"; // replace

  return (
    <footer className="mt-24 bg-black text-white">

      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Brand + Description */}
        <div className="text-center max-w-2xl mx-auto">

          <h2 className="text-lg sm:text-xl tracking-[0.25em] font-semibold mb-6">
            Velvet Fragrance
          </h2>

          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            At Velvet Fragrance, we curate refined scent experiences crafted 
            for presence, elegance, and confidence. Every bottle is selected 
            to leave a lasting impression — subtle, luxurious, unforgettable. 
            We don’t just sell perfumes. We deliver identity in a bottle.
          </p>

        </div>

        {/* Social Section */}
        <div className="flex justify-center mt-10">

          <a
            href={instaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center
                       w-10 h-10 sm:w-auto sm:h-auto
                       rounded-full sm:rounded-full
                       bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500
                       sm:px-6 sm:py-2.5
                       transition hover:scale-105 duration-300">

            {/* Mobile Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 sm:hidden text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M7.75 2C4.57 2 2 4.57 2 7.75v8.5C2 19.43 4.57 22 7.75 22h8.5C19.43 22 22 19.43 22 16.25v-8.5C22 4.57 19.43 2 16.25 2h-8.5zm0 2h8.5A3.75 3.75 0 0120 7.75v8.5A3.75 3.75 0 0116.25 20h-8.5A3.75 3.75 0 014 16.25v-8.5A3.75 3.75 0 017.75 4zm4.25 3.5a4.75 4.75 0 100 9.5 4.75 4.75 0 000-9.5zm0 2a2.75 2.75 0 110 5.5 2.75 2.75 0 010-5.5zm5.25-2.75a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z"/>
            </svg>

            {/* Desktop Text */}
            <span className="hidden sm:block text-white text-sm font-semibold">
              Follow on Insta
            </span>
          </a>

        </div>

        {/* Bottom Line */}
        <div className="mt-12 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Velvet Fragrance. All rights reserved.
        </div>

      </div>

    </footer>
  );
}