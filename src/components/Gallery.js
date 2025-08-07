import React, { useState, useEffect } from 'react';
import { Search, Filter, Grid, Grid3X3, List, Heart, Download, X, ChevronLeft, ChevronRight, Camera, FileImage, Star } from 'lucide-react';

function Gallery() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [viewMode, setViewMode] = useState('grid');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [favorites, setFavorites] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const images = [
        {
            src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
            title: "Mountain Landscape",
            category: "nature",
            description: "Beautiful mountain vista with clear blue skies",
            photographer: "John Smith",
            likes: 245
        },
        {
            src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80",
            title: "Ocean Waves",
            category: "nature",
            description: "Dramatic ocean waves crashing against rocks",
            photographer: "Sarah Johnson",
            likes: 189
        },
        {
            src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
            title: "Forest Path",
            category: "nature",
            description: "Peaceful forest trail surrounded by tall trees",
            photographer: "Mike Chen",
            likes: 312
        },
        {
            src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
            title: "City Skyline",
            category: "urban",
            description: "Modern city skyline at golden hour",
            photographer: "Alex Rivera",
            likes: 156
        },
        {
            src: "https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=800&q=80",
            title: "Desert Dunes",
            category: "landscape",
            description: "Rolling sand dunes in the desert",
            photographer: "Emma Davis",
            likes: 278
        },
        {
            src: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=80",
            title: "Tropical Beach",
            category: "nature",
            description: "Crystal clear waters and white sand beach",
            photographer: "David Wilson",
            likes: 421
        },
        {
            src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
            title: "Northern Lights",
            category: "landscape",
            description: "Aurora borealis dancing across the night sky",
            photographer: "Lisa Park",
            likes: 534
        },
        {
            src: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=80",
            title: "Urban Street",
            category: "urban",
            description: "Vibrant city street with neon lights",
            photographer: "Tom Anderson",
            likes: 198
        }
    ];

    const categories = ['all', 'nature', 'urban', 'landscape'];

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    const filteredImages = images.filter(image => {
        const matchesSearch = image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            image.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || image.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const toggleFavorite = (index) => {
        setFavorites(prev => 
            prev.includes(index) 
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    const openLightbox = (image, index) => {
        setSelectedImage({ ...image, index });
    };

    const closeLightbox = () => {
        setSelectedImage(null);
    };

    const navigateImage = (direction) => {
        if (!selectedImage) return;
        
        const currentIndex = selectedImage.index;
        let newIndex;
        
        if (direction === 'prev') {
            newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
        } else {
            newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
        }
        
        setSelectedImage({ ...filteredImages[newIndex], index: newIndex });
    };

    if (isLoading) {
        return (
            <div style={styles.loadingContainer}>
                <div style={styles.loadingSpinner}></div>
                <p style={styles.loadingText}>Loading gallery...</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div style={styles.titleSection}>
                    <div style={styles.titleIcon}>
                        <Camera size={32} color="white" />
                    </div>
                    <div>
                        <h1 style={styles.title}>Photo Gallery</h1>
                        <p style={styles.subtitle}>Discover amazing photography from talented artists</p>
                    </div>
                </div>
                <div style={styles.stats}>
                    <div style={styles.stat}>
                        <span style={styles.statNumber}>{images.length}</span>
                        <span style={styles.statLabel}>Photos</span>
                    </div>
                    <div style={styles.stat}>
                        <span style={styles.statNumber}>{favorites.length}</span>
                        <span style={styles.statLabel}>Favorites</span>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div style={styles.controls}>
                <div style={styles.searchSection}>
                    <div style={styles.searchContainer}>
                        <Search size={20} style={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Search photos..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={styles.searchInput}
                        />
                    </div>
                    <div style={styles.filterContainer}>
                        <Filter size={16} style={styles.filterIcon} />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            style={styles.categorySelect}
                        >
                            {categories.map(category => (
                                <option key={category} value={category}>
                                    {category.charAt(0).toUpperCase() + category.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                
                <div style={styles.viewControls}>
                    <button
                        onClick={() => setViewMode('grid')}
                        style={{
                            ...styles.viewButton,
                            ...(viewMode === 'grid' ? styles.viewButtonActive : {})
                        }}
                    >
                        <Grid size={18} />
                    </button>
                    <button
                        onClick={() => setViewMode('masonry')}
                        style={{
                            ...styles.viewButton,
                            ...(viewMode === 'masonry' ? styles.viewButtonActive : {})
                        }}
                    >
                        <Grid3X3 size={18} />
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        style={{
                            ...styles.viewButton,
                            ...(viewMode === 'list' ? styles.viewButtonActive : {})
                        }}
                    >
                        <List size={18} />
                    </button>
                </div>
            </div>

            {/* Results */}
            <div style={styles.resultsInfo}>
                <span style={styles.resultsText}>
                    Showing {filteredImages.length} of {images.length} photos
                </span>
            </div>

            {/* Gallery Grid */}
            {filteredImages.length === 0 ? (
                <div style={styles.emptyState}>
                    <FileImage size={64} color="#94a3b8" />
                    <h3 style={styles.emptyTitle}>No photos found</h3>
                    <p style={styles.emptyText}>Try adjusting your search or filter criteria</p>
                </div>
            ) : (
                <div style={{
                    ...styles.gallery,
                    ...(viewMode === 'list' ? styles.listView : {}),
                    ...(viewMode === 'masonry' ? styles.masonryView : {})
                }}>
                    {filteredImages.map((image, index) => (
                        <div key={index} style={styles.imageCard}>
                            <div style={styles.imageContainer}>
                                <img
                                    src={image.src}
                                    alt={image.title}
                                    style={styles.image}
                                    onClick={() => openLightbox(image, index)}
                                />
                                <div style={styles.imageOverlay}>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleFavorite(index);
                                        }}
                                        style={styles.favoriteButton}
                                    >
                                        <Heart 
                                            size={20} 
                                            fill={favorites.includes(index) ? '#ef4444' : 'none'}
                                            color={favorites.includes(index) ? '#ef4444' : 'white'}
                                        />
                                    </button>
                                    <button style={styles.downloadButton}>
                                        <Download size={20} color="white" />
                                    </button>
                                </div>
                            </div>
                            <div style={styles.imageInfo}>
                                <h3 style={styles.imageTitle}>{image.title}</h3>
                                <p style={styles.imageDescription}>{image.description}</p>
                                <div style={styles.imageMeta}>
                                    <span style={styles.photographer}>by {image.photographer}</span>
                                    <div style={styles.likes}>
                                        <Star size={14} color="#fbbf24" fill="#fbbf24" />
                                        <span>{image.likes}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Lightbox Modal */}
            {selectedImage && (
                <div style={styles.lightbox} onClick={closeLightbox}>
                    <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
                        <button style={styles.closeButton} onClick={closeLightbox}>
                            <X size={24} color="white" />
                        </button>
                        <button style={styles.prevButton} onClick={() => navigateImage('prev')}>
                            <ChevronLeft size={32} color="white" />
                        </button>
                        <button style={styles.nextButton} onClick={() => navigateImage('next')}>
                            <ChevronRight size={32} color="white" />
                        </button>
                        <img
                            src={selectedImage.src}
                            alt={selectedImage.title}
                            style={styles.lightboxImage}
                        />
                        <div style={styles.lightboxInfo}>
                            <h2 style={styles.lightboxTitle}>{selectedImage.title}</h2>
                            <p style={styles.lightboxDescription}>{selectedImage.description}</p>
                            <div style={styles.lightboxMeta}>
                                <span style={styles.lightboxPhotographer}>by {selectedImage.photographer}</span>
                                <div style={styles.lightboxActions}>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleFavorite(selectedImage.index);
                                        }}
                                        style={styles.lightboxActionButton}
                                    >
                                        <Heart 
                                            size={18} 
                                            fill={favorites.includes(selectedImage.index) ? '#ef4444' : 'none'}
                                            color={favorites.includes(selectedImage.index) ? '#ef4444' : 'white'}
                                        />
                                    </button>
                                    <button style={styles.lightboxActionButton}>
                                        <Download size={18} color="white" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const styles = {
    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    loadingSpinner: {
        width: '50px',
        height: '50px',
        border: '4px solid rgba(255, 255, 255, 0.3)',
        borderTop: '4px solid white',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
    },
    loadingText: {
        color: 'white',
        fontSize: '18px',
        fontWeight: '500',
        marginTop: '20px'
    },
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    header: {
        background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
        padding: '60px 40px',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
    },
    titleSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '24px'
    },
    titleIcon: {
        width: '80px',
        height: '80px',
        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontSize: '48px',
        fontWeight: 'bold',
        margin: 0,
        marginBottom: '8px'
    },
    subtitle: {
        fontSize: '18px',
        color: '#94a3b8',
        margin: 0
    },
    stats: {
        display: 'flex',
        gap: '40px'
    },
    stat: {
        textAlign: 'center'
    },
    statNumber: {
        display: 'block',
        fontSize: '32px',
        fontWeight: 'bold',
        color: 'white'
    },
    statLabel: {
        fontSize: '14px',
        color: '#94a3b8'
    },
    controls: {
        padding: '40px',
        backgroundColor: 'white',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '24px',
        flexWrap: 'wrap'
    },
    searchSection: {
        display: 'flex',
        gap: '16px',
        alignItems: 'center'
    },
    searchContainer: {
        position: 'relative'
    },
    searchIcon: {
        position: 'absolute',
        left: '16px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: '#94a3b8'
    },
    searchInput: {
        paddingLeft: '48px',
        paddingRight: '16px',
        paddingTop: '12px',
        paddingBottom: '12px',
        borderRadius: '12px',
        border: '2px solid #e5e7eb',
        fontSize: '16px',
        width: '300px',
        outline: 'none',
        transition: 'all 0.2s ease'
    },
    filterContainer: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center'
    },
    filterIcon: {
        position: 'absolute',
        left: '16px',
        color: '#94a3b8',
        zIndex: 1
    },
    categorySelect: {
        paddingLeft: '44px',
        paddingRight: '16px',
        paddingTop: '12px',
        paddingBottom: '12px',
        borderRadius: '12px',
        border: '2px solid #e5e7eb',
        fontSize: '16px',
        backgroundColor: 'white',
        outline: 'none',
        cursor: 'pointer'
    },
    viewControls: {
        display: 'flex',
        gap: '8px',
        backgroundColor: '#f1f5f9',
        padding: '6px',
        borderRadius: '12px'
    },
    viewButton: {
        padding: '10px 12px',
        border: 'none',
        borderRadius: '8px',
        backgroundColor: 'transparent',
        color: '#64748b',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
    },
    viewButtonActive: {
        backgroundColor: 'white',
        color: '#3b82f6',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
    },
    resultsInfo: {
        padding: '0 40px 20px',
        color: '#64748b',
        fontSize: '14px'
    },
    resultsText: {},
    emptyState: {
        textAlign: 'center',
        padding: '80px 40px',
        color: '#64748b'
    },
    emptyTitle: {
        fontSize: '24px',
        fontWeight: '600',
        margin: '20px 0 8px',
        color: '#1e293b'
    },
    emptyText: {
        fontSize: '16px',
        margin: 0
    },
    gallery: {
        padding: '0 40px 40px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '30px'
    },
    listView: {
        gridTemplateColumns: '1fr',
        gap: '20px'
    },
    masonryView: {
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
    },
    imageCard: {
        backgroundColor: 'white',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
    },
    imageContainer: {
        position: 'relative',
        overflow: 'hidden'
    },
    image: {
        width: '100%',
        height: '240px',
        objectFit: 'cover',
        transition: 'transform 0.3s ease'
    },
    imageOverlay: {
        position: 'absolute',
        top: '12px',
        right: '12px',
        display: 'flex',
        gap: '8px',
        opacity: 0,
        transition: 'opacity 0.2s ease'
    },
    favoriteButton: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        border: 'none',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease'
    },
    downloadButton: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        border: 'none',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease'
    },
    imageInfo: {
        padding: '20px'
    },
    imageTitle: {
        fontSize: '20px',
        fontWeight: '600',
        color: '#1e293b',
        margin: 0,
        marginBottom: '8px'
    },
    imageDescription: {
        fontSize: '14px',
        color: '#64748b',
        margin: 0,
        marginBottom: '16px',
        lineHeight: '1.5'
    },
    imageMeta: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    photographer: {
        fontSize: '14px',
        color: '#94a3b8',
        fontStyle: 'italic'
    },
    likes: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '14px',
        color: '#64748b'
    },
    lightbox: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        backdropFilter: 'blur(8px)'
    },
    lightboxContent: {
        position: 'relative',
        maxWidth: '90vw',
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column'
    },
    closeButton: {
        position: 'absolute',
        top: '20px',
        right: '20px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        border: 'none',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        backdropFilter: 'blur(8px)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1001,
        transition: 'all 0.2s ease'
    },
    prevButton: {
        position: 'absolute',
        left: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        border: 'none',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        backdropFilter: 'blur(8px)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1001,
        transition: 'all 0.2s ease'
    },
    nextButton: {
        position: 'absolute',
        right: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        border: 'none',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        backdropFilter: 'blur(8px)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1001,
        transition: 'all 0.2s ease'
    },
    lightboxImage: {
        maxWidth: '100%',
        maxHeight: '70vh',
        objectFit: 'contain',
        borderRadius: '12px'
    },
    lightboxInfo: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(16px)',
        padding: '24px',
        borderRadius: '16px',
        marginTop: '20px'
    },
    lightboxTitle: {
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#1e293b',
        margin: 0,
        marginBottom: '8px'
    },
    lightboxDescription: {
        fontSize: '16px',
        color: '#64748b',
        margin: 0,
        marginBottom: '16px',
        lineHeight: '1.5'
    },
    lightboxMeta: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    lightboxPhotographer: {
        fontSize: '14px',
        color: '#94a3b8',
        fontStyle: 'italic'
    },
    lightboxActions: {
        display: 'flex',
        gap: '12px'
    },
    lightboxActionButton: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        border: 'none',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease'
    }
};

// Add CSS animations and hover effects
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .image-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15) !important;
    }
    
    .image-card:hover .image-overlay {
        opacity: 1 !important;
    }
    
    .image-card:hover img {
        transform: scale(1.05);
    }
    
    input:focus, select:focus {
        border-color: #3b82f6 !important;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
    }
    
    button:hover:not(:disabled) {
        transform: translateY(-1px);
    }
    
    .lightbox-button:hover {
        background-color: rgba(255, 255, 255, 0.3) !important;
    }
`;
document.head.appendChild(styleSheet);

export default Gallery;