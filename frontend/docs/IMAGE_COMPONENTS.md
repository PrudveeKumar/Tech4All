# Image Components Documentation

## Overview

This project includes advanced image handling components that provide robust fallback mechanisms, loading states, and consistent error handling across the application.

## Components

### ImageWithFallback

A smart image component that handles loading states, errors, and provides multiple fallback options.

#### Features

- **Smart Fallback System**: Automatically tries fallback images when primary image fails
- **Retry Mechanism**: Configurable retry attempts for failed images
- **Loading States**: Shows loading placeholders while images load
- **Error Handling**: Graceful degradation with themed placeholders
- **Lazy Loading**: Built-in lazy loading for performance
- **Responsive**: Works with any CSS classes and sizing

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | string | required | Primary image URL |
| `alt` | string | `"Image"` | Alt text for accessibility |
| `className` | string | `""` | CSS classes for styling |
| `width` | number | undefined | Image width |
| `height` | number | undefined | Image height |
| `fallbackImages` | string[] | `[]` | Array of fallback image URLs |
| `placeholder` | string | `"default"` | Placeholder type (see below) |
| `onLoadSuccess` | function | null | Callback when image loads successfully |
| `onLoadError` | function | null | Callback when image fails to load |
| `retryCount` | number | `2` | Number of retry attempts |

#### Placeholder Types

1. **`tech`** - Technology themed placeholder with computer icon
2. **`error`** - Error state with warning icon
3. **`loading`** - Loading state with spinner
4. **`default`** - Simple gray placeholder with image icon
5. **`none`** - No placeholder (component returns null on error)

#### Usage Examples

```jsx
// Basic usage
<ImageWithFallback
    src="https://example.com/image.jpg"
    alt="Example image"
    className="w-full h-48 object-cover rounded-lg"
    placeholder="tech"
/>

// With fallback images
<ImageWithFallback
    src="https://primary-image.jpg"
    alt="News article"
    className="w-full h-32 object-cover"
    fallbackImages={[
        "https://fallback1.jpg",
        "https://fallback2.jpg"
    ]}
    placeholder="tech"
    retryCount={3}
/>

// With callbacks
<ImageWithFallback
    src="https://example.com/image.jpg"
    alt="Example"
    onLoadSuccess={() => console.log('Image loaded!')}
    onLoadError={() => console.log('Image failed')}
/>
```

## Integration with News Components

### EnhancedNewsCard

The enhanced news card automatically uses `ImageWithFallback` for consistent image handling:

```jsx
<EnhancedNewsCard
    article={{
        title: "Article Title",
        imageUrl: "https://example.com/image.jpg",
        summary: "Article summary...",
        // ... other props
    }}
    size="md"
/>
```

### LatestNews

The latest news component uses smart fallbacks with generated avatar images:

```jsx
// Automatically handles missing images with generated avatars
<LatestNews />
```

## Best Practices

### 1. Always Provide Alt Text
```jsx
<ImageWithFallback
    src="image.jpg"
    alt="Descriptive alt text for accessibility"
/>
```

### 2. Use Appropriate Placeholders
```jsx
// For tech news
<ImageWithFallback placeholder="tech" />

// For error states
<ImageWithFallback placeholder="error" />

// For loading states
<ImageWithFallback placeholder="loading" />
```

### 3. Provide Fallback Images
```jsx
<ImageWithFallback
    src="primary-image.jpg"
    fallbackImages={[
        "backup-image.jpg",
        "https://placeholder-service.com/fallback.jpg"
    ]}
/>
```

### 4. Handle Loading States
```jsx
<ImageWithFallback
    src="image.jpg"
    placeholder="loading" // Shows spinner while loading
    onLoadSuccess={() => setImageLoaded(true)}
/>
```

## Performance Considerations

1. **Lazy Loading**: All images use `loading="lazy"` by default
2. **Fallback Strategy**: Component tries fallbacks sequentially to minimize failed requests
3. **Retry Logic**: Configurable retry attempts prevent permanent failures from temporary network issues
4. **Placeholder Caching**: Placeholder components are lightweight and render quickly

## Common Patterns

### News Article Images
```jsx
<ImageWithFallback
    src={article.imageUrl}
    alt={article.title}
    className="w-full h-48 object-cover rounded-lg"
    placeholder="tech"
    fallbackImages={[
        'https://via.placeholder.com/400x200/f8f9fa/6c757d?text=Tech+News',
        'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=200&fit=crop'
    ]}
/>
```

### User Avatars
```jsx
<ImageWithFallback
    src={user.avatar}
    alt={`${user.name} avatar`}
    className="w-10 h-10 rounded-full"
    fallbackImages={[
        `https://ui-avatars.com/api/?name=${user.name}&background=random`
    ]}
    placeholder="default"
/>
```

### Product Images
```jsx
<ImageWithFallback
    src={product.image}
    alt={product.name}
    className="w-full h-64 object-cover"
    placeholder="default"
    retryCount={3}
/>
```

## Testing

To test the image components:

1. **Working Images**: Use valid image URLs
2. **Broken Images**: Use invalid URLs to test fallback behavior
3. **Slow Loading**: Use slow image services to test loading states
4. **Network Issues**: Test with network throttling

## Troubleshooting

### Images Not Loading
1. Check console for network errors
2. Verify image URLs are accessible
3. Check CORS policies for external images
4. Ensure fallback images are valid

### Placeholder Not Showing
1. Verify placeholder type is valid
2. Check if `placeholder="none"` is set
3. Ensure CSS classes are applied correctly

### Performance Issues
1. Optimize image sizes for your use case
2. Use appropriate fallback image sizes
3. Consider implementing image optimization service
