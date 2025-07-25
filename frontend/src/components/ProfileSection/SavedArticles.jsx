const SavedArticles = () => {
    const articles = [
        { id: 1, title: "Top 5 AI Tools You Should Use", link: "#" },
        { id: 2, title: "How to Protect Yourself from Cyber Threats", link: "#" }
    ];

    return (
        <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-black">📚 Saved Articles</h3>
            <ul className="space-y-2">
                {articles.map(article => (
                    <li key={article.id} className="border-b pb-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition">
                        <a href={article.link} className="text-blue-600 dark:text-blue-400 hover:underline">
                            {article.title}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SavedArticles;
