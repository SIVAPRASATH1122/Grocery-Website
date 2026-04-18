import React from "react";
import Heading from "../Heading/Heading";
import {
  TbHexagonNumber1Filled,
  TbHexagonNumber2Filled,
  TbHexagonNumber3Filled,
  TbHexagonNumber4Filled,
} from "react-icons/tb";
import { PiPlant, PiFactory } from "react-icons/pi";
import { FaMedal } from "react-icons/fa";
import { TbTruckDelivery } from "react-icons/tb";

const Process = () => {
  const renderSteps = steps.map((item) => {
    return (

      <div className={`flex-1 basis-[300px] ${item.id % 2 === 0 ? 'md:-mt-100' : ''}`}>
        <span className=" flex justify-center items-center w-18 h-18 mx-auto rounded-full text-8xl bg-zinc-800 text-white outline-[3px] outline-offset-7 outline-zinc-800 outline-dashed">
          {item.number}
          </span>

        <div className="flex items-center gap-x-5 mt-10">
          <span className="flex justify-center items-center text-3xl bg-gradient-to-b from-orange-400 to-orange-500 text-white w-16 h-16 min-w-[64px] min-h-[64px] rounded-full flex-shrink-0">
            {item.icon}
            </span>

          <div className="flex-1">
            <h4 className="text-zinc-800 text-2xl font-bold">{item.title}</h4>
            <p className="text-zinc-600 mt-2">
                {item.para}
                </p>
          </div>
        </div>
      </div>
    );
  });


  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20 pt-35">
        <div className="w-fit mr-auto">
          <Heading highlight="Our" heading="Process" />
        </div>

        <div className="flex flex-wrap gap-y-17 items-center justify-center md:mt-20 mt-20 md:pt-50">
            {renderSteps}
            </div>
      </div>
    </section>
  );
};

export default Process;

const steps = [
  {
    id: 1,
    number: <TbHexagonNumber1Filled />,
    title: "Sourcing",
    para: "We source fresh, high-quality ingredients from trusted suppliers.",
    icon: <PiPlant />,
  },
  {
    id: 2,
    number: <TbHexagonNumber2Filled />,
    title: "Manufacturing",
    para: "We prepare food in clean, safe, hygienic conditions.",
    icon: <PiFactory />,
  },
  {
    id: 3,
    number: <TbHexagonNumber3Filled />,
    title: "Quality Control",
    para: "We ensure strict quality checks at every production stage.",
    icon: <FaMedal />,
  },
  {
    id: 4,
    number: <TbHexagonNumber4Filled />,
    title: "Logistics",
    para: "We deliver products quickly, safely, and maintain freshness always.",
    icon: <TbTruckDelivery />,
  },
];
