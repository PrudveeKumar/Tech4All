const Read_button = ({ item }) => {
  const handleClick = () => {
    // Check if link exists
    if (!item?.link) {
      alert('No link available for this article');
      return;
    }
    
    // Ensure the URL has a proper protocol
    let url = item.link.trim();
    
    // If the URL doesn't start with http:// or https://, add https://
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    
    try {
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (error) {
      alert('Unable to open link');
    }
  };

  return (
    <button
      onClick={handleClick}
      className="text-sm text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
      disabled={!item?.link}
    >
      Read More
    </button>
  );
};

export default Read_button;