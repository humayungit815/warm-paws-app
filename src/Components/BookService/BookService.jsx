import {Lock, Mail} from "lucide-react";
import React from "react";
import toast from "react-hot-toast";

const BookService = () => {
	const handleSubmit = e => {
		e.preventDefault();
		e.target.reset();
		toast.success("Booking Successful!");
	};

	return (
		<div>
			<div className="my-10 md:min-h-screen flex items-center justify-center bg-blue-50">
				<div className="bg-gray-800 p-8 rounded-xl shadow-lg w-90">
					<h2 className="text-2xl font-semibold text-white text-center mb-6">
						Book Now!
					</h2>

					<form onSubmit={handleSubmit}>
						{/* Name */}
						<div className="mb-4">
							<label className="text-gray-300 text-sm mb-1 block">Name</label>
							<div className="flex items-center bg-gray-700 rounded-md px-3 py-2">
								<input
									type="text"
									required
									name="name"
									placeholder="Name"
									className="bg-transparent outline-none text-white w-full placeholder-gray-400"
								/>
							</div>
						</div>
						{/* Email*/}
						<div className="mb-4">
							<label className="text-gray-300 text-sm mb-1 block">Email</label>
							<div className="flex items-center bg-gray-700 rounded-md px-3 py-2">
								<Mail className="text-gray-400 w-5 h-5 mr-2" />
								<input
									type="text"
									required
									name="email"
									placeholder="Email"
									className="bg-transparent outline-none text-white w-full placeholder-gray-400"
								/>
							</div>
						</div>

						{/* Login Button */}
						<button
							type="submit"
							className="w-full py-2 mt-4 bg-blue-500 hover:bg-red-600 text-white rounded-md font-medium transition-all cursor-pointer"
						>
							Book Now
						</button>
					</form>
				</div>
			</div>
		</div>
	);
};

export default BookService;
