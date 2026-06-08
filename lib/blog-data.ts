import { BlogPost } from '@/types';

export const blogPosts: BlogPost[] = [
  {
    slug: 'getting-started-with-nextjs-14',
    title: 'Getting Started with Next.js 14',
    excerpt: 'Learn how to build modern web applications with Next.js 14 and the App Router. Explore the latest features and best practices for creating performant React applications.',
    content: `# Getting Started with Next.js 14

Next.js 14 introduces powerful new features that make building web applications easier and more efficient. In this post, we'll explore the App Router, Server Components, and other exciting capabilities.

## Key Features

- **App Router**: A new way to structure your application
- **Server Components**: Improved performance with server-side rendering
- **Streaming**: Progressive rendering for better user experience
- **Improved Performance**: Faster builds and optimized bundles

## Getting Started

To create a new Next.js 14 project, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will set up a new project with all the latest features enabled by default.`,
    date: '2024-01-15',
    category: 'Web Development',
    tags: ['Next.js', 'React', 'TypeScript', 'Web Development'],
    readTime: '5 min read'
  },
  {
    slug: 'introduction-to-machine-learning',
    title: 'Introduction to Machine Learning for Beginners',
    excerpt: 'A comprehensive guide to understanding machine learning concepts, algorithms, and practical applications. Perfect for those starting their ML journey.',
    content: `# Introduction to Machine Learning

Machine Learning is transforming how we solve complex problems. This guide will help you understand the fundamentals and get started with your first ML project.

## What is Machine Learning?

Machine Learning is a subset of artificial intelligence that enables systems to learn and improve from experience without being explicitly programmed.

## Types of Machine Learning

1. **Supervised Learning**: Learning from labeled data
2. **Unsupervised Learning**: Finding patterns in unlabeled data
3. **Reinforcement Learning**: Learning through trial and error

## Getting Started

Start with Python and libraries like scikit-learn, TensorFlow, or PyTorch.`,
    date: '2024-01-10',
    category: 'Machine Learning',
    tags: ['Machine Learning', 'AI', 'Python', 'Data Science'],
    readTime: '8 min read'
  },
  {
    slug: 'data-visualization-with-python',
    title: 'Data Visualization Best Practices with Python',
    excerpt: 'Master the art of creating compelling data visualizations using Python libraries like Matplotlib, Seaborn, and Plotly. Learn techniques to tell stories with data.',
    content: `# Data Visualization Best Practices

Effective data visualization is crucial for communicating insights. Learn how to create impactful visualizations using Python.

## Popular Libraries

- **Matplotlib**: Foundation for plotting in Python
- **Seaborn**: Statistical data visualization
- **Plotly**: Interactive visualizations
- **Pandas**: Built-in plotting capabilities

## Best Practices

1. Choose the right chart type for your data
2. Keep it simple and focused
3. Use color purposefully
4. Label axes clearly
5. Tell a story with your data`,
    date: '2024-01-05',
    category: 'Data Analytics',
    tags: ['Python', 'Data Visualization', 'Analytics', 'Matplotlib'],
    readTime: '6 min read'
  },
  {
    slug: 'building-responsive-web-apps',
    title: 'Building Responsive Web Applications',
    excerpt: 'Learn the principles and techniques for creating web applications that work seamlessly across all devices. From mobile-first design to advanced CSS techniques.',
    content: `# Building Responsive Web Applications

Responsive design is no longer optional—it's essential. Learn how to create applications that adapt to any screen size.

## Key Principles

1. **Mobile-First Approach**: Start with mobile design
2. **Flexible Grids**: Use relative units instead of fixed pixels
3. **Media Queries**: Adapt layouts for different screen sizes
4. **Flexible Images**: Ensure images scale appropriately

## Tools and Frameworks

- CSS Grid and Flexbox
- Tailwind CSS
- Bootstrap
- Media queries

## Testing

Always test on real devices and use browser developer tools for responsive testing.`,
    date: '2023-12-28',
    category: 'Web Development',
    tags: ['Responsive Design', 'CSS', 'Mobile Development', 'UX'],
    readTime: '7 min read'
  },
  {
    slug: 'career-advice-for-developers',
    title: 'Career Advice for Aspiring Developers',
    excerpt: 'Practical tips and insights for building a successful career in software development. Learn from experiences and avoid common pitfalls.',
    content: `# Career Advice for Aspiring Developers

Starting a career in software development can be overwhelming. Here's what I've learned along the way.

## Essential Skills

1. **Problem-Solving**: The core of programming
2. **Communication**: Explain technical concepts clearly
3. **Continuous Learning**: Technology evolves rapidly
4. **Collaboration**: Work effectively in teams

## Building Your Portfolio

- Create meaningful projects
- Contribute to open source
- Write technical blog posts
- Network with other developers

## Job Search Tips

- Tailor your resume for each position
- Practice coding interviews
- Build a strong online presence
- Don't be afraid to apply`,
    date: '2023-12-20',
    category: 'Career',
    tags: ['Career', 'Professional Development', 'Job Search', 'Advice'],
    readTime: '5 min read'
  },
  {
    slug: 'deep-learning-neural-networks',
    title: 'Understanding Deep Learning and Neural Networks',
    excerpt: 'Dive deep into neural networks and understand how deep learning models work. Explore architectures, training techniques, and real-world applications.',
    content: `# Understanding Deep Learning and Neural Networks

Deep learning has revolutionized AI. Let's explore how neural networks learn and make predictions.

## Neural Network Basics

A neural network consists of layers of interconnected nodes (neurons) that process information.

### Key Components

- **Input Layer**: Receives the data
- **Hidden Layers**: Process and transform data
- **Output Layer**: Produces predictions

## Training Process

1. Forward propagation
2. Loss calculation
3. Backpropagation
4. Weight updates

## Popular Architectures

- Convolutional Neural Networks (CNNs)
- Recurrent Neural Networks (RNNs)
- Transformers

## Applications

Deep learning powers image recognition, natural language processing, and much more.`,
    date: '2023-12-15',
    category: 'Machine Learning',
    tags: ['Deep Learning', 'Neural Networks', 'AI', 'TensorFlow'],
    readTime: '10 min read'
  },
  {
    slug: 'sql-vs-nosql-databases',
    title: 'SQL vs NoSQL: Choosing the Right Database',
    excerpt: 'Understand the differences between SQL and NoSQL databases and learn when to use each type for your projects.',
    content: `# SQL vs NoSQL: Choosing the Right Database

Choosing the right database is crucial for your application's success. Let's compare SQL and NoSQL options.

## SQL Databases

**Pros:**
- ACID compliance
- Structured data
- Complex queries
- Mature ecosystem

**Examples:** PostgreSQL, MySQL, SQLite

## NoSQL Databases

**Pros:**
- Flexible schema
- Horizontal scaling
- High performance
- Document-based storage

**Examples:** MongoDB, Cassandra, Redis

## When to Use Each

- **SQL**: Financial systems, complex relationships
- **NoSQL**: Real-time apps, big data, flexible schemas

## Conclusion

The choice depends on your specific use case and requirements.`,
    date: '2023-12-10',
    category: 'Data Analytics',
    tags: ['Databases', 'SQL', 'NoSQL', 'Backend Development'],
    readTime: '6 min read'
  },
  {
    slug: 'react-hooks-guide',
    title: 'Complete Guide to React Hooks',
    excerpt: 'Master React Hooks and learn how to write cleaner, more efficient functional components. From useState to custom hooks.',
    content: `# Complete Guide to React Hooks

React Hooks have transformed how we write React components. Learn how to leverage them effectively.

## Essential Hooks

### useState
Manage component state in functional components.

### useEffect
Handle side effects like data fetching and subscriptions.

### useContext
Access context values without prop drilling.

### useReducer
Manage complex state logic.

## Custom Hooks

Create reusable logic by building your own hooks.

## Best Practices

1. Follow the Rules of Hooks
2. Keep hooks at the top level
3. Use ESLint plugin for hooks
4. Extract reusable logic into custom hooks

## Conclusion

Hooks make React code more readable and maintainable.`,
    date: '2023-12-05',
    category: 'Web Development',
    tags: ['React', 'Hooks', 'JavaScript', 'Frontend'],
    readTime: '8 min read'
  }
];

export const blogCategories = [
  'All',
  'Web Development',
  'Machine Learning',
  'Data Analytics',
  'Career'
];
