import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../../hooks/useTheme';
import {
  HeaderContainer,
  Nav,
  Logo,
  NavLinks,
  NavLink,
  Actions,
  Button,
  ThemeToggle,
  MobileMenuToggle,
  MobileMenu,
} from './Header.styles';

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
