import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Zap, Droplet, Hammer } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const CategoriesContainer = styled.section<{ theme: any }>`
  background: ${({ theme }) => theme.colors.surface};
  padding: 5rem 2rem;
`;

const CategoriesContent = styled.div`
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

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const CategoryCard = styled(motion.div)<{ theme: any }>`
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

const CategoryIcon = styled.div<{ theme: any; color: string }>`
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

const CategoryName = styled.h3<{ theme: any }>`
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const CategoryDescription = styled.p<{ theme: any }>`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const categories = [
  {
    name: 'Electrician',
    description: 'Electrical repairs, installations, and maintenance services',
    icon: Zap,
    color: '#f59e0b'
  },
  {
    name: 'Plumber',
    description: 'Pipe repairs, installations, and emergency plumbing services',
    icon: Droplet,
    color: '#3b82f6'
  },
  {
    name: 'Carpenter',
    description: 'Custom furniture, repairs, and woodworking services',
    icon: Hammer,
    color: '#8b5cf6'
  }
];

const PopularCategories: React.FC = () => {
  const { theme } = useTheme();

  return (
    <CategoriesContainer theme={theme}>
      <CategoriesContent>
        <SectionHeader
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle theme={theme}>Popular Categories</SectionTitle>
          <SectionSubtitle theme={theme}>
            Find leads in your area of expertise
          </SectionSubtitle>
        </SectionHeader>
        
        <CategoriesGrid>
          {categories.map((category, index) => (
            <CategoryCard
              key={category.name}
              theme={theme}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <CategoryIcon theme={theme} color={category.color}>
                <category.icon size={30} />
              </CategoryIcon>
              <CategoryName theme={theme}>{category.name}</CategoryName>
              <CategoryDescription theme={theme}>
                {category.description}
              </CategoryDescription>
            </CategoryCard>
          ))}
        </CategoriesGrid>
      </CategoriesContent>
    </CategoriesContainer>
  );
};

export default PopularCategories;
