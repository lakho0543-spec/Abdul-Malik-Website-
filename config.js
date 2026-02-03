// ULTRA PREMIUM CONFIGURATION
const CONFIG = {
    // Personal Information
    PERSONAL: {
        name: "Abdul Malik Lakho",
        title: "Elite Full Stack Developer & Data Scientist",
        email: "technicalcodecrafts@gmail.com",
        phone: "+92 328 6725204",
        whatsapp: "+923286725204",
        location: "Sukkur, Sindh, Pakistan",
        yearsExperience: 5,
        totalProjects: 50,
        satisfactionRate: 100,
        responseTime: "1 hour"
    },

    // Social Links
    SOCIAL: {
        github: "https://github.com/lakho0543-spec",
        linkedin: "https://www.linkedin.com/in/abdul-malik-lakho-19103b292",
        fiverr: "https://www.fiverr.com/s/qDYVBdV",
        guru: "https://www.guru.com/freelancers/abdullakho",
        truelancer: "https://www.truelancer.com/freelancer/tluser0aee144"
    },

    // Services
    SERVICES: {
        web: {
            title: "Web Development PRO",
            description: "Premium websites & web applications with cutting-edge technologies",
            packages: {
                basic: {
                    price: 499,
                    features: ["Responsive Design", "5 Pages", "Contact Form", "SEO Basic"]
                },
                pro: {
                    price: 999,
                    features: ["Custom Web App", "User Auth", "Database", "API", "Admin Panel"]
                },
                enterprise: {
                    price: "Custom",
                    features: ["Full Stack", "Real-time", "Scalable", "Cloud", "24/7 Support"]
                }
            }
        },
        app: {
            title: "Mobile App Development",
            description: "Native & cross-platform mobile applications",
            packages: {
                basic: {
                    price: 799,
                    features: ["Single Platform", "Basic Features", "App Store Submission"]
                },
                pro: {
                    price: 1499,
                    features: ["Cross-platform", "Advanced Features", "Backend API", "Admin Panel"]
                },
                enterprise: {
                    price: "Custom",
                    features: ["Native Apps", "Complex Features", "Real-time Sync", "Multiple Platforms"]
                }
            }
        },
        data: {
            title: "Data Science Solutions",
            description: "Data analytics and machine learning solutions",
            packages: {
                basic: {
                    price: 699,
                    features: ["Data Analysis", "Basic Dashboard", "Report Generation"]
                },
                pro: {
                    price: 1299,
                    features: ["Predictive Models", "Advanced Dashboard", "API Integration", "Real-time Analytics"]
                },
                enterprise: {
                    price: "Custom",
                    features: ["Machine Learning", "AI Integration", "Big Data", "Custom Solutions"]
                }
            }
        }
    },

    // Portfolio Categories
    PORTFOLIO_CATEGORIES: [
        "All", "Web", "Mobile", "Data", "E-commerce", "Business"
    ],

    // Animation Settings
    ANIMATIONS: {
        enableParticles: true,
        particleCount: 50,
        enableGlitch: true,
        enableParallax: true,
        enableTyping: true,
        enableConfetti: true
    },

    // Theme Settings
    THEME: {
        primaryColor: "#00f3ff",
        secondaryColor: "#bc13fe",
        accentColor: "#39ff14",
        darkMode: true,
        neonIntensity: 1.0
    },

    // Contact Form Settings
    CONTACT: {
        enableWhatsApp: true,
        enablePhone: true,
        enableEmail: true,
        responseTime: "1-2 hours",
        workingHours: "24/7"
    },

    // Admin Settings
    ADMIN: {
        enableCMS: true,
        autoBackup: true,
        version: "ULTRA PREMIUM PRO MAX+++++"
    }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}