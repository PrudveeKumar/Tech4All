// src/components/examples/ImageShowcase.jsx
import React from 'react';
import ImageWithFallback from '../common/ImageWithFallback';

const ImageShowcase = () => {
    const examples = [
        {
            title: "Working Image",
            src: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
            placeholder: "tech"
        },
        {
            title: "Broken Image with Fallbacks",
            src: "https://broken-url.example.com/image.jpg",
            fallbackImages: [
                "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop"
            ],
            placeholder: "tech"
        },
        {
            title: "All Failed - Error Placeholder",
            src: "https://broken-url.example.com/image.jpg",
            fallbackImages: [
                "https://another-broken-url.example.com/fallback.jpg"
            ],
            placeholder: "error"
        },
        {
            title: "Default Placeholder",
            src: "https://broken-url.example.com/image.jpg",
            placeholder: "default"
        }
    ];

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Image Component Showcase</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {examples.map((example, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-md p-4">
                        <h3 className="text-lg font-semibold mb-3 text-gray-700">
                            {example.title}
                        </h3>
                        
                        <ImageWithFallback
                            src={example.src}
                            alt={example.title}
                            className="w-full h-48 object-cover rounded-md border"
                            placeholder={example.placeholder}
                            fallbackImages={example.fallbackImages || []}
                            retryCount={1}
                        />
                        
                        <div className="mt-3 text-sm text-gray-600">
                            <p><strong>Source:</strong> {example.src}</p>
                            {example.fallbackImages && (
                                <p><strong>Fallbacks:</strong> {example.fallbackImages.length} image(s)</p>
                            )}
                            <p><strong>Placeholder:</strong> {example.placeholder}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-800">Usage Examples</h3>
                
                <div className="space-y-4 text-sm">
                    <div>
                        <h4 className="font-medium text-gray-700">Basic Usage:</h4>
                        <pre className="bg-gray-800 text-green-400 p-3 rounded mt-2 overflow-x-auto">
{`<ImageWithFallback
    src="image-url.jpg"
    alt="Description"
    className="w-full h-48 object-cover"
    placeholder="tech"
/>`}
                        </pre>
                    </div>
                    
                    <div>
                        <h4 className="font-medium text-gray-700">With Fallback Images:</h4>
                        <pre className="bg-gray-800 text-green-400 p-3 rounded mt-2 overflow-x-auto">
{`<ImageWithFallback
    src="primary-image.jpg"
    fallbackImages={[
        "fallback1.jpg",
        "fallback2.jpg"
    ]}
    placeholder="error"
    retryCount={2}
/>`}
                        </pre>
                    </div>
                    
                    <div>
                        <h4 className="font-medium text-gray-700">Available Placeholders:</h4>
                        <ul className="list-disc list-inside mt-2 text-gray-600">
                            <li><code>tech</code> - Technology themed placeholder</li>
                            <li><code>error</code> - Error state placeholder</li>
                            <li><code>loading</code> - Loading state placeholder</li>
                            <li><code>default</code> - Simple gray placeholder</li>
                            <li><code>none</code> - No placeholder (invisible)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageShowcase;
