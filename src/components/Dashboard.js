import React, { useState } from 'react';
import { Home, User, Settings, LogOut, Menu, TrendingUp, Users, DollarSign, CheckCircle, Bell, Search } from 'lucide-react';

function Dashboard() {
    const [collapsed, setCollapsed] = useState(false);

    const toggleSidebar = () => {
        setCollapsed(prev => !prev);
    };

    const stats = [
        { title: 'Total Users', value: '234', change: '+12%', icon: Users, color: '#3b82f6' },
        { title: 'Revenue', value: '$4,500', change: '+8.2%', icon: DollarSign, color: '#10b981' },
        { title: 'Pending Tasks', value: '17', change: '-5%', icon: CheckCircle, color: '#f59e0b' },
        { title: 'Growth', value: '23.1%', change: '+2.4%', icon: TrendingUp, color: '#8b5cf6' }
    ];

    const activities = [
        { action: 'New user registered', time: '2 mins ago', type: 'user' },
        { action: 'Payment received', time: '1 hour ago', type: 'payment' },
        { action: 'Task completed', time: '3 hours ago', type: 'task' }
    ];

    const quickActions = [
        { label: 'Add User', color: '#3b82f6' },
        { label: 'Generate Report', color: '#10b981' },
        { label: 'View Analytics', color: '#8b5cf6' },
        { label: 'Settings', color: '#f59e0b' }
    ];

    return (
        <div style={styles.container}>
            {/* Sidebar */}
            <aside style={{...styles.sidebar, width: collapsed ? '80px' : '280px'}}>
                <div style={styles.sidebarHeader}>
                    <div style={{...styles.logo, display: collapsed ? 'none' : 'block'}}>
                        <h2 style={styles.logoTitle}>Dashboard</h2>
                        <p style={styles.logoSubtitle}>Admin Panel</p>
                    </div>
                    <button onClick={toggleSidebar} style={styles.toggleButton}>
                        <Menu size={20} />
                    </button>
                </div>

                <nav style={styles.nav}>
                    <ul style={styles.navList}>
                        {[
                            { icon: Home, label: 'Home', active: true },
                            { icon: User, label: 'Profile' },
                            { icon: Settings, label: 'Settings' },
                            { icon: LogOut, label: 'Logout' }
                        ].map((item, index) => (
                            <li key={index} style={styles.navItem}>
                                <a href="#" style={{...styles.navLink, ...(item.active ? styles.navLinkActive : {})}}>
                                    <item.icon size={20} />
                                    {!collapsed && <span style={styles.navLabel}>{item.label}</span>}
                                    {item.active && <div style={styles.activeIndicator}></div>}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <div style={styles.mainContainer}>
                {/* Header */}
                <header style={styles.header}>
                    <div>
                        <h1 style={styles.headerTitle}>Welcome back, Admin</h1>
                        <p style={styles.headerSubtitle}>Here's what's happening with your business today.</p>
                    </div>
                    <div style={styles.headerActions}>
                        <div style={styles.searchContainer}>
                            <Search style={styles.searchIcon} size={18} />
                            <input 
                                type="text" 
                                placeholder="Search..."
                                style={styles.searchInput}
                            />
                        </div>
                        <button style={styles.notificationButton}>
                            <Bell size={20} />
                            <span style={styles.notificationBadge}></span>
                        </button>
                        <div style={styles.avatar}>A</div>
                    </div>
                </header>

                {/* Main Content */}
                <main style={styles.main}>
                    {/* Stats Grid */}
                    <div style={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <div key={index} style={styles.statCard}>
                                <div style={styles.statHeader}>
                                    <div style={{...styles.statIcon, backgroundColor: stat.color}}>
                                        <stat.icon size={24} color="white" />
                                    </div>
                                    <span style={{
                                        ...styles.statChange,
                                        color: stat.change.startsWith('+') ? '#10b981' : '#ef4444',
                                        backgroundColor: stat.change.startsWith('+') ? '#f0fdf4' : '#fef2f2'
                                    }}>
                                        {stat.change}
                                    </span>
                                </div>
                                <div>
                                    <h3 style={styles.statTitle}>{stat.title}</h3>
                                    <p style={styles.statValue}>{stat.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Content Cards */}
                    <div style={styles.contentGrid}>
                        {/* Recent Activity */}
                        <div style={styles.contentCard}>
                            <h3 style={styles.cardTitle}>Recent Activity</h3>
                            <div>
                                {activities.map((activity, index) => (
                                    <div key={index} style={styles.activityItem}>
                                        <div style={{
                                            ...styles.activityDot,
                                            backgroundColor: 
                                                activity.type === 'user' ? '#3b82f6' :
                                                activity.type === 'payment' ? '#10b981' : '#f59e0b'
                                        }}></div>
                                        <div>
                                            <p style={styles.activityAction}>{activity.action}</p>
                                            <p style={styles.activityTime}>{activity.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div style={styles.contentCard}>
                            <h3 style={styles.cardTitle}>Quick Actions</h3>
                            <div style={styles.actionsGrid}>
                                {quickActions.map((action, index) => (
                                    <button 
                                        key={index}
                                        style={{...styles.actionButton, backgroundColor: action.color}}
                                    >
                                        {action.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    sidebar: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        transition: 'width 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '4px 0 20px rgba(0, 0, 0, 0.1)',
        position: 'relative',
        zIndex: 10
    },
    sidebarHeader: {
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    logo: {
        color: 'white'
    },
    logoTitle: {
        fontSize: '20px',
        fontWeight: 'bold',
        margin: 0,
        marginBottom: '4px',
        letterSpacing: '0.5px'
    },
    logoSubtitle: {
        fontSize: '14px',
        opacity: 0.9,
        margin: 0,
        color: '#cbd5e1'
    },
    toggleButton: {
        background: 'none',
        border: 'none',
        color: 'white',
        cursor: 'pointer',
        padding: '8px',
        borderRadius: '8px',
        transition: 'background-color 0.2s',
        ':hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)'
        }
    },
    nav: {
        flex: 1,
        padding: '0 16px'
    },
    navList: {
        listStyle: 'none',
        padding: 0,
        margin: 0
    },
    navItem: {
        marginBottom: '8px'
    },
    navLink: {
        display: 'flex',
        alignItems: 'center',
        padding: '16px 12px',
        color: 'rgba(255, 255, 255, 0.9)',
        textDecoration: 'none',
        borderRadius: '12px',
        transition: 'all 0.2s ease',
        position: 'relative',
        cursor: 'pointer'
    },
    navLinkActive: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        color: 'white'
    },
    navLabel: {
        marginLeft: '12px',
        fontWeight: '500'
    },
    activeIndicator: {
        position: 'absolute',
        right: '0',
        width: '4px',
        height: '32px',
        backgroundColor: 'white',
        borderRadius: '2px 0 0 2px'
    },
    mainContainer: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
    },
    header: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.5)',
        padding: '24px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    headerTitle: {
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#1e293b',
        margin: 0,
        marginBottom: '4px'
    },
    headerSubtitle: {
        color: '#64748b',
        margin: 0,
        fontSize: '14px'
    },
    headerActions: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
    },
    searchContainer: {
        position: 'relative'
    },
    searchIcon: {
        position: 'absolute',
        left: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: '#94a3b8'
    },
    searchInput: {
        paddingLeft: '40px',
        paddingRight: '16px',
        paddingTop: '10px',
        paddingBottom: '10px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        outline: 'none',
        transition: 'all 0.2s',
        fontSize: '14px'
    },
    notificationButton: {
        background: 'none',
        border: 'none',
        padding: '8px',
        borderRadius: '12px',
        color: '#64748b',
        cursor: 'pointer',
        position: 'relative',
        transition: 'background-color 0.2s'
    },
    notificationBadge: {
        position: 'absolute',
        top: '4px',
        right: '4px',
        width: '8px',
        height: '8px',
        backgroundColor: '#ef4444',
        borderRadius: '50%'
    },
    avatar: {
        width: '40px',
        height: '40px',
        background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: '600',
        fontSize: '14px'
    },
    main: {
        flex: 1,
        padding: '32px',
        overflowY: 'auto'
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px',
        marginBottom: '32px'
    },
    statCard: {
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(226, 232, 240, 0.5)',
        transition: 'all 0.3s ease',
        cursor: 'pointer'
    },
    statHeader: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px'
    },
    statIcon: {
        width: '48px',
        height: '48px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.3s ease'
    },
    statChange: {
        fontSize: '12px',
        fontWeight: '600',
        padding: '4px 8px',
        borderRadius: '20px'
    },
    statTitle: {
        color: '#64748b',
        fontSize: '14px',
        fontWeight: '500',
        margin: 0,
        marginBottom: '4px'
    },
    statValue: {
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#1e293b',
        margin: 0
    },
    contentGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '24px'
    },
    contentCard: {
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(226, 232, 240, 0.5)'
    },
    cardTitle: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#1e293b',
        margin: 0,
        marginBottom: '16px'
    },
    activityItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px',
        borderRadius: '12px',
        transition: 'background-color 0.2s',
        cursor: 'pointer',
        marginBottom: '8px'
    },
    activityDot: {
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        flexShrink: 0
    },
    activityAction: {
        color: '#1e293b',
        fontWeight: '500',
        margin: 0,
        marginBottom: '2px',
        fontSize: '14px'
    },
    activityTime: {
        color: '#64748b',
        fontSize: '12px',
        margin: 0
    },
    actionsGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px'
    },
    actionButton: {
        padding: '16px',
        borderRadius: '12px',
        border: 'none',
        color: 'white',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        fontSize: '14px'
    }
};

export default Dashboard;