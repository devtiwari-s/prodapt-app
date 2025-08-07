import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Shield, User, CheckCircle } from 'lucide-react';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        console.log('Email:', email);
        console.log('Password:', password);
        console.log('Remember me:', rememberMe);
        
        setIsLoading(false);
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div style={styles.pageContainer}>
            {/* Background Elements */}
            <div style={styles.backgroundShapes}>
                <div style={styles.shape1}></div>
                <div style={styles.shape2}></div>
                <div style={styles.shape3}></div>
            </div>

            <div style={styles.container}>
                {/* Left Side - Branding */}
                <div style={styles.brandSide}>
                    <div style={styles.brandContent}>
                        <div style={styles.logo}>
                            <div style={styles.logoIcon}>
                                <Shield size={32} color="white" />
                            </div>
                            <span style={styles.logoText}>Dashboard</span>
                        </div>
                        <h1 style={styles.brandTitle}>Welcome Back!</h1>
                        <p style={styles.brandSubtitle}>
                            Sign in to access your personalized dashboard and manage your business with powerful analytics.
                        </p>
                        <div style={styles.features}>
                            <div style={styles.feature}>
                                <CheckCircle size={20} style={styles.featureIcon} />
                                <span>Secure & Encrypted</span>
                            </div>
                            <div style={styles.feature}>
                                <CheckCircle size={20} style={styles.featureIcon} />
                                <span>Real-time Analytics</span>
                            </div>
                            <div style={styles.feature}>
                                <CheckCircle size={20} style={styles.featureIcon} />
                                <span>24/7 Support</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div style={styles.formSide}>
                    <div style={styles.formContainer}>
                        <div style={styles.formHeader}>
                            <div style={styles.userIcon}>
                                <User size={24} color="#64748b" />
                            </div>
                            <h2 style={styles.formTitle}>Sign In</h2>
                            <p style={styles.formSubtitle}>Enter your credentials to access your account</p>
                        </div>

                        <div style={styles.form}>
                            {/* Email Field */}
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Email Address</label>
                                <div style={styles.inputWrapper}>
                                    <Mail size={20} style={styles.inputIcon} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        required
                                        style={styles.input}
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Password</label>
                                <div style={styles.inputWrapper}>
                                    <Lock size={20} style={styles.inputIcon} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        required
                                        style={styles.input}
                                    />
                                    <button
                                        type="button"
                                        onClick={togglePasswordVisibility}
                                        style={styles.eyeButton}
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div style={styles.formOptions}>
                                <label style={styles.checkboxLabel}>
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        style={styles.checkbox}
                                    />
                                    <span style={styles.checkboxText}>Remember me</span>
                                </label>
                                <a href="#" style={styles.forgotLink}>Forgot password?</a>
                            </div>

                            {/* Submit Button */}
                            <button 
                                type="button" 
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
                                        <span>Sign In</span>
                                        <ArrowRight size={20} />
                                    </>
                                )}
                            </button>

                            {/* Divider */}
                            <div style={styles.divider}>
                                <span style={styles.dividerText}>or</span>
                            </div>

                            {/* Social Login */}
                            <div style={styles.socialLogin}>
                                <button type="button" style={styles.socialButton}>
                                    <span>Continue with Google</span>
                                </button>
                                <button type="button" style={styles.socialButton}>
                                    <span>Continue with GitHub</span>
                                </button>
                            </div>

                            {/* Sign Up Link */}
                            <div style={styles.signupPrompt}>
                                <span style={styles.signupText}>Don't have an account? </span>
                                <a href="#" style={styles.signupLink}>Sign up</a>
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
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
        top: '10%',
        left: '10%',
        width: '200px',
        height: '200px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        animation: 'float 6s ease-in-out infinite'
    },
    shape2: {
        position: 'absolute',
        top: '60%',
        right: '10%',
        width: '300px',
        height: '300px',
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        animation: 'float 8s ease-in-out infinite reverse'
    },
    shape3: {
        position: 'absolute',
        bottom: '20%',
        left: '30%',
        width: '150px',
        height: '150px',
        background: 'rgba(255, 255, 255, 0.12)',
        borderRadius: '50%',
        filter: 'blur(30px)',
        animation: 'float 7s ease-in-out infinite'
    },
    container: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        width: '100%',
        maxWidth: '1200px',
        height: '700px',
        backgroundColor: 'white',
        borderRadius: '24px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.2)',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 2,
        '@media (max-width: 768px)': {
            gridTemplateColumns: '1fr',
            height: 'auto',
            maxWidth: '400px'
        }
    },
    brandSide: {
        background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
        padding: '60px 40px',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
    },
    brandContent: {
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
        width: '56px',
        height: '56px',
        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    logoText: {
        fontSize: '28px',
        fontWeight: 'bold',
        color: 'white'
    },
    brandTitle: {
        fontSize: '36px',
        fontWeight: 'bold',
        color: 'white',
        marginBottom: '16px',
        margin: 0,
        lineHeight: '1.2'
    },
    brandSubtitle: {
        fontSize: '18px',
        color: '#94a3b8',
        lineHeight: '1.6',
        marginBottom: '40px',
        margin: 0
    },
    features: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
    },
    feature: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        color: '#e2e8f0',
        fontSize: '16px'
    },
    featureIcon: {
        color: '#10b981'
    },
    formSide: {
        padding: '60px 40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    formContainer: {
        width: '100%',
        maxWidth: '400px'
    },
    formHeader: {
        textAlign: 'center',
        marginBottom: '40px'
    },
    userIcon: {
        width: '60px',
        height: '60px',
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
        gap: '24px'
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
    },
    label: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#374151',
        marginBottom: '4px'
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
    formOptions: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px'
    },
    checkboxLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        color: '#374151'
    },
    checkbox: {
        width: '18px',
        height: '18px',
        accentColor: '#3b82f6'
    },
    checkboxText: {
        userSelect: 'none'
    },
    forgotLink: {
        color: '#3b82f6',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'color 0.2s ease'
    },
    submitButton: {
        padding: '16px',
        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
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
        boxShadow: '0 4px 20px rgba(59, 130, 246, 0.3)'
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
    divider: {
        position: 'relative',
        textAlign: 'center',
        margin: '8px 0'
    },
    dividerText: {
        backgroundColor: 'white',
        color: '#9ca3af',
        fontSize: '14px',
        padding: '0 16px',
        position: 'relative',
        zIndex: 1
    },
    socialLogin: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
    },
    socialButton: {
        padding: '14px',
        border: '2px solid #e5e7eb',
        borderRadius: '12px',
        backgroundColor: 'white',
        color: '#374151',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    signupPrompt: {
        textAlign: 'center',
        fontSize: '14px',
        color: '#6b7280'
    },
    signupText: {
        color: '#6b7280'
    },
    signupLink: {
        color: '#3b82f6',
        textDecoration: 'none',
        fontWeight: '600',
        transition: 'color 0.2s ease'
    }
};

// Add CSS animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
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
        box-shadow: 0 8px 30px rgba(59, 130, 246, 0.4) !important;
    }
    
    .social-button:hover {
        border-color: #3b82f6 !important;
        background-color: #f8fafc !important;
    }
    
    a:hover {
        color: #1d4ed8 !important;
    }
    
    @media (max-width: 768px) {
        .brand-side {
            display: none;
        }
    }
`;
document.head.appendChild(styleSheet);

export default Login;