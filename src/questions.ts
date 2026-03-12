import { questionBankPart2 } from './questions_part2';
import { questionBankPart3 } from './questions_part3';

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  domain: string;
}

const initialQuestionBank: Question[] = [
  {
    id: 1,
    text: "Which AWS service provides on-demand, scalable computing capacity in the cloud?",
    options: ["Amazon S3", "Amazon EC2", "Amazon RDS", "Amazon DynamoDB"],
    correctAnswer: 1,
    explanation: "Amazon Elastic Compute Cloud (Amazon EC2) provides scalable computing capacity in the Amazon Web Services (AWS) Cloud.",
    domain: "Technology"
  },
  {
    id: 2,
    text: "Which of the following is a fully managed NoSQL database service provided by AWS?",
    options: ["Amazon RDS", "Amazon Aurora", "Amazon DynamoDB", "Amazon Redshift"],
    correctAnswer: 2,
    explanation: "Amazon DynamoDB is a key-value and document database that delivers single-digit millisecond performance at any scale. It is a fully managed, multi-region, multi-active, durable database.",
    domain: "Technology"
  },
  {
    id: 3,
    text: "Under the AWS Shared Responsibility Model, which of the following is a customer responsibility?",
    options: ["Physical security of data centers", "Patching the hypervisor", "Configuring security groups", "Maintaining network infrastructure"],
    correctAnswer: 2,
    explanation: "Customers are responsible for 'Security IN the Cloud', which includes configuring firewalls (security groups), managing IAM users, and encrypting data.",
    domain: "Security"
  },
  {
    id: 4,
    text: "Which pricing model allows you to bid on spare Amazon EC2 computing capacity?",
    options: ["On-Demand Instances", "Reserved Instances", "Spot Instances", "Dedicated Hosts"],
    correctAnswer: 2,
    explanation: "Spot Instances allow you to request spare Amazon EC2 computing capacity for up to 90% off the On-Demand price.",
    domain: "Billing"
  },
  {
    id: 5,
    text: "What is the primary benefit of deploying an application across multiple Availability Zones?",
    options: ["Lower latency for global users", "High availability and fault tolerance", "Reduced cost", "Compliance with local data sovereignty laws"],
    correctAnswer: 1,
    explanation: "Deploying across multiple Availability Zones ensures that if one zone fails, the application remains available in another, providing high availability and fault tolerance.",
    domain: "Cloud Concepts"
  },
  {
    id: 6,
    text: "Which AWS service is used to track user activity and API usage across your AWS infrastructure?",
    options: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "AWS Trusted Advisor"],
    correctAnswer: 0,
    explanation: "AWS CloudTrail enables governance, compliance, operational auditing, and risk auditing of your AWS account by logging API calls.",
    domain: "Security"
  },
  {
    id: 7,
    text: "Which service provides a fast, highly secure, and programmable content delivery network (CDN)?",
    options: ["Amazon Route 53", "Amazon CloudFront", "AWS Direct Connect", "Elastic Load Balancing"],
    correctAnswer: 1,
    explanation: "Amazon CloudFront is a fast content delivery network (CDN) service that securely delivers data, videos, applications, and APIs to customers globally.",
    domain: "Technology"
  },
  {
    id: 8,
    text: "What AWS service can automatically scale your Amazon EC2 instances based on demand?",
    options: ["AWS Elastic Beanstalk", "Amazon EC2 Auto Scaling", "Elastic Load Balancing", "AWS CloudFormation"],
    correctAnswer: 1,
    explanation: "Amazon EC2 Auto Scaling helps you maintain application availability and allows you to automatically add or remove EC2 instances according to conditions you define.",
    domain: "Technology"
  },
  {
    id: 9,
    text: "Which AWS support plan provides access to a designated Technical Account Manager (TAM)?",
    options: ["Basic", "Developer", "Business", "Enterprise"],
    correctAnswer: 3,
    explanation: "The Enterprise Support plan provides access to a designated Technical Account Manager (TAM) who provides proactive guidance.",
    domain: "Billing"
  },
  {
    id: 10,
    text: "Which AWS service helps you estimate the cost of your architecture before you build it?",
    options: ["AWS Cost Explorer", "AWS Budgets", "AWS Pricing Calculator", "AWS Billing Dashboard"],
    correctAnswer: 2,
    explanation: "AWS Pricing Calculator lets you explore AWS services and create an estimate for the cost of your use cases on AWS.",
    domain: "Billing"
  },
  {
    id: 11,
    text: "What is the purpose of Amazon Route 53?",
    options: ["Content Delivery Network", "Domain Name System (DNS) web service", "Load balancing", "Virtual Private Network (VPN)"],
    correctAnswer: 1,
    explanation: "Amazon Route 53 is a highly available and scalable cloud Domain Name System (DNS) web service.",
    domain: "Technology"
  },
  {
    id: 12,
    text: "Which AWS service is designed to help you protect your web applications from common web exploits like SQL injection?",
    options: ["AWS Shield", "AWS WAF", "Amazon Inspector", "Amazon GuardDuty"],
    correctAnswer: 1,
    explanation: "AWS WAF is a web application firewall that helps protect your web applications or APIs against common web exploits and bots.",
    domain: "Security"
  },
  {
    id: 13,
    text: "Which of the following is a serverless compute service in AWS?",
    options: ["Amazon EC2", "AWS Lambda", "Amazon ECS", "Amazon EMR"],
    correctAnswer: 1,
    explanation: "AWS Lambda is a serverless, event-driven compute service that lets you run code for virtually any type of application or backend service without provisioning or managing servers.",
    domain: "Technology"
  },
  {
    id: 14,
    text: "What does the 'Principle of Least Privilege' mean in AWS IAM?",
    options: ["Giving users access to all services by default", "Granting only the permissions required to perform a specific task", "Using the root account for daily tasks", "Restricting access to only one Availability Zone"],
    correctAnswer: 1,
    explanation: "The Principle of Least Privilege means granting users only the permissions they need to complete their required tasks, and no more.",
    domain: "Security"
  },
  {
    id: 15,
    text: "Which AWS service provides a managed data warehouse solution?",
    options: ["Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon Athena"],
    correctAnswer: 2,
    explanation: "Amazon Redshift is a fast, scalable data warehouse that makes it simple and cost-effective to analyze all your data across your data warehouse and data lake.",
    domain: "Technology"
  },
  {
    id: 16,
    text: "What is the main benefit of decoupling your application components in AWS?",
    options: ["Reduces the cost of the application", "Ensures that if one component fails, the others continue to function", "Increases the speed of the application", "Allows the application to run on a single server"],
    correctAnswer: 1,
    explanation: "Decoupling components (e.g., using SQS) ensures that failures are isolated. If one component fails, it doesn't bring down the entire system.",
    domain: "Cloud Concepts"
  },
  {
    id: 17,
    text: "Which service allows you to run Docker containers on AWS without managing the underlying EC2 instances?",
    options: ["Amazon ECS", "AWS Fargate", "Amazon EKS", "AWS Elastic Beanstalk"],
    correctAnswer: 1,
    explanation: "AWS Fargate is a serverless compute engine for containers that works with both Amazon ECS and Amazon EKS, eliminating the need to manage servers.",
    domain: "Technology"
  },
  {
    id: 18,
    text: "Which AWS service can be used to securely store and manage encryption keys?",
    options: ["AWS Secrets Manager", "AWS KMS (Key Management Service)", "AWS Certificate Manager", "AWS IAM"],
    correctAnswer: 1,
    explanation: "AWS Key Management Service (KMS) makes it easy for you to create and manage cryptographic keys and control their use across a wide range of AWS services.",
    domain: "Security"
  },
  {
    id: 19,
    text: "What is the primary function of Amazon S3?",
    options: ["Block storage for EC2", "Object storage for any amount of data", "Relational database", "In-memory caching"],
    correctAnswer: 1,
    explanation: "Amazon Simple Storage Service (Amazon S3) is an object storage service that offers industry-leading scalability, data availability, security, and performance.",
    domain: "Technology"
  },
  {
    id: 20,
    text: "Which of the following describes the AWS 'Pay-as-you-go' pricing model?",
    options: ["Paying a fixed monthly fee regardless of usage", "Paying only for the individual services you need, for as long as you use them", "Paying upfront for a 3-year term to get a discount", "Paying based on the number of users accessing your application"],
    correctAnswer: 1,
    explanation: "AWS offers a pay-as-you-go approach for pricing for the vast majority of its cloud services. With AWS you pay only for the individual services you need, for as long as you use them.",
    domain: "Billing"
  },
  {
    id: 21,
    text: "Which service provides continuous monitoring of your AWS resources and applications?",
    options: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "AWS Trusted Advisor"],
    correctAnswer: 1,
    explanation: "Amazon CloudWatch is a monitoring and observability service built for DevOps engineers, developers, site reliability engineers (SREs), and IT managers.",
    domain: "Technology"
  },
  {
    id: 22,
    text: "Which AWS service is used to decouple applications by providing a fully managed message queuing service?",
    options: ["Amazon SNS", "Amazon SQS", "Amazon Kinesis", "AWS Step Functions"],
    correctAnswer: 1,
    explanation: "Amazon Simple Queue Service (SQS) is a fully managed message queuing service that enables you to decouple and scale microservices, distributed systems, and serverless applications.",
    domain: "Technology"
  },
  {
    id: 23,
    text: "What is the purpose of an AWS Region?",
    options: ["A single data center", "A collection of Edge Locations", "A physical location in the world with multiple Availability Zones", "A virtual network dedicated to your AWS account"],
    correctAnswer: 2,
    explanation: "An AWS Region is a physical location in the world where AWS has multiple Availability Zones. Regions are isolated from one another.",
    domain: "Cloud Concepts"
  },
  {
    id: 24,
    text: "Which AWS service helps you assess, audit, and evaluate the configurations of your AWS resources?",
    options: ["AWS CloudTrail", "AWS Config", "Amazon Inspector", "AWS Trusted Advisor"],
    correctAnswer: 1,
    explanation: "AWS Config is a service that enables you to assess, audit, and evaluate the configurations of your AWS resources.",
    domain: "Security"
  },
  {
    id: 25,
    text: "Which of the following is an example of Platform as a Service (PaaS) in AWS?",
    options: ["Amazon EC2", "AWS Elastic Beanstalk", "Amazon S3", "Amazon VPC"],
    correctAnswer: 1,
    explanation: "AWS Elastic Beanstalk is an easy-to-use PaaS for deploying and scaling web applications and services. You just upload your code and Elastic Beanstalk automatically handles the deployment.",
    domain: "Cloud Concepts"
  },
  {
    id: 26,
    text: "What is the primary benefit of using AWS Organizations?",
    options: ["Automated application deployment", "Consolidated billing across multiple AWS accounts", "Monitoring EC2 performance", "Managing DNS records"],
    correctAnswer: 1,
    explanation: "AWS Organizations helps you centrally manage and govern your environment as you grow and scale your AWS resources, including providing consolidated billing.",
    domain: "Billing"
  },
  {
    id: 27,
    text: "Which AWS service provides intelligent threat detection and continuous monitoring to protect your AWS accounts and workloads?",
    options: ["Amazon Macie", "Amazon GuardDuty", "AWS Shield", "AWS WAF"],
    correctAnswer: 1,
    explanation: "Amazon GuardDuty is a threat detection service that continuously monitors for malicious activity and unauthorized behavior to protect your AWS accounts and workloads.",
    domain: "Security"
  },
  {
    id: 28,
    text: "What is the main purpose of Amazon EBS (Elastic Block Store)?",
    options: ["Object storage for backups", "Block-level storage volumes for use with EC2 instances", "File storage for multiple EC2 instances", "In-memory caching"],
    correctAnswer: 1,
    explanation: "Amazon Elastic Block Store (EBS) provides persistent block storage volumes for use with Amazon EC2 instances in the AWS Cloud.",
    domain: "Technology"
  },
  {
    id: 29,
    text: "Which AWS service allows you to run SQL queries directly on data stored in Amazon S3?",
    options: ["Amazon RDS", "Amazon Redshift", "Amazon Athena", "Amazon DynamoDB"],
    correctAnswer: 2,
    explanation: "Amazon Athena is an interactive query service that makes it easy to analyze data in Amazon S3 using standard SQL.",
    domain: "Technology"
  },
  {
    id: 30,
    text: "Which of the following is a benefit of cloud computing economies of scale?",
    options: ["Increased capital expenditure", "Lower variable costs", "Slower deployment times", "Need for more on-premises staff"],
    correctAnswer: 1,
    explanation: "Because usage from hundreds of thousands of customers is aggregated in the cloud, providers such as AWS can achieve higher economies of scale, which translates into lower pay-as-you-go prices (lower variable costs).",
    domain: "Cloud Concepts"
  },
  {
    id: 31,
    text: "Which AWS service is used to securely connect an on-premises network to an AWS VPC over a private connection?",
    options: ["AWS VPN", "AWS Direct Connect", "Amazon Route 53", "AWS Transit Gateway"],
    correctAnswer: 1,
    explanation: "AWS Direct Connect is a cloud service solution that makes it easy to establish a dedicated, private network connection from your premises to AWS.",
    domain: "Technology"
  },
  {
    id: 32,
    text: "What is the function of an Amazon VPC (Virtual Private Cloud)?",
    options: ["To provide a global CDN", "To provision a logically isolated section of the AWS Cloud", "To manage IAM users", "To automatically scale EC2 instances"],
    correctAnswer: 1,
    explanation: "Amazon VPC lets you provision a logically isolated section of the AWS Cloud where you can launch AWS resources in a virtual network that you define.",
    domain: "Technology"
  },
  {
    id: 33,
    text: "Which AWS service provides a fully managed pub/sub messaging service?",
    options: ["Amazon SQS", "Amazon SNS", "Amazon SES", "Amazon MQ"],
    correctAnswer: 1,
    explanation: "Amazon Simple Notification Service (Amazon SNS) is a fully managed messaging service for both application-to-application (A2A) and application-to-person (A2P) communication.",
    domain: "Technology"
  },
  {
    id: 34,
    text: "Which pillar of the AWS Well-Architected Framework focuses on using computing resources efficiently to meet system requirements?",
    options: ["Operational Excellence", "Security", "Reliability", "Performance Efficiency"],
    correctAnswer: 3,
    explanation: "The Performance Efficiency pillar focuses on the efficient use of computing resources to meet requirements and how to maintain efficiency as demand changes and technologies evolve.",
    domain: "Cloud Concepts"
  },
  {
    id: 35,
    text: "Which AWS service helps you discover and protect sensitive data, such as personally identifiable information (PII), in AWS?",
    options: ["Amazon GuardDuty", "Amazon Macie", "AWS Secrets Manager", "AWS Shield"],
    correctAnswer: 1,
    explanation: "Amazon Macie is a fully managed data security and data privacy service that uses machine learning and pattern matching to discover and protect your sensitive data in AWS.",
    domain: "Security"
  },
  {
    id: 36,
    text: "What is the primary use case for AWS Snowball?",
    options: ["Real-time data streaming", "Migrating petabyte-scale data into and out of AWS physically", "Hosting static websites", "Running serverless functions"],
    correctAnswer: 1,
    explanation: "AWS Snowball is a petabyte-scale data transport solution that uses devices designed to be secure to transfer large amounts of data into and out of the AWS Cloud.",
    domain: "Technology"
  },
  {
    id: 37,
    text: "Which AWS service provides automated security assessments to help improve the security and compliance of applications deployed on AWS?",
    options: ["AWS Trusted Advisor", "Amazon Inspector", "AWS Config", "AWS CloudTrail"],
    correctAnswer: 1,
    explanation: "Amazon Inspector is an automated security assessment service that helps improve the security and compliance of applications deployed on AWS.",
    domain: "Security"
  },
  {
    id: 38,
    text: "Which pricing model is best for an EC2 workload that runs continuously for 3 years?",
    options: ["On-Demand Instances", "Spot Instances", "Reserved Instances", "Dedicated Hosts"],
    correctAnswer: 2,
    explanation: "Reserved Instances provide a significant discount (up to 75%) compared to On-Demand pricing and are ideal for steady-state, predictable usage over a 1 or 3-year term.",
    domain: "Billing"
  },
  {
    id: 39,
    text: "What is the purpose of AWS Trusted Advisor?",
    options: ["To provide technical support via phone", "To automatically provision infrastructure", "To provide real-time guidance to help you provision your resources following AWS best practices", "To manage billing and invoices"],
    correctAnswer: 2,
    explanation: "AWS Trusted Advisor is an online tool that provides you real-time guidance to help you provision your resources following AWS best practices (Cost Optimization, Performance, Security, Fault Tolerance, Service Limits).",
    domain: "Cloud Concepts"
  },
  {
    id: 40,
    text: "Which AWS service allows you to manage multiple AWS accounts centrally?",
    options: ["AWS IAM", "AWS Organizations", "AWS Control Tower", "AWS Systems Manager"],
    correctAnswer: 1,
    explanation: "AWS Organizations helps you centrally manage and govern your environment as you grow and scale your AWS resources.",
    domain: "Security"
  },
  {
    id: 41,
    text: "What is the primary benefit of using Amazon CloudFront?",
    options: ["Database management", "Reduced latency for end users", "Automated backups", "Serverless computing"],
    correctAnswer: 1,
    explanation: "Amazon CloudFront caches content at Edge Locations around the world, reducing latency by serving requests from the location closest to the user.",
    domain: "Technology"
  },
  {
    id: 42,
    text: "Which AWS service is used to host a static website?",
    options: ["Amazon EC2", "Amazon S3", "AWS Lambda", "Amazon RDS"],
    correctAnswer: 1,
    explanation: "Amazon S3 can be used to host static websites without needing to provision or manage any web servers.",
    domain: "Technology"
  },
  {
    id: 43,
    text: "Under the Shared Responsibility Model, who is responsible for patching the guest operating system on an EC2 instance?",
    options: ["AWS", "The Customer", "Both AWS and the Customer", "Neither"],
    correctAnswer: 1,
    explanation: "The customer is responsible for managing the guest operating system (including updates and security patches) on EC2 instances.",
    domain: "Security"
  },
  {
    id: 44,
    text: "Which service provides a graphical user interface to manage AWS resources?",
    options: ["AWS CLI", "AWS SDK", "AWS Management Console", "AWS CloudFormation"],
    correctAnswer: 2,
    explanation: "The AWS Management Console is a web-based user interface for accessing and managing AWS services.",
    domain: "Cloud Concepts"
  },
  {
    id: 45,
    text: "What is the purpose of an IAM Role?",
    options: ["To group users together", "To define a set of permissions for making AWS service requests that can be assumed by an entity", "To provide long-term access keys", "To encrypt data at rest"],
    correctAnswer: 1,
    explanation: "An IAM role is an IAM identity that you can create in your account that has specific permissions. It is intended to be assumable by anyone who needs it (like an EC2 instance or a Lambda function).",
    domain: "Security"
  },
  {
    id: 46,
    text: "Which AWS service is used to automate infrastructure provisioning using code (Infrastructure as Code)?",
    options: ["AWS Elastic Beanstalk", "AWS OpsWorks", "AWS CloudFormation", "AWS CodeDeploy"],
    correctAnswer: 2,
    explanation: "AWS CloudFormation gives you an easy way to model a collection of related AWS and third-party resources, provision them quickly and consistently, and manage them throughout their lifecycles, by treating infrastructure as code.",
    domain: "Technology"
  },
  {
    id: 47,
    text: "Which database service is best suited for storing JSON documents?",
    options: ["Amazon RDS", "Amazon Redshift", "Amazon DynamoDB", "Amazon ElastiCache"],
    correctAnswer: 2,
    explanation: "Amazon DynamoDB is a fully managed NoSQL database service that supports key-value and document data structures, making it ideal for storing JSON documents.",
    domain: "Technology"
  },
  {
    id: 48,
    text: "What is the primary function of AWS Shield?",
    options: ["Web Application Firewall", "DDoS protection", "Data encryption", "Identity management"],
    correctAnswer: 1,
    explanation: "AWS Shield is a managed Distributed Denial of Service (DDoS) protection service that safeguards applications running on AWS.",
    domain: "Security"
  },
  {
    id: 49,
    text: "Which AWS service allows you to send emails securely and at scale?",
    options: ["Amazon SNS", "Amazon SQS", "Amazon SES", "Amazon Connect"],
    correctAnswer: 2,
    explanation: "Amazon Simple Email Service (SES) is a cost-effective, flexible, and scalable email service that enables developers to send mail from within any application.",
    domain: "Technology"
  },
  {
    id: 50,
    text: "Which of the following describes the concept of 'Elasticity' in cloud computing?",
    options: ["The ability to acquire resources as you need them and release resources when you no longer need them", "The ability to keep the system running even if a component fails", "The ability to deploy globally in minutes", "The ability to secure data at rest"],
    correctAnswer: 0,
    explanation: "Elasticity is the ability to scale computing resources up or down easily, acquiring them when needed and releasing them when not, automatically.",
    domain: "Cloud Concepts"
  },
  {
    id: 51,
    text: "Which AWS service provides a central place to manage your security alerts and security posture across your AWS accounts?",
    options: ["Amazon GuardDuty", "AWS Security Hub", "Amazon Inspector", "AWS Artifact"],
    correctAnswer: 1,
    explanation: "AWS Security Hub gives you a comprehensive view of your security alerts and security posture across your AWS accounts by aggregating findings from other services.",
    domain: "Security"
  },
  {
    id: 52,
    text: "What is the primary benefit of using Amazon ElastiCache?",
    options: ["To store large video files", "To improve application performance by retrieving data from fast, managed, in-memory caches", "To run complex SQL queries", "To host static websites"],
    correctAnswer: 1,
    explanation: "Amazon ElastiCache is an in-memory data store and cache service (Redis or Memcached) used to significantly improve application performance.",
    domain: "Technology"
  },
  {
    id: 53,
    text: "Which AWS service allows you to easily rotate, manage, and retrieve database credentials and API keys?",
    options: ["AWS KMS", "AWS IAM", "AWS Secrets Manager", "AWS Systems Manager"],
    correctAnswer: 2,
    explanation: "AWS Secrets Manager helps you protect secrets needed to access your applications, services, and IT resources, and enables easy rotation.",
    domain: "Security"
  },
  {
    id: 54,
    text: "What does the 'TCO' in cloud economics stand for?",
    options: ["Total Cost of Ownership", "Total Cloud Operations", "Technical Cost Optimization", "Target Cloud Objective"],
    correctAnswer: 0,
    explanation: "TCO stands for Total Cost of Ownership, a financial estimate intended to help buyers determine the direct and indirect costs of a product or system.",
    domain: "Billing"
  },
  {
    id: 55,
    text: "Which AWS service is specifically designed to help you migrate databases to AWS easily and securely?",
    options: ["AWS Snowball", "AWS Database Migration Service (DMS)", "AWS DataSync", "Amazon RDS"],
    correctAnswer: 1,
    explanation: "AWS Database Migration Service (DMS) helps you migrate databases to AWS quickly and securely while the source database remains fully operational.",
    domain: "Technology"
  },
  {
    id: 56,
    text: "Which perspective of the AWS Cloud Adoption Framework (CAF) focuses on ensuring that IT aligns with business needs?",
    options: ["People Perspective", "Governance Perspective", "Business Perspective", "Platform Perspective"],
    correctAnswer: 2,
    explanation: "The Business Perspective of the AWS CAF ensures that IT aligns with business needs and that IT investments link to key business results.",
    domain: "Cloud Concepts"
  },
  {
    id: 57,
    text: "Which AWS service provides on-demand access to AWS' security and compliance reports and select online agreements?",
    options: ["AWS Artifact", "AWS Trusted Advisor", "AWS Security Hub", "AWS Config"],
    correctAnswer: 0,
    explanation: "AWS Artifact is your go-to, central resource for compliance-related information, providing on-demand access to AWS' security and compliance reports.",
    domain: "Security"
  },
  {
    id: 58,
    text: "Which of the following is a characteristic of Amazon S3?",
    options: ["It is a block storage service", "It is an object storage service", "It is a relational database", "It is used for in-memory caching"],
    correctAnswer: 1,
    explanation: "Amazon S3 is an object storage service built to store and retrieve any amount of data from anywhere.",
    domain: "Technology"
  },
  {
    id: 59,
    text: "Which AWS service can be used to set custom budgets that alert you when your costs or usage exceed your budgeted amount?",
    options: ["AWS Cost Explorer", "AWS Budgets", "AWS Pricing Calculator", "AWS Billing Dashboard"],
    correctAnswer: 1,
    explanation: "AWS Budgets gives you the ability to set custom budgets that alert you when your costs or usage exceed (or are forecasted to exceed) your budgeted amount.",
    domain: "Billing"
  },
  {
    id: 60,
    text: "What is the purpose of an Internet Gateway (IGW) in an Amazon VPC?",
    options: ["To connect two VPCs together", "To allow resources in a public subnet to connect to the internet", "To block malicious traffic", "To cache content at edge locations"],
    correctAnswer: 1,
    explanation: "An Internet Gateway (IGW) is a horizontally scaled, redundant, and highly available VPC component that allows communication between your VPC and the internet.",
    domain: "Technology"
  },
  {
    id: 61,
    text: "Which AWS service provides a serverless event bus that makes it easier to build event-driven applications?",
    options: ["Amazon SQS", "Amazon SNS", "Amazon EventBridge", "AWS Step Functions"],
    correctAnswer: 2,
    explanation: "Amazon EventBridge is a serverless event bus that makes it easier to build event-driven applications at scale using events generated from your applications.",
    domain: "Technology"
  },
  {
    id: 62,
    text: "Which pillar of the AWS Well-Architected Framework focuses on the ability to run systems to deliver business value at the lowest price point?",
    options: ["Operational Excellence", "Reliability", "Performance Efficiency", "Cost Optimization"],
    correctAnswer: 3,
    explanation: "The Cost Optimization pillar focuses on the ability to run systems to deliver business value at the lowest price point.",
    domain: "Cloud Concepts"
  },
  {
    id: 63,
    text: "Which AWS service is used to automate operational tasks across your AWS resources, such as patching fleets of EC2 instances?",
    options: ["AWS Config", "AWS Systems Manager", "AWS CloudTrail", "AWS OpsWorks"],
    correctAnswer: 1,
    explanation: "AWS Systems Manager gives you visibility and control of your infrastructure on AWS and automates operational tasks across your AWS resources.",
    domain: "Technology"
  },
  {
    id: 64,
    text: "What is the primary use case for Amazon Macie?",
    options: ["DDoS protection", "Discovering and protecting sensitive data like PII in Amazon S3", "Managing encryption keys", "Web application firewall"],
    correctAnswer: 1,
    explanation: "Amazon Macie is a fully managed data security and data privacy service that uses machine learning to discover and protect your sensitive data in AWS.",
    domain: "Security"
  },
  {
    id: 65,
    text: "Which AWS service provides a MySQL and PostgreSQL-compatible relational database built for the cloud?",
    options: ["Amazon RDS", "Amazon Aurora", "Amazon DynamoDB", "Amazon Redshift"],
    correctAnswer: 1,
    explanation: "Amazon Aurora is a MySQL and PostgreSQL-compatible relational database built for the cloud, offering high performance and availability.",
    domain: "Technology"
  },
  {
    id: 66,
    text: "Which of the following is a benefit of the AWS Cloud's 'Agility'?",
    options: ["Lower variable costs", "The ability to go global in minutes", "The ability to provision resources in minutes instead of weeks", "Consolidated billing"],
    correctAnswer: 2,
    explanation: "Agility in the cloud means that new IT resources are only a click away, reducing the time to make resources available to your developers from weeks to just minutes.",
    domain: "Cloud Concepts"
  },
  {
    id: 67,
    text: "Which AWS service allows you to view and analyze your costs and usage over time?",
    options: ["AWS Cost Explorer", "AWS Budgets", "AWS Pricing Calculator", "AWS Organizations"],
    correctAnswer: 0,
    explanation: "AWS Cost Explorer is a tool that enables you to view and analyze your costs and usage over time, up to the last 12 months.",
    domain: "Billing"
  },
  {
    id: 68,
    text: "What is the difference between Security Groups and Network ACLs (NACLs)?",
    options: ["Security Groups are stateless, NACLs are stateful", "Security Groups operate at the subnet level, NACLs operate at the instance level", "Security Groups are stateful, NACLs are stateless", "There is no difference"],
    correctAnswer: 2,
    explanation: "Security Groups are stateful (return traffic is automatically allowed), while NACLs are stateless (return traffic must be explicitly allowed).",
    domain: "Security"
  },
  {
    id: 69,
    text: "Which AWS service provides a fully managed graph database service?",
    options: ["Amazon DocumentDB", "Amazon Neptune", "Amazon DynamoDB", "Amazon RDS"],
    correctAnswer: 1,
    explanation: "Amazon Neptune is a fast, reliable, fully managed graph database service.",
    domain: "Technology"
  },
  {
    id: 70,
    text: "Which AWS Support plan provides access to a pool of Technical Account Managers (TAMs)?",
    options: ["Business", "Enterprise On-Ramp", "Enterprise", "Developer"],
    correctAnswer: 1,
    explanation: "The Enterprise On-Ramp support plan provides access to a pool of Technical Account Managers (TAMs), whereas the Enterprise plan provides a designated TAM.",
    domain: "Billing"
  },
  {
    id: 71,
    text: "Which AWS service is used to connect VPCs and on-premises networks through a central hub?",
    options: ["AWS Direct Connect", "Amazon Route 53", "AWS Transit Gateway", "VPC Peering"],
    correctAnswer: 2,
    explanation: "AWS Transit Gateway connects VPCs and on-premises networks through a central hub, simplifying network topology.",
    domain: "Technology"
  },
  {
    id: 72,
    text: "Which AWS service provides a cloud-based hardware security module (HSM) that enables you to easily generate and use your own encryption keys?",
    options: ["AWS KMS", "AWS CloudHSM", "AWS Secrets Manager", "AWS Certificate Manager"],
    correctAnswer: 1,
    explanation: "AWS CloudHSM is a cloud-based hardware security module (HSM) that enables you to easily generate and use your own encryption keys on the AWS Cloud.",
    domain: "Security"
  },
  {
    id: 73,
    text: "What is the primary function of Amazon EMR (Elastic MapReduce)?",
    options: ["To host static websites", "To process vast amounts of data using open source tools like Apache Spark and Hadoop", "To provide a managed message queue", "To deploy Docker containers"],
    correctAnswer: 1,
    explanation: "Amazon EMR is an industry-leading cloud big data platform for processing vast amounts of data using open source tools such as Apache Spark, Apache Hive, and Presto.",
    domain: "Technology"
  },
  {
    id: 74,
    text: "Which AWS service provides a scalable, serverless, embeddable, machine learning-powered business intelligence (BI) service?",
    options: ["Amazon Athena", "Amazon QuickSight", "Amazon SageMaker", "Amazon Redshift"],
    correctAnswer: 1,
    explanation: "Amazon QuickSight is a scalable, serverless, embeddable, machine learning-powered business intelligence (BI) service built for the cloud.",
    domain: "Technology"
  },
  {
    id: 75,
    text: "Under the Shared Responsibility Model, who is responsible for the physical security of the data centers?",
    options: ["The Customer", "AWS", "Both", "Third-party auditors"],
    correctAnswer: 1,
    explanation: "AWS is responsible for the physical security of the data centers, which is part of the 'Security OF the Cloud'.",
    domain: "Security"
  },
  {
    id: 76,
    text: "Which Amazon S3 storage class is designed for data that is accessed less frequently, but requires rapid access when needed?",
    options: ["S3 Standard", "S3 Intelligent-Tiering", "S3 Standard-IA (Infrequent Access)", "S3 Glacier Deep Archive"],
    correctAnswer: 2,
    explanation: "S3 Standard-IA is for data accessed less frequently, but requires rapid access when needed. It has a lower storage cost but higher retrieval cost than S3 Standard.",
    domain: "Technology"
  },
  {
    id: 77,
    text: "Which AWS service makes it easy to add image and video analysis to your applications?",
    options: ["Amazon Lex", "Amazon Polly", "Amazon Rekognition", "Amazon Comprehend"],
    correctAnswer: 2,
    explanation: "Amazon Rekognition makes it easy to add image and video analysis to your applications using deep learning technology.",
    domain: "Technology"
  },
  {
    id: 78,
    text: "Which AWS service provides a managed Kubernetes service?",
    options: ["Amazon ECS", "Amazon EKS", "AWS Fargate", "AWS Elastic Beanstalk"],
    correctAnswer: 1,
    explanation: "Amazon Elastic Kubernetes Service (Amazon EKS) is a managed service that makes it easy for you to run Kubernetes on AWS.",
    domain: "Technology"
  },
  {
    id: 79,
    text: "What is the purpose of a NAT Gateway in an Amazon VPC?",
    options: ["To connect two VPCs together", "To allow resources in a public subnet to connect to the internet", "To allow resources in a private subnet to access the internet while preventing inbound traffic", "To route traffic between different AWS Regions"],
    correctAnswer: 2,
    explanation: "A NAT Gateway allows resources in a private subnet to access the internet (e.g., for software updates) while preventing the internet from initiating connections to those instances.",
    domain: "Technology"
  },
  {
    id: 80,
    text: "Which AWS service provides the easiest way to set up and govern a secure, multi-account AWS environment based on best practices?",
    options: ["AWS Organizations", "AWS Control Tower", "AWS Config", "AWS Trusted Advisor"],
    correctAnswer: 1,
    explanation: "AWS Control Tower provides the easiest way to set up and govern a secure, multi-account AWS environment based on best practices.",
    domain: "Security"
  },
  {
    id: 81,
    text: "Which pricing model is best for an application that has flexible start and end times and can be interrupted?",
    options: ["On-Demand Instances", "Reserved Instances", "Spot Instances", "Dedicated Hosts"],
    correctAnswer: 2,
    explanation: "Spot Instances are ideal for applications that have flexible start and end times, as AWS can reclaim the instance with a 2-minute warning.",
    domain: "Billing"
  },
  {
    id: 82,
    text: "Which AWS service is a serverless function orchestrator that makes it easy to sequence AWS Lambda functions?",
    options: ["Amazon SQS", "Amazon SNS", "AWS Step Functions", "Amazon EventBridge"],
    correctAnswer: 2,
    explanation: "AWS Step Functions is a serverless function orchestrator that makes it easy to sequence AWS Lambda functions and multiple AWS services into business-critical applications.",
    domain: "Technology"
  },
  {
    id: 83,
    text: "Which perspective of the AWS Cloud Adoption Framework (CAF) focuses on training, culture, and organizational structure?",
    options: ["Business Perspective", "People Perspective", "Governance Perspective", "Operations Perspective"],
    correctAnswer: 1,
    explanation: "The People Perspective of the AWS CAF supports the development of an organization-wide change management strategy, focusing on training, culture, and organizational structure.",
    domain: "Cloud Concepts"
  },
  {
    id: 84,
    text: "Which AWS service provides a fully managed document database service that supports MongoDB workloads?",
    options: ["Amazon DynamoDB", "Amazon RDS", "Amazon DocumentDB", "Amazon Neptune"],
    correctAnswer: 2,
    explanation: "Amazon DocumentDB is a fast, scalable, highly available, and fully managed document database service that supports MongoDB workloads.",
    domain: "Technology"
  },
  {
    id: 85,
    text: "What is the primary benefit of using AWS Global Accelerator?",
    options: ["To cache content at edge locations", "To improve the availability and performance of your applications by routing traffic through the AWS global network", "To protect against DDoS attacks", "To manage DNS records"],
    correctAnswer: 1,
    explanation: "AWS Global Accelerator improves the availability and performance of your applications with local or global users by routing traffic through the AWS global network infrastructure.",
    domain: "Technology"
  },
  {
    id: 86,
    text: "Which AWS service turns text into lifelike speech?",
    options: ["Amazon Lex", "Amazon Polly", "Amazon Transcribe", "Amazon Comprehend"],
    correctAnswer: 1,
    explanation: "Amazon Polly is a service that turns text into lifelike speech, allowing you to create applications that talk.",
    domain: "Technology"
  },
  {
    id: 87,
    text: "Which AWS service provides a scalable, elastic, cloud-native NFS file system for Linux OS?",
    options: ["Amazon EBS", "Amazon S3", "Amazon EFS", "Amazon FSx"],
    correctAnswer: 2,
    explanation: "Amazon Elastic File System (Amazon EFS) provides a simple, scalable, fully managed elastic NFS file system for use with AWS Cloud services and on-premises resources.",
    domain: "Technology"
  },
  {
    id: 88,
    text: "Which pillar of the AWS Well-Architected Framework focuses on the ability of a workload to perform its intended function correctly and consistently?",
    options: ["Operational Excellence", "Security", "Reliability", "Performance Efficiency"],
    correctAnswer: 2,
    explanation: "The Reliability pillar focuses on the ability of a workload to perform its intended function correctly and consistently when it's expected to.",
    domain: "Cloud Concepts"
  },
  {
    id: 89,
    text: "Which AWS service is used to build conversational interfaces into any application using voice and text?",
    options: ["Amazon Lex", "Amazon Polly", "Amazon Rekognition", "Amazon Comprehend"],
    correctAnswer: 0,
    explanation: "Amazon Lex is a service for building conversational interfaces into any application using voice and text (the technology behind Alexa).",
    domain: "Technology"
  },
  {
    id: 90,
    text: "What is the primary function of AWS Outposts?",
    options: ["To provide a global CDN", "To bring native AWS services, infrastructure, and operating models to virtually any on-premises facility", "To migrate petabyte-scale data", "To manage multiple AWS accounts"],
    correctAnswer: 1,
    explanation: "AWS Outposts brings native AWS services, infrastructure, and operating models to virtually any data center, co-location space, or on-premises facility.",
    domain: "Technology"
  },
  {
    id: 91,
    text: "Which AWS service provides a natural-language processing (NLP) service that uses machine learning to uncover valuable insights and connections in text?",
    options: ["Amazon Lex", "Amazon Polly", "Amazon Comprehend", "Amazon Translate"],
    correctAnswer: 2,
    explanation: "Amazon Comprehend is a natural-language processing (NLP) service that uses machine learning to uncover valuable insights and connections in text.",
    domain: "Technology"
  },
  {
    id: 92,
    text: "Which AWS service is a fully managed service that provides every developer and data scientist with the ability to build, train, and deploy machine learning (ML) models quickly?",
    options: ["Amazon SageMaker", "Amazon Rekognition", "Amazon Lex", "Amazon Comprehend"],
    correctAnswer: 0,
    explanation: "Amazon SageMaker is a fully managed service that provides every developer and data scientist with the ability to build, train, and deploy machine learning (ML) models quickly.",
    domain: "Technology"
  },
  {
    id: 93,
    text: "Which AWS service makes it easy to collect, process, and analyze real-time, streaming data?",
    options: ["Amazon Athena", "Amazon Kinesis", "Amazon EMR", "Amazon Redshift"],
    correctAnswer: 1,
    explanation: "Amazon Kinesis makes it easy to collect, process, and analyze real-time, streaming data so you can get timely insights and react quickly to new information.",
    domain: "Technology"
  },
  {
    id: 94,
    text: "Which AWS service provides fully managed third-party file systems, such as for Windows workloads or high-performance computing?",
    options: ["Amazon EFS", "Amazon EBS", "Amazon FSx", "Amazon S3"],
    correctAnswer: 2,
    explanation: "Amazon FSx provides fully managed third-party file systems, such as FSx for Windows File Server and FSx for Lustre.",
    domain: "Technology"
  },
  {
    id: 95,
    text: "Which AWS service brings AWS services to the edge of the 5G network, minimizing the latency to connect to an application from a mobile device?",
    options: ["AWS Outposts", "AWS Local Zones", "AWS Wavelength", "Amazon CloudFront"],
    correctAnswer: 2,
    explanation: "AWS Wavelength brings AWS services to the edge of the 5G network, minimizing the latency to connect to an application from a mobile device.",
    domain: "Technology"
  },
  {
    id: 96,
    text: "Which AWS service enables developers, scientists, and engineers to easily and efficiently run hundreds of thousands of batch computing jobs on AWS?",
    options: ["AWS Lambda", "AWS Elastic Beanstalk", "AWS Batch", "Amazon ECS"],
    correctAnswer: 2,
    explanation: "AWS Batch enables developers, scientists, and engineers to easily and efficiently run hundreds of thousands of batch computing jobs on AWS.",
    domain: "Technology"
  },
  {
    id: 97,
    text: "Which pillar of the AWS Well-Architected Framework focuses on continually improving sustainability impacts by reducing energy consumption?",
    options: ["Operational Excellence", "Performance Efficiency", "Cost Optimization", "Sustainability"],
    correctAnswer: 3,
    explanation: "The Sustainability pillar focuses on the ability to continually improve sustainability impacts by reducing energy consumption and increasing efficiency.",
    domain: "Cloud Concepts"
  },
  {
    id: 98,
    text: "Which AWS service provides the easiest way to get started with AWS for developers who need to build websites or web applications with a low, predictable price?",
    options: ["Amazon EC2", "AWS Elastic Beanstalk", "Amazon Lightsail", "AWS Lambda"],
    correctAnswer: 2,
    explanation: "Amazon Lightsail is the easiest way to get started with AWS for developers who need to build websites or web applications, offering a low, predictable price.",
    domain: "Technology"
  },
  {
    id: 99,
    text: "Which AWS service is a hybrid cloud storage service that gives you on-premises access to virtually unlimited cloud storage?",
    options: ["AWS Snowball", "AWS Storage Gateway", "Amazon EFS", "Amazon FSx"],
    correctAnswer: 1,
    explanation: "AWS Storage Gateway is a hybrid cloud storage service that gives you on-premises access to virtually unlimited cloud storage.",
    domain: "Technology"
  },
  {
    id: 100,
    text: "Which AWS service provides a central hub to connect VPCs and on-premises networks?",
    options: ["AWS Direct Connect", "AWS Transit Gateway", "Amazon Route 53", "VPC Peering"],
    correctAnswer: 1,
    explanation: "AWS Transit Gateway connects VPCs and on-premises networks through a central hub, simplifying network topology.",
    domain: "Technology"
  },
  {
    id: 101,
    text: "Which AWS service is used to track configuration changes over time?",
    options: ["AWS CloudTrail", "AWS Config", "Amazon CloudWatch", "AWS Systems Manager"],
    correctAnswer: 1,
    explanation: "AWS Config assesses, audits, and evaluates the configurations of your AWS resources and tracks configuration changes over time.",
    domain: "Security"
  },
  {
    id: 102,
    text: "Which AWS service is used to record 'Who did what, when, and from where'?",
    options: ["AWS CloudTrail", "AWS Config", "Amazon CloudWatch", "AWS Systems Manager"],
    correctAnswer: 0,
    explanation: "AWS CloudTrail tracks user activity and API usage, recording 'Who did what, when, and from where', which is essential for auditing and compliance.",
    domain: "Security"
  },
  {
    id: 103,
    text: "Which AWS service is used to set Alarms (e.g., CPU > 80%) and trigger Auto Scaling?",
    options: ["AWS CloudTrail", "AWS Config", "Amazon CloudWatch", "AWS Systems Manager"],
    correctAnswer: 2,
    explanation: "Amazon CloudWatch is a monitoring and observability service that collects metrics, logs, and events, and is used to set Alarms and trigger Auto Scaling.",
    domain: "Technology"
  },
  {
    id: 104,
    text: "Which AWS service provides a physical EC2 server dedicated for your use, allowing you to use your existing server-bound software licenses?",
    options: ["On-Demand Instances", "Reserved Instances", "Spot Instances", "Dedicated Hosts"],
    correctAnswer: 3,
    explanation: "Dedicated Hosts provide a physical EC2 server dedicated for your use, allowing you to use your existing server-bound software licenses (BYOL).",
    domain: "Billing"
  },
  {
    id: 105,
    text: "Which AWS service provides a flexible pricing model that offers low prices in exchange for a commitment to a consistent amount of usage (measured in $/hour) for a 1 or 3 year term?",
    options: ["On-Demand Instances", "Reserved Instances", "Savings Plans", "Spot Instances"],
    correctAnswer: 2,
    explanation: "Savings Plans provide a flexible pricing model that offers low prices in exchange for a commitment to a consistent amount of usage (measured in $/hour) for a 1 or 3 year term.",
    domain: "Billing"
  }
];

export const questionBank: Question[] = [
  ...initialQuestionBank,
  ...questionBankPart2,
  ...questionBankPart3
];
