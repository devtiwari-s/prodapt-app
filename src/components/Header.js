import React, { useState, useEffect } from 'react';
import { Menu, X, Home, LogIn, UserPlus, Image, Mail, User } from 'lucide-react';

// Mock Link component for demonstration
const Link = ({ to, children, ...props }) => (
    <a href={to} {...props}>
        {children}
    </a>
);

function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(prev => !prev);
    };

    const navigationItems = [
        { to: '/dashboard', label: 'Dashboard', icon: Home },
        { to: '/login', label: 'Login', icon: LogIn },
        { to: '/signup', label: 'Sign Up', icon: UserPlus },
        { to: '/gallery', label: 'Gallery', icon: Image },
        { to: '/contactus', label: 'Contact Us', icon: Mail }
    ];

    return (
        <header style={{
            ...styles.header,
            backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            boxShadow: isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.1)' : '0 1px 3px rgba(0, 0, 0, 0.05)'
        }}>
            <div style={styles.container}>
                {/* Logo/Brand Section */}
                <div style={styles.brand}>
                    <div style={styles.logo}>
                        <div style={styles.logoIcon}>
                            <User size={24} color="white" />
                        </div>
                        <div style={styles.logoText}>
                            <h1 style={styles.logoTitle}>Dev's App</h1>
                            <p style={styles.logoSubtitle}>Professional Dashboard</p>
                        </div>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <nav style={styles.nav} data-desktop-nav>
                    {navigationItems.map((item, index) => (
                        <Link 
                            key={index} 
                            to={item.to} 
                            style={styles.link}
                            data-header-link
                        >
                            <item.icon size={16} style={styles.linkIcon} data-link-icon />
                            <span style={styles.linkText} data-link-text>{item.label}</span>
                            <div style={styles.linkUnderline} data-link-underline></div>
                        </Link>
                    ))}
                </nav>

                {/* CTA Button */}
                <div style={styles.ctaSection} data-cta-section>
                    <Link 
                        to="/signup" 
                        style={styles.ctaButton}
                        data-cta-button
                    >
                        <UserPlus size={16} style={styles.ctaIcon} data-cta-icon />
                        Get Started
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button 
                    onClick={toggleMobileMenu} 
                    style={styles.mobileToggle}
                    data-mobile-toggle
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div style={{
                ...styles.mobileMenu,
                maxHeight: isMobileMenuOpen ? '400px' : '0',
                opacity: isMobileMenuOpen ? 1 : 0
            }}>
                <div style={styles.mobileMenuContent}>
                    {navigationItems.map((item, index) => (
                        <Link 
                            key={index} 
                            to={item.to} 
                            style={styles.mobileLink}
                            onClick={() => setIsMobileMenuOpen(false)}
                            data-mobile-link
                        >
                            <item.icon size={18} style={styles.mobileLinkIcon} />
                            <span>{item.label}</span>
                        </Link>
                    ))}
                    <div style={styles.mobileCtaContainer}>
                        <Link 
                            to="/signup" 
                            style={styles.mobileCtaButton}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <UserPlus size={16} style={styles.ctaIcon} />
                            Get Started
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}

const styles = {
    header: {
        
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
        border: 'none',
        borderBottom: '1px solid rgba(226, 232, 240, 0.3)'
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '32px'
    },
    brand: {
        display: 'flex',
        alignItems: 'center'
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        textDecoration: 'none',
        color: 'inherit'
    },
    logoIcon: {
        width: '40px',
        height: '40px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
    },
    logoText: {
        display: 'flex',
        flexDirection: 'column'
    },
    logoTitle: {
        fontSize: '20px',
        fontWeight: 'bold',
        margin: 0,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        lineHeight: '1.2'
    },
    logoSubtitle: {
        fontSize: '11px',
        color: '#64748b',
        margin: 0,
        fontWeight: '500',
        letterSpacing: '0.5px'
    },
    nav: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
    },
    link: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '10px 16px',
        color: '#64748b',
        textDecoration: 'none',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '500',
        transition: 'all 0.2s ease',
        position: 'relative',
        overflow: 'hidden'
    },
    linkIcon: {
        transition: 'all 0.2s ease'
    },
    linkText: {
        transition: 'all 0.2s ease'
    },
    linkUnderline: {
        position: 'absolute',
        bottom: '0',
        left: '50%',
        width: '0',
        height: '2px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        transition: 'all 0.3s ease',
        transform: 'translateX(-50%)'
    },
    ctaSection: {
        display: 'flex',
        alignItems: 'center'
    },
    ctaButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 2px 8px rgba(102, 126, 234, 0.2)'
    },
    ctaIcon: {
        transition: 'transform 0.2s ease'
    },
    mobileToggle: {
        display: 'none',
        background: 'none',
        border: 'none',
        color: '#64748b',
        cursor: 'pointer',
        padding: '8px',
        borderRadius: '8px',
        transition: 'all 0.2s ease'
    },
    mobileMenu: {
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(226, 232, 240, 0.5)'
    },
    mobileMenuContent: {
        padding: '20px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
    },
    mobileLink: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        color: '#64748b',
        textDecoration: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: '500',
        transition: 'all 0.2s ease'
    },
    mobileLinkIcon: {
        color: '#94a3b8'
    },
    mobileCtaContainer: {
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '1px solid rgba(226, 232, 240, 0.5)'
    },
    mobileCtaButton: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '12px 20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        width: '100%',
        boxShadow: '0 2px 8px rgba(102, 126, 234, 0.2)'
    }
};

// CSS for hover effects and responsive design
const hoverStyles = `
@media (min-width: 768px) {
    .header-link:hover {
        color: #3b82f6 !important;
        background-color: rgba(59, 130, 246, 0.05) !important;
    }
    
    .header-link:hover .link-underline {
        width: 80% !important;
    }
    
    .header-link:hover .link-icon,
    .header-link:hover .link-text {
        transform: translateY(-1px) !important;
    }
    
    .cta-button:hover {
        transform: translateY(-2px) !important;
        box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4) !important;
    }
    
    .cta-button:hover .cta-icon {
        transform: scale(1.1) !important;
    }
    
    .mobile-toggle:hover {
        background-color: rgba(100, 116, 139, 0.1) !important;
    }
}

@media (max-width: 767px) {
    .desktop-nav {
        display: none !important;
    }
    
    .cta-section {
        display: none !important;
    }
    
    .mobile-toggle {
        display: block !important;
    }
    
    .mobile-link:hover {
        background-color: rgba(59, 130, 246, 0.05) !important;
        color: #3b82f6 !important;
    }
}

@media (min-width: 768px) {
    .mobile-menu {
        display: none !important;
    }
}
`;

// Add styles to the document head
if (typeof document !== 'undefined' && !document.getElementById('header-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'header-styles';
    styleSheet.textContent = hoverStyles;
    document.head.appendChild(styleSheet);
    
    // Apply classes for hover effects
    setTimeout(() => {
        const links = document.querySelectorAll('[data-header-link]');
        links.forEach(link => {
            link.classList.add('header-link');
            const underline = link.querySelector('[data-link-underline]');
            if (underline) underline.classList.add('link-underline');
            const icon = link.querySelector('[data-link-icon]');
            if (icon) icon.classList.add('link-icon');
            const text = link.querySelector('[data-link-text]');
            if (text) text.classList.add('link-text');
        });
        
        const ctaButtons = document.querySelectorAll('[data-cta-button]');
        ctaButtons.forEach(button => {
            button.classList.add('cta-button');
            const icon = button.querySelector('[data-cta-icon]');
            if (icon) icon.classList.add('cta-icon');
        });
        
        const toggles = document.querySelectorAll('[data-mobile-toggle]');
        toggles.forEach(toggle => toggle.classList.add('mobile-toggle'));
        
        const mobileLinks = document.querySelectorAll('[data-mobile-link]');
        mobileLinks.forEach(link => link.classList.add('mobile-link'));
        
        // Apply responsive classes
        const nav = document.querySelector('[data-desktop-nav]');
        if (nav) nav.classList.add('desktop-nav');
        
        const ctaSection = document.querySelector('[data-cta-section]');
        if (ctaSection) ctaSection.classList.add('cta-section');
    }, 100);
}

export default Header;