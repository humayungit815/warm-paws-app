import React, {useContext} from "react";
import {AuthContext} from "../Context/AuthContext/AuthContext";
import {Link} from "react-router";

const Profile = () => {
	const {user} = useContext(AuthContext);
	return (
		<div className="py-10">
			<div className="h-[400px] flex items-center max-w-[700px] mx-auto justify-center rounded-lg bg-gray-900 p-6">
				<div className="bg-gray-800 rounded-xl shadow-lg p-8 w-full max-w-md text-center">
					<img
						src={user?.photoURL || "user"}
						alt=""
						className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-blue-500 object-cover"
					/>

					<h2 className="text-2xl font-semibold text-white mb-2">
						{user?.displayName || "Unknown User"}
					</h2>
					<p className="text-gray-400 mb-6">
						{user?.email || "No email found"}
					</p>

					<Link to="/update-profile">
						<button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-medium transition-all">
							Update Profile
						</button>
					</Link>
				</div>
			</div>
		</div>
	);
};

export default Profile;
