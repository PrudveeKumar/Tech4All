import DeviceCard from "./DeviceCard";

const DevicesGrid = ({ devices }) => {
    return (
        <div className="overflow-x-auto pb-4">
            <div className="flex space-x-4">
                {devices.map(device => (
                    <DeviceCard key={device.id} device={device} />
                ))}
            </div>
        </div>
    );
};

export default DevicesGrid;
