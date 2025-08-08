// src/components/examples/ImageShowcase.jsx
// src/components/examples/ImageShowcase.jsx
import React, { useState } from 'react';
import { Check, Clipboard, Code, Image as ImageIcon, AlertTriangle, HelpCircle, Loader, XCircle } from 'lucide-react';
import ImageWithFallback from '../common/ImageWithFallback';

// --- Data (moved outside component as it's static) ---
const examples = [
    {
        title: "Working Image",
        description: "Standard use case where the primary image source loads successfully.",
        props: {
            src: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop",
            placeholder: "tech",
            fallbackImages: [],
        }
    },
    {
        title: "Successful Fallback",
        description: "The primary 'src' is broken, but the first image in the fallback array is used instead.",
        props: {
            src: "https://broken-url.example.com/image.jpg",
            fallbackImages: ["https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=200&fit=crop"],
            placeholder: "tech",
        }
    },
    {
        title: "Error Placeholder",
        description: "Both the primary 'src' and all fallback images fail, displaying the 'error' placeholder.",
        props: {
            src: "https://broken-url.example.com/image.jpg",
            fallbackImages: ["https://another-broken-url.example.com/fallback.jpg"],
            placeholder: "error",
        }
    },
    {
        title: "Default Placeholder",
        description: "All image sources fail, and a simple 'default' gray placeholder is shown.",
        props: {
            src: "https://broken-url.example.com/image.jpg",
            placeholder: "default",
            fallbackImages: [],
        }
    }
];

// --- Sub-components for better organization ---

const CodeBlock = ({ code }) => {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
    };

    return (
        <div className="relative group">
            <pre className="bg-slate-800 text-slate-200 p-4 rounded-lg mt-2 overflow-x-auto text-sm">
                <code>{code}</code>
            </pre>
            <button
                onClick={handleCopy}
                className="absolute top-2 right-2 p-1.5 bg-slate-700 rounded-md text-slate-400 hover:bg-slate-600 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                aria-label="Copy code"
            >
                {isCopied ? <Check size={16} /> : <Clipboard size={16} />}
            </button>
        </div>
    );
};

const ExampleCard = ({ title, description, props }) => (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200/80 flex flex-col overflow-hidden">
        <div className="flex-shrink-0">
            <ImageWithFallback
                src={props.src}
                alt={title}
                className="w-full h-48 object-cover"
                placeholder={props.placeholder}
                fallbackImages={props.fallbackImages}
                retryCount={1}
            />
        </div>
        <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
                <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{description}</p>
            </div>
            <div className="mt-4 text-xs text-slate-500 space-y-1">
                <p><strong>Src:</strong> <code className="bg-slate-100 text-slate-700 px-1 py-0.5 rounded">{props.src}</code></p>
                {props.fallbackImages.length > 0 && (
                     <p><strong>Fallbacks:</strong> <code className="bg-slate-100 text-slate-700 px-1 py-0.5 rounded">{props.fallbackImages.length} image(s)</code></p>
                )}
                <p><strong>Placeholder:</strong> <code className="bg-slate-100 text-slate-700 px-1 py-0.5 rounded">{props.placeholder}</code></p>
            </div>
        </div>
    </div>
);

// --- Main Component ---

const ImageShowcase = () => {
    return (
        <main className="bg-slate-50/50 py-16 sm:py-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Image Component Showcase</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
                        A detailed look at the <code>ImageWithFallback</code> component, demonstrating its resilience and various display states.
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {examples.map((example) => (
                        <ExampleCard key={example.title} {...example} />
                    ))}
                </div>

                <div className="mt-20 bg-white rounded-lg p-8 border border-slate-200/80 shadow-sm">
                    <h2 className="text-2xl font-semibold mb-6 text-slate-800 flex items-center">
                        <Code size={24} className="mr-3 text-red-500" />
                        API & Usage
                    </h2>
                    
                    <div className="space-y-8">
                        <div>
                            <h3 className="font-medium text-slate-700">Basic Usage:</h3>
                            <CodeBlock code={`<ImageWithFallback
    src="image-url.jpg"
    alt="Description"
    className="w-full h-48"
    placeholder="tech"
/>`} />
                        </div>
                        
                        <div>
                            <h3 className="font-medium text-slate-700">With Fallback Images & Retries:</h3>
                            <CodeBlock code={`<ImageWithFallback
    src="primary-image.jpg"
    fallbackImages={[ "fallback1.jpg", "fallback2.jpg" ]}
    placeholder="error"
    retryCount={2}
/>`} />
                        </div>
                        
                        <div>
                            <h3 className="font-medium text-slate-700 mb-3">Available Placeholders:</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 text-center">
                                {[
                                    { name: 'tech', icon: <ImageIcon/> },
                                    { name: 'error', icon: <AlertTriangle/> },
                                    { name: 'loading', icon: <Loader className="animate-spin"/> },
                                    { name: 'default', icon: <HelpCircle/> },
                                    { name: 'none', icon: <XCircle/> }
                                ].map(p => (
                                    <div key={p.name} className="flex flex-col items-center p-3 bg-slate-100 rounded-lg">
                                        <div className="text-red-500 mb-2">{React.cloneElement(p.icon, { size: 24 })}</div>
                                        <code className="text-sm font-medium text-slate-700">{p.name}</code>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ImageShowcase;