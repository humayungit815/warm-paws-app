import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Navigation, Pagination, Autoplay} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Banner = () => {
	const slides = [
		"https://i.ibb.co.com/twdMkYDd/carolina-sanchez-06yc-O3rs-Jb4-unsplash-1.jpg",
		"https://i.ibb.co.com/KcLMMmcx/karsten-winegeart-CIe-E1-Pg5-YU-unsplash-1.jpg",
		"https://i.ibb.co.com/FbxRgGFm/note-thanun-kh12-MYcy-IA-unsplash-1.jpg",
		"https://i.ibb.co.com/4gmV0rZb/ryan-chen-FMd10pmdr-DM-unsplash-1.jpg",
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
