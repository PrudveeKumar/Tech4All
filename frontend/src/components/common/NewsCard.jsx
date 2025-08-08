import React from 'react';
import BookmarkButton from './BookmarkButton'; 

const Card = ({ title, summary, category, link, item }) => {
    return (
        <article className="group relative flex flex-col rounded-lg bg-white border border-gray-200 p-6 transition-shadow duration-300 hover:shadow-lg">
            <div className="absolute top-4 right-4 z-10">
                <BookmarkButton
                    item={item}
                    itemType="news"
                    userId="default-user" // TODO: Replace with actual user ID
                    className="opacity-25 group-hover:opacity-100 transition-opacity duration-300"
                />
            </div>

            <div className="flex flex-1 flex-col">
                {/* Main content */}
                <div className="flex-1">
                    {category && (
                        <p className="text-sm font-semibold text-red-600 uppercase tracking-wide">
                            {category}
                        </p>
                    )}
                    <a href={link} target="_blank" rel="noopener noreferrer" className="mt-2 block">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                            {title}
                        </h3>
                        {summary && (
                            <p className="mt-3 text-base text-gray-600">
                                {summary}
                            </p>
                        )}
                    </a>
                </div>
            </div>
        </article>
    );
};

export default Card;