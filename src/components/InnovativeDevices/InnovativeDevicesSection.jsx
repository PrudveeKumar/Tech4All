// import { useState } from "react";
// import DeviceCategories from "./DeviceCategories";
// import DevicesGrid from "./DevicesGrid";
// const dummyDevices = [
//     {
//         id: 1,
//         name: "Tesla Bot (Optimus)",
//         category: "Robotics",
//         description: "Humanoid robot designed for physical tasks and AI automation.",
//         image: "https://source.unsplash.com/400x300/?robot",
//         link: "#"
//     },
//     {
//         id: 2,
//         name: "Apple Vision Pro",
//         category: "Wearables",
//         description: "Mixed reality headset blending AR & VR with AI-powered interactions.",
//         image: "https://source.unsplash.com/400x300/?ar,vr",
//         link: "#"
//     },
//     {
//         id: 3,
//         name: "Waymo Autonomous Car",
//         category: "Autonomous Cars",
//         description: "Fully self-driving car technology by Google's Waymo.",
//         image: "https://source.unsplash.com/400x300/?autonomous-car",
//         link: "#"
//     },
//     {
//         id: 4,
//         name: "Samsung Ballie AI Robot",
//         category: "Smart Home",
//         description: "AI-powered home assistant that follows you around.",
//         image: "https://source.unsplash.com/400x300/?home-robot",
//         link: "#"
//     },
//     {
//         id: 5,
//         name: "Neuralink Brain Chip",
//         category: "HealthTech",
//         description: "Brain-machine interface for neural data transmission.",
//         image: "https://source.unsplash.com/400x300/?brain,chip",
//         link: "#"
//     }
// ];

// const categories = ["All", "Robotics", "Wearables", "Autonomous Cars", "Smart Home", "HealthTech"];

// const InnovativeDevicesSection = () => {
//     const [selectedCategory, setSelectedCategory] = useState("All");

//     const filteredDevices = selectedCategory === "All"
//         ? dummyDevices
//         : dummyDevices.filter(device => device.category === selectedCategory);

//     return (
//         <div className="pt-24 px-4 max-w-7xl mx-auto">
//             <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-white">🦾 Innovative Devices & Future Tech</h1>

//             <FeaturedDevice device={dummyDevices[0]} />

//             <DeviceCategories
//                 categories={categories}
//                 selectedCategory={selectedCategory}
//                 onSelect={setSelectedCategory}
//             />

//             <DevicesGrid devices={filteredDevices} />
//         </div>
//     );
// };

// export default InnovativeDevicesSection;
import { useState } from "react";
import DeviceCategories from "./DeviceCategories";
import DevicesGrid from "./DevicesGrid";

const dummyDevices = [
    {
        id: 1,
        name: "Autonomous Car",
        description: "Next-gen self-driving car with AI-based navigation.",
        image: "https://source.unsplash.com/300x200/?autonomous,car",
        category: "Vehicles",
        link: "#"
    },
    {
        id: 2,
        name: "AI Robot Assistant",
        description: "Household robot that can assist with daily chores.",
        image: "https://source.unsplash.com/300x200/?robot,ai",
        category: "Robotics",
        link: "#"
    },
    {
        id: 3,
        name: "Smart Glasses",
        description: "Wearable AR glasses for real-time translation.",
        image: "https://source.unsplash.com/300x200/?glasses,tech",
        category: "Wearables",
        link: "#"
    },
    {
        id: 4,
        name: "Drone Delivery System",
        description: "AI-powered drone delivery for fast logistics.",
        image: "https://source.unsplash.com/300x200/?drone,technology",
        category: "Logistics",
        link: "#"
    }
];

const categories = ["All", "Vehicles", "Robotics", "Wearables", "Logistics"];

const InnovativeDevicesSection = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredDevices = selectedCategory === "All"
        ? dummyDevices
        : dummyDevices.filter(device => device.category === selectedCategory);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                Innovative Devices & Tech
            </h1>

            <DeviceCategories 
                categories={categories} 
                selectedCategory={selectedCategory} 
                onSelect={setSelectedCategory} 
            />

            <DevicesGrid devices={filteredDevices} />
        </div>
    );
};

export default InnovativeDevicesSection;
