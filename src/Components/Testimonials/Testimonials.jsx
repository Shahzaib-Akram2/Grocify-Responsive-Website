import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation } from 'swiper/modules';
import Heading from "../Heading/Heading";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Customers1 from "../../assets/customer1.jpg";
import Customers2 from "../../assets/Customer2.jpg";
import Customers3 from "../../assets/Customer3.jpg";
import Customers4 from "../../assets/Customer4.jpg";
import Customers5 from "../../assets/Customer5.jpg";
import 'swiper/css';
import 'swiper/css/navigation';
import { FaStar } from "react-icons/fa";

const Testimonials = () => {
  return (
    <section>
      <div className="max-w-[1400px] px-10 max-auto py-20">
        <Heading highlight="Customers " Heading="Saying" />

        <div className="flex justify-end mt-5 py-5 gap-x-3 ">
          <button className="custom-prev text-2xl text-zinc-800 rounded-lg w-11 h-11 bg-zinc-100 flex justify-center hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 pt-2">
            <IoIosArrowBack />
          </button>
          <button className="custom-next text-2xl text-zinc-800 rounded-lg w-11 h-11 bg-zinc-100 flex justify-center hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 pt-2">
            <IoIosArrowForward />
          </button>
        </div>
        <Swiper navigation={{
            nextEl : ".custom-next",
            prevEl : ".custom-prev"
        }}
        loop={true}
        breakpoints={{
            640 :{slidesPerView:1, spaceBetween:20},
            768 :{slidesPerView:2, spaceBetween:20},
            1024 :{slidesPerView:3, spaceBetween:20},
        
        }}
         modules={[Navigation]} className="mySwiper">
          {review.map((item) => {

            return (
              <SwiperSlide className="bg-zinc-100 rounded-xl p-8">
                <div className="flex gap-5 items-center ">
                  <div className="w-16 h-16 rounded-full outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
                <img src={item.image} className="w-full h-full"/>
                </div>
                  <div>
                    <h5 className="text-xl font-bold ">{item.name}</h5>
                    <p className="text-zinc-600">{item.profession}</p>
                    <span className="flex text-yellow-400 mt-2 text-xl gap-1">
                        {Array.from({length:item.rating},(_,index)=>(
                        <FaStar />
                        ))}
                    </span>
                  </div>
                </div>

                <div className="mt-10 min-h-[15vh]">
                  <p className="text-zinc-600">
                    {item.para}
                  </p>
                </div>
              </SwiperSlide>
              
            )
          })}
        </Swiper>
      </div>
    </section>
  )
}

export default Testimonials

const review = [
  {
    id: 1,
    name: "Emily Khan",
    profession: "Food Blogger",
    rating: 4,
    para: "FreshBasket is my go-to Store  for all grocery needs. Their produce is Always fresh, and the Devilery is Super Fast. i love the User-friendly",
    image: Customers1,
  },
  {
    id: 2,
    name: "sarfaz Khan",
    profession: "chef",
    rating: 2,
    para: "As a chef,Quality ingredients are everything.FreshBasket Consistenly Delivery the best Vegatables ",
    image: Customers2,
  },
  {
    id: 3,
    name: "Alya Zahra",
    profession: "Model",
    rating: 3,
    para: "Shopping Online With FreshBasket Has Saved Me so Much Time.i Trust Them For My Familys Weekly Groc ",
    image: Customers3,
  },
  {
    id: 4,
    name: "Urhan bey",
    profession: "Fitness Coach",
    rating: 4,
    para: "I Appreciate the Selection of healthy Foods and clean-ablel products.FreshBasket has been a great Parnter In my Wellness Journey!",
    image: Customers4,
  },
  {
    id: 5,
    name: "Robia Rock",
    profession: "Nutritionist",
    rating: 3,
    para: "FreshBasket Offers High-Quality Groceries at reasonable Prices.Theri Organic Section is Impressive, And Their Customers service is Top",
    image: Customers5,
  },
]
