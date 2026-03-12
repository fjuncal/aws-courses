import React from 'react';
import { CreditCard, DollarSign, Activity, Users, HelpCircle } from 'lucide-react';
import { Heading, Paragraph, List, ServiceCard, ServiceGrid, Callout, Table } from '../components/ContentBlocks';
import { Domain } from './types';

export const domain4: Domain = {
  id: 'domain-4',
  title: 'Domain 4: Billing, Pricing, and Support',
  icon: CreditCard,
  sections: [
    {
      id: '4-1-pricing-models',
      title: '4.1 AWS Pricing Models',
      content: (
        <>
          <Paragraph>
            AWS offers several pricing models depending on the product. For compute resources like EC2, understanding the different ways to pay is critical for the exam.
          </Paragraph>
          
          <Heading level={3}>EC2 Pricing Models</Heading>
          <Table 
            headers={['Model', 'Description', 'Best For']}
            rows={[
              ['On-Demand', 'Pay for compute capacity by the hour or second with no long-term commitments. Most expensive option.', 'Short-term, spiky, or unpredictable workloads that cannot be interrupted. First-time apps.'],
              ['Reserved Instances (RI)', 'Provide a significant discount (up to 75%) compared to On-Demand pricing. Requires a 1 or 3-year commitment.', 'Applications with steady state or predictable usage. Applications that require reserved capacity.'],
              ['Savings Plans', 'Flexible pricing model that offers low prices in exchange for a commitment to a consistent amount of usage (measured in $/hour) for a 1 or 3 year term. Applies across EC2, Fargate, and Lambda.', 'Workloads with a consistent amount of compute usage across different instance types or regions.'],
              ['Spot Instances', 'Request spare Amazon EC2 computing capacity for up to 90% off the On-Demand price. AWS can reclaim the instance with a 2-minute warning.', 'Applications that have flexible start and end times. Fault-tolerant workloads. Batch processing.'],
              ['Dedicated Hosts', 'A physical EC2 server dedicated for your use. Allows you to use your existing server-bound software licenses.', 'Regulatory requirements that may not support multi-tenant virtualization. Bring Your Own License (BYOL).'],
            ]}
          />

          <Callout title="AWS Free Tier" type="success">
            The AWS Free Tier enables you to gain free, hands-on experience with AWS. It includes three types of offers:
            <ul className="list-disc list-inside mt-2">
              <li><strong>Always Free:</strong> Offers that do not expire and are available to all AWS customers (e.g., 1M Lambda requests/month, 10 Custom CloudWatch metrics).</li>
              <li><strong>12 Months Free:</strong> Offers available for 12 months following your initial sign-up date (e.g., 750 hours/month of EC2 t2.micro, 5GB of S3 Standard).</li>
              <li><strong>Trials:</strong> Short-term free trial offers starting from the time you activate a particular service.</li>
            </ul>
          </Callout>
        </>
      )
    },
    {
      id: '4-2-billing-tools',
      title: '4.2 Billing and Cost Management Tools',
      content: (
        <>
          <Heading level={3}>AWS Organizations & Consolidated Billing</Heading>
          <Paragraph>
            AWS Organizations helps you centrally manage and govern your environment as you grow and scale your AWS resources. One of its key features is <strong>Consolidated Billing</strong>.
          </Paragraph>
          <List items={[
            <><strong>One bill:</strong> You get one bill for multiple accounts.</>,
            <><strong>Easy tracking:</strong> Track charges across multiple accounts and download the combined cost and usage data.</>,
            <><strong>Volume pricing discount:</strong> AWS combines the usage from all accounts to determine which volume pricing tiers to apply, giving you a lower overall price (e.g., S3 storage tiers).</>,
            <><strong>No extra fee:</strong> Consolidated billing is offered at no additional cost.</>,
          ]} />

          <Heading level={3}>Cost Management Tools</Heading>
          <ServiceGrid>
            <ServiceCard name="AWS Cost Explorer" description="A tool that enables you to view and analyze your costs and usage over time. You can view data up to the last 12 months, forecast how much you're likely to spend for the next 12 months, and get recommendations for what Reserved Instances to purchase." icon={Activity} />
            <ServiceCard name="AWS Budgets" description="Gives you the ability to set custom budgets that alert you when your costs or usage exceed (or are forecasted to exceed) your budgeted amount. Alerts can be sent via email or SNS." icon={DollarSign} />
            <ServiceCard name="AWS Pricing Calculator" description="A web-based planning tool that you can use to create estimates for your AWS use cases. You use it to model your solutions BEFORE building them to estimate the monthly cost." icon={CreditCard} />
            <ServiceCard name="Cost Allocation Tags" description="Tags are key-value pairs you assign to resources. Cost Allocation Tags allow you to categorize and track your AWS costs on a detailed level (e.g., tagging resources by 'Department' or 'Project')." icon={HelpCircle} />
          </ServiceGrid>
        </>
      )
    },
    {
      id: '4-3-support-plans',
      title: '4.3 AWS Support Plans',
      content: (
        <>
          <Paragraph>
            AWS offers different support plans to meet your needs. All customers get Basic Support for free, which includes access to customer service, documentation, whitepapers, and support forums.
          </Paragraph>
          
          <Heading level={3}>Comparing AWS Support Plans</Heading>
          <Table 
            headers={['Plan', 'Key Features', 'Response Times', 'Target Audience']}
            rows={[
              ['Basic', 'Customer Service & Communities, AWS Trusted Advisor (7 core checks), AWS Personal Health Dashboard.', 'N/A', 'All AWS customers (Free).'],
              ['Developer', 'Business hours email access to Cloud Support Associates. General guidance.', 'General guidance < 24 business hours. System impaired < 12 business hours.', 'Experimenting or testing in AWS.'],
              ['Business', '24x7 phone, email, and chat access to Cloud Support Engineers. Full Trusted Advisor checks. Access to Infrastructure Event Management (for an additional fee).', 'Production system impaired < 4 hours. Production system down < 1 hour.', 'Production workloads in AWS.'],
              ['Enterprise On-Ramp', '24x7 phone, email, and chat. Access to a pool of Technical Account Managers (TAMs).', 'Business-critical system down < 30 minutes.', 'Production and/or business critical workloads.'],
              ['Enterprise', '24x7 phone, email, and chat. Designated Technical Account Manager (TAM). Concierge Support Team. Infrastructure Event Management included.', 'Business-critical system down < 15 minutes.', 'Mission critical workloads.']
            ]}
          />
          
          <Callout title="Technical Account Manager (TAM)" type="info">
            A TAM is your designated technical point of contact who provides advocacy and guidance to help plan and build solutions using best practices, and proactively keep your AWS environment operationally healthy. They are <strong>only available on the Enterprise Support plan</strong> (or as a pool in Enterprise On-Ramp).
          </Callout>
        </>
      )
    }
  ]
};
