import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const TestimonialsContainer = styled.section<{ theme: any }>`
  background: ${({ theme }) => theme.colors.surface};
  padding: 5rem 2rem;
`;

const TestimonialsContent = styled.div`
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

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const TestimonialCard = styled(motion.div)<{ theme: any }>`
  background: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: 2.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  position: relative;
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

const QuoteIcon = styled.div<{ theme: any }>`
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  color: ${({ theme }) => theme.colors.primary};
  opacity: 0.2;
`;

const TestimonialContent = styled.p<{ theme: any }>`
  font-size: 1.1rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 2rem;
  font-style: italic;
`;

const TestimonialRating = styled.div`
  display: flex;
  gap: 0.25rem;
  margin-bottom: 1.5rem;
`;

const StarIcon = styled(Star)<{ filled?: boolean }>`
  color: ${({ filled, theme }) => filled ? theme.colors.primary : theme.colors.gray[300]};
  fill: ${({ filled }) => filled ? 'currentColor' : 'none'};
`;

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const AuthorAvatar = styled.div<{ theme: any }>`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 1.2rem;
`;

const AuthorInfo = styled.div`
  flex: 1;
`;

const AuthorName = styled.div<{ theme: any }>`
  font-weight: 600;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.25rem;
`;

const AuthorTitle = styled.div<{ theme: any }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
`;

const testimonials = [
  {
    name: 'Michael Olsen',
    title: 'Electrician, Brooklyn NY',
    content: 'Leadhyv has transformed my business. I get quality leads every day and the customers are serious about hiring. My revenue has increased by 40% in just 3 months!',
    rating: 5
  },
  {
    name: 'Sarah Williams',
    title: 'Plumber, Queens NY',
    content: 'The best lead generation platform I\'ve used. The verification process ensures we get genuine customers, and the credit system is fair and transparent.',
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  const { theme } = useTheme();

  return (
    <TestimonialsContainer theme={theme}>
      <TestimonialsContent>
        <SectionHeader
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle theme={theme}>Trusted by Thousands of Providers</SectionTitle>
          <SectionSubtitle theme={theme}>
            See what our service providers have to say about their experience
          </SectionSubtitle>
        </SectionHeader>
        
        <TestimonialsGrid>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              theme={theme}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, boxShadow: theme.shadows.xl }}
            >
              <QuoteIcon theme={theme}>
                <Quote size={40} />
              </QuoteIcon>
              
              <TestimonialContent theme={theme}>
                {testimonial.content}
              </TestimonialContent>
              
              <TestimonialRating>
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    size={20}
                    filled={i < testimonial.rating}
                  />
                ))}
              </TestimonialRating>
              
              <TestimonialAuthor>
                <AuthorAvatar theme={theme}>
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </AuthorAvatar>
                <AuthorInfo>
                  <AuthorName theme={theme}>{testimonial.name}</AuthorName>
                  <AuthorTitle theme={theme}>{testimonial.title}</AuthorTitle>
                </AuthorInfo>
              </TestimonialAuthor>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>
      </TestimonialsContent>
    </TestimonialsContainer>
  );
};

export default Testimonials;
