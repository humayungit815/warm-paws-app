import {Facebook, Instagram, Youtube} from "lucide-react";
import React from "react";

const Footer = () => {
	return (
		<div>
			<footer className="bg-gray-900 text-white py-10 px-6 md:px-16">
				<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
					{/* Contact Info */}
					<div>
						<h3 className="text-xl font-bold mb-4">Contact Info</h3>
						<p>Email: support@warmpaws.com</p>
						<p>Phone: +880 123 456 789</p>
						<p>Address: 123 Cozy Street, Dhaka, Bangladesh</p>
					</div>

					{/* Social Links */}
					<div>
						<h3 className="text-xl font-bold mb-4">Follow Us</h3>
						<div className="flex gap-4 mt-2">
							<a
								href="https://www.facebook.com/humayun.kobir.810316"
								target="_blank"
								className="hover:text-blue-400"
							>
								<Facebook />
							</a>
							<a
								href="https://www.youtube.com/@ProgrammingHeroCommunity"
								target="_blank"
								className="hover:text-pink-500"
							>
								<Youtube />
							</a>
							<a
								href="https://www.instagram.com/"
								target="_blank"
								className="hover:text-blue-500"
							>
								<Instagram />
							</a>
						</div>
					</div>

					{/* Privacy Policy */}
					<div>
						<h3 className="text-xl font-bold mb-4">Privacy & Policy</h3>
						<ul className="space-y-2">
							<li>
								<a href="#" className="hover:text-blue-400">
									Terms of Service
								</a>
							</li>
							<li>
								<a href="#" className="hover:text-blue-400">
									Privacy Policy
								</a>
							</li>
							<li>
								<a href="#" className="hover:text-blue-400">
									Cookie Policy
								</a>
							</li>
						</ul>
					</div>
				</div>

				{/* Copyright */}
				<div className="mt-10 text-center border-t border-gray-700 pt-4 text-gray-400 text-sm">
					© 2025 WarmPaws. All Rights Reserved.
				</div>
			</footer>
		</div>
	);
};

export default Footer;
