'use client';

import React from 'react';
import {
  Button,
  Grid,
  Column,
  Tile,
  Tag,
  Accordion,
  AccordionItem,
  Link,
} from '@carbon/react';
import {
  Security,
  ChartLine,
  Report,
  User,
  Login,
  UserFollow,
  Dashboard,
  Search,
  Analytics,
} from '@carbon/icons-react';

export default function LandingPage() {
  const features = [
    {
      icon: <Security size={32} />,
      title: 'Risk Scoring Engine',
      description: 'Advanced algorithms to calculate risk scores and dynamically adjust risk parameters for supervised institutions.',
    },
    {
      icon: <Search size={32} />,
      title: 'Case Management',
      description: 'Comprehensive workflow system for tracking and investigating suspicious activities across all market intermediaries.',
    },
    {
      icon: <ChartLine size={32} />,
      title: 'Analytics & Reporting',
      description: 'Real-time dashboards and comprehensive reporting capabilities for AML compliance monitoring.',
    },
    {
      icon: <Report size={32} />,
      title: 'Audit & Compliance',
      description: 'Complete audit trails and compliance tracking to meet regulatory requirements and standards.',
    },
  ];

  const stats = [
    { number: '500+', label: 'Supervised Institutions' },
    { number: '15K+', label: 'Monthly Transactions' },
    { number: '99.9%', label: 'Uptime Reliability' },
    { number: '24/7', label: 'Compliance Monitoring' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Security className="text-[#8B4513]" size={32} />
            <div>
              <h1 className="text-xl font-bold text-black">SECZim</h1>
              <p className="text-sm text-gray-600">AML/TF Compliance System</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/auth/login" className="text-[#8B4513] hover:text-[#654321]">
              <Login size={20} className="inline mr-2" />
              Login
            </Link>
            <Button
              href="/auth/register"
              kind="primary"
              renderIcon={UserFollow}
              className="bg-[#8B4513] hover:bg-[#654321]"
            >
              Register
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#F5F5F0] to-[#FAFAF5] py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <Tag type="red" className="mb-4">
            Official System
          </Tag>
          <h1 className="text-5xl font-bold text-black mb-6">
            SECZim AML/TF Compliance Platform
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Advanced Anti-Money Laundering and Counter-Terrorist Financing monitoring system 
            for Zimbabwe's securities market. Protect the integrity of our financial markets 
            with cutting-edge compliance technology.
          </p>
          <div className="flex justify-center space-x-4">
            <Button
              size="lg"
              href="/dashboard"
              renderIcon={Dashboard}
              kind="primary"
              className="bg-[#8B4513] hover:bg-[#654321] px-8"
            >
              Access Dashboard
            </Button>
            <Button
              size="lg"
              href="/demo"
              kind="secondary"
              className="border-[#8B4513] text-[#8B4513] hover:bg-[#F5F5F0] px-8"
            >
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white px-6">
        <Grid className="max-w-7xl mx-auto">
          <Column sm={4} md={8} lg={16}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-[#8B4513] mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </Column>
        </Grid>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#F8F8F8] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-black mb-4">
              Comprehensive Compliance Solutions
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our platform provides end-to-end AML/TF monitoring and reporting 
              capabilities tailored for Zimbabwe's securities market.
            </p>
          </div>

          <Grid className="max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <Column key={index} sm={4} md={4} lg={4} className="mb-8">
                <Tile className="h-full bg-white p-6 hover:shadow-lg transition-shadow duration-300 border-l-4 border-[#8B4513]">
                  <div className="text-[#8B4513] mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-black mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Tile>
              </Column>
            ))}
          </Grid>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-black mb-4">
              How The System Works
            </h2>
            <p className="text-gray-600 text-lg">
              Streamlined workflow for effective AML/TF compliance monitoring
            </p>
          </div>

          <Grid>
            <Column sm={4} md={8} lg={16}>
              <Accordion>
                <AccordionItem title="1. Institution Registration & Risk Assessment">
                  <p className="text-gray-600">
                    Supervised Market Intermediaries (SMIs) are registered in the system 
                    and assigned initial risk ratings based on their business activities, 
                    size, and compliance history.
                  </p>
                </AccordionItem>
                <AccordionItem title="2. Continuous Transaction Monitoring">
                  <p className="text-gray-600">
                    Real-time monitoring of transactions and activities across all SMIs 
                    using advanced pattern recognition and anomaly detection algorithms.
                  </p>
                </AccordionItem>
                <AccordionItem title="3. Suspicious Activity Detection">
                  <p className="text-gray-600">
                    Automated alerts and case generation for suspicious activities 
                    requiring further investigation by SECZim compliance officers.
                  </p>
                </AccordionItem>
                <AccordionItem title="4. Case Management & Investigation">
                  <p className="text-gray-600">
                    Comprehensive workflow system for managing investigations, 
                    assigning cases to officers, and tracking resolution progress.
                  </p>
                </AccordionItem>
                <AccordionItem title="5. Reporting & Regulatory Compliance">
                  <p className="text-gray-600">
                    Automated generation of regulatory reports, compliance documentation, 
                    and audit trails to meet national and international standards.
                  </p>
                </AccordionItem>
              </Accordion>
            </Column>
          </Grid>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#8B4513] px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Secure Zimbabwe's Financial Markets?
          </h2>
          <p className="text-[#F5F5F0] text-lg mb-8">
            Join SECZim in the fight against money laundering and terrorist financing. 
            Access the compliance platform or request a demonstration today.
          </p>
          <div className="flex justify-center space-x-4">
            <Button
              size="lg"
              href="/register"
              renderIcon={UserFollow}
              kind="secondary"
              className="bg-white text-[#8B4513] hover:bg-[#F5F5F0] px-8"
            >
              Get Started
            </Button>
            <Button
              size="lg"
              href="/contact"
              kind="ghost"
              className="text-white border-white hover:bg-[#A0522D] px-8"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <Grid>
            <Column sm={4} md={4} lg={4}>
              <div className="flex items-center space-x-2 mb-4">
                <Security className="text-[#8B4513]" size={24} />
                <span className="font-bold">SECZim AML/TF</span>
              </div>
              <p className="text-gray-400 text-sm">
                Protecting the integrity of Zimbabwe's securities markets through 
                advanced compliance technology and regulatory oversight.
              </p>
            </Column>
            <Column sm={4} md={4} lg={4}>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/about" className="hover:text-white">About System</Link></li>
                <li><Link href="/documentation" className="hover:text-white">Documentation</Link></li>
                <li><Link href="/compliance" className="hover:text-white">Compliance Guide</Link></li>
                <li><Link href="/support" className="hover:text-white">Support</Link></li>
              </ul>
            </Column>
            <Column sm={4} md={4} lg={4}>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Securities and Exchange Commission of Zimbabwe</li>
                <li>Email: aml-support@seczim.co.zw</li>
                <li>Phone: +263 24 123 4567</li>
                <li>Emergency: +263 24 123 4568</li>
              </ul>
            </Column>
            <Column sm={4} md={4} lg={4}>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
                <li><Link href="/security" className="hover:text-white">Security</Link></li>
                <li><Link href="/compliance" className="hover:text-white">Regulatory Compliance</Link></li>
              </ul>
            </Column>
          </Grid>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Securities and Exchange Commission of Zimbabwe. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}