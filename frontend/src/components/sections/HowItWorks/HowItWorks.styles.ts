import styled from 'styled-components';
import { motion } from 'framer-motion';

export const HowItWorksContainer = styled.section<{ theme: any }>`
  background: ${({ theme }) => theme.colors.gray[900]};
  color: ${({ theme }) => theme.colors.white};
  padding: 5rem 2rem;
`;

export const HowItWorksContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 4rem;
`;

export const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: white;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

export const WorkflowsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

export const WorkflowColumn = styled.div`
  background: ${({ theme }) => theme.colors.gray[800]};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: 2.5rem;
  border: 1px solid ${({ theme }) => theme.colors.gray[700]};
`;

export const WorkflowHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

export const WorkflowTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: white;
`;

export const WorkflowIcon = styled.div<{ color: string }>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: ${({ color }) => color + '20'};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  
  svg {
    color: ${({ color }) => color};
  }
`;

export const StepsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const Step = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
`;

export const StepNumber = styled.div<{ theme: any; color: string }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ color }) => color};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  flex-shrink: 0;
`;

export const StepContent = styled.div`
  flex: 1;
`;

export const StepTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: white;
`;

export const StepDescription = styled.p<{ theme: any }>`
  color: ${({ theme }) => theme.colors.gray[300]};
  line-height: 1.6;
`;
