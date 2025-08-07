import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        company: [
            { label: 'About Us', href: '#' },
            { label: 'Careers', href: '#' },
            { label: 'News & Blog', href: '#' },
            { label: 'Contact', href: '#' }
        ],
        services: [
            { label: 'Dashboard', href: '#' },
            { label: 'Analytics', href: '#' },
            { label: 'Reports', href: '#' },
            { label: 'API', href: '#' }
        ],
        support: [
            { label: 'Help Center', href: '#' },
            { label: 'Documentation', href: '#' },
            { label: 'Community', href: '#' },
            { label: 'Contact Support', href: '#' }
        ],
        legal: [
            { label: 'Privacy Policy', href: '#' },
            { label: 'Terms of Service', href: '#' },
            { label: 'Cookie Policy', href: '#' },
            { label: 'GDPR', href: '#' }
        ]
    };

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' }
    ];

    return (
        <footer style={styles.footer}>
            {/* Main Footer Content */}
            <div style={styles.container}>
                {/* Top Section */}
                <div style={styles.topSection}>
                    {/* Brand Section */}
                    <div style={styles.brandSection}>
                        <div style={styles.logo}>
                            <div style={styles.logoIcon}>D</div>
                            <span style={styles.logoText}>Dashboard</span>
                        </div>
                        <p style={styles.brandDescription}>
                            Empowering businesses with intelligent analytics and seamless user experiences. 
                            Your trusted partner for digital transformation.
                        </p>
                        <div style={styles.contactInfo}>
                            <div style={styles.contactItem}>
                                <Mail size={16} style={styles.contactIcon} />
                                <span>contact@dashboard.com</span>
                            </div>
                            <div style={styles.contactItem}>
                                <Phone size={16} style={styles.contactIcon} />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div style={styles.contactItem}>
                                <MapPin size={16} style={styles.contactIcon} />
                                <span>123 Business Ave, City, State 12345</span>
                            </div>
                        </div>
                    </div>

                    {/* Links Sections */}
                    <div style={styles.linksContainer}>
                        <div style={styles.linkSection}>
                            <h3 style={styles.linkTitle}>Company</h3>
                            <ul style={styles.linkList}>
                                {footerLinks.company.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} style={styles.link}>{link.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div style={styles.linkSection}>
                            <h3 style={styles.linkTitle}>Services</h3>
                            <ul style={styles.linkList}>
                                {footerLinks.services.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} style={styles.link}>{link.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div style={styles.linkSection}>
                            <h3 style={styles.linkTitle}>Support</h3>
                            <ul style={styles.linkList}>
                                {footerLinks.support.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} style={styles.link}>{link.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div style={styles.linkSection}>
                            <h3 style={styles.linkTitle}>Legal</h3>
                            <ul style={styles.linkList}>
                                {footerLinks.legal.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.href} style={styles.link}>{link.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div style={styles.newsletterSection}>
                    <div style={styles.newsletterContent}>
                        <h3 style={styles.newsletterTitle}>Stay Updated</h3>
                        <p style={styles.newsletterText}>
                            Subscribe to our newsletter for the latest updates and insights.
                        </p>
                    </div>
                    <div style={styles.newsletterForm}>
                        <div style={styles.inputGroup}>
                            <input 
                                type="email" 
                                placeholder="Enter your email"
                                style={styles.emailInput}
                            />
                            <button style={styles.subscribeButton}>Subscribe</button>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div style={styles.divider}></div>

                {/* Bottom Section */}
                <div style={styles.bottomSection}>
                    <div style={styles.copyright}>
                        <p style={styles.copyrightText}>
                            © {currentYear} Dashboard. Made with <Heart size={14} style={styles.heartIcon} /> by Your Team. All rights reserved.
                        </p>
                    </div>
                    
                    <div style={styles.socialLinks}>
                        {socialLinks.map((social, index) => (
                            <a 
                                key={index}
                                href={social.href} 
                                style={styles.socialLink}
                                title={social.label}
                            >
                                <social.icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

const styles = {
    footer: {
        background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
        color: '#e2e8f0',
        marginTop: 'auto'
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '60px 32px 24px'
    },
    topSection: {
        display: 'grid',
        gridTemplateColumns: '1fr 2fr',
        gap: '60px',
        marginBottom: '48px',
        '@media (max-width: 768px)': {
            gridTemplateColumns: '1fr',
            gap: '40px'
        }
    },
    brandSection: {
        maxWidth: '400px'
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '16px'
    },
    logoIcon: {
        width: '40px',
        height: '40px',
        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        fontSize: '18px'
    },
    logoText: {
        fontSize: '24px',
        fontWeight: 'bold',
        color: 'white'
    },
    brandDescription: {
        fontSize: '16px',
        lineHeight: '1.6',
        color: '#94a3b8',
        marginBottom: '24px',
        margin: 0
    },
    contactInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
    },
    contactItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '14px',
        color: '#cbd5e1'
    },
    contactIcon: {
        color: '#64748b'
    },
    linksContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '40px',
        '@media (max-width: 768px)': {
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '30px'
        }
    },
    linkSection: {
        minWidth: '0'
    },
    linkTitle: {
        fontSize: '18px',
        fontWeight: '600',
        color: 'white',
        marginBottom: '16px',
        margin: 0
    },
    linkList: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    },
    link: {
        color: '#94a3b8',
        textDecoration: 'none',
        fontSize: '14px',
        transition: 'color 0.2s ease',
        cursor: 'pointer'
    },
    newsletterSection: {
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '32px',
        '@media (max-width: 768px)': {
            flexDirection: 'column',
            textAlign: 'center'
        }
    },
    newsletterContent: {
        flex: 1
    },
    newsletterTitle: {
        fontSize: '20px',
        fontWeight: '600',
        color: 'white',
        marginBottom: '8px',
        margin: 0
    },
    newsletterText: {
        color: '#94a3b8',
        fontSize: '14px',
        margin: 0
    },
    newsletterForm: {
        flex: 1,
        maxWidth: '400px'
    },
    inputGroup: {
        display: 'flex',
        gap: '12px',
        '@media (max-width: 480px)': {
            flexDirection: 'column'
        }
    },
    emailInput: {
        flex: 1,
        padding: '12px 16px',
        borderRadius: '12px',
        border: '1px solid #475569',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        color: 'white',
        fontSize: '14px',
        outline: 'none',
        transition: 'all 0.2s ease',
        '::placeholder': {
            color: '#64748b'
        }
    },
    subscribeButton: {
        padding: '12px 24px',
        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        whiteSpace: 'nowrap'
    },
    divider: {
        height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, #475569 50%, transparent 100%)',
        marginBottom: '32px'
    },
    bottomSection: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '24px',
        '@media (max-width: 768px)': {
            flexDirection: 'column',
            textAlign: 'center'
        }
    },
    copyright: {},
    copyrightText: {
        fontSize: '14px',
        color: '#64748b',
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        '@media (max-width: 768px)': {
            justifyContent: 'center'
        }
    },
    heartIcon: {
        color: '#ef4444'
    },
    socialLinks: {
        display: 'flex',
        gap: '16px'
    },
    socialLink: {
        width: '40px',
        height: '40px',
        borderRadius: '10px',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#94a3b8',
        textDecoration: 'none',
        transition: 'all 0.2s ease',
        cursor: 'pointer'
    }
};

export default Footer;