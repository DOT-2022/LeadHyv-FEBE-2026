import styled from 'styled-components';
import { motion } from 'framer-motion';

export const CategoriesContainer = styled.section<{ theme: any }>`
  background: ${({ theme }) => theme.colors.surface};
  padding: 5rem 2rem;
`;

export const CategoriesContent = styled.div`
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

export const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const CategoryCard = styled(motion.div)<{ theme: any }>`
  background: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 2rem;
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const CategoryIcon = styled.div<{ theme: any; color: string }>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: ${({ color, theme }) => color + '20'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  
  svg {
    color: ${({ color }) => color};
  }
`;

export const CategoryName = styled.h3<{ theme: any }>`
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const CategoryDescription = styled.p<{ theme: any }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;
