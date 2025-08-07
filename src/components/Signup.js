import React, { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle, AlertCircle, UserPlus, Shield, Sparkles, Trophy } from 'lucide-react';

function Signup() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [acceptTerms, setAcceptTerms] = useState(false);

    const validateForm = () => {
        const newErrors = {};
        
        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        
        // Password validation
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
            newErrors.password = 'Password must contain uppercase, lowercase, and number';
        }
        
        // Confirm password validation
        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        
        // Terms validation
        if (!acceptTerms) {
            newErrors.terms = 'You must accept the terms and conditions';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const getPasswordStrength = (password) => {
        let strength = 0;
        if (password.length >= 8) strength += 1;
        if (/[a-z]/.test(password)) strength += 1;
        if (/[A-Z]/.test(password)) strength += 1;
        if (/\d/.test(password)) strength += 1;
        if (/[^A-Za-z\d]/.test(password)) strength += 1;
        
        return strength;
    };

    const getStrengthLabel = (strength) => {
        switch (strength) {
            case 0:
            case 1: return { label: 'Weak', color: '#ef4444' };
            case 2: return { label: 'Fair', color: '#f59e0b' };
            case 3: return { label: 'Good', color: '#3b82f6' };
            case 4:
            case 5: return { label: 'Strong', color: '#10b981' };
            default: return { label: 'Weak', color: '#ef4444' };
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        setIsLoading(true);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2500));
        
        console.log("User Registered:", formData);
        setIsLoading(false);
        
        // Reset form on success
        setFormData({
            name: '',
            email: '',
            password: '',
            confirmPassword: ''
        });
        setAcceptTerms(false);
    };

    const passwordStrength = getPasswordStrength(formData.password);
    const strengthInfo = getStrengthLabel(passwordStrength);

    return (
        <div style={styles.pageContainer}>
            {/* Background Elements */}
            <div style={styles.backgroundShapes}>
                <div style={styles.shape1}></div>
                <div style={styles.shape2}></div>
                <div style={styles.shape3}></div>
                <div style={styles.shape4}></div>
            </div>

            <div style={styles.container}>
                {/* Left Side - Benefits */}
                <div style={styles.benefitsSide}>
                    <div style={styles.benefitsContent}>
                        <div style={styles.logo}>
                            <div style={styles.logoIcon}>
                                <Sparkles size={32} color="white" />
                            </div>
                            <span style={styles.logoText}>Dashboard</span>
                        </div>
                        <h1 style={styles.benefitsTitle}>Join thousands of professionals</h1>
                        <p style={styles.benefitsSubtitle}>
                            Create your account and unlock powerful analytics, real-time insights, and seamless business management tools.
                        </p>
                        <div style={styles.benefits}>
                            <div style={styles.benefit}>
                                <div style={styles.benefitIcon}>
                                    <Shield size={24} color="#10b981" />
                                </div>
                                <div>
                                    <h3 style={styles.benefitTitle}>Secure & Private</h3>
                                    <p style={styles.benefitText}>Enterprise-grade security with end-to-end encryption</p>
                                </div>
                            </div>
                            <div style={styles.benefit}>
                                <div style={styles.benefitIcon}>
                                    <Trophy size={24} color="#3b82f6" />
                                </div>
                                <div>
                                    <h3 style={styles.benefitTitle}>Advanced Analytics</h3>
                                    <p style={styles.benefitText}>Real-time insights and powerful reporting tools</p>
                                </div>
                            </div>
                            <div style={styles.benefit}>
                                <div style={styles.benefitIcon}>
                                    <UserPlus size={24} color="#8b5cf6" />
                                </div>
                                <div>
                                    <h3 style={styles.benefitTitle}>Team Collaboration</h3>
                                    <p style={styles.benefitText}>Seamless teamwork with advanced sharing features</p>
                                </div>
                            </div>
                        </div>
                        <div style={styles.testimonial}>
                            <p style={styles.testimonialText}>
                                "This platform transformed how we manage our business. The insights are incredible!"
                            </p>
                            <div style={styles.testimonialAuthor}>
                                <div style={styles.authorAvatar}>JD</div>
                                <div>
                                    <div style={styles.authorName}>John Doe</div>
                                    <div style={styles.authorTitle}>CEO, TechCorp</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Signup Form */}
                <div style={styles.formSide}>
                    <div style={styles.formContainer}>
                        <div style={styles.formHeader}>
                            <div style={styles.userIcon}>
                                <UserPlus size={28} color="#64748b" />
                            </div>
                            <h2 style={styles.formTitle}>Create Account</h2>
                            <p style={styles.formSubtitle}>Join us today and start your journey</p>
                        </div>

                        <div style={styles.form}>
                            {/* Name Field */}
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Full Name</label>
                                <div style={styles.inputWrapper}>
                                    <User size={20} style={styles.inputIcon} />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                        style={{
                                            ...styles.input,
                                            borderColor: errors.name ? '#ef4444' : '#e5e7eb'
                                        }}
                                    />
                                </div>
                                {errors.name && (
                                    <div style={styles.errorMessage}>
                                        <AlertCircle size={16} />
                                        <span>{errors.name}</span>
                                    </div>
                                )}
                            </div>

                            {/* Email Field */}
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Email Address</label>
                                <div style={styles.inputWrapper}>
                                    <Mail size={20} style={styles.inputIcon} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                        style={{
                                            ...styles.input,
                                            borderColor: errors.email ? '#ef4444' : '#e5e7eb'
                                        }}
                                    />
                                </div>
                                {errors.email && (
                                    <div style={styles.errorMessage}>
                                        <AlertCircle size={16} />
                                        <span>{errors.email}</span>
                                    </div>
                                )}
                            </div>

                            {/* Password Field */}
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Password</label>
                                <div style={styles.inputWrapper}>
                                    <Lock size={20} style={styles.inputIcon} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Create a strong password"
                                        required
                                        style={{
                                            ...styles.input,
                                            borderColor: errors.password ? '#ef4444' : '#e5e7eb'
                                        }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={styles.eyeButton}
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                {formData.password && (
                                    <div style={styles.strengthMeter}>
                                        <div style={styles.strengthBar}>
                                            <div 
                                                style={{
                                                    ...styles.strengthFill,
                                                    width: `${(passwordStrength / 5) * 100}%`,
                                                    backgroundColor: strengthInfo.color
                                                }}
                                            ></div>
                                        </div>
                                        <span style={{...styles.strengthLabel, color: strengthInfo.color}}>
                                            {strengthInfo.label}
                                        </span>
                                    </div>
                                )}
                                {errors.password && (
                                    <div style={styles.errorMessage}>
                                        <AlertCircle size={16} />
                                        <span>{errors.password}</span>
                                    </div>
                                )}
                            </div>

                            {/* Confirm Password Field */}
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Confirm Password</label>
                                <div style={styles.inputWrapper}>
                                    <Lock size={20} style={styles.inputIcon} />
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Confirm your password"
                                        required
                                        style={{
                                            ...styles.input,
                                            borderColor: errors.confirmPassword ? '#ef4444' : '#e5e7eb'
                                        }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        style={styles.eyeButton}
                                    >
                                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                    {formData.confirmPassword && formData.password === formData.confirmPassword && (
                                        <CheckCircle size={20} style={{...styles.eyeButton, color: '#10b981'}} />
                                    )}
                                </div>
                                {errors.confirmPassword && (
                                    <div style={styles.errorMessage}>
                                        <AlertCircle size={16} />
                                        <span>{errors.confirmPassword}</span>
                                    </div>
                                )}
                            </div>

                            {/* Terms and Conditions */}
                            <div style={styles.termsSection}>
                                <label style={styles.termsLabel}>
                                    <input
                                        type="checkbox"
                                        checked={acceptTerms}
                                        onChange={(e) => setAcceptTerms(e.target.checked)}
                                        style={styles.termsCheckbox}
                                    />
                                    <span style={styles.termsText}>
                                        I agree to the <a href="#" style={styles.termsLink}>Terms of Service</a> and{' '}
                                        <a href="#" style={styles.termsLink}>Privacy Policy</a>
                                    </span>
                                </label>
                                {errors.terms && (
                                    <div style={styles.errorMessage}>
                                        <AlertCircle size={16} />
                                        <span>{errors.terms}</span>
                                    </div>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button 
                                onClick={handleSubmit}
                                disabled={isLoading}
                                style={{
                                    ...styles.submitButton,
                                    ...(isLoading ? styles.submitButtonLoading : {})
                                }}
                            >
                                {isLoading ? (
                                    <div style={styles.loadingSpinner}></div>
                                ) : (
                                    <>
                                        <span>Create Account</span>
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>

                            {/* Sign In Link */}
                            <div style={styles.loginPrompt}>
                                <span style={styles.loginText}>Already have an account? </span>
                                <a href="#" style={styles.loginLink}>Sign in</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    pageContainer: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden'
    },
    backgroundShapes: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 1
    },
    shape1: {
        position: 'absolute',
        top: '5%',
        left: '5%',
        width: '150px',
        height: '150px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        animation: 'float 8s ease-in-out infinite'
    },
    shape2: {
        position: 'absolute',
        top: '70%',
        right: '5%',
        width: '200px',
        height: '200px',
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '50%',
        filter: 'blur(50px)',
        animation: 'float 10s ease-in-out infinite reverse'
    },
    shape3: {
        position: 'absolute',
        bottom: '10%',
        left: '40%',
        width: '100px',
        height: '100px',
        background: 'rgba(255, 255, 255, 0.12)',
        borderRadius: '50%',
        filter: 'blur(30px)',
        animation: 'float 6s ease-in-out infinite'
    },
    shape4: {
        position: 'absolute',
        top: '30%',
        right: '30%',
        width: '80px',
        height: '80px',
        background: 'rgba(255, 255, 255, 0.15)',
        borderRadius: '50%',
        filter: 'blur(25px)',
        animation: 'float 9s ease-in-out infinite reverse'
    },
    container: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        width: '100%',
        maxWidth: '1400px',
        minHeight: '800px',
        backgroundColor: 'white',
        borderRadius: '24px',
        boxShadow: '0 25px 80px rgba(0, 0, 0, 0.15)',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 2
    },
    benefitsSide: {
        background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
        padding: '60px 50px',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
    },
    benefitsContent: {
        position: 'relative',
        zIndex: 2
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '40px'
    },
    logoIcon: {
        width: '60px',
        height: '60px',
        background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
        borderRadius: '18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    logoText: {
        fontSize: '30px',
        fontWeight: 'bold',
        color: 'white'
    },
    benefitsTitle: {
        fontSize: '38px',
        fontWeight: 'bold',
        color: 'white',
        marginBottom: '20px',
        margin: 0,
        lineHeight: '1.2'
    },
    benefitsSubtitle: {
        fontSize: '18px',
        color: '#94a3b8',
        lineHeight: '1.6',
        marginBottom: '40px',
        margin: 0
    },
    benefits: {
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        marginBottom: '40px'
    },
    benefit: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '16px'
    },
    benefitIcon: {
        width: '48px',
        height: '48px',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
    },
    benefitTitle: {
        fontSize: '18px',
        fontWeight: '600',
        color: 'white',
        margin: 0,
        marginBottom: '4px'
    },
    benefitText: {
        fontSize: '14px',
        color: '#94a3b8',
        margin: 0,
        lineHeight: '1.5'
    },
    testimonial: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '16px',
        padding: '24px',
        border: '1px solid rgba(255, 255, 255, 0.1)'
    },
    testimonialText: {
        fontSize: '16px',
        color: '#e2e8f0',
        fontStyle: 'italic',
        margin: 0,
        marginBottom: '16px',
        lineHeight: '1.5'
    },
    testimonialAuthor: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
    },
    authorAvatar: {
        width: '40px',
        height: '40px',
        backgroundColor: '#3b82f6',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: '600',
        fontSize: '14px'
    },
    authorName: {
        fontSize: '14px',
        fontWeight: '600',
        color: 'white'
    },
    authorTitle: {
        fontSize: '12px',
        color: '#94a3b8'
    },
    formSide: {
        padding: '60px 50px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    formContainer: {
        width: '100%',
        maxWidth: '420px'
    },
    formHeader: {
        textAlign: 'center',
        marginBottom: '40px'
    },
    userIcon: {
        width: '70px',
        height: '70px',
        backgroundColor: '#f1f5f9',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 24px'
    },
    formTitle: {
        fontSize: '32px',
        fontWeight: 'bold',
        color: '#1e293b',
        marginBottom: '8px',
        margin: 0
    },
    formSubtitle: {
        color: '#64748b',
        fontSize: '16px',
        margin: 0
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
    },
    label: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#374151'
    },
    inputWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center'
    },
    inputIcon: {
        position: 'absolute',
        left: '16px',
        color: '#9ca3af',
        zIndex: 1
    },
    input: {
        width: '100%',
        padding: '16px 16px 16px 48px',
        fontSize: '16px',
        border: '2px solid #e5e7eb',
        borderRadius: '12px',
        outline: 'none',
        transition: 'all 0.2s ease',
        backgroundColor: '#fafafa',
        boxSizing: 'border-box'
    },
    eyeButton: {
        position: 'absolute',
        right: '16px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: '#9ca3af',
        padding: '4px',
        borderRadius: '4px',
        transition: 'color 0.2s ease'
    },
    strengthMeter: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginTop: '4px'
    },
    strengthBar: {
        flex: 1,
        height: '6px',
        backgroundColor: '#e5e7eb',
        borderRadius: '3px',
        overflow: 'hidden'
    },
    strengthFill: {
        height: '100%',
        transition: 'all 0.3s ease',
        borderRadius: '3px'
    },
    strengthLabel: {
        fontSize: '12px',
        fontWeight: '600'
    },
    errorMessage: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#ef4444',
        fontSize: '12px',
        marginTop: '4px'
    },
    termsSection: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
    },
    termsLabel: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        cursor: 'pointer',
        fontSize: '14px',
        lineHeight: '1.5'
    },
    termsCheckbox: {
        width: '18px',
        height: '18px',
        accentColor: '#3b82f6',
        marginTop: '2px'
    },
    termsText: {
        color: '#374151'
    },
    termsLink: {
        color: '#3b82f6',
        textDecoration: 'none',
        fontWeight: '600'
    },
    submitButton: {
        padding: '18px',
        background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)',
        marginTop: '8px'
    },
    submitButtonLoading: {
        cursor: 'not-allowed',
        opacity: 0.8
    },
    loadingSpinner: {
        width: '20px',
        height: '20px',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        borderTop: '2px solid white',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
    },
    loginPrompt: {
        textAlign: 'center',
        fontSize: '14px',
        marginTop: '8px'
    },
    loginText: {
        color: '#6b7280'
    },
    loginLink: {
        color: '#3b82f6',
        textDecoration: 'none',
        fontWeight: '600'
    }
};

// Add CSS animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(5deg); }
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    input:focus {
        border-color: #3b82f6 !important;
        background-color: white !important;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
    }
    
    button:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 8px 30px rgba(16, 185, 129, 0.4) !important;
    }
    
    a:hover {
        color: #1d4ed8 !important;
    }
    
    .terms-link:hover {
        text-decoration: underline !important;
    }
    
    @media (max-width: 768px) {
        .benefits-side {
            display: none;
        }
    }
`;
document.head.appendChild(styleSheet);

export default Signup;