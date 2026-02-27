export default function Navbar() {
  const phoneNumber = "9569774058";
  const message = "Hi, I am interested in your perfume collection.";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <nav className="fixed top-0 left-0 w-full z-50
                    bg-white/30 backdrop-blur-2xl
                    border-b border-white/30
                    shadow-[0_10px_40px_rgba(0,0,0,0.06)]">

      <div className="max-w-7xl mx-auto 
                      flex items-center justify-between
                      px-4 sm:px-6 lg:px-8
                      py-3 sm:py-4">

        {/* Brand */}
        <h3 className="text-sm sm:text-lg lg:text-xl
                       tracking-[0.15em] sm:tracking-[0.25em]
                       font-semibold text-gray-900">
          Velvet Fragrance
        </h3>

        {/* Right Side */}
        <div className="flex items-center gap-3 sm:gap-6">

          {/* Phone */}
          <a
            href={`tel:+${phoneNumber}`}
            className="flex items-center justify-center
                       w-8 h-8 sm:w-auto sm:h-auto
                       rounded-full sm:rounded-none
                       hover:bg-black/5
                       transition">

            {/* Mobile Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 sm:hidden text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.516 2.064a2 2 0 01-.45 1.89l-1.27 1.27a16.001 16.001 0 006.586 6.586l1.27-1.27a2 2 0 011.89-.45l2.064.516A2 2 0 0121 16.72V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>

            {/* Desktop Text */}
            <span className="hidden sm:block text-sm text-gray-600 hover:text-black whitespace-nowrap">
              +91 9569774058
            </span>
          </a>

          {/* WhatsApp */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center
                       w-8 h-8 sm:w-auto sm:h-auto
                       rounded-full sm:rounded-full
                       bg-green-500 sm:px-6 sm:py-2.5
                       hover:bg-green-600
                       transition">

            {/* Mobile Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 sm:hidden text-white"
              viewBox="0 0 32 32"
              fill="currentColor"
            >
              <path d="M16 .4C7.6.4.8 7.2.8 15.6c0 2.7.7 5.3 2 7.6L.4 31.6l8.6-2.3c2.2 1.2 4.7 1.9 7.3 1.9 8.4 0 15.2-6.8 15.2-15.2S24.4.4 16 .4zm0 27.6c-2.3 0-4.5-.6-6.4-1.7l-.5-.3-5.1 1.4 1.4-5-.3-.5c-1.2-2-1.9-4.2-1.9-6.6C3.2 8.7 9 2.9 16 2.9S28.8 8.7 28.8 15.6 23 28 16 28z"/>
            </svg>

            {/* Desktop Text */}
            <span className="hidden sm:block text-white text-sm font-semibold">
              WhatsApp
            </span>
          </a>

        </div>

      </div>
    </nav>
  );
}