const UserInfoCard = () => {
    return (
        <div className="bg-gray-900 text-white p-6 rounded-lg shadow-md w-full md:w-1/3">
            <img
                src="https://source.unsplash.com/100x100/?person"
                alt="User"
                className="rounded-full w-24 h-24 mx-auto mb-4"
            />
            <h2 className="text-xl font-semibold text-center">John Doe</h2>
            <p className="text-center text-gray-400 text-sm">johndoe@example.com</p>

            <div className="mt-4 text-sm text-gray-300">
                <p><strong>Interests:</strong> AI, Cybersecurity, Gadgets</p>
                <p><strong>Member since:</strong> 2025</p>
            </div>
        </div>
    );
};

export default UserInfoCard;
