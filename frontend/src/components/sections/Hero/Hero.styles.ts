import styled from 'styled-components';
import { motion } from 'framer-motion';

export const HeroContainer = styled.section<{ theme: any }>`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
  padding: 6rem 2rem 2rem;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
`;

export const HeroContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

export const HeroText = styled(motion.div)`
  z-index: 2;
`;

export const HeroTitle = styled.h1<{ theme: any }>`
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  
  .highlight {
    color: ${({ theme }) => theme.colors.primary};
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 2.5rem;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

export const HeroDescription = styled.p<{ theme: any }>`
  font-size: 1.25rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 1.1rem;
  }
`;

export const HeroButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  justify-content: center;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
  }
`;

export const Button = styled.button<{ theme: any; variant?: 'primary' | 'secondary' }>`
  padding: 1rem 2rem;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  min-width: 200px;
  
  background: ${({ variant, theme }) => 
    variant === 'primary' ? theme.colors.primary : 'transparent'};
  color: ${({ variant, theme }) => 
    variant === 'primary' ? theme.colors.white : theme.colors.text};
  border: ${({ variant, theme }) => 
    variant === 'secondary' ? `2px solid ${theme.colors.border}` : 'none'};
  
  &:hover {
    background: ${({ variant, theme }) => 
      variant === 'primary' ? theme.colors.primaryDark : theme.colors.surface};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

export const Stats = styled.div`
  display: flex;
  gap: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-content: center;
    gap: 2rem;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 1.5rem;
    align-items: center;
  }
`;

export const Stat = styled.div`
  text-align: center;
`;

export const StatNumber = styled.div<{ theme: any }>`
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
`;

export const StatLabel = styled.div<{ theme: any }>`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
`;

export const HeroVisual = styled(motion.div)`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const LeadCards = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  perspective: 1000px;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  border-radius: 8px;
  padding: 1rem;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
    border-radius: 8px;
    pointer-events: none;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translateX(-50%);
    width: 8px;
    height: 8px;
    background: #333;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.2);
    z-index: 10;
  }
`;

export const LaptopFrame = styled.div`
  position: relative;
  width: 650px;
  height: 450px;
  background: #c7c7c7;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 
    0 20px 40px rgba(0,0,0,0.3),
    0 10px 20px rgba(0,0,0,0.2),
    inset 0 1px 0 rgba(255,255,255,0.3);
  
  &::before {
    content: '';
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 15px;
    background: linear-gradient(180deg, #a8a8a8 0%, #c7c7c7 50%, #a8a8a8 100%);
    border-radius: 0 0 6px 6px;
    box-shadow: 0 5px 10px rgba(0,0,0,0.2);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: -13px;
    left: 50%;
    transform: translateX(-50%);
    width: 30px;
    height: 2px;
    background: #888;
    border-radius: 1px;
  }
`;

export const LeadCard = styled(motion.div)<{ theme: any; index: number }>`
  background: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 1.2rem;
  border: 2px solid ${({ theme }) => theme.colors.border};
  position: absolute;
  width: 100%;
  max-width: 280px;
  box-shadow: ${({ theme }) => theme.shadows.md};
  cursor: pointer;
  transform-style: preserve-3d;
  transition: border-color 0.3s ease;
  
  ${({ index }) => {
    switch (index) {
      case 0:
        return `
          top: 40px;
          left: 50%;
          transform: translateX(-50%) rotateY(0deg) translateZ(20px);
          z-index: 3;
        `;
      case 1:
        return `
          top: 150px;
          left: 20%;
          transform: rotateY(5deg) translateZ(10px);
          z-index: 2;
        `;
      case 2:
        return `
          top: 260px;
          left: 50%;
          transform: translateX(-50%) rotateY(0deg) translateZ(5px);
          z-index: 1;
        `;
      default:
        return '';
    }
  }}
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    position: relative;
    top: auto !important;
    left: auto !important;
    transform: none !important;
    margin-bottom: 1.5rem;
    max-width: 100%;
  }
`;

export const LeadCardTitle = styled.h3<{ theme: any }>`
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const LeadCardMeta = styled.div<{ theme: any }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

export const LeadCardLocation = styled.span<{ theme: any }>`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const LeadCardCredits = styled.span<{ theme: any }>`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: 0.25rem 0.75rem;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 0.8rem;
  font-weight: 600;
`;

export const LeadCardTime = styled.span<{ theme: any }>`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;
