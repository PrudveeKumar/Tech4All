// const LatestNews = () => {
//     const newsData = [
//         {
//             title: "AI Beats Human Doctors in Diagnosis Test",
//             desc: "New AI model outperforms top doctors in diagnostic accuracy.",
//             image: "https://source.unsplash.com/featured/?ai,health",
//             time: "1 hour ago"
//         },
//         {
//             title: "Meta Unveils Next-Gen VR Headset",
//             desc: "The Meta Vision XR 2 brings realistic VR to mainstream users.",
//             image: "https://source.unsplash.com/featured/?vr,tech",
//             time: "3 hours ago"
//         },
//         {
//             title: "Quantum Computing Breakthrough",
//             desc: "Scientists announce stable quantum bits at room temperature.",
//             image: "https://source.unsplash.com/featured/?quantum,computer",
//             time: "5 hours ago"
//         },
//         {
//             title: "SpaceX Tests Starship Again",
//             desc: "New booster launch brings Starship closer to Mars missions.",
//             image: "https://source.unsplash.com/featured/?spacex,rocket",
//             time: "8 hours ago"
//         }
//     ];

//     return (
//         <section className="max-w-7xl mx-auto mt-12 px-4">
//             <h3 className="text-lg md:text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
//                 📰 Latest Tech News
//             </h3>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {newsData.map((news, index) => (
//                     <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:scale-105 transition transform">
//                         <img
//                             src={news.image}
//                             alt={news.title}
//                             className="w-full h-40 object-cover"
//                         />
//                         <div className="p-4">
//                             <h4 className="font-bold text-sm md:text-lg text-gray-900 dark:text-white mb-2">
//                                 {news.title}
//                             </h4>
//                             <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300 mb-2">
//                                 {news.desc}
//                             </p>
//                             <span className="text-[10px] text-gray-500 dark:text-gray-400">{news.time}</span>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default LatestNews;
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
            <h3 className="text-lg md:text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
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
