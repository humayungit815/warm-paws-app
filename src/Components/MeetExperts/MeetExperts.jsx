import React from "react";
import vet1 from "../../assets/vet1.jpg";
import vet2 from "../../assets/vet2.jpg";
import vet3 from "../../assets/vet3.jpg";
import vet4 from "../../assets/vet4.jpg";
const MeetExperts = () => {
	return (
		<div className="mt-10">
			<section className="py-16 px-6 md:px-16 bg-blue-50">
				<div className="max-w-6xl mx-auto text-center">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
						Meet Our Expert Vets 🐾
					</h2>
					<p className="text-gray-600 max-w-2xl mx-auto mb-10">
						Our team of professional veterinarians is here to ensure your pets
						stay healthy and happy.
					</p>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
						{/* Vet 1 */}
						<div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6">
							<img
								src={vet1}
								alt="Dr. Sarah Pawson"
								className="w-40 h-40 mx-auto rounded-full object-cover mb-4"
							/>
							<h3 className="text-lg font-semibold text-gray-800">
								Dr. Sarah Pawson
							</h3>
							<p className="text-gray-500 text-sm">10 Years Experience</p>
							<p className="text-blue-600 font-medium mt-1">
								Canine & Feline Care
							</p>
						</div>

						{/* Vet 2 */}
						<div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6">
							<img
								src={vet3}
								alt="Dr. John Tailor"
								className="w-40 h-40 mx-auto rounded-full object-cover mb-4"
							/>
							<h3 className="text-lg font-semibold text-gray-800">
								Dr. John Tailor
							</h3>
							<p className="text-gray-500 text-sm">7 Years Experience</p>
							<p className="text-blue-600 font-medium mt-1">
								Small Animals & Nutrition
							</p>
						</div>

						{/* Vet 3 */}
						<div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6">
							<img
								src={vet2}
								alt="Dr. Bella Meow"
								className="w-40 h-40 mx-auto rounded-full object-cover mb-4"
							/>
							<h3 className="text-lg font-semibold text-gray-800">
								Dr. Bella Meow
							</h3>
							<p className="text-gray-500 text-sm">8 Years Experience</p>
							<p className="text-blue-600 font-medium mt-1">Pet Dermatology</p>
						</div>

						{/* Vet 4 */}
						<div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6">
							<img
								src={vet4}
								alt="Dr. Max Barker"
								className="w-40 h-40 mx-auto rounded-full object-cover mb-4"
							/>
							<h3 className="text-lg font-semibold text-gray-800">
								Dr. Max Barker
							</h3>
							<p className="text-gray-500 text-sm">12 Years Experience</p>
							<p className="text-blue-600 font-medium mt-1">
								Surgical Specialist
							</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
};

export default MeetExperts;
