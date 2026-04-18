import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import Heading from "../Heading/Heading";
import { IoArrowRedo, IoArrowUndo } from "react-icons/io5";
import { FaStar } from "react-icons/fa";

import Customer1 from "../../assets/customer1.png";
import Customer2 from "../../assets/customer2.jpg";
import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import Customer5 from "../../assets/customer5.jpg";
import Customer6 from "../../assets/customer6.jpg";

import "swiper/css";
import "swiper/css/navigation";

const Customer = () => {
  return (
    <section>
      <div className="max-w-[1400px] px-10 mx-auto py-20">
        <Heading highlight="Voices of" heading="Our Customers" />

        {/* Navigation Buttons */}
        <div className="flex justify-end mt-5 py-5 gap-x-3">
          <button className="custom-prev text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 cursor-pointer hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white">
            <IoArrowUndo />
          </button>

          <button className="custom-next text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100 cursor-pointer hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white">
            <IoArrowRedo />
          </button>
        </div>

        {/* Swiper */}
        <Swiper
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {review.map((item) => {
            return (
              <SwiperSlide key={item.id}>
                <div className="flex flex-col bg-zinc-100 rounded-xl p-8 h-full">

                  {/* Profile */}
                  <div className="flex gap-5 items-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden outline-2 outline-orange-500 outline-offset-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <h5 className="text-xl font-bold">{item.name}</h5>
                      <p className="text-zinc-600">{item.profession}</p>

                      {/* Stars */}
                      <div className="flex text-yellow-400 mt-2 text-xl gap-1">
                        {Array.from({ length: item.rating }).map((_, index) => (
                          <FaStar key={index} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review text */}
                  <div className="mt-8 flex-1">
                    <p className="text-zinc-600">{item.para}</p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default Customer;

/* Data */
const review = [
  {
    id: 1,
    name: "Irfan",
    profession: "Food Vlogger",
    rating: 4,
    para: "The freshness and quality of the products are truly impressive. As a food blogger, I appreciate the natural taste and consistency in every order.",
    image: Customer1,
  },
  {
    id: 2,
    name: "Hardik Pandya",
    profession: "Cricketer",
    rating: 3,
    para: "Excellent quality and freshness in every product. I trust them completely for healthy and reliable food choices that suit an active lifestyle.",
    image: Customer2,
  },
  {
    id: 3,
    name: "Thalapathy Vijay",
    profession: "Politician",
    rating: 5,
    para: "Outstanding quality and service. The products are always fresh, safe, and delivered with great care and responsibility.",
    image: Customer3,
  },
  {
    id: 4,
    name: "MS Dhoni",
    profession: "Cricketer",
    rating: 4,
    para: "Consistently fresh and high-quality products. I value the reliability, hygiene, and trust they maintain in every delivery.",
    image: Customer4,
  },
  {
    id: 5,
    name: "Samantha",
    profession: "Actress",
    rating: 5,
    para: "I absolutely love the freshness and quality of the products. They feel natural, healthy, and perfectly suited for a balanced lifestyle.",
    image: Customer5,
  },
  {
    id: 6,
    name: "Rohit Sharma",
    profession: "Cricketer",
    rating: 4,
    para: "Outstanding quality and freshness in every delivery. I trust these products for a healthy and reliable daily nutrition routine.",
    image: Customer6,
  },
];