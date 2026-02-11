import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export const TestimonialsContainer = styled.section<{ theme: any }>`
  background: ${({ theme }) => theme.colors.surface};
  padding: 5rem 2rem;
`;

export const TestimonialsContent = styled.div`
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

export const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const TestimonialCard = styled(motion.div)<{ theme: any }>`
  background: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: 2.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  position: relative;
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

export const QuoteIcon = styled.div<{ theme: any }>`
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  color: ${({ theme }) => theme.colors.primary};
  opacity: 0.2;
`;

export const TestimonialContent = styled.p<{ theme: any }>`
  font-size: 1.1rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 2rem;
  font-style: italic;
`;

export const TestimonialRating = styled.div`
  display: flex;
  gap: 0.25rem;
  margin-bottom: 1.5rem;
`;

export const StarIcon = styled(Star)<{ filled?: boolean }>`
  color: ${({ filled, theme }) => filled ? theme.colors.primary : theme.colors.gray[300]};
  fill: ${({ filled }) => filled ? 'currentColor' : 'none'};
`;

export const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const AuthorAvatar = styled.div<{ theme: any }>`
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

export const AuthorInfo = styled.div`
  flex: 1;
`;

export const AuthorName = styled.div<{ theme: any }>`
  font-weight: 600;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.25rem;
`;

export const AuthorTitle = styled.div<{ theme: any }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
`;
