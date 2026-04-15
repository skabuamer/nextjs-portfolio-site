"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function Transition({ children }: { children: React.ReactNode }) {
	const pathName = usePathname();
	return (
		<AnimatePresence mode="wait">
			<div className="w-full min-h-screen bg-linear-to-b from-blue-100 to-red-100" key={pathName}>
				<motion.div animate={{ height: "0vh" }} exit={{ height: "100vh" }} transition={{ duration: 0.5, ease: "linear" }} className="h-screen w-screen bg-gray-700 fixed rounded-b-[100px] z-50" />
				<motion.div initial={{ opacity: 1 }} animate={{ opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: "linear" }} className="font-bold inset-0 m-auto text-center text-8xl fixed  z-60 pointer-events-none flex items-center justify-center text-white capitalize">
					{pathName.substring(1)}
				</motion.div>
				<motion.div initial={{ height: "140vh" }} animate={{ height: "0vh", transition: { delay: 0.5 } }} className="h-screen w-screen bg-gray-700 fixed rounded-t-[100px] z-50 bottom-0" />
				<div className="h-24">
					<Navbar />
				</div>
				<div className="min-h-[calc(100vh-6rem)]">{children}</div>
			</div>
		</AnimatePresence>
	);
}
