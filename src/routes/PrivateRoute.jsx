import React, {useContext} from "react";
import {AuthContext} from "../Context/AuthContext/AuthContext";
import {Navigate, useLocation} from "react-router";

const PrivateRoute = ({children}) => {
	const {user, loading} = useContext(AuthContext);

	const location = useLocation();
	// console.log(location);

	if (loading) {
		return (
			<div className="flex justify-center items-center h-screen">
				<p className="text-lg font-medium">Loading...</p>
			</div>
		);
	}

	if (!user) {
		return <Navigate state={location.pathname} to="/login"></Navigate>;
	}

	return children;
};

export default PrivateRoute;
