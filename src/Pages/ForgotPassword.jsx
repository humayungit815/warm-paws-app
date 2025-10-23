import {Mail} from "lucide-react";
import React, {useContext, useState} from "react";
import {AuthContext} from "../Context/AuthContext/AuthContext";
import toast from "react-hot-toast";
import {useLocation} from "react-router";

const ForgotPassword = () => {
	const {resetPassword} = useContext(AuthContext);

	const location = useLocation();

	const queryParams = new URLSearchParams(location.search);
	const initialEmail = queryParams.get("email") || "";
	const [email, setEmail] = useState(initialEmail);

	const handleResetPassword = e => {
		e.preventDefault();

		if (!email) {
			toast.error("Please enter your email!");
			return;
		}
		resetPassword(email)
			.then(() => {
				toast.success("Password reset successfully. check your email.");
				setTimeout(() => {
					window.open("https://mail.google.com", "_blank");
				}, 1500);
			})
			.catch(error => {
				console.log(error.message);
				toast.error(error.message);
			});
	};

	return (
		<div>
			<div className="min-h-screen flex items-center justify-center bg-blue-50">
				<div className="bg-gray-800 p-8 rounded-xl shadow-lg w-90">
					<form onSubmit={handleResetPassword}>
						{/* Email*/}
						<div className="">
							<label className="text-gray-300 text-sm mb-1 block">Email</label>
							<div className="flex items-center bg-gray-700 rounded-md px-3 py-2">
								<Mail className="text-gray-400 w-5 h-5 mr-2" />
								<input
									type="text"
									required
									name="email"
									placeholder="Email"
									value={email}
									onChange={e => setEmail(e.target.value)}
									className="bg-transparent outline-none text-white w-full placeholder-gray-400"
								/>
							</div>
						</div>

						{/* Login Button */}
						<button
							type="submit"
							className="w-full py-2 mt-4 bg-red-500 hover:bg-red-600 text-white rounded-md font-medium transition-all cursor-pointer"
						>
							reset password
						</button>
					</form>
				</div>
			</div>
		</div>
	);
};

export default ForgotPassword;
