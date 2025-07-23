// const VideoCarousel = () => {
//     const videos = [
//         "https://www.youtube.com/embed/F2HC4Rxan3Y",
//         "https://www.youtube.com/embed/hfMz7oGfpwk",
//         "https://www.youtube.com/embed/BZl4bP5J4DM",
//         "https://www.youtube.com/embed/3t4E2Z2Qz8Y",
//         "https://www.youtube.com/embed/VYpZfkBrZ3o"
//     ];

//     return (
//         <section className="max-w-7xl mx-auto mt-12 px-4">
//             <h3 className="text-lg md:text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
//                 🔥 Trending Tech Videos
//             </h3>

//             <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
//                 {videos.map((video, index) => (
//                     <div key={index} className="flex-shrink-0 w-60 md:w-72 bg-black rounded-lg shadow-md overflow-hidden">
//                         <iframe
//                             src={video}
//                             title={`Video ${index + 1}`}
//                             // frameBorder="0"
//                             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                             allowFullScreen
//                             className="w-full h-36 md:h-44"
//                         ></iframe>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// const VideoCarousel = () => {
//     const videos = [
//         "https://www.youtube.com/embed/F2HC4Rxan3Y",
//         "https://www.youtube.com/embed/hfMz7oGfpwk",
//         "https://www.youtube.com/embed/BZl4bP5J4DM",
//         "https://www.youtube.com/embed/3t4E2Z2Qz8Y",
//         "https://www.youtube.com/embed/VYpZfkBrZ3o"
//     ];

//     return (
//         <section className="max-w-7xl mx-auto mt-8 px-4">
//             <h3 className="text-sm md:text-lg font-semibold mb-2 text-gray-900 dark:text-white">
//                 🎥 Tech Reels & Shorts
//             </h3>

//             <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
//                 {videos.map((video, index) => (
//                     <div key={index} className="flex-shrink-0 w-28 md:w-32 bg-black rounded-lg shadow-md overflow-hidden">
//                         <iframe
//                             src={video}
//                             title={`Video ${index + 1}`}
//                             frameBorder="0"
//                             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                             allowFullScreen
//                             className="w-full h-48"
//                         ></iframe>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default VideoCarousel;
const VideoCarousel = () => {
    const baseVideos = [
        "https://www.youtube.com/embed/F2HC4Rxan3Y",
        "https://www.youtube.com/embed/hfMz7oGfpwk",
        "https://www.youtube.com/embed/BZl4bP5J4DM",
        "https://www.youtube.com/embed/3t4E2Z2Qz8Y",
        "https://www.youtube.com/embed/VYpZfkBrZ3o"
    ];

    // Duplicate the videos to simulate more content
    const videos = [...baseVideos, ...baseVideos, ...baseVideos];

    return (
        <section className="max-w-7xl mx-auto mt-8 px-4">
            <h3 className="text-sm md:text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                🎥 Tech Reels & Shorts
            </h3>

            <div className="flex space-x-3 overflow-x-auto pb-2 no-scrollbar">
                {videos.map((video, index) => (
                    <div key={index} className="flex-shrink-0 w-28 md:w-32 bg-black rounded-lg shadow-md overflow-hidden">
                        <iframe
                            src={video}
                            title={`Video ${index + 1}`}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-48"
                        ></iframe>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default VideoCarousel;
