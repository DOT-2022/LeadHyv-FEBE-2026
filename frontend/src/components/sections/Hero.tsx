import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';

const HeroContainer = styled.section<{ theme: any }>`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
  padding: 6rem 2rem 2rem;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const HeroText = styled(motion.div)`
  z-index: 2;
`;

const HeroTitle = styled.h1<{ theme: any }>`
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  
  .highlight {
    color: ${({ theme }) => theme.colors.primary};
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 2.5rem;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

const HeroDescription = styled.p<{ theme: any }>`
  font-size: 1.25rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 1.1rem;
  }
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  justify-content: center;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
  }
`;

const Button = styled.button<{ theme: any; variant?: 'primary' | 'secondary' }>`
  padding: 1rem 2rem;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  min-width: 200px;
  
  background: ${({ variant, theme }) => 
    variant === 'primary' ? theme.colors.primary : 'transparent'};
  color: ${({ variant, theme }) => 
    variant === 'primary' ? theme.colors.white : theme.colors.text};
  border: ${({ variant, theme }) => 
    variant === 'secondary' ? `2px solid ${theme.colors.border}` : 'none'};
  
  &:hover {
    background: ${({ variant, theme }) => 
      variant === 'primary' ? theme.colors.primaryDark : theme.colors.surface};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

const Stats = styled.div`
  display: flex;
  gap: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
    gap: 2rem;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 1.5rem;
    align-items: center;
  }
`;

const Stat = styled.div`
  text-align: center;
`;

const StatNumber = styled.div<{ theme: any }>`
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div<{ theme: any }>`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
`;

const HeroVisual = styled(motion.div)`
  position: relative;
  z-index: 2;
`;

const LeadCards = styled.div`
  position: relative;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
`;

const LeadCard = styled(motion.div)<{ theme: any; index: number }>`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 1.5rem;
  margin-bottom: 1rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  position: absolute;
  width: 100%;
  box-shadow: ${({ theme }) => theme.shadows.md};
  
  ${({ index }) => {
    switch (index) {
      case 0:
        return 'top: 0; left: 0; z-index: 3;';
      case 1:
        return 'top: 40px; left: 20px; z-index: 2;';
      case 2:
        return 'top: 80px; left: 40px; z-index: 1;';
      default:
        return '';
    }
  }}
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    position: relative;
    top: auto !important;
    left: auto !important;
    margin-bottom: 1rem;
  }
`;

const LeadCardTitle = styled.h3<{ theme: any }>`
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const LeadCardMeta = styled.div<{ theme: any }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const LeadCardLocation = styled.span<{ theme: any }>`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const LeadCardCredits = styled.span<{ theme: any }>`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: 0.25rem 0.75rem;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 0.8rem;
  font-weight: 600;
`;

const LeadCardTime = styled.span<{ theme: any }>`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const leads = [
  {
    title: 'Electrical Repair Needed',
    location: 'Downtown, NY',
    credits: '8 Credits',
    time: '2 minutes ago'
  },
  {
    title: 'Kitchen Sink Repair',
    location: 'Brooklyn, NY', 
    credits: '6 Credits',
    time: '5 minutes ago'
  },
  {
    title: 'Home Painting Service',
    location: 'Queens, NY',
    credits: '12 Credits',
    time: '8 minutes ago'
  }
];

const Hero: React.FC = () => {
  const { theme } = useTheme();

  return (
    <HeroContainer theme={theme}>
      <HeroContent>
        <HeroText
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <HeroTitle theme={theme}>
            Connect with <span className="highlight">customers</span> ready to hire
          </HeroTitle>
          <HeroDescription theme={theme}>
            Leadhyv connects service providers with high-quality leads from customers actively looking for professional services. Grow your business with verified leads in your area.
          </HeroDescription>
          
          <HeroButtons>
            <Button theme={theme} variant="primary">
              Start Getting Leads
            </Button>
            <Button theme={theme} variant="secondary">
              I Need a Service
            </Button>
          </HeroButtons>
          
          <Stats>
            <Stat>
              <StatNumber theme={theme}>50K+</StatNumber>
              <StatLabel theme={theme}>Active Providers</StatLabel>
            </Stat>
            <Stat>
              <StatNumber theme={theme}>120K+</StatNumber>
              <StatLabel theme={theme}>Leads Monthly</StatLabel>
            </Stat>
            <Stat>
              <StatNumber theme={theme}>4.8</StatNumber>
              <StatLabel theme={theme}>Provider Rating</StatLabel>
            </Stat>
          </Stats>
        </HeroText>
        
        <HeroVisual
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <LeadCards>
            {leads.map((lead, index) => (
              <LeadCard
                key={index}
                theme={theme}
                index={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5, boxShadow: theme.shadows.xl }}
              >
                <LeadCardTitle theme={theme}>{lead.title}</LeadCardTitle>
                <LeadCardMeta theme={theme}>
                  <LeadCardLocation theme={theme}>{lead.location}</LeadCardLocation>
                  <LeadCardCredits theme={theme}>{lead.credits}</LeadCardCredits>
                </LeadCardMeta>
                <LeadCardTime theme={theme}>{lead.time}</LeadCardTime>
              </LeadCard>
            ))}
          </LeadCards>
        </HeroVisual>
      </HeroContent>
    </HeroContainer>
  );
};

export default Hero;
