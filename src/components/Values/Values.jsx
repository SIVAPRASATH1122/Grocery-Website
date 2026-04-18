import React from "react";
import Heading from "../Heading/Heading";
import { FaHeart } from "react-icons/fa";
import { GiFallingLeaf } from "react-icons/gi";
import { AiFillSafetyCertificate } from "react-icons/ai";
import { SiCodefresh } from "react-icons/si";
import Basket from "../../assets/basket-full-vegetables.png"

const Values = () => {

    const leftValues = value.slice(0, 2).map(item=>{
        return(
            <div key={item.id} className="flex md:flex-row-reverse items-center gap-7">
                <div>
                    <span className=" flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">{item.icon}</span>
                </div>

                <div className="md:text-right">
                    <h3 className="text-zinc-800 text-3xl font-bold">{item.title}</h3>
                    <p className="text-zinc-600 mt-2">{item.para}</p>
                </div>
            </div>
        )
    })


    const rightValues = value.slice(2).map(item=>{
        return(
            <div key={item.id} className="flex items-center gap-7">
                <div>
                    <span className=" flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full">{item.icon}</span>
                </div>

                <div>
                    <h3 className="text-zinc-800 text-3xl font-bold">{item.title}</h3>
                    <p className="text-zinc-600 mt-2">{item.para}</p>
                </div>
            </div>
        )
    })



  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Our" heading="Values" />

        <div className="flex md:flex-row flex-col gap-15 md:gap-5 mt-15">

            {/* Left Values */}
            <div className="md:min-h-100 gap-15 flex flex-col justify-between">
                {leftValues}
            </div>

            <div className="md:flex w-1/2 hidden">
                <img src={Basket} />
            </div>

            {/* Right Values */}
            <div className="md:min-h-100 gap-15 flex flex-col justify-between">
                {rightValues}
            </div>

        </div>
      </div>
    </section>
  );
};

export default Values;

const value = [
  {
    id: 1,
    title: "Trust",
    para: "Our goal is to create lasting trust by maintaining the highest standards in every step of our service.",
    icon: <FaHeart />,
  },
  {
    id: 2,
    title: "Always Fresh",
    para: "Experience the joy of always fresh food, prepared with passion and the highest standards of hygiene.",
    icon: <GiFallingLeaf />,
  },
  {
    id: 3,
    title: "Food Safety",
    para: "Your health and safety are at the heart of everything we prepare and serve.",
    icon: <AiFillSafetyCertificate />,
  },
  {
    id: 4,
    title: "100% Organic",
    para: "Experience the true taste of nature with our 100% organic, hygienic, and carefully prepared meals.",
    icon: <SiCodefresh />,
  },
];
