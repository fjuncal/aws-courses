import React from 'react';
import { Server, HardDrive, Database, Network, Cpu, Box, Layers, Globe, Zap, Activity, MessageSquare, BrainCircuit, Cloud, FileText, Settings, CheckCircle, Shield, Eye } from 'lucide-react';
import { Heading, Paragraph, List, ServiceCard, ServiceGrid, Callout, Table } from '../components/ContentBlocks';
import { Domain } from './types';

export const domain3: Domain = {
  id: 'domain-3',
  title: 'Domain 3: Technology and Services',
  icon: Server,
  sections: [
    {
      id: '3-1-global-infrastructure',
      title: '3.1 AWS Global Infrastructure',
      content: (
        <>
          <Paragraph>
            The AWS Global Infrastructure is designed to deliver a flexible, reliable, scalable, and secure cloud computing environment.
          </Paragraph>
          
          <Heading level={3}>Core Components</Heading>
          <List items={[
            <><strong>Regions:</strong> A physical, geographical location in the world where AWS has multiple Availability Zones. Regions are isolated from one another to achieve the greatest possible fault tolerance and stability.</>,
            <><strong>Availability Zones (AZs):</strong> One or more discrete data centers with redundant power, networking, and connectivity within an AWS Region. Deploying across multiple AZs provides high availability and fault tolerance.</>,
            <><strong>Edge Locations:</strong> Endpoints for AWS used for caching content closer to users to reduce latency. Primarily used by Amazon CloudFront (CDN) and Amazon Route 53.</>,
            <><strong>Local Zones:</strong> Place compute, storage, database, and other select AWS services closer to end-users for single-digit millisecond latency applications.</>,
            <><strong>AWS Outposts:</strong> Brings native AWS services, infrastructure, and operating models to virtually any data center, co-location space, or on-premises facility.</>,
            <><strong>AWS Wavelength:</strong> Brings AWS services to the edge of the 5G network, minimizing the latency to connect to an application from a mobile device.</>,
          ]} />
        </>
      )
    },
    {
      id: '3-2-compute',
      title: '3.2 Compute Services',
      content: (
        <>
          <Paragraph>Compute services provide the processing power required to run your applications.</Paragraph>

          <Heading level={3}>Virtual Machines & Serverless</Heading>
          <ServiceGrid>
            <ServiceCard name="Amazon EC2" description="Elastic Compute Cloud. Virtual servers in the cloud. You have full control over the OS. You must manage patching and scaling." icon={Cpu} />
            <ServiceCard name="AWS Lambda" description="Serverless compute service. Run code without provisioning or managing servers. Pay only for the exact compute time you consume (per millisecond). Event-driven." icon={Zap} />
            <ServiceCard name="AWS Elastic Beanstalk" description="PaaS service for deploying and scaling web applications (Java, .NET, PHP, Node.js, Python, Ruby, Go, Docker). You upload code, AWS handles deployment, capacity provisioning, load balancing, and auto-scaling." icon={Layers} />
            <ServiceCard name="Amazon Lightsail" description="The easiest way to get started with AWS for developers who need to build websites or web applications. Includes a virtual machine, SSD-based storage, data transfer, DNS management, and a static IP for a low, predictable price." icon={Server} />
            <ServiceCard name="AWS Batch" description="Enables developers, scientists, and engineers to easily and efficiently run hundreds of thousands of batch computing jobs on AWS." icon={Activity} />
          </ServiceGrid>

          <Heading level={3}>Containers</Heading>
          <ServiceGrid>
            <ServiceCard name="Amazon ECS" description="Elastic Container Service. Highly scalable, high-performance container orchestration service that supports Docker containers." icon={Box} />
            <ServiceCard name="Amazon EKS" description="Elastic Kubernetes Service. Managed service that makes it easy for you to run Kubernetes on AWS without needing to install and operate your own Kubernetes control plane." icon={Box} />
            <ServiceCard name="AWS Fargate" description="Serverless compute engine for containers that works with both ECS and EKS. Eliminates the need to provision and manage servers for your containers." icon={Cloud} />
          </ServiceGrid>
        </>
      )
    },
    {
      id: '3-3-storage',
      title: '3.3 Storage Services',
      content: (
        <>
          <Heading level={3}>Object, Block, and File Storage</Heading>
          <ServiceGrid>
            <ServiceCard name="Amazon S3" description="Simple Storage Service. Object storage built to store and retrieve any amount of data from anywhere. Used for backups, static website hosting, media, and data lakes." icon={HardDrive} />
            <ServiceCard name="Amazon EBS" description="Elastic Block Store. Persistent block storage volumes for use with EC2 instances. Think of it as a virtual hard drive attached to your virtual server. Tied to a single AZ." icon={HardDrive} />
            <ServiceCard name="Amazon EFS" description="Elastic File System. Scalable, elastic, cloud-native NFS file system for Linux OS. Can be attached to multiple EC2 instances simultaneously across multiple AZs." icon={HardDrive} />
            <ServiceCard name="Amazon FSx" description="Fully managed third-party file systems. FSx for Windows File Server (for Windows workloads) and FSx for Lustre (for high-performance computing)." icon={HardDrive} />
            <ServiceCard name="AWS Storage Gateway" description="Hybrid cloud storage service that gives you on-premises access to virtually unlimited cloud storage." icon={Globe} />
            <ServiceCard name="AWS Snow Family" description="Physical devices used to migrate petabyte-scale data into and out of AWS physically (Snowcone, Snowball Edge, Snowmobile) to bypass internet bandwidth limits." icon={HardDrive} />
          </ServiceGrid>

          <Heading level={3}>Amazon S3 Storage Classes</Heading>
          <List items={[
            <><strong>S3 Standard:</strong> General purpose, frequently accessed data.</>,
            <><strong>S3 Standard-IA (Infrequent Access):</strong> For data accessed less frequently, but requires rapid access when needed. Lower storage cost, higher retrieval cost.</>,
            <><strong>S3 One Zone-IA:</strong> Same as IA, but data is stored in a single AZ. Costs 20% less than Standard-IA. Good for reproducible data.</>,
            <><strong>S3 Intelligent-Tiering:</strong> Automatically moves data to the most cost-effective access tier based on access frequency. No retrieval fees.</>,
            <><strong>S3 Glacier Instant Retrieval:</strong> Archive storage with millisecond retrieval for rarely accessed data.</>,
            <><strong>S3 Glacier Flexible Retrieval:</strong> Archive storage with retrieval times from minutes to hours.</>,
            <><strong>S3 Glacier Deep Archive:</strong> Lowest cost storage class for long-term retention. Retrieval time of 12 hours.</>,
          ]} />
        </>
      )
    },
    {
      id: '3-4-database',
      title: '3.4 Database Services',
      content: (
        <>
          <ServiceGrid>
            <ServiceCard name="Amazon RDS" description="Relational Database Service. Managed service for SQL databases (MySQL, PostgreSQL, Oracle, SQL Server, MariaDB). AWS manages backups, patching, and scaling." icon={Database} />
            <ServiceCard name="Amazon Aurora" description="MySQL and PostgreSQL-compatible relational database built for the cloud. Up to 5x faster than standard MySQL and 3x faster than standard PostgreSQL at 1/10th the cost." icon={Database} />
            <ServiceCard name="Amazon DynamoDB" description="Fully managed NoSQL key-value and document database that delivers single-digit millisecond performance at any scale. Serverless." icon={Database} />
            <ServiceCard name="Amazon Redshift" description="Fast, simple, cost-effective data warehousing service. Used for complex SQL analytics and reporting on petabytes of data." icon={Database} />
            <ServiceCard name="Amazon ElastiCache" description="In-memory data store and cache service (Redis or Memcached). Used to improve application performance by retrieving data from fast, managed, in-memory caches instead of disk-based databases." icon={Database} />
            <ServiceCard name="Amazon DocumentDB" description="Fast, scalable, highly available, and fully managed document database service that supports MongoDB workloads." icon={Database} />
            <ServiceCard name="Amazon Neptune" description="Fast, reliable, fully managed graph database service (e.g., for social networks, recommendation engines)." icon={Database} />
          </ServiceGrid>
        </>
      )
    },
    {
      id: '3-5-networking',
      title: '3.5 Networking and Content Delivery',
      content: (
        <>
          <Heading level={3}>VPC and Core Networking</Heading>
          <List items={[
            <><strong>Amazon VPC (Virtual Private Cloud):</strong> Provision a logically isolated section of the AWS Cloud where you can launch resources in a virtual network you define.</>,
            <><strong>Subnets:</strong> Divide your VPC into smaller networks. Public subnets have access to the internet; Private subnets do not.</>,
            <><strong>Internet Gateway (IGW):</strong> Allows resources in a public subnet to connect to the internet.</>,
            <><strong>NAT Gateway:</strong> Allows resources in a private subnet to access the internet (e.g., for software updates) while preventing the internet from initiating connections to those instances.</>,
          ]} />

          <Heading level={3}>Security Groups vs. NACLs</Heading>
          <Table 
            headers={['Feature', 'Security Groups', 'Network ACLs (NACLs)']}
            rows={[
              ['Level of Operation', 'Instance level (EC2)', 'Subnet level'],
              ['Statefulness', 'Stateful (Return traffic is automatically allowed)', 'Stateless (Return traffic must be explicitly allowed)'],
              ['Rules', 'Supports ALLOW rules only', 'Supports ALLOW and DENY rules'],
              ['Evaluation', 'All rules evaluated before deciding to allow traffic', 'Rules evaluated in number order (lowest to highest)'],
            ]}
          />

          <Heading level={3}>Global Networking</Heading>
          <ServiceGrid>
            <ServiceCard name="Amazon Route 53" description="Highly available and scalable cloud Domain Name System (DNS) web service. Routes users to internet applications." icon={Globe} />
            <ServiceCard name="Amazon CloudFront" description="Fast content delivery network (CDN) service that securely delivers data, videos, applications, and APIs to customers globally with low latency by caching at Edge Locations." icon={Globe} />
            <ServiceCard name="AWS Direct Connect" description="Establishes a dedicated, private physical network connection from your premises to AWS. Bypasses the public internet." icon={Network} />
            <ServiceCard name="AWS Transit Gateway" description="Connects VPCs and on-premises networks through a central hub. Simplifies network topology." icon={Network} />
            <ServiceCard name="AWS Global Accelerator" description="Improves the availability and performance of your applications with local or global users by routing traffic through the AWS global network infrastructure." icon={Zap} />
          </ServiceGrid>
        </>
      )
    },
    {
      id: '3-6-management',
      title: '3.6 Management and Governance',
      content: (
        <>
          <ServiceGrid>
            <ServiceCard name="Amazon CloudWatch" description="Monitoring and observability service. Collects metrics, logs, and events. Used to set Alarms (e.g., CPU > 80%) and trigger Auto Scaling." icon={Activity} />
            <ServiceCard name="AWS CloudTrail" description="Tracks user activity and API usage. Records 'Who did what, when, and from where'. Essential for auditing and compliance." icon={FileText} />
            <ServiceCard name="AWS Config" description="Assesses, audits, and evaluates the configurations of your AWS resources. Tracks configuration changes over time." icon={Settings} />
            <ServiceCard name="AWS Systems Manager" description="Gives you visibility and control of your infrastructure on AWS. Automates operational tasks across your AWS resources (e.g., patching fleets of EC2 instances)." icon={Server} />
            <ServiceCard name="AWS Trusted Advisor" description="Online tool that provides real-time guidance to help you provision your resources following AWS best practices (Cost Optimization, Performance, Security, Fault Tolerance, Service Limits)." icon={CheckCircle} />
            <ServiceCard name="AWS Control Tower" description="Provides the easiest way to set up and govern a secure, multi-account AWS environment based on best practices." icon={Shield} />
          </ServiceGrid>
        </>
      )
    },
    {
      id: '3-7-integration',
      title: '3.7 Application Integration',
      content: (
        <>
          <Paragraph>These services help decouple application components, making them more resilient and scalable.</Paragraph>
          <ServiceGrid>
            <ServiceCard name="Amazon SQS" description="Simple Queue Service. Fully managed message queuing service that enables you to decouple and scale microservices. Messages are pulled by receivers." icon={Layers} />
            <ServiceCard name="Amazon SNS" description="Simple Notification Service. Fully managed pub/sub messaging service. Messages are pushed to subscribers (Email, SMS, Lambda, SQS)." icon={MessageSquare} />
            <ServiceCard name="AWS Step Functions" description="Serverless function orchestrator that makes it easy to sequence AWS Lambda functions and multiple AWS services into business-critical applications." icon={Activity} />
            <ServiceCard name="Amazon EventBridge" description="Serverless event bus that makes it easier to build event-driven applications at scale using events generated from your applications, integrated SaaS applications, and AWS services." icon={Zap} />
          </ServiceGrid>
        </>
      )
    },
    {
      id: '3-8-analytics-ml',
      title: '3.8 Analytics and Machine Learning',
      content: (
        <>
          <Heading level={3}>Analytics</Heading>
          <ServiceGrid>
            <ServiceCard name="Amazon Athena" description="Interactive query service that makes it easy to analyze data directly in Amazon S3 using standard SQL. Serverless." icon={Database} />
            <ServiceCard name="Amazon Kinesis" description="Makes it easy to collect, process, and analyze real-time, streaming data so you can get timely insights and react quickly to new information." icon={Activity} />
            <ServiceCard name="Amazon EMR" description="Elastic MapReduce. Industry-leading cloud big data platform for processing vast amounts of data using open source tools such as Apache Spark, Apache Hive, and Presto." icon={Server} />
            <ServiceCard name="Amazon QuickSight" description="Scalable, serverless, embeddable, machine learning-powered business intelligence (BI) service built for the cloud." icon={Activity} />
          </ServiceGrid>

          <Heading level={3}>Machine Learning (AI/ML)</Heading>
          <ServiceGrid>
            <ServiceCard name="Amazon SageMaker" description="Fully managed service that provides every developer and data scientist with the ability to build, train, and deploy machine learning (ML) models quickly." icon={BrainCircuit} />
            <ServiceCard name="Amazon Rekognition" description="Makes it easy to add image and video analysis to your applications using proven, highly scalable, deep learning technology." icon={Eye} />
            <ServiceCard name="Amazon Lex" description="Service for building conversational interfaces into any application using voice and text (the technology behind Alexa)." icon={MessageSquare} />
            <ServiceCard name="Amazon Polly" description="Service that turns text into lifelike speech, allowing you to create applications that talk." icon={MessageSquare} />
            <ServiceCard name="Amazon Comprehend" description="Natural-language processing (NLP) service that uses machine learning to uncover valuable insights and connections in text." icon={FileText} />
          </ServiceGrid>
        </>
      )
    }
  ]
};
