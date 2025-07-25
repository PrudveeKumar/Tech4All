
const LatestNews = () => {
    const newsData = [
        {
            title: "AI Beats Human Doctors in Diagnosis Test",
            link: "#",
            image: "https://source.unsplash.com/60x40/?ai,health"
        },
        {
            title: "Meta Unveils Next-Gen VR Headset",
            link: "#",
            image: "https://source.unsplash.com/60x40/?vr,tech"
        },
        {
            title: "Quantum Computing Breakthrough Achieved",
            link: "#",
            image: "https://source.unsplash.com/60x40/?quantum,computer"
        },
        {
            title: "SpaceX Starship Test Brings Mars Closer",
            link: "#",
            image: "https://source.unsplash.com/60x40/?spacex,rocket"
        }
    ];

    return (
        <section className="max-w-7xl mx-auto mt-12 px-4">
            <h3 className="text-lg md:text-2xl font-semibold mb-4 text-gray-900 dark:text-black">
                🗞️ Latest Headlines
            </h3>

            <ul className="space-y-3">
                {newsData.map((news, index) => (
                    <li key={index} className="flex items-center justify-between border-b pb-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition">
                        <a href={news.link} className="text-sm md:text-base text-blue-600 dark:text-blue-400 hover:underline flex-1">
                            {news.title}
                        </a>
                        <img src={news.image} alt="" className="w-12 h-8 object-cover ml-3 hidden md:block rounded-sm" />
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default LatestNews;
