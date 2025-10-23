import React, {useContext} from "react";
import {Link, NavLink} from "react-router";
import logoImg from "../../assets/logo.jpg";
import {AuthContext} from "../../Context/AuthContext/AuthContext";
import toast from "react-hot-toast";
import userImg from "../../assets/user.png";
import Loading from "../Loading/Loading";

const Navbar = () => {
	const {user, signOutUser, loading} = useContext(AuthContext);

	if (loading) {
		return <Loading></Loading>;
	}

	const handleSignOutUser = () => {
		signOutUser();
		toast.success("SignOut Successfully!");
	};

	return (
		<div>
			<nav className="flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-center py-5 px-10 bg-white">
				<div className="flex gap-2">
					<img className="w-[30px]" src={logoImg} alt="" />
					<h1 className="text-2xl font-bold text-blue-700">WarmPaws</h1>
				</div>
				<div className="">
					<div className="flex gap-5 items-center">
						<NavLink to="/" className="hover:text-blue-600">
							Home
						</NavLink>
						<NavLink to="/services" className="hover:text-blue-600">
							Services
						</NavLink>
						{user ? (
							<NavLink to="/profile" className="hover:text-blue-600">
								My Profile
							</NavLink>
						) : (
							""
						)}
					</div>
				</div>
				<div className="flex items-center gap-3">
					{user ? (
						<div className="relative group">
							<img
								className="w-10 h-10 rounded-full"
								src={user?.photoURL}
								alt=""
							/>
							<p className="absolute top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
								{user?.displayName || "Unknown User"}
							</p>
						</div>
					) : (
						<div>
							<img src={userImg} alt="" />
						</div>
					)}
					{user ? (
						<button
							onClick={handleSignOutUser}
							className="btn btn-active btn-primary"
						>
							Logout
						</button>
					) : (
						<Link to="/login">
							<button className="btn btn-active btn-primary">Login</button>
						</Link>
					)}
				</div>
			</nav>
		</div>
	);
};

export default Navbar;
