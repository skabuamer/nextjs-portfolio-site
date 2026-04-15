"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ item }: { item: { name: string; href: string } }) {
	const pathName = usePathname();
	const isActive = pathName === item.href;
	return (
		<li key={item.name}>
			<Link className={`hover:text-blue-600 ${isActive ? "decoration-blue-600 underline-offset-4 underline decoration-2 text-blue-600" : ""}`} href={item.href}>
				{item.name}
			</Link>
		</li>
	);
}
