import {Eye, EyeOff, Lock, Mail, Target} from "lucide-react";
import React, {useContext, useState} from "react";
import {Link, Navigate, useLocation, useNavigate} from "react-router";
import {AuthContext} from "../Context/AuthContext/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
	const location = useLocation();
	const navigate = useNavigate();

	const [email, setEmail] = useState("");
	// console.log(location);

	const {signInUser, signInWithGoogle, showPassword, setShowPassword} =
		useContext(AuthContext);

	const handleSignInUser = e => {
		e.preventDefault();

		const email = e.target.email.value;
		const password = e.target.password.value;

		// console.log(email, password);

		signInUser(email, password)
			.then(result => {
				console.log(result.user);
				navigate(`${location.state ? location.state : "/"}`);
				toast.success("Login Successfully!");
			})
			.catch(error => {
				console.log(error.message);
				toast.error(error.message);
			});
	};

	const handleGoogleLogin = () => {
		signInWithGoogle()
			.then(result => {
				console.log(result.user);
				toast.success("Login Successfully!");
				navigate(`${location.state ? location.state : "/"}`);
			})
			.catch(error => {
				console.log(error.message);
				toast.error(error.message);
			});
	};

	const handleToggle = e => {
		e.preventDefault();
		setShowPassword(!showPassword);
	};

	return (
		<div>
			<div className="min-h-screen flex items-center justify-center bg-blue-50">
				<div className="bg-gray-800 p-8 rounded-xl shadow-lg w-110">
					<h2 className="text-2xl font-semibold text-white text-center mb-6">
						Log in
					</h2>

					<form onSubmit={handleSignInUser}>
						{/* Email*/}
						<div className="mb-4">
							<label className="text-gray-300 text-sm mb-1 block">Email</label>
							<div className="flex items-center bg-gray-700 rounded-md px-3 py-2">
								<Mail className="text-gray-400 w-5 h-5 mr-2" />
								<input
									type="text"
									value={email}
									onChange={e => setEmail(e.target.value)}
									required
									name="email"
									placeholder="Email"
									className="bg-transparent outline-none text-white w-full placeholder-gray-400"
								/>
							</div>
						</div>

						{/* Password */}
						<div>
							<label className="text-gray-300 text-sm mb-1 block">
								Password
							</label>

							<div className="flex items-center bg-gray-700 rounded-md px-3 py-2">
								<Lock className="text-gray-400 w-5 h-5 mr-2" />
								<input
									type={showPassword ? "text" : "password"}
									required
									name="password"
									placeholder="Password"
									className="bg-transparent outline-none text-white w-full placeholder-gray-400"
								/>
								<button onClick={handleToggle} className="text-white btn-xs">
									{showPassword ? <EyeOff /> : <Eye />}
								</button>
							</div>
							<Link to={`/forgot-password?email=${email}`}>
								<p className="text-red-500 font-medium max-w-[150px] mt-4 text-sm cursor-pointer hover:text-gray-300 hover:underline">
									Forgot Your Password?
								</p>
							</Link>
						</div>
						{/* Login Button */}
						<button
							type="submit"
							className="w-full py-2 mt-4 bg-red-500 hover:bg-red-600 text-white rounded-md font-medium transition-all"
						>
							Log in
						</button>

						{/* Divider Line */}
						<div className="flex items-center my-6">
							<hr className="grow border-gray-600" />
							<span className="text-gray-400 mx-2 text-sm">or</span>
							<hr className="grow border-gray-600" />
						</div>
						{/* Google Login Button */}
						<button
							onClick={handleGoogleLogin}
							type="button"
							className="w-full py-2 bg-white hover:bg-gray-200 text-gray-800 rounded-md font-medium flex items-center justify-center gap-2 transition-all text-md cursor-pointer"
						>
							<img
								src="https://www.svgrepo.com/show/475656/google-color.svg"
								alt="Google"
								className="w-5 h-5"
							/>
							Continue with Google
						</button>

						<p className="text-gray-400 mt-4 text-sm cursor-pointer hover:text-gray-300">
							Don't Have an Account?
							<Link to="/register">
								<span className="font-medium ml-1 text-red-500">Register</span>
							</Link>
						</p>
					</form>
				</div>
			</div>
		</div>
	);
};

export default Login;
