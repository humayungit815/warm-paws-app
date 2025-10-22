import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import {Outlet} from "react-router";
import Profile from "../Pages/Profile";
import Banner from "../Components/Banner/Banner";
import Footer from "../Components/Footer/Footer";

const MainLayouts = () => {
	return (
		<div className="bg-blue-50 min-h-screen">
			<div>
				<Navbar></Navbar>
			</div>
			<div className="min-h-screen w-11/12 mx-auto">
				<Outlet></Outlet>
			</div>
			<div>
				<Footer></Footer>
			</div>
		</div>
	);
};

export default MainLayouts;
