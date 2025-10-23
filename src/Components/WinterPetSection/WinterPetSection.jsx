import React from "react";
import cozyPetImg from "../../assets/cozy_pet.jpg";
const WinterPetSection = () => {
	return (
		<div>
			<section className="bg-linear-to-r from-blue-100 to-purple-100 py-20 px-5 md:px-20 rounded-lg">
				<div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
					{/* Left: Text Content */}
					<div className="md:w-1/2">
						<h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
							Keep Your Pets Cozy & Healthy This Winter
						</h2>
						<p className="text-gray-700 mb-6">
							Discover winter pet care tips, local grooming services, and the
							coziest clothing for your furry friends. Ensure they stay warm,
							safe, and happy all season long.
						</p>
						<div className="flex flex-col sm:flex-row gap-4">
							<button className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-600 transition">
								Explore Services
							</button>
							<button className="bg-white text-blue-500 border border-blue-500 px-6 py-3 rounded-lg shadow-md hover:bg-blue-50 transition">
								Winter Tips
							</button>
						</div>
					</div>

					{/* Right: Image */}
					<div className="md:w-1/2 flex justify-center">
						<img
							src={cozyPetImg}
							alt="Cozy Winter Pet"
							className="w-full max-w-sm rounded-xl shadow-lg"
						/>
					</div>
				</div>
			</section>
		</div>
	);
};

export default WinterPetSection;
