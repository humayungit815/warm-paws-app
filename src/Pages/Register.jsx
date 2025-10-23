import {Eye, EyeOff, Lock, Mail} from "lucide-react";
import React, {useContext} from "react";
import {Link, Navigate} from "react-router";
import {AuthContext} from "../Context/AuthContext/AuthContext";
import toast from "react-hot-toast";

const Register = () => {
	const {
		createUser,
		error,
		setError,
		user,
		setUser,
		updateUser,
		signInWithGoogle,
		showPassword,
		setShowPassword,
	} = useContext(AuthContext);

	const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z]).{6,}$/;

	const handleRegister = e => {
		e.preventDefault();

		const name = e.target.name.value;
		const email = e.target.email.value;
		const photo = e.target.photo.value;
		const password = e.target.password.value;

		// console.log(name, email, photo, password);

		setError("");

		if (!passwordRegex.test(password)) {
			setError(
				"Password must have at least 1 uppercase, 1 lowercase, and be 6+ characters long"
			);
			return;
		}

		createUser(email, password)
			.then(result => {
				console.log(result.user);
				toast.success("SignUp Successfully!");
				updateUser({displayName: name, photoURL: photo})
					.then(() => {
						setUser({...result.user, displayName: name, photoURL: photo});
					})
					.catch(error => {
						toast.error(error.message);
					});
			})
			.catch(error => {
				setError(error.message);
			});
	};

	const handleGoogleLogin = () => {
		signInWithGoogle()
			.then(result => {
				console.log(result.user);
				toast.success("SignUp Successfully!");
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
				<div className="bg-gray-800 p-8 rounded-xl shadow-lg w-90">
					<h2 className="text-2xl font-semibold text-white text-center mb-6">
						Sign Up Now!
					</h2>

					<form onSubmit={handleRegister}>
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
						{/* Email  */}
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

						{/* Password */}
						<div className="">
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
						</div>
						{/* Login Button */}
						{user ? (
							<Navigate to="/"></Navigate>
						) : (
							<button
								type="submit"
								className="w-full py-2 mt-4 bg-red-500 hover:bg-red-600 text-white rounded-md font-medium transition-all cursor-pointer"
							>
								Sign Up
							</button>
						)}
						<div>
							{error && <p className="text-red-500 text-sm mt-2">{error}</p>}
						</div>

						{/* Divider Line */}
						<div className="flex items-center my-3">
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
							Already Have an Account?
							<Link to="/Login">
								<span className="font-medium ml-1 text-red-500">Login</span>
							</Link>
						</p>
					</form>
				</div>
			</div>
		</div>
	);
};

export default Register;
