import React, {useEffect, useState} from "react";
import {useLoaderData, useParams} from "react-router";
import DetailsCard from "../DetailsCard/DetailsCard";

const ShowDetails = () => {
	const data = useLoaderData();
	const {id} = useParams();

	const [services, setServices] = useState({});

	useEffect(() => {
		const filterData = data?.find(details => details.serviceId == id);
		setServices(filterData);
	}, [data, id]);

	return (
		<div>
			<DetailsCard services={services}></DetailsCard>
		</div>
	);
};

export default ShowDetails;
