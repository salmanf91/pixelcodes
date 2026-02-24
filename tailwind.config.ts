import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#22c55e",
                dark: "#112b72",
                "text-gray": "#6b7280",
                "light-gray": "#f5f5f5",
            },
            keyframes: {
                fadeInUp: {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
            },
            animation: {
                fadeInUp: "fadeInUp 0.5s ease backwards",
                fadeIn: "fadeIn 0.2s ease-out",
            },
            container: {
                center: true,
                padding: "40px",
                screens: {
                    '2xl': '1320px',
                },
            },
        },
    },
    plugins: [],
};
export default config;
