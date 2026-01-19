import { useEffect, useState } from "react";

export default function HomeHero() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // trigger animation on load
    setAnimate(true);
  }, []);

  return (
    <section className="bg-[#ededed] w-full">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="grid grid-cols-2 items-center min-h-[650px]">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-5xl font-light tracking-wide leading-tight text-black">
              MINI BLUETOOTH <br /> SPEAKER
            </h1>

            <p className="mt-6 max-w-lg text-gray-600 leading-7">
              This compact, portable Mini Wireless Speaker from Palley is a must
              have for music lovers. You can have your choice of listening to
              music via Bluetooth, the audio jack, USB or even FM radio for up
              to an amazing 6 hours before it needs charging again!
            </p>

            <button
              className="
                group mt-12 relative overflow-hidden
                border border-black px-12 py-3
                text-sm tracking-widest text-black
                transition-all duration-300
              "
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                SHOP NOW
              </span>

              {/* hover fill animation */}
              <span
                className="
                  absolute inset-0
                  bg-black
                  translate-y-full
                  transition-transform duration-300
                  group-hover:translate-y-0
                "
              ></span>
            </button>
          </div>

          {/* RIGHT IMAGE */}
<div className="relative overflow-hidden perspective-[1200px]">

  <img
    src="https://palley-store-demo.myshopify.com/cdn/shop/files/banner1.jpg?v=1633579763&width=1109"
    alt="Mini Speaker"
    className="
      w-full object-cover
      transition-all duration-700 ease-out
      hover:scale-110
      hover:rotate-y-[-6deg]
      hover:shadow-2xl
    "
  />

</div>


        </div>
      </div>
    </section>
  );
}
