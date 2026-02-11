import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Target } from 'lucide-react';
import { useTheme } from '../../../hooks/useTheme';
import {
  CTAContainer,
  CTAContent,
  CTABackgroundPattern,
  CTATitle,
  CTADescription,
  CTAButton,
  FeaturesGrid,
  FeatureItem,
  FeatureIcon,
  FeatureNumber,
  FeatureLabel,
} from './ReadyToGrow.styles';

const features = [
  {
    icon: Users,
    number: '50K+',
    label: 'Active Providers'
  },
  {
    icon: Target,
    number: '120K+',
    label: 'Leads Monthly'
  },
  {
    icon: TrendingUp,
    number: '40%',
    label: 'Average Growth'
  }
];

const ReadyToGrow: React.FC = () => {
  const { theme } = useTheme();

  return (
    <CTAContainer theme={theme}>
      <CTABackgroundPattern />
      <CTAContent>
        <CTATitle
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Ready to Grow Your Business?
        </CTATitle>
        
        <CTADescription
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Join thousands of service providers who are already getting quality leads and growing their business with Leadhyv.
        </CTADescription>
        
        <CTAButton
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Create Provider Account
        </CTAButton>
        
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureItem
              key={feature.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            >
              <FeatureIcon>
                <feature.icon size={30} />
              </FeatureIcon>
              <FeatureNumber>{feature.number}</FeatureNumber>
              <FeatureLabel>{feature.label}</FeatureLabel>
            </FeatureItem>
          ))}
        </FeaturesGrid>
      </CTAContent>
    </CTAContainer>
  );
};

export default ReadyToGrow;
