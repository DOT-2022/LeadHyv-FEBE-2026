import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Handshake, Star } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const HowItWorksContainer = styled.section<{ theme: any }>`
  background: ${({ theme }) => theme.colors.gray[900]};
  color: ${({ theme }) => theme.colors.white};
  padding: 5rem 2rem;
`;

const HowItWorksContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: white;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

const WorkflowsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const WorkflowColumn = styled.div`
  background: ${({ theme }) => theme.colors.gray[800]};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: 2.5rem;
  border: 1px solid ${({ theme }) => theme.colors.gray[700]};
`;

const WorkflowHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const WorkflowTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: white;
`;

const WorkflowIcon = styled.div<{ color: string }>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: ${({ color }) => color + '20'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  
  svg {
    color: ${({ color }) => color};
  }
`;

const StepsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Step = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
`;

const StepNumber = styled.div<{ theme: any; color: string }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ color }) => color};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  flex-shrink: 0;
`;

const StepContent = styled.div`
  flex: 1;
`;

const StepTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: white;
`;

const StepDescription = styled.p<{ theme: any }>`
  color: ${({ theme }) => theme.colors.gray[300]};
  line-height: 1.6;
`;

const providerSteps = [
  {
    title: 'Create Your Profile',
    description: 'Sign up and build your professional profile with your services, experience, and service areas.',
    color: '#22c55e'
  },
  {
    title: 'Receive Lead Notifications',
    description: 'Get instant alerts when new leads match your services and location preferences.',
    color: '#22c55e'
  },
  {
    title: 'Choose Your Leads',
    description: 'Review lead details and accept only the jobs that fit your schedule and expertise.',
    color: '#22c55e'
  }
];

const customerSteps = [
  {
    title: 'Post Your Request',
    description: 'Describe your service needs, location, and timeline to get matched with qualified providers.',
    color: '#3b82f6'
  },
  {
    title: 'Get Multiple Quotes',
    description: 'Receive competitive quotes from verified service providers in your area.',
    color: '#3b82f6'
  },
  {
    title: 'Hire with Confidence',
    description: 'Choose the best provider based on reviews, ratings, and your specific requirements.',
    color: '#3b82f6'
  }
];

const HowItWorks: React.FC = () => {
  const { theme } = useTheme();

  return (
    <HowItWorksContainer theme={theme}>
      <HowItWorksContent>
        <SectionHeader
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>How Leadhyv Works</SectionTitle>
        </SectionHeader>
        
        <WorkflowsContainer>
          <WorkflowColumn theme={theme}>
            <WorkflowHeader>
              <WorkflowIcon color="#22c55e">
                <Handshake size={30} />
              </WorkflowIcon>
              <WorkflowTitle>Service Providers</WorkflowTitle>
            </WorkflowHeader>
            
            <StepsList>
              {providerSteps.map((step, index) => (
                <Step
                  key={step.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <StepNumber theme={theme} color={step.color}>
                    {index + 1}
                  </StepNumber>
                  <StepContent>
                    <StepTitle>{step.title}</StepTitle>
                    <StepDescription theme={theme}>
                      {step.description}
                    </StepDescription>
                  </StepContent>
                </Step>
              ))}
            </StepsList>
          </WorkflowColumn>
          
          <WorkflowColumn theme={theme}>
            <WorkflowHeader>
              <WorkflowIcon color="#3b82f6">
                <Star size={30} />
              </WorkflowIcon>
              <WorkflowTitle>Customers</WorkflowTitle>
            </WorkflowHeader>
            
            <StepsList>
              {customerSteps.map((step, index) => (
                <Step
                  key={step.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <StepNumber theme={theme} color={step.color}>
                    {index + 1}
                  </StepNumber>
                  <StepContent>
                    <StepTitle>{step.title}</StepTitle>
                    <StepDescription theme={theme}>
                      {step.description}
                    </StepDescription>
                  </StepContent>
                </Step>
              ))}
            </StepsList>
          </WorkflowColumn>
        </WorkflowsContainer>
      </HowItWorksContent>
    </HowItWorksContainer>
  );
};

export default HowItWorks;
