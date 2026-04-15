import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	images: {
		remotePatterns: [
			new URL("https://static.vecteezy.com/system/resources/previews/055/986/896/non_2x/serious-businessman-portrait-3d-model-render-digital-art-tie-face-male-suit-gray-free-png.png"),
			{
				protocol: "https",
				hostname: "images.pexels.com",
			},
		],
	},
};

export default nextConfig;
