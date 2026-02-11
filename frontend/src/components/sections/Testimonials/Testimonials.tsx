import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useTheme } from '../../../hooks/useTheme';
import {
  TestimonialsContainer,
  TestimonialsContent,
  SectionHeader,
  SectionTitle,
  SectionSubtitle,
  TestimonialsGrid,
  TestimonialCard,
  QuoteIcon,
  TestimonialContent,
  TestimonialRating,
  StarIcon,
  TestimonialAuthor,
  AuthorAvatar,
  AuthorInfo,
  AuthorName,
  AuthorTitle,
} from './Testimonials.styles';

const testimonials = [
  {
    name: 'Michael Olsen',
    title: 'Electrician, Brooklyn NY',
    content: 'Leadhyv has transformed my business. I get quality leads every day and customers are serious about hiring. My revenue has increased by 40% in just 3 months!',
    rating: 5
  },
  {
    name: 'Sarah Williams',
    title: 'Plumber, Queens NY',
    content: 'The best lead generation platform I\'ve used. The verification process ensures we get genuine customers, and credit system is fair and transparent.',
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
