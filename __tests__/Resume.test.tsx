import { render, screen } from '@testing-library/react';
import Resume from '@/components/Resume';
import { Education, SkillCategory, Certificate, Internship, Workshop } from '@/types';

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    span: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  },
  useReducedMotion: () => false,
}));

describe('Resume Component', () => {
  const mockEducation: Education[] = [
    {
      institution: 'Sona College of Technology',
      location: 'Salem, Tamil Nadu',
      degree: 'Bachelor of Engineering in Computer Science',
      cgpa: 8.5,
      period: '2021 - 2025',
    },
    {
      institution: 'Sri Sarada Matriculation Higher Secondary School',
      location: 'Salem, Tamil Nadu',
      percentage: 85,
      period: '2019 - 2021',
    },
  ];

  const mockSkills: SkillCategory[] = [
    {
      category: 'Areas of Interest',
      skills: ['Data Analytics', 'Machine Learning', 'Web Development', 'App Development'],
    },
    {
      category: 'Soft Skills',
      skills: ['Communication', 'Problem Solving', 'Critical Thinking'],
    },
  ];

  const mockObjective = 'Aspiring frontend developer with strong foundation in modern web technologies.';

  const mockInternships: Internship[] = [
    {
      title: 'Internship in Java',
      company: 'Imagecon',
      period: '2023',
      description: 'Gained hands-on experience in Java programming.',
    },
  ];

  const mockCertificates: Certificate[] = [
    {
      name: 'Python Foundation',
      issuer: 'Infosys',
      year: '2023',
    },
    {
      name: 'Java Foundation',
      issuer: 'Infosys',
      year: '2023',
    },
    {
      name: 'Design Thinking',
      issuer: 'NPTEL',
      year: '2023',
    },
  ];

  const mockWorkshops: Workshop[] = [
    {
      title: 'Workshop on Python',
      organization: 'IMAGECON',
      period: '2023',
    },
  ];

  it('renders the Resume section with heading', () => {
    render(
      <Resume
        education={mockEducation}
        skills={mockSkills}
        objective={mockObjective}
        internships={mockInternships}
        certificates={mockCertificates}
        workshops={mockWorkshops}
      />
    );

    expect(screen.getByText('Resume')).toBeInTheDocument();
  });

  it('renders objective statement', () => {
    render(
      <Resume
        education={mockEducation}
        skills={mockSkills}
        objective={mockObjective}
        internships={mockInternships}
        certificates={mockCertificates}
        workshops={mockWorkshops}
      />
    );

    expect(screen.getByText('Objective')).toBeInTheDocument();
    expect(screen.getByText(mockObjective)).toBeInTheDocument();
  });

  describe('Education Data Rendering', () => {
    it('renders all education institutions', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText('Sona College of Technology')).toBeInTheDocument();
      expect(screen.getByText('Sri Sarada Matriculation Higher Secondary School')).toBeInTheDocument();
    });

    it('renders education locations', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      const locations = screen.getAllByText('Salem, Tamil Nadu');
      expect(locations).toHaveLength(2);
    });

    it('renders CGPA when provided', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText(/CGPA: 8.5/)).toBeInTheDocument();
    });

    it('renders percentage when provided', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText(/Percentage: 85%/)).toBeInTheDocument();
    });

    it('renders education periods', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText('2021 - 2025')).toBeInTheDocument();
      expect(screen.getByText('2019 - 2021')).toBeInTheDocument();
    });
  });

  describe('Skill Badge Rendering', () => {
    it('renders all skill categories', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText('Areas of Interest')).toBeInTheDocument();
      expect(screen.getByText('Soft Skills')).toBeInTheDocument();
    });

    it('renders all skills in Areas of Interest', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText('Data Analytics')).toBeInTheDocument();
      expect(screen.getByText('Machine Learning')).toBeInTheDocument();
      expect(screen.getByText('Web Development')).toBeInTheDocument();
      expect(screen.getByText('App Development')).toBeInTheDocument();
    });

    it('renders all soft skills', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText('Communication')).toBeInTheDocument();
      expect(screen.getByText('Problem Solving')).toBeInTheDocument();
      expect(screen.getByText('Critical Thinking')).toBeInTheDocument();
    });
  });

  describe('Certificate Display', () => {
    it('renders certificate section heading', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText('Certificates')).toBeInTheDocument();
    });

    it('renders all certificate names', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText('Python Foundation')).toBeInTheDocument();
      expect(screen.getByText('Java Foundation')).toBeInTheDocument();
      expect(screen.getByText('Design Thinking')).toBeInTheDocument();
    });

    it('renders certificate issuers', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      const infosysIssuers = screen.getAllByText('Infosys');
      expect(infosysIssuers).toHaveLength(2);
      expect(screen.getByText('NPTEL')).toBeInTheDocument();
    });

    it('renders certificate years when provided', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      const years = screen.getAllByText('2023');
      expect(years.length).toBeGreaterThan(0);
    });

    it('does not render certificate section when empty', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={[]}
          workshops={mockWorkshops}
        />
      );

      expect(screen.queryByText('Certificates')).not.toBeInTheDocument();
    });
  });

  describe('Internship Display', () => {
    it('renders internship section', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText('Internships')).toBeInTheDocument();
      expect(screen.getByText('Internship in Java')).toBeInTheDocument();
      expect(screen.getByText('Imagecon')).toBeInTheDocument();
    });

    it('does not render internship section when empty', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={[]}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.queryByText('Internships')).not.toBeInTheDocument();
    });
  });

  describe('Workshop Display', () => {
    it('renders workshop section', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={mockWorkshops}
        />
      );

      expect(screen.getByText('Workshops')).toBeInTheDocument();
      expect(screen.getByText('Workshop on Python')).toBeInTheDocument();
      expect(screen.getByText('IMAGECON')).toBeInTheDocument();
    });

    it('does not render workshop section when empty', () => {
      render(
        <Resume
          education={mockEducation}
          skills={mockSkills}
          objective={mockObjective}
          internships={mockInternships}
          certificates={mockCertificates}
          workshops={[]}
        />
      );

      expect(screen.queryByText('Workshops')).not.toBeInTheDocument();
    });
  });
});
