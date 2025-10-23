import React, {useEffect, useState} from "react";
import {AuthContext} from "./../AuthContext/AuthContext";
import {
	createUserWithEmailAndPassword,
	GoogleAuthProvider,
	onAuthStateChanged,
	sendPasswordResetEmail,
	signInWithEmailAndPassword,
	signInWithPopup,
	signOut,
	updateProfile,
} from "firebase/auth";
import {auth} from "./../../Firebase/firebase.init";

const AuthProvider = ({children}) => {
	const [error, setError] = useState("");
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);
	const [showPassword, setShowPassword] = useState(false);

	const createUser = (email, password) => {
		return createUserWithEmailAndPassword(auth, email, password);
	};

	const signInUser = (email, password) => {
		return signInWithEmailAndPassword(auth, email, password);
	};

	const signOutUser = () => {
		return signOut(auth);
	};

	const provider = new GoogleAuthProvider();

	const signInWithGoogle = () => {
		return signInWithPopup(auth, provider);
	};

	const updateUser = updateData => {
		return updateProfile(auth.currentUser, updateData);
	};

	const updateProfileData = profileData => {
		return updateProfile(auth.currentUser, profileData);
	};

	const resetPassword = email => {
		return sendPasswordResetEmail(auth, email);
	};

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, currentUser => {
			setUser(currentUser);
			setLoading(false);
		});
		return () => {
			unsubscribe();
		};
	}, []);

	const authInfo = {
		createUser,
		error,
		setError,
		user,
		setUser,
		signInUser,
		signOutUser,
		signInWithGoogle,
		updateUser,
		loading,
		updateProfileData,
		showPassword,
		setShowPassword,
		resetPassword,
	};

	return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
