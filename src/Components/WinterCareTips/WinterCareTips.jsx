import {Bath, Heart, Snowflake, Thermometer} from "lucide-react";
import React from "react";

const WinterCareTips = () => {
	return (
		<div className="mt-7">
			<div className="bg-linear-to-b from-blue-50 to-blue-100 py-16 px-6 md:px-16 rounded-lg">
				<div className="max-w-6xl mx-auto text-center">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
						Winter Care Tips for Pets 🐾
					</h2>
					<p className="text-gray-600 max-w-2xl mx-auto mb-10">
						Keep your furry friends healthy and happy this winter with these
						simple yet essential care tips.
					</p>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
						{/* Tip 1 */}
						<div className=" bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 text-center">
							<div className="flex justify-center mb-4">
								<Thermometer className="text-blue-500 w-8 h-8" />
							</div>
							<h3 className="text-lg font-semibold text-gray-800 mb-2">
								Keep Them Warm
							</h3>
							<p className="text-gray-600 text-sm">
								Use cozy sweaters and warm bedding to protect pets from the
								cold.
							</p>
						</div>

						{/* Tip 2 */}
						<div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 text-center">
							<div className="flex justify-center mb-4">
								<Bath className="text-blue-500 w-8 h-8" />
							</div>
							<h3 className="text-lg font-semibold text-gray-800 mb-2">
								Limit Bath Time
							</h3>
							<p className="text-gray-600 text-sm">
								Avoid frequent baths — they remove natural oils that protect
								your pet’s skin.
							</p>
						</div>

						{/* Tip 3 */}
						<div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 text-center">
							<div className="flex justify-center mb-4">
								<Snowflake className="text-blue-500 w-8 h-8" />
							</div>
							<h3 className="text-lg font-semibold text-gray-800 mb-2">
								Avoid Cold Surfaces
							</h3>
							<p className="text-gray-600 text-sm">
								Keep your pet off icy or wet ground for long periods to prevent
								frostbite.
							</p>
						</div>

						{/* Tip 4 */}
						<div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 text-center">
							<div className="flex justify-center mb-4">
								<Heart className="text-blue-500 w-8 h-8" />
							</div>
							<h3 className="text-lg font-semibold text-gray-800 mb-2">
								Give Extra Love
							</h3>
							<p className="text-gray-600 text-sm">
								Provide extra attention, indoor playtime, and warmth during
								chilly days.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default WinterCareTips;
