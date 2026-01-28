/** @type {import('next').NextConfig} */
const nextConfig = {
    sassOptions: {
        // To pozwoli na importy typu @use "variables" bez podawania całej ścieżki
        includePaths: ['./src/styles'],
    },
};

export default nextConfig;