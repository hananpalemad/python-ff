/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
    remotePatterns: [
        {
        protocol: "https",
        hostname: "hananeey.pythonanywhere.com",
        },
    ],
    }

}

module.exports = nextConfig