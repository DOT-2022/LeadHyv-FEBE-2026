import React from 'react';
import { motion } from 'framer-motion';
import { Handshake, Star } from 'lucide-react';
import { useTheme } from '../../../hooks/useTheme';
import {
  HowItWorksContainer,
  HowItWorksContent,
  SectionHeader,
  SectionTitle,
  WorkflowsContainer,
  WorkflowColumn,
  WorkflowHeader,
  WorkflowTitle,
  WorkflowIcon,
  StepsList,
  Step,
  StepNumber,
  StepContent,
  StepTitle,
  StepDescription,
} from './HowItWorks.styles';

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
