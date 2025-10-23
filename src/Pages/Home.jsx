import React from "react";
import {useLoaderData} from "react-router";
import PopularWinterCare from "../Components/PopularWinterCare/PopularWinterCare";
import WinterCareTips from "../Components/WinterCareTips/WinterCareTips";
import MeetExperts from "../Components/MeetExperts/MeetExperts";
import Banner from "../Components/Banner/Banner";
import WinterPetSection from "../Components/WinterPetSection/WinterPetSection";
import "animate.css";

const Home = () => {
	const data = useLoaderData();

	return (
		<div className="max-w-11/12 mx-auto mt-10">
			<div className="mb-10">
				<Banner></Banner>
			</div>

			<h1 className="animate__animated animate__bounce text-3xl md:text-4xl font-bold text-gray-800 mb-10 text-center">
				Popular Winter Care Services
			</h1>
			<div className="animate__animated animate__bounce grid grid-col  md:grid-cols-2 lg:grid-cols-4 gap-10 mt-5">
				{data.map(pets => (
					<PopularWinterCare
						key={pets.serviceId}
						pets={pets}
					></PopularWinterCare>
				))}
			</div>
			<div className="mt-10">
				<WinterPetSection></WinterPetSection>
			</div>
			<WinterCareTips></WinterCareTips>

			<MeetExperts></MeetExperts>
		</div>
	);
};

export default Home;
