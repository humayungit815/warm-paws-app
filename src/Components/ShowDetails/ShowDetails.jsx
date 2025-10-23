import React, {useEffect, useState} from "react";
import {useLoaderData, useParams} from "react-router";
import DetailsCard from "../DetailsCard/DetailsCard";
import BookService from "../BookService/BookService";

const ShowDetails = () => {
	const data = useLoaderData();
	const {id} = useParams();

	const [services, setServices] = useState({});

	useEffect(() => {
		const filterData = data?.find(details => details.serviceId == id);
		setServices(filterData);
	}, [data, id]);

	return (
		<div className="flex flex-col md:flex-row justify-center items-center md:gap-30">
			<DetailsCard services={services}></DetailsCard>
			<BookService></BookService>
		</div>
	);
};

export default ShowDetails;
