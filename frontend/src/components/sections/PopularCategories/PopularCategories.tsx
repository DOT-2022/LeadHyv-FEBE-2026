import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Droplet, Hammer } from 'lucide-react';
import { useTheme } from '../../../hooks/useTheme';
import {
  CategoriesContainer,
  CategoriesContent,
  SectionHeader,
  SectionTitle,
  SectionSubtitle,
  CategoriesGrid,
  CategoryCard,
  CategoryIcon,
  CategoryName,
  CategoryDescription,
} from './PopularCategories.styles';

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
