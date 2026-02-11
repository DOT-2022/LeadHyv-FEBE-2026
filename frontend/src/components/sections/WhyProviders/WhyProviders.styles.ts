import styled from 'styled-components';
import { motion } from 'framer-motion';

export const WhyProvidersContainer = styled.section<{ theme: any }>`
  background: ${({ theme }) => theme.colors.background};
  padding: 5rem 2rem;
`;

export const WhyProvidersContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 4rem;
`;

export const SectionTitle = styled.h2<{ theme: any }>`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

export const SectionSubtitle = styled.p<{ theme: any }>`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 600px;
  margin: 0 auto;
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const FeatureCard = styled(motion.div)<{ theme: any }>`
  text-align: center;
  padding: 2rem;
`;

export const FeatureIcon = styled.div<{ theme: any; color: string }>`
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

export const FeatureTitle = styled.h3<{ theme: any }>`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const FeatureDescription = styled.p<{ theme: any }>`
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textSecondary};
`;
