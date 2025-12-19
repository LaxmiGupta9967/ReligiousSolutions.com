
type TranslationStrings = {
    // Header
    navHome: string;
    navAbout: string;
    navLearn: string;
    navHistory: string;
    navLogin: string;
    navSignUp: string;

    // Home Page
    homeTitle: string;
    homeSubtitle: string;
    problemPlaceholder: string;
    getGuidanceButton: string;
    speakYourProblem: string;

    // Loader
    loaderTitle: string;
    loaderSubtitle: string;

    // Results Page
    resultsTitle: string;
    errorTitle: string;
    noGuidanceTitle: string;
    noGuidanceSubtitle: string;
    reflection: string;
    feedbackPrompt: string;
    feedbackThanks: string;
    readAloudLabel: string;
    stopReadingLabel: string;
    listenToGuidance: string;
    playGuidance: string;
    pauseGuidance: string;
    stopGuidance: string;
    
    // History Page
    historyTitle: string;
    historyEmptyState: string;
    historyViewButton: string;

    // About Page
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    aboutP3: string;
    aboutP4: string;

    // Learn Page
    learnTitle: string;
    scriptureDescriptions: Record<string, string>;
    thoughtButton: string;
    thoughtLoading: string;
    thoughtError: string;
    
    // Auth Page
    authTitleLogin: string;
    authTitleSignUp: string;
    authNameLabel: string;
    authEmailLabel: string;
    authPasswordLabel: string;
    authLoginButton: string;
    authSignUpButton: string;
    authToggleToSignUp: string;
    authToggleToLogin: string;
    authLogout: string;
    authSuccessSignUp: string;
    authError: string;
    authErrorInvalidCredentials: string;
    authErrorEmailNotConfirmed: string;
    authErrorUserExists: string;
    authWelcomeBack: string;
    authWelcomeUser: string;
    authRedirecting: string;

    // Sticky Bar
    stickyBarButton: string;

    // Footer
    footerText: string;
};

export const translations: { en: TranslationStrings } = {
    en: {
        navHome: 'Home',
        navAbout: 'About',
        navLearn: 'Learn',
        navHistory: 'History',
        navLogin: 'Login',
        navSignUp: 'Sign Up',
        homeTitle: 'Find Peace and Answers',
        homeSubtitle: 'Discover timeless wisdom from the world\'s sacred texts, tailored to your life\'s questions.',
        problemPlaceholder: 'Tell me your problem... (e.g., \'I feel lost in life\' or \'I am afraid of failure\')',
        getGuidanceButton: 'Get Divine Guidance',
        speakYourProblem: 'Speak your problem',
        loaderTitle: 'Seeking Wisdom...',
        loaderSubtitle: 'The universe is contemplating your question.',
        resultsTitle: 'Spiritual Guidance For You',
        errorTitle: 'An Error Occurred',
        noGuidanceTitle: 'No Guidance Found',
        noGuidanceSubtitle: 'Your guidance is being sought. If this persists, please try rephrasing your problem.',
        reflection: 'Wisdom & Actionable Steps',
        feedbackPrompt: 'Was this helpful?',
        feedbackThanks: 'Thank you for your feedback!',
        readAloudLabel: 'Read Aloud',
        stopReadingLabel: 'Stop Reading',
        listenToGuidance: 'Listen to Guidance',
        playGuidance: 'Play Guidance',
        pauseGuidance: 'Pause Guidance',
        stopGuidance: 'Stop Guidance',
        historyTitle: 'Your Guidance History',
        historyEmptyState: 'You haven\'t sought any guidance yet. Your past sessions will appear here.',
        historyViewButton: 'View Guidance',
        aboutTitle: 'Our Mission',
        aboutP1: 'In a world filled with noise and uncertainty, finding a moment of peace and clarity can be a challenge. Divine Guidance AI was born from a simple yet profound idea: to bridge the gap between ancient spiritual wisdom and modern-day problems.',
        aboutP2: 'Our mission is to bring the timeless teachings of the world\'s most revered sacred texts to your fingertips. We believe that these scriptures hold powerful insights that can illuminate our paths, comfort our hearts, and inspire us to live more meaningful lives.',
        aboutP3: 'Using the power of artificial intelligence, we analyze the challenges you face and connect you with relevant verses and explanations from a diverse range of spiritual traditions. Whether you seek strength, hope, courage, or understanding, our platform serves as a compassionate guide, helping you find the answers that resonate with your soul.',
        aboutP4: 'We are not a religious organization, but a platform for spiritual exploration. Our goal is to make wisdom accessible to everyone, regardless of their beliefs or background, fostering a universal sense of connection and peace.',
        learnTitle: 'Explore the Sacred Texts',
        scriptureDescriptions: {
            'Bhagavad Gita': 'An ancient Indian text that is a central holy scripture of Hinduism. It is a dialogue between Prince Arjuna and his charioteer Krishna, discussing duty, action, and the path to spiritual liberation.',
            'Bible': 'A collection of sacred texts or scriptures central to Judaism and Christianity. It includes teachings, history, and prophecies concerning God\'s relationship with humanity.',
            'Quran': 'The central religious text of Islam, which Muslims believe to be a revelation from God (Allah). It is widely regarded as the finest work in classical Arabic literature.',
            'Zend Avesta': 'The collection of religious texts of Zoroastrianism. It contains hymns, prayers, and teachings attributed to the prophet Zoroaster (or Zarathushtra).',
            'Guru Granth Sahib': 'The central religious scripture of Sikhism, regarded by Sikhs as the final, sovereign, and eternal living Guru. It is a collection of hymns and teachings from Sikh Gurus and other saints.',
            'Premanand Maharaj': 'A contemporary spiritual guru from the Radha Vallabh tradition, known for his satsangs (spiritual discourses) on devotion, righteousness, and simple living, primarily based in Vrindavan.',
        },
        thoughtButton: 'Receive a Spark of Wisdom',
        thoughtLoading: 'Seeking Wisdom...',
        thoughtError: 'Could not receive wisdom at this moment. Please try again.',
        authTitleLogin: 'Welcome Back',
        authTitleSignUp: 'Create an Account',
        authNameLabel: 'Full Name',
        authEmailLabel: 'Email Address',
        authPasswordLabel: 'Password',
        authLoginButton: 'Login',
        authSignUpButton: 'Sign Up',
        authToggleToSignUp: "Don't have an account? Sign Up",
        authToggleToLogin: 'Already have an account? Login',
        authLogout: 'Logout',
        authSuccessSignUp: 'Sign-up successful! You may now log in.',
        authError: 'An unexpected error occurred. Please try again.',
        authErrorInvalidCredentials: 'Incorrect email or password. Please try again.',
        authErrorEmailNotConfirmed: 'Please check your email inbox to verify your account before logging in.',
        authErrorUserExists: 'An account with this email already exists. Please log in instead.',
        authWelcomeBack: 'Welcome Back',
        authWelcomeUser: 'Friend',
        authRedirecting: 'Preparing your spiritual journey...',
        stickyBarButton: 'Seek Divine Guidance',
        footerText: '© 2024 ReligiousSolutions. All rights reserved.',
    },
};