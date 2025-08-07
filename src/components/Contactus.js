import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, User, MessageSquare, FileText } from 'lucide-react';

function Contactus() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Contact Form Submitted:", formData);
        alert("Message sent successfully!");
        setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
        });
    };

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email Us',
            content: 'contact@company.com',
            subtitle: 'Send us an email anytime!',
            color: '#3b82f6'
        },
        {
            icon: Phone,
            title: 'Call Us',
            content: '+1 (555) 123-4567',
            subtitle: 'Mon-Fri from 8am to 5pm',
            color: '#10b981'
        },
        {
            icon: MapPin,
            title: 'Visit Us',
            content: '123 Business Ave',
            subtitle: 'Suite 100, City, ST 12345',
            color: '#8b5cf6'
        }
    ];

    return (
        <div style={styles.container}>
            {/* Header Section */}
            <div style={styles.headerSection}>
                <h1 style={styles.mainTitle}>Get In Touch</h1>
                <p style={styles.subtitle}>
                    We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
            </div>

            {/* Contact Info Cards */}
            <div style={styles.contactInfoGrid}>
                {contactInfo.map((info, index) => (
                    <div key={index} style={styles.infoCard}>
                        <div style={{...styles.infoIcon, backgroundColor: info.color}}>
                            <info.icon size={24} color="white" />
                        </div>
                        <div>
                            <h3 style={styles.infoTitle}>{info.title}</h3>
                            <p style={styles.infoContent}>{info.content}</p>
                            <p style={styles.infoSubtitle}>{info.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div style={styles.mainGrid}>
                {/* Contact Form */}
                <div style={styles.formCard}>
                    <div style={styles.cardHeader}>
                        <h2 style={styles.cardTitle}>Send us a Message</h2>
                        <p style={styles.cardSubtitle}>Fill out the form below and we'll get back to you shortly.</p>
                    </div>

                    <div onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>
                                <User size={16} style={styles.labelIcon} />
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={styles.input}
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>
                                <Mail size={16} style={styles.labelIcon} />
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={styles.input}
                                placeholder="Enter your email address"
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>
                                <FileText size={16} style={styles.labelIcon} />
                                Subject
                            </label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                style={styles.input}
                                placeholder="What is this regarding?"
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>
                                <MessageSquare size={16} style={styles.labelIcon} />
                                Message
                            </label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                style={styles.textarea}
                                rows="5"
                                placeholder="Tell us more about your inquiry..."
                            />
                        </div>

                        <button type="submit" style={styles.submitButton}>
                            <Send size={18} style={styles.buttonIcon} />
                            Send Message
                        </button>
                    </div>
                </div>

                {/* Side Information */}
                <div style={styles.sideCard}>
                    <h3 style={styles.sideTitle}>Why Choose Us?</h3>
                    <div style={styles.featuresList}>
                        <div style={styles.featureItem}>
                            <div style={{...styles.featureDot, backgroundColor: '#3b82f6'}}></div>
                            <div>
                                <p style={styles.featureTitle}>Quick Response</p>
                                <p style={styles.featureDesc}>We respond to all inquiries within 24 hours</p>
                            </div>
                        </div>
                        <div style={styles.featureItem}>
                            <div style={{...styles.featureDot, backgroundColor: '#10b981'}}></div>
                            <div>
                                <p style={styles.featureTitle}>Expert Support</p>
                                <p style={styles.featureDesc}>Our team of experts is here to help</p>
                            </div>
                        </div>
                        <div style={styles.featureItem}>
                            <div style={{...styles.featureDot, backgroundColor: '#8b5cf6'}}></div>
                            <div>
                                <p style={styles.featureTitle}>Personalized Service</p>
                                <p style={styles.featureDesc}>Tailored solutions for your needs</p>
                            </div>
                        </div>
                    </div>

                    <div style={styles.businessHours}>
                        <h4 style={styles.businessTitle}>Business Hours</h4>
                        <div style={styles.hoursGrid}>
                            <div style={styles.hourRow}>
                                <span style={styles.dayLabel}>Monday - Friday</span>
                                <span style={styles.timeLabel}>8:00 AM - 6:00 PM</span>
                            </div>
                            <div style={styles.hourRow}>
                                <span style={styles.dayLabel}>Saturday</span>
                                <span style={styles.timeLabel}>9:00 AM - 4:00 PM</span>
                            </div>
                            <div style={styles.hourRow}>
                                <span style={styles.dayLabel}>Sunday</span>
                                <span style={styles.timeLabel}>Closed</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        padding: '32px 16px'
    },
    headerSection: {
        textAlign: 'center',
        maxWidth: '600px',
        margin: '0 auto 48px',
        padding: '0 16px'
    },
    mainTitle: {
        fontSize: '36px',
        fontWeight: 'bold',
        color: '#1e293b',
        margin: '0 0 16px 0',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
    },
    subtitle: {
        fontSize: '18px',
        color: '#64748b',
        margin: 0,
        lineHeight: '1.6'
    },
    contactInfoGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        maxWidth: '1200px',
        margin: '0 auto 48px',
        padding: '0 16px'
    },
    infoCard: {
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(226, 232, 240, 0.5)',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
    },
    infoIcon: {
        width: '48px',
        height: '48px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
    },
    infoTitle: {
        fontSize: '16px',
        fontWeight: '600',
        color: '#1e293b',
        margin: '0 0 4px 0'
    },
    infoContent: {
        fontSize: '15px',
        fontWeight: '500',
        color: '#3b82f6',
        margin: '0 0 2px 0'
    },
    infoSubtitle: {
        fontSize: '13px',
        color: '#64748b',
        margin: 0
    },
    mainGrid: {
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '32px',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 16px'
    },
    formCard: {
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '32px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(226, 232, 240, 0.5)'
    },
    cardHeader: {
        marginBottom: '32px'
    },
    cardTitle: {
        fontSize: '24px',
        fontWeight: '600',
        color: '#1e293b',
        margin: '0 0 8px 0'
    },
    cardSubtitle: {
        fontSize: '14px',
        color: '#64748b',
        margin: 0,
        lineHeight: '1.5'
    },
    form: {
        display: 'flex',
        flexDirection: 'column'
    },
    inputGroup: {
        marginBottom: '24px'
    },
    label: {
        display: 'flex',
        alignItems: 'center',
        fontSize: '14px',
        fontWeight: '600',
        color: '#374151',
        marginBottom: '8px'
    },
    labelIcon: {
        marginRight: '8px',
        color: '#6b7280'
    },
    input: {
        width: '100%',
        padding: '12px 16px',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        fontSize: '14px',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        outline: 'none',
        transition: 'all 0.2s ease',
        boxSizing: 'border-box'
    },
    textarea: {
        width: '100%',
        padding: '12px 16px',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        fontSize: '14px',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        outline: 'none',
        transition: 'all 0.2s ease',
        resize: 'vertical',
        minHeight: '120px',
        fontFamily: 'inherit',
        boxSizing: 'border-box'
    },
    submitButton: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        padding: '16px 24px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        marginTop: '8px'
    },
    buttonIcon: {
        transition: 'transform 0.2s ease'
    },
    sideCard: {
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '32px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(226, 232, 240, 0.5)',
        height: 'fit-content'
    },
    sideTitle: {
        fontSize: '20px',
        fontWeight: '600',
        color: '#1e293b',
        margin: '0 0 24px 0'
    },
    featuresList: {
        marginBottom: '32px'
    },
    featureItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        marginBottom: '20px'
    },
    featureDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        marginTop: '6px',
        flexShrink: 0
    },
    featureTitle: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1e293b',
        margin: '0 0 4px 0'
    },
    featureDesc: {
        fontSize: '13px',
        color: '#64748b',
        margin: 0,
        lineHeight: '1.4'
    },
    businessHours: {
        borderTop: '1px solid #e2e8f0',
        paddingTop: '24px'
    },
    businessTitle: {
        fontSize: '16px',
        fontWeight: '600',
        color: '#1e293b',
        margin: '0 0 16px 0'
    },
    hoursGrid: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
    },
    hourRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    dayLabel: {
        fontSize: '13px',
        color: '#64748b',
        fontWeight: '500'
    },
    timeLabel: {
        fontSize: '13px',
        color: '#1e293b',
        fontWeight: '600'
    }
};

export default Contactus;