import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const FooterContainer = styled.footer<{ theme: any }>`
  background: ${({ theme }) => theme.colors.gray[900]};
  color: ${({ theme }) => theme.colors.white};
  padding: 4rem 2rem 2rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FooterBrand = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FooterLogo = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
`;

const FooterDescription = styled.p<{ theme: any }>`
  color: ${({ theme }) => theme.colors.gray[300]};
  line-height: 1.6;
  max-width: 400px;
`;

const FooterContact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: ${({ theme }) => theme.colors.gray[300]};
  
  svg {
    color: ${({ theme }) => theme.colors.primary};
    flex-shrink: 0;
  }
`;

const FooterColumn = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FooterTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: white;
  margin-bottom: 0.5rem;
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const FooterLink = styled.a<{ theme: any }>`
  color: ${({ theme }) => theme.colors.gray[300]};
  text-decoration: none;
  transition: color 0.3s ease;
  cursor: pointer;
  
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a<{ theme: any }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.gray[800]};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.gray[300]};
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    transform: translateY(-2px);
  }
`;

const FooterBottom = styled.div<{ theme: any }>`
  border-top: 1px solid ${({ theme }) => theme.colors.gray[700]};
  padding-top: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.p<{ theme: any }>`
  color: ${({ theme }) => theme.colors.gray[400]};
  font-size: 0.9rem;
`;

const BottomLinks = styled.div`
  display: flex;
  gap: 2rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const Footer: React.FC = () => {
  const { theme } = useTheme();

  const providerLinks = [
    'Become a Provider',
    'Provider Dashboard',
    'Lead Management',
    'Success Stories'
  ];

  const customerLinks = [
    'Post a Lead',
    'Find Providers',
    'How it Works',
    'Customer Support'
  ];

  const companyLinks = [
    'About Us',
    'Careers',
    'Blog',
    'Contact'
  ];

  return (
    <FooterContainer theme={theme}>
      <FooterContent>
        <FooterGrid>
          <FooterBrand
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <FooterLogo>Leadhyv</FooterLogo>
            <FooterDescription theme={theme}>
              Connecting service providers with quality leads. Grow your business with verified customers in your area.
            </FooterDescription>
            <FooterContact>
              <ContactItem theme={theme}>
                <Mail size={18} />
                <span>support@leadhyv.com</span>
              </ContactItem>
              <ContactItem theme={theme}>
                <Phone size={18} />
                <span>1-800-LEADHYV</span>
              </ContactItem>
              <ContactItem theme={theme}>
                <MapPin size={18} />
                <span>New York, NY</span>
              </ContactItem>
            </FooterContact>
            <SocialLinks>
              <SocialLink theme={theme}>
                <Facebook size={18} />
              </SocialLink>
              <SocialLink theme={theme}>
                <Twitter size={18} />
              </SocialLink>
              <SocialLink theme={theme}>
                <Linkedin size={18} />
              </SocialLink>
              <SocialLink theme={theme}>
                <Instagram size={18} />
              </SocialLink>
            </SocialLinks>
          </FooterBrand>

          <FooterColumn
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <FooterTitle>For Providers</FooterTitle>
            <FooterLinks>
              {providerLinks.map((link) => (
                <FooterLink key={link} theme={theme}>
                  {link}
                </FooterLink>
              ))}
            </FooterLinks>
          </FooterColumn>

          <FooterColumn
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <FooterTitle>For Customers</FooterTitle>
            <FooterLinks>
              {customerLinks.map((link) => (
                <FooterLink key={link} theme={theme}>
                  {link}
                </FooterLink>
              ))}
            </FooterLinks>
          </FooterColumn>

          <FooterColumn
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <FooterTitle>Company</FooterTitle>
            <FooterLinks>
              {companyLinks.map((link) => (
                <FooterLink key={link} theme={theme}>
                  {link}
                </FooterLink>
              ))}
            </FooterLinks>
          </FooterColumn>
        </FooterGrid>

        <FooterBottom theme={theme}>
          <Copyright theme={theme}>
            © 2024 Leadhyv. All rights reserved.
          </Copyright>
          <BottomLinks>
            <FooterLink theme={theme}>Privacy Policy</FooterLink>
            <FooterLink theme={theme}>Terms of Service</FooterLink>
            <FooterLink theme={theme}>Cookie Policy</FooterLink>
          </BottomLinks>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
