import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const HeaderContainer = styled.header<{ theme: any }>`
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all 0.3s ease;
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div<{ theme: any }>`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  cursor: pointer;
`;

const NavLinks = styled.div<{ theme: any; $isOpen: boolean }>`
  display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
  flex-direction: ${({ $isOpen }) => ($isOpen ? 'column' : 'row')};
  gap: ${({ $isOpen }) => ($isOpen ? '1rem' : '2rem')};
  align-items: center;
  
  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: flex;
    flex-direction: row;
  }
`;

const NavLink = styled.a<{ theme: any }>`
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  cursor: pointer;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Button = styled.button<{ theme: any; variant?: 'primary' | 'secondary' }>`
  padding: 0.5rem 1rem;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  
  background: ${({ variant, theme }) => 
    variant === 'primary' ? theme.colors.primary : 'transparent'};
  color: ${({ variant, theme }) => 
    variant === 'primary' ? theme.colors.white : theme.colors.text};
  border: ${({ variant, theme }) => 
    variant === 'secondary' ? `1px solid ${theme.colors.border}` : 'none'};
  
  &:hover {
    background: ${({ variant, theme }) => 
      variant === 'primary' ? theme.colors.primaryDark : theme.colors.surface};
  }
`;

const ThemeToggle = styled.button<{ theme: any }>`
  padding: 0.5rem;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }
`;

const MobileMenuToggle = styled.button<{ theme: any }>`
  display: none;
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  padding: 0.5rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: block;
  }
`;

const MobileMenu = styled(motion.div)<{ theme: any }>`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding: 1rem 2rem;
  box-shadow: ${({ theme }) => theme.shadows.lg};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

const Header: React.FC = () => {
  const { theme, toggleTheme, isDark } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    'Dashboard',
    'Preview', 
    'Landing',
    'Features',
    'How It Works',
    'Pricing'
  ];

  return (
    <HeaderContainer theme={theme}>
      <Nav>
        <Logo theme={theme}>Leadhyv</Logo>
        
        <NavLinks theme={theme} $isOpen={isMobileMenuOpen}>
          {navLinks.map((link) => (
            <NavLink key={link} theme={theme}>
              {link}
            </NavLink>
          ))}
        </NavLinks>

        <Actions>
          <ThemeToggle theme={theme} onClick={toggleTheme}>
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </ThemeToggle>
          
          <Button theme={theme} variant="secondary">
            Post a Lead
          </Button>
          
          <Button theme={theme} variant="primary">
            Join as provider
          </Button>
          
          <MobileMenuToggle 
            theme={theme} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </MobileMenuToggle>
        </Actions>
      </Nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            theme={theme}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <NavLinks theme={theme} $isOpen={true}>
              {navLinks.map((link) => (
                <NavLink key={link} theme={theme}>
                  {link}
                </NavLink>
              ))}
            </NavLinks>
          </MobileMenu>
        )}
      </AnimatePresence>
    </HeaderContainer>
  );
};

export default Header;
