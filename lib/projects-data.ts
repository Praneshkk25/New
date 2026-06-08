import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'virtual-try-on',
    title: 'Virtual Try-On',
    description: 'A platform to predict the size of individuals with 3D model implementation for clothing try-on. Uses computer vision and 3D modeling to provide accurate size recommendations and real-time visualization.',
    technologies: ['3D Modeling', 'Computer Vision', 'React', 'Three.js', 'TensorFlow'],
    features: [
      '3D body scanning and measurement',
      'Real-time clothing visualization',
      'Size recommendation algorithm',
      'Interactive 3D model manipulation',
      'Accurate body dimension prediction'
    ],
    image: '/images/virtual-try-on.jpg'
  },
  {
    id: 'smart-face-analysis',
    title: 'Smart Face Analysis System',
    description: 'An intelligent system that analyzes facial features using machine learning algorithms. Provides insights on facial recognition, emotion detection, and demographic analysis.',
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'Deep Learning', 'Flask'],
    features: [
      'Real-time face detection and tracking',
      'Emotion recognition from facial expressions',
      'Age and gender prediction',
      'Facial landmark detection',
      'Multi-face analysis support'
    ],
    image: '/images/smart-face-analysis.jpg'
  },
  {
    id: 'heart-disease-predictor',
    title: 'Heart Disease Predictor',
    description: 'A machine learning-based application that predicts the likelihood of heart disease based on various health parameters. Helps in early detection and preventive healthcare.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit'],
    features: [
      'Predictive analysis using multiple ML algorithms',
      'Interactive data visualization',
      'Risk assessment and recommendations',
      'User-friendly input interface',
      'Detailed health metrics analysis'
    ],
    image: '/images/heart-disease-predictor.jpg'
  },
  {
    id: 'multilingual-chatbot',
    title: 'Multilingual Chatbot',
    description: 'An AI-powered chatbot capable of understanding and responding in multiple languages. Provides seamless communication across language barriers with natural language processing.',
    technologies: ['Python', 'NLP', 'TensorFlow', 'NLTK', 'Flask', 'React'],
    features: [
      'Support for multiple languages',
      'Natural language understanding',
      'Context-aware responses',
      'Real-time translation',
      'Intent recognition and entity extraction'
    ],
    image: '/images/multilingual-chatbot.jpg'
  },
  {
    id: 'farm-tech',
    title: 'Farm Tech',
    description: 'A comprehensive agricultural technology platform that helps farmers optimize crop management, monitor soil health, and make data-driven farming decisions.',
    technologies: ['IoT', 'React', 'Node.js', 'MongoDB', 'Machine Learning'],
    features: [
      'Crop health monitoring',
      'Soil analysis and recommendations',
      'Weather forecasting integration',
      'Pest and disease detection',
      'Yield prediction and optimization'
    ],
    image: '/images/farm-tech.jpg'
  },
  {
    id: 'disability-people-assistant',
    title: 'Disability People Assistant',
    description: 'An assistive technology application designed to help people with disabilities navigate daily tasks more independently. Features voice control, accessibility tools, and personalized assistance.',
    technologies: ['React Native', 'Voice Recognition', 'TensorFlow', 'Firebase', 'Accessibility APIs'],
    features: [
      'Voice-controlled navigation',
      'Text-to-speech and speech-to-text',
      'Gesture recognition support',
      'Customizable accessibility settings',
      'Emergency assistance features'
    ],
    image: '/images/disability-assistant.jpg'
  }
];
