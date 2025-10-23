import {createBrowserRouter} from "react-router";
import {RouterProvider} from "react-router/dom";
import MainLayouts from "../Layouts/MainLayouts";
import Home from "../Pages/Home";
import Services from "../Pages/Services";
import Profile from "../Pages/Profile";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import UpdateProfile from "../Pages/UpdateProfile";
import ShowDetails from "../Components/ShowDetails/ShowDetails";
import PrivateRoute from "./PrivateRoute";
import ForgotPassword from "../Pages/ForgotPassword";
import Loading from "../Components/Loading/Loading";

const router = createBrowserRouter([
	{
		path: "/",
		Component: MainLayouts,
		children: [
			{
				index: true,
				Component: Home,
				loader: () => fetch("/data.json"),
				hydrateFallbackElement: <Loading></Loading>,
			},
			{
				path: "/services",
				Component: Services,
				loader: () => fetch("/data.json"),
				hydrateFallbackElement: <Loading></Loading>,
			},
			{
				path: "/profile",
				element: (
					<PrivateRoute>
						<Profile></Profile>
					</PrivateRoute>
				),
			},
			{
				path: "/login",
				Component: Login,
			},
			{
				path: "/register",
				Component: Register,
			},
			{
				path: "/update-profile",
				Component: UpdateProfile,
			},
			{
				path: "/show-details/:id",
				element: (
					<PrivateRoute>
						<ShowDetails></ShowDetails>
					</PrivateRoute>
				),
				loader: () => fetch("/data.json"),
				hydrateFallbackElement: <Loading></Loading>,
			},
			{
				path: "/forgot-password",
				Component: ForgotPassword,
			},
		],
	},
]);

export default router;
