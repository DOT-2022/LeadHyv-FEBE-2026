import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, CreditCard } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const WhyProvidersContainer = styled.section<{ theme: any }>`
  background: ${({ theme }) => theme.colors.background};
  padding: 5rem 2rem;
`;

const WhyProvidersContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionTitle = styled.h2<{ theme: any }>`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled.p<{ theme: any }>`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 600px;
  margin: 0 auto;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FeatureCard = styled(motion.div)<{ theme: any }>`
  text-align: center;
  padding: 2rem;
`;

const FeatureIcon = styled.div<{ theme: any; color: string }>`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: ${({ color, theme }) => color + '20'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  
  svg {
    color: ${({ color }) => color};
  }
`;

const FeatureTitle = styled.h3<{ theme: any }>`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
`;

const FeatureDescription = styled.p<{ theme: any }>`
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const features = [
  {
    title: 'Instant Lead Access',
    description: 'Get notified immediately when new leads match your services and location. No waiting, no delays.',
    icon: Clock,
    color: '#22c55e'
  },
  {
    title: 'Verified Customers',
    description: 'All leads are pre-verified to ensure quality. Connect with genuine customers ready to hire professionals.',
    icon: CheckCircle,
    color: '#3b82f6'
  },
  {
    title: 'Pay Only for What You Want',
    description: 'Choose the leads that match your expertise. No subscription fees, pay only for leads you accept.',
    icon: CreditCard,
    color: '#f59e0b'
  }
];

const WhyProviders: React.FC = () => {
  const { theme } = useTheme();

  return (
    <WhyProvidersContainer theme={theme}>
      <WhyProvidersContent>
        <SectionHeader
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle theme={theme}>Why Providers Love Leadhyv</SectionTitle>
          <SectionSubtitle theme={theme}>
            Discover the benefits that make service providers choose us
          </SectionSubtitle>
        </SectionHeader>
        
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              theme={theme}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <FeatureIcon theme={theme} color={feature.color}>
                <feature.icon size={40} />
              </FeatureIcon>
              <FeatureTitle theme={theme}>{feature.title}</FeatureTitle>
              <FeatureDescription theme={theme}>
                {feature.description}
              </FeatureDescription>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </WhyProvidersContent>
    </WhyProvidersContainer>
  );
};

export default WhyProviders;
