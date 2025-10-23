import React from "react";
import {Link} from "react-router";

const PopularWinterCare = ({pets}) => {
	const {image, serviceName, rating, price, serviceId} = pets;
	return (
		<div>
			<div className="bg-white shadow-md p-4 rounded-md">
				<img
					className="h-[250px] w-full object-cover rounded-md"
					src={image}
					alt=""
				/>
				<h1 className="text-md font-semibold my-3">{serviceName}</h1>
				<div className="flex justify-between mb-3">
					<p className="text-gray-600 font-medium">{price}$</p>
					<p className="text-gray-600 font-medium">{rating}</p>
				</div>
				<Link to={`/show-details/${serviceId}`}>
					<button className="btn w-full bg-blue-800 text-white font-medium">
						Show Details
					</button>
				</Link>
			</div>
		</div>
	);
};

export default PopularWinterCare;
