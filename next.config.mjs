// @ts-check

import createMDX from "@next/mdx";
const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const nextConfig = {
    pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
    experimental: {
        typedRoutes: true,
    },
};

export default withMDX(nextConfig);
