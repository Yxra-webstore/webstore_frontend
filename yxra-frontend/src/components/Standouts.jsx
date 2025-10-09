import candice from "../assets/Candice-Huffine.jpg";

function Standouts() {
  return (
    <section className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="w-full py-4 md:py-8 lg:py-12">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-center text-gray-900">
          STANDOUTS
        </h1>
        <div className="w-full h-px bg-gray-300 mt-4"></div>
      </div>

      {/* Content Container */}
      <div className="flex flex-col md:flex-row flex-1 mt-2 md:mt-0">
        {/* Left Div - Hidden on mobile */}
        <div
          id="left"
          className="hidden md:flex flex-1 max-w-full max-h-screen p-4 items-center justify-center overflow-hidden"
        >
          <div className="w-4/5 h-4/5 flex flex-col items-center justify-center overflow-hidden">
            {/* Top Image with overlay description leaning right and raised */}
            <div className="w-full h-1/2 relative flex items-center justify-center">
              <img
                src={candice}
                alt="Image 1"
                className="w-11/12 h-full object-contain"
              />
              <p className="absolute bottom-1/4 right-4 w-1/2 text-right text-black bg-white py-1 px-6 rounded">
                Lorem Ipseum Lorem Ipseum Lorem Ipseum Lorem Ipseum Lorem Ipseum
                Lorem Ipseum Lorem Ipseum
              </p>
            </div>
            <br />
            {/* Bottom Image with overlay description leaning right and raised */}
            <div className="w-full h-1/2 relative flex items-center justify-center">
              <img
                src={candice}
                alt="Image 2"
                className="w-11/12 h-full object-contain"
              />
              <p className="absolute bottom-1/4 right-4 w-1/2 text-right text-black bg-white py-1 px-6 rounded">
                Lorem Ipseum Lorem Ipseum Lorem Ipseum Lorem Ipseum Lorem Ipseum
                Lorem Ipseum Lorem Ipseum
              </p>
            </div>
          </div>
        </div>

        {/* Right Div - Visible on all screen sizes */}
        <div
          id="right"
          className="flex-1 max-w-full max-h-screen p-2 md:p-4 flex items-center justify-center overflow-hidden"
        >
          <div className="w-4/5 h-4/5 relative flex items-center justify-center overflow-hidden">
            <img
              src={candice}
              alt="Right Image"
              className="w-full h-full object-contain"
            />
            <p className="absolute bottom-1/4 left-4 w-1/2 text-left text-black bg-white py-1 px-6 rounded">
              Lorem Ipseum Lorem Ipseum Lorem Ipseum Lorem Ipseum Lorem Ipseum
              Lorem Ipseum Lorem Ipseum
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Standouts;
