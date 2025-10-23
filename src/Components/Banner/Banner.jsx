import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation, Pagination, Autoplay} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Banner = () => {
	const slides = [
		"https://i.ibb.co.com/xtbkFPMt/manja-vitolic-g-KXKBY-C-Dk-unsplash.jpg",
		"https://i.ibb.co.com/rG8nL5Yg/chen-mizrach-07-YV0y-kqvw-unsplash.jpg",
		"https://i.ibb.co.com/V0c6D4VP/tran-mau-tri-tam-7-Qj-U-u2v-GDs-unsplash.jpg",
		"https://i.ibb.co.com/HTG0jXn0/loan-7-AIDE8-Prv-A0-unsplash.jpg",
	];

	return (
		<div className="max-w-full mx-auto rounded-lg overflow-hidden">
			<Swiper
				modules={[Navigation, Pagination, Autoplay]}
				navigation
				pagination={{clickable: true}}
				loop={true}
				autoplay={{delay: 4000, disableOnInteraction: false}}
				spaceBetween={0}
				slidesPerView={1}
			>
				{slides.map((img, index) => (
					<SwiperSlide key={index}>
						<img
							src={img}
							alt={`Slide ${index + 1}`}
							className="w-full h-130 object-cover"
						/>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	);
};

export default Banner;
