const SavedArticles = () => {
    const articles = [
        { id: 1, title: "Top 5 AI Tools You Should Use", link: "#" },
        { id: 2, title: "How to Protect Yourself from Cyber Threats", link: "#" }
    ];

    return (
        <div className="bg-white rounded-2xl shadow-lg p-5 transition-all duration-300">
            {/* Heading */}
            <h3 className="text-lg font-semibold mb-4 text-gray-800 border-b border-gray-200 pb-2 flex items-center">
                <span className="text-red-500 mr-2">📚</span> Saved Articles
            </h3>

            {/* Articles List */}
            {articles.length > 0 ? (
                <ul className="space-y-3">
                    {articles.map(article => (
                        <li
                            key={article.id}
                            className="group flex justify-between items-center p-3 rounded-lg hover:bg-red-50 transition"
                        >
                            <a
                                href={article.link}
                                className="text-gray-800 group-hover:text-red-600 font-medium transition"
                            >
                                {article.title}
                            </a>
                            <span className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition">
                                Read →
                            </span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-gray-500 italic">No saved articles yet.</p>
            )}
        </div>
    );
};

export default SavedArticles;
