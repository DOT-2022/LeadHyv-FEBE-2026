import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../../hooks/useTheme';
import {
  HeroContainer,
  HeroContent,
  HeroText,
  HeroTitle,
  HeroDescription,
  HeroButtons,
  Button,
  Stats,
  Stat,
  StatNumber,
  StatLabel,
  HeroVisual,
  LeadCards,
  LaptopFrame,
  LeadCard,
  LeadCardTitle,
  LeadCardMeta,
  LeadCardLocation,
  LeadCardCredits,
  LeadCardTime,
} from './Hero.styles';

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
          <LaptopFrame>
            <LeadCards>
              {leads.map((lead, index) => (
                <LeadCard
                  key={index}
                  theme={theme}
                  index={index}
                  initial={{ 
                    opacity: 0, 
                    scale: 0.8,
                    rotateY: index % 2 === 0 ? -15 : 15
                  }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    rotateY: 0
                  }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.3 + index * 0.2,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 0,
                    translateZ: 30,
                    boxShadow: theme.shadows.xl,
                    borderColor: theme.colors.primary,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.98 }}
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
          </LaptopFrame>
        </HeroVisual>
      </HeroContent>
    </HeroContainer>
  );
};

export default Hero;
