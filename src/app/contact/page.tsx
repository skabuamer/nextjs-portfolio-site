"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState(false);
	const text = "Say Hello";
	return (
		<motion.div initial={{ y: "-200vh", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} transition={{ duration: 1, ease: "linear" }}>
			<div className="h-full flex flex-col lg:flex-row lg:items-center px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 lg:py-22.5">
				{/* TEXT CONTAINER */}
				<div className="h-1/2 lg:h-full lg:w-1/2 flex items-center justify-center text-6xl font-semibold">
					<div>
						{text.split("").map((letter, index) => (
							<motion.span
								key={index}
								initial={{ opacity: 1 }}
								animate={{ opacity: 0.2 }}
								transition={{
									duration: 3,
									repeat: Infinity,
									delay: index * 0.1,
								}}
							>
								{letter}
							</motion.span>
						))}
						😉
					</div>
				</div>
				{/* FORM CONTAINER */}
				<form className="h-1/2 lg:h-full lg:w-1/2 bg-red-50 rounded-xl text-xl flex flex-col gap-8 justify-center p-24">
					<span>Dear John Die, </span>
					<textarea rows={6} className="bg-transparent border-b-2 border-b-black outline-none resize-none" />
					<span>My mail address is:</span>
					<input type="email" suppressHydrationWarning className="bg-none! border-b-2 border-b-black outline-none" />
					<span>Regards</span>
					<button className="bg-purple-200 rounded font-semiboldtext-gray-600 p-4">Send</button>
					{success && <span className="text-green-600 font-semibold">Your message has been sent successfully!</span>}
					{error && <span className="text-red-600 font-semibold">Something went wrong!</span>}
				</form>
			</div>
		</motion.div>
	);
}
