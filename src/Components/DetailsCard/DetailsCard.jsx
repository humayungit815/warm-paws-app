import React from "react";

const DetailsCard = ({services}) => {
	const {
		serviceName,
		providerName,
		providerEmail,
		price,
		rating,
		slotsAvailable,
		description,
		image,
		category,
	} = services;
	return (
		<div className="mt-10">
			<div className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
				{/* Image */}
				<img
					src={image}
					alt={serviceName}
					className="w-full h-48 object-cover"
				/>

				<div className="p-5">
					{/* Category */}
					<p className="text-xs text-gray-400 uppercase mb-1">{category}</p>

					{/* Service Name */}
					<h2 className="text-xl font-semibold text-gray-800 mb-2">
						{serviceName}
					</h2>

					{/* Provider */}
					<p className="text-sm text-gray-600 mb-1">
						Provider: <span className="font-medium">{providerName}</span>
					</p>
					<p className="text-sm text-gray-600 mb-2">
						Email: <span className="font-medium">{providerEmail}</span>
					</p>

					{/* Description */}
					<p className="text-gray-700 text-sm mb-3">{description}</p>

					{/* Price and Rating */}
					<div className="flex justify-between items-center mb-3">
						<span className="text-lg font-semibold text-green-600">
							${price}
						</span>
						<span className="text-sm text-yellow-500 font-medium">
							⭐ {rating}
						</span>
					</div>

					{/* Slots */}
					<p className="text-sm text-gray-500 mb-3">
						Slots Available:{" "}
						<span className="font-medium">{slotsAvailable}</span>
					</p>

					{/* Button */}
					<button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors duration-300">
						Book Now
					</button>
				</div>
			</div>
		</div>
	);
};

export default DetailsCard;
