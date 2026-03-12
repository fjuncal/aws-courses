import React from 'react';
import { Cloud, DollarSign, Users, Activity, Zap, Server, Globe, Shield, CheckCircle, Briefcase, Settings, Lock } from 'lucide-react';
import { Heading, Paragraph, List, ServiceCard, ServiceGrid, Callout, Table } from '../components/ContentBlocks';
import { Domain } from './types';

export const domain1: Domain = {
  id: 'domain-1',
  title: 'Domain 1: Cloud Concepts',
  icon: Cloud,
  sections: [
    {
      id: '1-1-cloud-computing',
      title: '1.1 Define the AWS Cloud and its value proposition',
      content: (
        <>
          <Paragraph>
            Cloud computing is the on-demand delivery of IT resources over the Internet with pay-as-you-go pricing. Instead of buying, owning, and maintaining physical data centers and servers, you can access technology services, such as computing power, storage, and databases, on an as-needed basis from a cloud provider like Amazon Web Services (AWS).
          </Paragraph>
          
          <Heading level={3}>Six Advantages of Cloud Computing</Heading>
          <ServiceGrid>
            <ServiceCard 
              name="Trade capital expense for variable expense" 
              description="Pay only when you consume computing resources, and pay only for how much you consume. No massive upfront investments (CapEx)." 
              icon={DollarSign} 
            />
            <ServiceCard 
              name="Benefit from massive economies of scale" 
              description="Because usage from hundreds of thousands of customers is aggregated in the cloud, AWS achieves higher economies of scale, translating into lower pay-as-you-go prices." 
              icon={Users} 
            />
            <ServiceCard 
              name="Stop guessing capacity" 
              description="Eliminate guessing your infrastructure capacity needs. Access as much or as little capacity as you need, and scale up and down with only a few minutes' notice." 
              icon={Activity} 
            />
            <ServiceCard 
              name="Increase speed and agility" 
              description="New IT resources are only a click away. You reduce the time to make resources available to your developers from weeks to just minutes." 
              icon={Zap} 
            />
            <ServiceCard 
              name="Stop spending money running data centers" 
              description="Focus on projects that differentiate your business, not the infrastructure. Let AWS do the heavy lifting of racking, stacking, and powering servers." 
              icon={Server} 
            />
            <ServiceCard 
              name="Go global in minutes" 
              description="Easily deploy your application in multiple regions around the world with just a few clicks to provide lower latency and a better experience for your customers." 
              icon={Globe} 
            />
          </ServiceGrid>

          <Heading level={3}>Cloud Computing Models</Heading>
          <Table 
            headers={['Model', 'Description', 'Example']}
            rows={[
              ['IaaS (Infrastructure as a Service)', 'Provides access to networking features, computers (virtual or on dedicated hardware), and data storage space. Highest level of flexibility and management control.', 'Amazon EC2'],
              ['PaaS (Platform as a Service)', 'Removes the need to manage the underlying infrastructure (hardware and operating systems). Allows you to focus on the deployment and management of your applications.', 'AWS Elastic Beanstalk'],
              ['SaaS (Software as a Service)', 'Provides you with a completed product that is run and managed by the service provider. End-user applications.', 'Amazon SageMaker, Gmail'],
            ]}
          />

          <Heading level={3}>Cloud Deployment Models</Heading>
          <List items={[
            <><strong>Cloud:</strong> Fully deployed in the cloud. Applications have either been created in the cloud or migrated from an existing infrastructure.</>,
            <><strong>Hybrid:</strong> Connects infrastructure and applications between cloud-based resources and existing resources that are not located in the cloud (on-premises).</>,
            <><strong>On-premises (Private Cloud):</strong> Deployment of resources on-premises using virtualization and resource management tools. Sought for its ability to provide dedicated resources.</>,
          ]} />
        </>
      )
    },
    {
      id: '1-2-cloud-economics',
      title: '1.2 Identify aspects of AWS Cloud economics',
      content: (
        <>
          <Paragraph>
            Understanding the economic benefits of the AWS Cloud involves shifting from traditional capital expenditure (CapEx) to variable operational expenditure (OpEx).
          </Paragraph>
          <Heading level={3}>CapEx vs. OpEx</Heading>
          <List items={[
            <><strong>Capital Expenditure (CapEx):</strong> Upfront funds used to acquire physical assets such as servers and data centers. You pay for it regardless of how much you use it.</>,
            <><strong>Operational Expenditure (OpEx):</strong> The ongoing costs for running a product or system on a day-to-day basis. In cloud computing, this is the pay-as-you-go model.</>,
          ]} />
          
          <Callout title="Total Cost of Ownership (TCO)" type="info">
            TCO is a financial estimate intended to help buyers and owners determine the direct and indirect costs of a product or system. AWS helps reduce TCO by reducing the need to invest in large capital expenditures and providing a pay-as-you-go model.
          </Callout>
        </>
      )
    },
    {
      id: '1-3-design-principles',
      title: '1.3 Explain cloud architecture design principles',
      content: (
        <>
          <Paragraph>
            The <strong>AWS Well-Architected Framework</strong> helps cloud architects build secure, high-performing, resilient, and efficient infrastructure for their applications and workloads.
          </Paragraph>
          <Heading level={3}>The 6 Pillars of the Well-Architected Framework</Heading>
          <ServiceGrid>
            <ServiceCard 
              name="Operational Excellence" 
              description="The ability to support development and run workloads effectively, gain insight into their operations, and continuously improve processes. (e.g., Automate changes, anticipate failure)." 
              icon={Settings} 
            />
            <ServiceCard 
              name="Security" 
              description="The ability to protect data, systems, and assets to take advantage of cloud technologies to improve your security. (e.g., Enable traceability, apply security at all layers)." 
              icon={Shield} 
            />
            <ServiceCard 
              name="Reliability" 
              description="The ability of a workload to perform its intended function correctly and consistently. (e.g., Automatically recover from failure, scale horizontally)." 
              icon={CheckCircle} 
            />
            <ServiceCard 
              name="Performance Efficiency" 
              description="The ability to use computing resources efficiently to meet system requirements, and to maintain that efficiency as demand changes. (e.g., Democratize advanced technologies, go global in minutes)." 
              icon={Zap} 
            />
            <ServiceCard 
              name="Cost Optimization" 
              description="The ability to run systems to deliver business value at the lowest price point. (e.g., Adopt a consumption model, analyze and attribute expenditure)." 
              icon={DollarSign} 
            />
            <ServiceCard 
              name="Sustainability" 
              description="The ability to continually improve sustainability impacts by reducing energy consumption and increasing efficiency. (e.g., Maximize utilization, use managed services)." 
              icon={Globe} 
            />
          </ServiceGrid>
          
          <Heading level={3}>General Design Principles</Heading>
          <List items={[
            <><strong>Stop guessing your capacity needs:</strong> Scale dynamically instead of provisioning upfront.</>,
            <><strong>Test systems at production scale:</strong> Create a production-scale test environment on demand, complete testing, and then decommission the resources.</>,
            <><strong>Automate to make architectural experimentation easier:</strong> Automation allows you to create and replicate your systems at low cost.</>,
            <><strong>Allow for evolutionary architectures:</strong> In the cloud, the capability to automate and test on demand lowers the risk of impact from design changes.</>,
            <><strong>Drive architectures using data:</strong> Collect data on how your application choices affect the behavior of your workload.</>,
            <><strong>Improve through game days:</strong> Test how your architecture and processes perform by scheduling game days to simulate events in production.</>,
          ]} />
        </>
      )
    },
    {
      id: '1-4-caf',
      title: '1.4 AWS Cloud Adoption Framework (CAF)',
      content: (
        <>
          <Paragraph>
            The AWS Cloud Adoption Framework (AWS CAF) leverages AWS experience and best practices to help organizations digitally transform and accelerate their business outcomes through innovative use of AWS. It is divided into six perspectives.
          </Paragraph>
          
          <Heading level={3}>Business Capabilities (Focus on Business)</Heading>
          <List items={[
            <><strong>Business Perspective:</strong> Ensures that IT aligns with business needs and that IT investments link to key business results.</>,
            <><strong>People Perspective:</strong> Supports development of an organization-wide change management strategy for successful cloud adoption. Focuses on training, culture, and organizational structure.</>,
            <><strong>Governance Perspective:</strong> Focuses on the skills and processes to align IT strategy with business strategy. Ensures that you maximize the business value and minimize risks.</>,
          ]} />

          <Heading level={3}>Technical Capabilities (Focus on IT)</Heading>
          <List items={[
            <><strong>Platform Perspective:</strong> Includes principles and patterns for implementing new solutions on the cloud, and migrating on-premises workloads to the cloud.</>,
            <><strong>Security Perspective:</strong> Ensures that the organization meets security objectives for visibility, auditability, control, and agility.</>,
            <><strong>Operations Perspective:</strong> Helps you to enable, run, use, operate, and recover IT workloads to the level agreed upon with your business stakeholders.</>,
          ]} />
        </>
      )
    }
  ]
};
