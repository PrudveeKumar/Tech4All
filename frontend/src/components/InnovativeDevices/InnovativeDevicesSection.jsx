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
