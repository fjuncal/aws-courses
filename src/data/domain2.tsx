import React from 'react';
import { Shield, Lock, Users, Key, FileText, AlertTriangle, Eye, Server } from 'lucide-react';
import { Heading, Paragraph, List, ServiceCard, ServiceGrid, Callout, Table } from '../components/ContentBlocks';
import { Domain } from './types';

export const domain2: Domain = {
  id: 'domain-2',
  title: 'Domain 2: Security and Compliance',
  icon: Shield,
  sections: [
    {
      id: '2-1-shared-responsibility',
      title: '2.1 Define the AWS Shared Responsibility model',
      content: (
        <>
          <Paragraph>
            Security and Compliance is a shared responsibility between AWS and the customer. This shared model relieves the customer's operational burden as AWS operates, manages, and controls the components from the host operating system and virtualization layer down to the physical security of the facilities.
          </Paragraph>
          
          <Callout title="The Golden Rule" type="warning">
            <strong>AWS</strong> is responsible for security <strong>OF</strong> the cloud.<br/>
            <strong>Customer</strong> is responsible for security <strong>IN</strong> the cloud.
          </Callout>

          <Table 
            headers={['AWS Responsibility (Security OF the Cloud)', 'Customer Responsibility (Security IN the Cloud)']}
            rows={[
              ['Hardware / AWS Global Infrastructure', 'Customer Data (Encryption, Integrity)'],
              ['Regions, Availability Zones, Edge Locations', 'Platform, Applications, Identity & Access Management (IAM)'],
              ['Compute, Storage, Database, Networking software', 'Operating System, Network & Firewall Configuration (Security Groups, NACLs)'],
              ['Physical security of data centers', 'Client-side data encryption & data integrity authentication'],
              ['Managed services underlying infrastructure (e.g., RDS, DynamoDB)', 'Server-side encryption (File system and/or data)'],
              ['Patching the hypervisor and underlying host OS', 'Patching the guest OS (e.g., Windows/Linux on EC2)'],
            ]}
          />
        </>
      )
    },
    {
      id: '2-2-iam',
      title: '2.2 Identity and Access Management (IAM)',
      content: (
        <>
          <Paragraph>
            AWS Identity and Access Management (IAM) enables you to manage access to AWS services and resources securely. It is a global service.
          </Paragraph>
          
          <Heading level={3}>Core IAM Components</Heading>
          <ServiceGrid>
            <ServiceCard 
              name="Users" 
              description="End users (people or applications) that can authenticate with an AWS account. They have long-term credentials (passwords or access keys)." 
              icon={Users} 
            />
            <ServiceCard 
              name="Groups" 
              description="A collection of IAM users. You can attach policies to a group, and all users in the group inherit those permissions." 
              icon={Users} 
            />
            <ServiceCard 
              name="Roles" 
              description="An identity that you can assume to gain temporary access credentials. Often used by EC2 instances, Lambda functions, or federated users." 
              icon={Lock} 
            />
            <ServiceCard 
              name="Policies" 
              description="JSON documents that define permissions (Allow or Deny). Policies are attached to Users, Groups, or Roles." 
              icon={FileText} 
            />
          </ServiceGrid>

          <Heading level={3}>IAM Best Practices</Heading>
          <List items={[
            <><strong>Lock away your AWS account root user:</strong> Do not use the root user for daily tasks. Create an admin IAM user instead.</>,
            <><strong>Grant least privilege:</strong> Give users only the permissions they need to do their job, and nothing more.</>,
            <><strong>Enable MFA (Multi-Factor Authentication):</strong> Require a second form of authentication (like a token from an app) for privileged users.</>,
            <><strong>Use roles for applications:</strong> Do not store AWS credentials on EC2 instances. Assign an IAM Role to the EC2 instance instead.</>,
            <><strong>Rotate credentials regularly:</strong> Change passwords and access keys frequently.</>,
          ]} />

          <Heading level={3}>Other Identity Services</Heading>
          <List items={[
            <><strong>AWS IAM Identity Center (successor to AWS SSO):</strong> Centrally manage access to multiple AWS accounts and business applications. Provides single sign-on access.</>,
            <><strong>Amazon Cognito:</strong> Provides authentication, authorization, and user management for your web and mobile apps. Users can sign in directly with a username and password, or through a third party such as Facebook, Amazon, Google or Apple.</>,
          ]} />
        </>
      )
    },
    {
      id: '2-3-security-services',
      title: '2.3 Security, Identity, and Compliance Services',
      content: (
        <>
          <Paragraph>
            AWS provides a vast array of services to protect your data, accounts, and workloads from malicious attacks and vulnerabilities.
          </Paragraph>
          
          <Heading level={3}>Threat Detection & Vulnerability Management</Heading>
          <ServiceGrid>
            <ServiceCard name="Amazon GuardDuty" description="Intelligent threat detection service that continuously monitors for malicious activity and unauthorized behavior to protect your AWS accounts and workloads. Uses Machine Learning." icon={Eye} />
            <ServiceCard name="Amazon Inspector" description="Automated vulnerability management service that continually scans AWS workloads (EC2, ECR) for software vulnerabilities and unintended network exposure." icon={AlertTriangle} />
            <ServiceCard name="Amazon Macie" description="Fully managed data security and data privacy service that uses machine learning and pattern matching to discover and protect your sensitive data (like PII) in Amazon S3." icon={Lock} />
            <ServiceCard name="AWS Security Hub" description="Gives you a comprehensive view of your security alerts and security posture across your AWS accounts. Aggregates findings from GuardDuty, Inspector, Macie, etc." icon={Shield} />
          </ServiceGrid>

          <Heading level={3}>Network & Application Protection</Heading>
          <ServiceGrid>
            <ServiceCard name="AWS Shield" description="Managed Distributed Denial of Service (DDoS) protection service. Shield Standard is free and automatic. Shield Advanced provides enhanced protections and 24/7 access to the DDoS Response Team (DRT)." icon={Shield} />
            <ServiceCard name="AWS WAF" description="Web Application Firewall that helps protect your web applications or APIs against common web exploits and bots (e.g., SQL injection, Cross-Site Scripting) that may affect availability or compromise security." icon={Server} />
          </ServiceGrid>

          <Heading level={3}>Data Protection & Encryption</Heading>
          <ServiceGrid>
            <ServiceCard name="AWS KMS (Key Management Service)" description="Makes it easy for you to create and manage cryptographic keys and control their use across a wide range of AWS services. AWS manages the hardware." icon={Key} />
            <ServiceCard name="AWS CloudHSM" description="Cloud-based hardware security module (HSM) that enables you to easily generate and use your own encryption keys on the AWS Cloud. You manage the hardware module entirely." icon={Server} />
            <ServiceCard name="AWS Secrets Manager" description="Helps you protect secrets needed to access your applications, services, and IT resources. Enables you to easily rotate, manage, and retrieve database credentials, API keys, and other secrets." icon={Lock} />
          </ServiceGrid>
        </>
      )
    },
    {
      id: '2-4-compliance',
      title: '2.4 AWS Compliance',
      content: (
        <>
          <Paragraph>
            AWS manages compliance programs in its infrastructure, allowing you to build compliant architectures on top of AWS.
          </Paragraph>
          
          <Callout title="AWS Artifact" type="info">
            <strong>AWS Artifact</strong> is your go-to, central resource for compliance-related information that matters to you. It provides on-demand access to AWS' security and compliance reports (e.g., SOC, PCI, ISO reports) and select online agreements (e.g., Business Associate Addendum (BAA) for HIPAA).
          </Callout>
        </>
      )
    }
  ]
};
