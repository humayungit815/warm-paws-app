import React from "react";
import {useLoaderData} from "react-router";
import PopularWinterCare from "../Components/PopularWinterCare/PopularWinterCare";

const Services = () => {
	const data = useLoaderData();

	return (
		<div className="max-w-11/12 mx-auto my-10">
			<h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 text-center">
				Popular Winter Care Services
			</h1>
			<div className="grid grid-col  md:grid-cols-2 lg:grid-cols-4 gap-10 mt-5">
				{data.map(pets => (
					<PopularWinterCare
						key={pets.serviceId}
						pets={pets}
					></PopularWinterCare>
				))}
			</div>
		</div>
	);
};

export default Services;
