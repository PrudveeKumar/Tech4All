// import { useEffect, useState } from "react";

// const BreakingNewsTicker = () => {
//     const [news, setNews] = useState([
//         "🚀 OpenAI releases new GPT-5 preview!",
//         "🔒 Major cybersecurity breach detected at TechCorp.",
//         "📱 New foldable phone technology revealed.",
//         "🎮 AI-generated games gaining popularity.",
//         "🌐 Elon Musk announces AI search engine competitor to Google.",
//     ]);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setNews((prevNews) => {
//                 const [first, ...rest] = prevNews;
//                 return [...rest, first];
//             });
//         }, 10000);

//         return () => clearInterval(interval);
//     }, []);
//     return (
//         // fixed top-12 left-0 w-full bg-red-600
//         <div className="w-full bg-red-600 text-white px-4 z-40 flex items-center h-8 overflow-hidden">
//             <span className="font-semibold text-sm mr-4 animate-pulse">Breaking:</span>
//             <div className="relative w-full min-w-0 overflow-hidden">
                
//                 <div className="flex space-x-8 min-w-0 animate-marquee">
//                     {news.map((item, index) => (
//                         <span key={index} className="text-xs md:text-sm hover:text-yellow-300 cursor-pointer transition whitespace-nowrap">
//                             {item}
//                         </span>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default BreakingNewsTicker;
