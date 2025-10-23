import React, {useContext} from "react";
import {AuthContext} from "../Context/AuthContext/AuthContext";
import toast from "react-hot-toast";
import {useNavigate} from "react-router";

const UpdateProfile = () => {
	const {updateProfileData, user, setUser} = useContext(AuthContext);

	const navigate = useNavigate();

	const handleUpdate = e => {
		e.preventDefault();

		const name = e.target.name.value;
		const photo = e.target.photo.value;

		console.log(name, photo);

		updateProfileData({displayName: name, photoURL: photo})
			.then(() => {
				setUser({...user, displayName: name, photoURL: photo});
				toast.success("Profile updated successfully!");
				e.target.reset();
				navigate("/profile");
			})
			.catch(error => {
				console.log(error.message);
				toast.error("Profile update failed!");
			});
	};
	return (
		<div>
			<div className="min-h-screen flex items-center justify-center bg-blue-50">
				<div className="bg-gray-800 p-8 rounded-xl shadow-lg w-90">
					<h2 className="text-2xl font-semibold text-white text-center mb-6">
						Update Your Profile
					</h2>

					<form onSubmit={handleUpdate}>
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
						{/* Photo-URL*/}
						<div className="mb-4">
							<label className="text-gray-300 text-sm mb-1 block">
								Photo-URL
							</label>
							<div className="flex items-center bg-gray-700 rounded-md px-3 py-2">
								<input
									type="text"
									required
									name="photo"
									placeholder="Photo-URL"
									className="bg-transparent outline-none text-white w-full placeholder-gray-400"
								/>
							</div>
						</div>
						{/* Login Button */}
						<button
							type="submit"
							className="w-full py-2 mt-4 bg-blue-500 hover:bg-red-600 text-white rounded-md font-medium transition-all cursor-pointer"
						>
							Update Profile
						</button>
					</form>
				</div>
			</div>
		</div>
	);
};

export default UpdateProfile;
