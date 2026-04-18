import React from "react";
import Grocery from "../../assets/grocery.png";
import Button from "../Button/Button";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center py-28">

      <div className="max-w-[1400px] mx-auto px-10 flex flex-col md:flex-row items-start justify-between w-full">

        {/* Hero Content */}
        <div className="max-w-[600px]">

          <span className="bg-orange-100 text-orange-500 text-sm px-4 py-1 rounded-full">
            Export Best Quality...
          </span>

          <h1 className="mt-6 md:text-6xl text-5xl font-bold leading-tight">
            Tasty Organic <br />
            <span className="text-orange-500">Fruits</span> & 
            <span className="text-orange-500"> Veggies</span> <br />In Your City
          </h1>

          <p className="mt-4 text-zinc-600 md:text-lg text-md">
            Bred for a high content of beneficial substances. Our products are <br />
            fresh and healthy.
          </p>

          <div className="mt-6">
            <Button content="Shop Now"/>
          </div>

        </div>

        {/* Hero Image */}
        <div className="flex justify-end w-full md:w-auto">
          <img 
            src={Grocery} 
            alt="Hero Image" 
            className="w-[650px] object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;