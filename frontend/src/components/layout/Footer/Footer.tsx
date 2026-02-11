import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { useTheme } from '../../../hooks/useTheme';
import {
  FooterContainer,
  FooterContent,
  FooterGrid,
  FooterBrand,
  FooterLogo,
  FooterDescription,
  FooterContact,
  ContactItem,
  FooterColumn,
  FooterTitle,
  FooterLinks,
  FooterLink,
  SocialLinks,
  SocialLink,
  FooterBottom,
  Copyright,
  BottomLinks,
} from './Footer.styles';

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
