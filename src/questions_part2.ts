import { Question } from './questions';

export const questionBankPart2: Question[] = [
  {
    id: 106,
    text: "Which AWS service helps customers meet corporate, statutory, and regulatory requirements by centralizing compliance data?",
    options: ["AWS Artifact", "AWS Audit Manager", "AWS Security Hub", "AWS Config"],
    correctAnswer: 1,
    explanation: "AWS Audit Manager helps you continuously audit your AWS usage to simplify how you assess risk and compliance with regulations and industry standards.",
    domain: "Security"
  },
  {
    id: 107,
    text: "Which of the following is a managed DDoS protection service that safeguards applications running on AWS?",
    options: ["AWS WAF", "AWS Shield", "Amazon GuardDuty", "AWS Firewall Manager"],
    correctAnswer: 1,
    explanation: "AWS Shield is a managed Distributed Denial of Service (DDoS) protection service that safeguards applications running on AWS.",
    domain: "Security"
  },
  {
    id: 108,
    text: "A company wants to migrate its on-premises database to AWS with minimal downtime. Which service should they use?",
    options: ["AWS Snowball", "AWS Database Migration Service (AWS DMS)", "AWS DataSync", "Amazon RDS Multi-AZ"],
    correctAnswer: 1,
    explanation: "AWS DMS helps you migrate databases to AWS quickly and securely. The source database remains fully operational during the migration, minimizing downtime.",
    domain: "Technology"
  },
  {
    id: 109,
    text: "Which AWS service provides a fully managed graph database?",
    options: ["Amazon DynamoDB", "Amazon Redshift", "Amazon Neptune", "Amazon DocumentDB"],
    correctAnswer: 2,
    explanation: "Amazon Neptune is a fast, reliable, fully managed graph database service that makes it easy to build and run applications that work with highly connected datasets.",
    domain: "Technology"
  },
  {
    id: 110,
    text: "Which AWS service can be used to securely store and automatically rotate database credentials?",
    options: ["AWS Key Management Service (AWS KMS)", "AWS Secrets Manager", "AWS Systems Manager Parameter Store", "AWS Certificate Manager"],
    correctAnswer: 1,
    explanation: "AWS Secrets Manager helps you protect secrets needed to access your applications, services, and IT resources. It enables you to easily rotate, manage, and retrieve database credentials, API keys, and other secrets throughout their lifecycle.",
    domain: "Security"
  },
  {
    id: 111,
    text: "Under the AWS shared responsibility model, which of the following is the customer's responsibility?",
    options: ["Physical security of data centers", "Patching the host operating system for Amazon EC2", "Configuring security groups and network ACLs", "Maintaining the network infrastructure"],
    correctAnswer: 2,
    explanation: "Under the shared responsibility model, the customer is responsible for 'Security IN the Cloud', which includes configuring security groups, network ACLs, and managing guest operating systems.",
    domain: "Security"
  },
  {
    id: 112,
    text: "Which AWS service is designed to help you build, train, and deploy machine learning models quickly?",
    options: ["Amazon Comprehend", "Amazon SageMaker", "Amazon Rekognition", "Amazon Lex"],
    correctAnswer: 1,
    explanation: "Amazon SageMaker is a fully managed service that provides every developer and data scientist with the ability to build, train, and deploy machine learning (ML) models quickly.",
    domain: "Technology"
  },
  {
    id: 113,
    text: "What is the primary benefit of deploying an application across multiple Availability Zones?",
    options: ["Reduced latency for global users", "High availability and fault tolerance", "Lower cost", "Compliance with data sovereignty laws"],
    correctAnswer: 1,
    explanation: "Deploying an application across multiple Availability Zones ensures high availability and fault tolerance. If one AZ goes down, the application can continue running in another AZ.",
    domain: "Cloud Concepts"
  },
  {
    id: 114,
    text: "Which AWS service provides a serverless compute engine for containers?",
    options: ["Amazon EC2", "AWS Fargate", "AWS Lambda", "Amazon ECS"],
    correctAnswer: 1,
    explanation: "AWS Fargate is a serverless compute engine for containers that works with both Amazon Elastic Container Service (ECS) and Amazon Elastic Kubernetes Service (EKS).",
    domain: "Technology"
  },
  {
    id: 115,
    text: "A company wants to host a static website on AWS. Which service is the most cost-effective option?",
    options: ["Amazon EC2", "Amazon S3", "AWS Elastic Beanstalk", "Amazon Lightsail"],
    correctAnswer: 1,
    explanation: "Amazon S3 can be used to host static websites without the need for a web server, making it a highly cost-effective and scalable solution.",
    domain: "Technology"
  },
  {
    id: 116,
    text: "Which AWS service allows you to run code without provisioning or managing servers?",
    options: ["Amazon EC2", "AWS Lambda", "AWS Elastic Beanstalk", "Amazon ECS"],
    correctAnswer: 1,
    explanation: "AWS Lambda is a serverless compute service that lets you run code without provisioning or managing servers, creating workload-aware cluster scaling logic, maintaining event integrations, or managing runtimes.",
    domain: "Technology"
  },
  {
    id: 117,
    text: "Which AWS service is used to decouple and scale microservices, distributed systems, and serverless applications using message queues?",
    options: ["Amazon SNS", "Amazon SQS", "Amazon Kinesis", "Amazon EventBridge"],
    correctAnswer: 1,
    explanation: "Amazon Simple Queue Service (SQS) is a fully managed message queuing service that enables you to decouple and scale microservices, distributed systems, and serverless applications.",
    domain: "Technology"
  },
  {
    id: 118,
    text: "Which of the following is an AWS well-architected framework pillar?",
    options: ["Agility", "Performance Efficiency", "Global Reach", "Elasticity"],
    correctAnswer: 1,
    explanation: "The AWS Well-Architected Framework is based on six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability.",
    domain: "Cloud Concepts"
  },
  {
    id: 119,
    text: "Which AWS service helps you estimate the cost of your AWS architecture before you deploy it?",
    options: ["AWS Cost Explorer", "AWS Pricing Calculator", "AWS Budgets", "AWS Cost and Usage Report"],
    correctAnswer: 1,
    explanation: "The AWS Pricing Calculator lets you explore AWS services and create an estimate for the cost of your use cases on AWS before you provision resources.",
    domain: "Billing"
  },
  {
    id: 120,
    text: "Which AWS support plan provides access to a Technical Account Manager (TAM)?",
    options: ["Basic", "Developer", "Business", "Enterprise"],
    correctAnswer: 3,
    explanation: "The Enterprise Support plan is the only plan that provides access to a designated Technical Account Manager (TAM) who provides proactive guidance and architectural reviews.",
    domain: "Billing"
  },
  {
    id: 121,
    text: "Which AWS service allows you to create private connections between your VPC and supported AWS services without using the public internet?",
    options: ["AWS Direct Connect", "AWS VPN", "AWS PrivateLink", "VPC Peering"],
    correctAnswer: 2,
    explanation: "AWS PrivateLink provides private connectivity between VPCs, AWS services, and your on-premises networks, without exposing your traffic to the public internet.",
    domain: "Technology"
  },
  {
    id: 122,
    text: "Which AWS service provides a fully managed data warehouse?",
    options: ["Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon Athena"],
    correctAnswer: 2,
    explanation: "Amazon Redshift is a fast, scalable data warehouse that makes it simple and cost-effective to analyze all your data across your data warehouse and data lake.",
    domain: "Technology"
  },
  {
    id: 123,
    text: "Which AWS service is used to automate the deployment of infrastructure as code using JSON or YAML templates?",
    options: ["AWS Elastic Beanstalk", "AWS OpsWorks", "AWS CloudFormation", "AWS CodeDeploy"],
    correctAnswer: 2,
    explanation: "AWS CloudFormation gives you an easy way to model a collection of related AWS and third-party resources, provision them quickly and consistently, and manage them throughout their lifecycles, by treating infrastructure as code.",
    domain: "Technology"
  },
  {
    id: 124,
    text: "Which AWS service is a content delivery network (CDN) that securely delivers data, videos, applications, and APIs to customers globally with low latency?",
    options: ["Amazon Route 53", "AWS Global Accelerator", "Amazon CloudFront", "AWS Direct Connect"],
    correctAnswer: 2,
    explanation: "Amazon CloudFront is a fast content delivery network (CDN) service that securely delivers data, videos, applications, and APIs to customers globally with low latency, high transfer speeds, all within a developer-friendly environment.",
    domain: "Technology"
  },
  {
    id: 125,
    text: "Which AWS service provides intelligent threat discovery and continuous monitoring to protect AWS accounts and workloads?",
    options: ["Amazon Macie", "Amazon GuardDuty", "AWS Shield", "AWS WAF"],
    correctAnswer: 1,
    explanation: "Amazon GuardDuty is a threat detection service that continuously monitors for malicious activity and unauthorized behavior to protect your AWS accounts, workloads, and data stored in Amazon S3.",
    domain: "Security"
  },
  {
    id: 126,
    text: "Which AWS service is used to discover, classify, and protect sensitive data such as personally identifiable information (PII) in Amazon S3?",
    options: ["Amazon Macie", "Amazon GuardDuty", "AWS Security Hub", "AWS KMS"],
    correctAnswer: 0,
    explanation: "Amazon Macie is a fully managed data security and data privacy service that uses machine learning and pattern matching to discover and protect your sensitive data in AWS.",
    domain: "Security"
  },
  {
    id: 127,
    text: "Which AWS service allows you to run Docker containers without managing the underlying EC2 instances?",
    options: ["Amazon ECS", "Amazon EKS", "AWS Fargate", "AWS Elastic Beanstalk"],
    correctAnswer: 2,
    explanation: "AWS Fargate is a serverless compute engine for containers that works with both Amazon Elastic Container Service (ECS) and Amazon Elastic Kubernetes Service (EKS).",
    domain: "Technology"
  },
  {
    id: 128,
    text: "Which AWS service provides a highly available and scalable cloud Domain Name System (DNS) web service?",
    options: ["Amazon CloudFront", "AWS Global Accelerator", "Amazon Route 53", "AWS Direct Connect"],
    correctAnswer: 2,
    explanation: "Amazon Route 53 is a highly available and scalable cloud Domain Name System (DNS) web service designed to route end users to Internet applications.",
    domain: "Technology"
  },
  {
    id: 129,
    text: "Which AWS service is used to centrally manage and automate backups across AWS services?",
    options: ["Amazon S3 Glacier", "AWS Backup", "AWS Storage Gateway", "Amazon EBS Snapshots"],
    correctAnswer: 1,
    explanation: "AWS Backup is a fully managed backup service that makes it easy to centralize and automate the back up of data across AWS services in the cloud as well as on premises.",
    domain: "Technology"
  },
  {
    id: 130,
    text: "Which AWS service provides a fully managed message pub/sub service for microservices, distributed systems, and serverless applications?",
    options: ["Amazon SQS", "Amazon SNS", "Amazon MQ", "Amazon Kinesis"],
    correctAnswer: 1,
    explanation: "Amazon Simple Notification Service (Amazon SNS) is a fully managed messaging service for both application-to-application (A2A) and application-to-person (A2P) communication.",
    domain: "Technology"
  },
  {
    id: 131,
    text: "What is the primary purpose of an AWS Region?",
    options: ["To provide a global content delivery network", "To isolate resources for compliance and data sovereignty", "To provide a physical location with multiple Availability Zones", "To cache data closer to end users"],
    correctAnswer: 2,
    explanation: "An AWS Region is a physical location in the world where AWS has multiple Availability Zones. Regions provide fault tolerance, low latency, and data sovereignty.",
    domain: "Cloud Concepts"
  },
  {
    id: 132,
    text: "Which AWS service helps you migrate large amounts of data to AWS using physical storage devices?",
    options: ["AWS DataSync", "AWS Snow Family", "AWS Direct Connect", "AWS Storage Gateway"],
    correctAnswer: 1,
    explanation: "The AWS Snow Family (Snowcone, Snowball, Snowmobile) provides physical devices to migrate large amounts of data into and out of AWS securely and cost-effectively.",
    domain: "Technology"
  },
  {
    id: 133,
    text: "Which AWS service is used to monitor the health of your AWS resources and applications?",
    options: ["AWS CloudTrail", "AWS Config", "Amazon CloudWatch", "AWS Systems Manager"],
    correctAnswer: 2,
    explanation: "Amazon CloudWatch is a monitoring and observability service that provides data and actionable insights to monitor your applications, respond to system-wide performance changes, optimize resource utilization, and get a unified view of operational health.",
    domain: "Technology"
  },
  {
    id: 134,
    text: "Which AWS service provides a fully managed NoSQL database service that provides fast and predictable performance with seamless scalability?",
    options: ["Amazon RDS", "Amazon Aurora", "Amazon DynamoDB", "Amazon DocumentDB"],
    correctAnswer: 2,
    explanation: "Amazon DynamoDB is a key-value and document database that delivers single-digit millisecond performance at any scale. It's a fully managed, multiregion, multimaster, durable database.",
    domain: "Technology"
  },
  {
    id: 135,
    text: "Which AWS service allows you to provision a logically isolated section of the AWS Cloud where you can launch AWS resources in a virtual network that you define?",
    options: ["Amazon VPC", "AWS Direct Connect", "AWS VPN", "Amazon Route 53"],
    correctAnswer: 0,
    explanation: "Amazon Virtual Private Cloud (Amazon VPC) lets you provision a logically isolated section of the AWS Cloud where you can launch AWS resources in a virtual network that you define.",
    domain: "Technology"
  },
  {
    id: 136,
    text: "Which AWS service is used to manage and deploy SSL/TLS certificates for use with AWS services?",
    options: ["AWS KMS", "AWS Secrets Manager", "AWS Certificate Manager (ACM)", "AWS IAM"],
    correctAnswer: 2,
    explanation: "AWS Certificate Manager (ACM) is a service that lets you easily provision, manage, and deploy public and private Secure Sockets Layer/Transport Layer Security (SSL/TLS) certificates for use with AWS services.",
    domain: "Security"
  },
  {
    id: 137,
    text: "Which AWS service provides a fully managed service that extends AWS infrastructure, AWS services, APIs, and tools to virtually any datacenter, co-location space, or on-premises facility?",
    options: ["AWS Outposts", "AWS Local Zones", "AWS Wavelength", "AWS Snowball Edge"],
    correctAnswer: 0,
    explanation: "AWS Outposts is a fully managed service that offers the same AWS infrastructure, AWS services, APIs, and tools to virtually any datacenter, co-location space, or on-premises facility for a truly consistent hybrid experience.",
    domain: "Technology"
  },
  {
    id: 138,
    text: "Which AWS service is used to automatically distribute incoming application traffic across multiple targets, such as Amazon EC2 instances, containers, IP addresses, and Lambda functions?",
    options: ["Amazon Route 53", "Elastic Load Balancing (ELB)", "AWS Auto Scaling", "AWS Global Accelerator"],
    correctAnswer: 1,
    explanation: "Elastic Load Balancing (ELB) automatically distributes incoming application traffic across multiple targets, such as Amazon EC2 instances, containers, IP addresses, Lambda functions, and virtual appliances.",
    domain: "Technology"
  },
  {
    id: 139,
    text: "Which AWS service provides a fully managed, scalable, and secure file storage service for use with Amazon EC2 instances?",
    options: ["Amazon EBS", "Amazon S3", "Amazon EFS", "Amazon FSx"],
    correctAnswer: 2,
    explanation: "Amazon Elastic File System (Amazon EFS) provides a simple, scalable, fully managed elastic NFS file system for use with AWS Cloud services and on-premises resources.",
    domain: "Technology"
  },
  {
    id: 140,
    text: "Which AWS service is used to analyze data in Amazon S3 using standard SQL?",
    options: ["Amazon Redshift", "Amazon EMR", "Amazon Athena", "Amazon Kinesis"],
    correctAnswer: 2,
    explanation: "Amazon Athena is an interactive query service that makes it easy to analyze data in Amazon S3 using standard SQL. Athena is serverless, so there is no infrastructure to manage.",
    domain: "Technology"
  },
  {
    id: 141,
    text: "Which AWS service provides a fully managed directory service that enables you to connect your AWS resources with an existing on-premises Microsoft Active Directory?",
    options: ["AWS IAM", "AWS Directory Service", "AWS Single Sign-On", "Amazon Cognito"],
    correctAnswer: 1,
    explanation: "AWS Directory Service for Microsoft Active Directory (AWS Managed Microsoft AD) enables your directory-aware workloads and AWS resources to use managed Active Directory in the AWS Cloud.",
    domain: "Security"
  },
  {
    id: 142,
    text: "Which AWS service is used to securely manage access to AWS services and resources?",
    options: ["AWS KMS", "AWS IAM", "AWS Secrets Manager", "AWS Shield"],
    correctAnswer: 1,
    explanation: "AWS Identity and Access Management (IAM) enables you to manage access to AWS services and resources securely. Using IAM, you can create and manage AWS users and groups, and use permissions to allow and deny their access to AWS resources.",
    domain: "Security"
  },
  {
    id: 143,
    text: "Which AWS service provides a fully managed service that makes it easy to coordinate the components of distributed applications and microservices using visual workflows?",
    options: ["AWS Step Functions", "Amazon SQS", "Amazon SNS", "AWS Lambda"],
    correctAnswer: 0,
    explanation: "AWS Step Functions is a serverless function orchestrator that makes it easy to sequence AWS Lambda functions and multiple AWS services into business-critical applications.",
    domain: "Technology"
  },
  {
    id: 144,
    text: "Which AWS service is used to provide a dedicated network connection from your premises to AWS?",
    options: ["AWS VPN", "AWS Direct Connect", "AWS PrivateLink", "AWS Transit Gateway"],
    correctAnswer: 1,
    explanation: "AWS Direct Connect is a cloud service solution that makes it easy to establish a dedicated network connection from your premises to AWS, bypassing the public internet.",
    domain: "Technology"
  },
  {
    id: 145,
    text: "Which AWS service provides a fully managed relational database engine that's compatible with MySQL and PostgreSQL?",
    options: ["Amazon RDS", "Amazon Aurora", "Amazon DynamoDB", "Amazon Redshift"],
    correctAnswer: 1,
    explanation: "Amazon Aurora is a MySQL and PostgreSQL-compatible relational database built for the cloud, that combines the performance and availability of traditional enterprise databases with the simplicity and cost-effectiveness of open source databases.",
    domain: "Technology"
  },
  {
    id: 146,
    text: "Which AWS service is used to automatically scale your Amazon EC2 capacity up or down according to conditions you define?",
    options: ["Elastic Load Balancing", "AWS Auto Scaling", "Amazon CloudWatch", "AWS Elastic Beanstalk"],
    correctAnswer: 1,
    explanation: "Amazon EC2 Auto Scaling helps you maintain application availability and allows you to automatically add or remove EC2 instances according to conditions you define.",
    domain: "Technology"
  },
  {
    id: 147,
    text: "Which AWS service provides a fully managed service for deploying, managing, and scaling containerized applications using Kubernetes?",
    options: ["Amazon ECS", "Amazon EKS", "AWS Fargate", "AWS Elastic Beanstalk"],
    correctAnswer: 1,
    explanation: "Amazon Elastic Kubernetes Service (Amazon EKS) is a managed service that makes it easy for you to run Kubernetes on AWS without needing to stand up or maintain your own Kubernetes control plane.",
    domain: "Technology"
  },
  {
    id: 148,
    text: "Which AWS service is used to store and retrieve any amount of data from anywhere on the web?",
    options: ["Amazon EBS", "Amazon EFS", "Amazon S3", "Amazon Glacier"],
    correctAnswer: 2,
    explanation: "Amazon Simple Storage Service (Amazon S3) is an object storage service that offers industry-leading scalability, data availability, security, and performance. It is designed to store and retrieve any amount of data from anywhere.",
    domain: "Technology"
  },
  {
    id: 149,
    text: "Which AWS service provides a fully managed service that makes it easy to build, deploy, and manage APIs at any scale?",
    options: ["Amazon API Gateway", "AWS AppSync", "Elastic Load Balancing", "Amazon CloudFront"],
    correctAnswer: 0,
    explanation: "Amazon API Gateway is a fully managed service that makes it easy for developers to create, publish, maintain, monitor, and secure APIs at any scale.",
    domain: "Technology"
  },
  {
    id: 150,
    text: "Which AWS service is used to provide temporary, limited-privilege credentials for users who need access to AWS resources?",
    options: ["AWS IAM Users", "AWS IAM Roles", "AWS IAM Groups", "AWS IAM Policies"],
    correctAnswer: 1,
    explanation: "An IAM role is an IAM identity that you can create in your account that has specific permissions. An IAM role is similar to an IAM user, but it is not uniquely associated with one person. Instead, it can be assumed by anyone who needs it, providing temporary security credentials.",
    domain: "Security"
  },
  {
    id: 151,
    text: "Which AWS service provides a fully managed service that helps you build and run applications that use Apache Kafka?",
    options: ["Amazon Kinesis", "Amazon MSK", "Amazon SQS", "Amazon SNS"],
    correctAnswer: 1,
    explanation: "Amazon Managed Streaming for Apache Kafka (Amazon MSK) is a fully managed service that makes it easy for you to build and run applications that use Apache Kafka to process streaming data.",
    domain: "Technology"
  },
  {
    id: 152,
    text: "Which AWS service is used to centrally manage billing; control access, compliance, and security; and share resources across your AWS accounts?",
    options: ["AWS IAM", "AWS Organizations", "AWS Control Tower", "AWS Resource Access Manager"],
    correctAnswer: 1,
    explanation: "AWS Organizations helps you centrally manage and govern your environment as you grow and scale your AWS resources. It allows you to centrally manage billing, control access, compliance, and security, and share resources across your AWS accounts.",
    domain: "Billing"
  },
  {
    id: 153,
    text: "Which AWS service provides a fully managed service that makes it easy to set up, operate, and scale a search solution for your website or application?",
    options: ["Amazon CloudSearch", "Amazon OpenSearch Service", "Amazon Athena", "Amazon Redshift"],
    correctAnswer: 1,
    explanation: "Amazon OpenSearch Service (successor to Amazon Elasticsearch Service) is a fully managed service that makes it easy for you to perform interactive log analytics, real-time application monitoring, website search, and more.",
    domain: "Technology"
  },
  {
    id: 154,
    text: "Which AWS service is used to provide a secure, scalable, and highly available cloud-based desktop experience?",
    options: ["Amazon WorkSpaces", "Amazon AppStream 2.0", "AWS Cloud9", "Amazon EC2"],
    correctAnswer: 0,
    explanation: "Amazon WorkSpaces is a managed, secure Desktop-as-a-Service (DaaS) solution. You can use Amazon WorkSpaces to provision either Windows or Linux desktops in just a few minutes and quickly scale to provide thousands of desktops to workers across the globe.",
    domain: "Technology"
  },
  {
    id: 155,
    text: "Which AWS service provides a fully managed service that makes it easy to stream applications to users without rewriting them?",
    options: ["Amazon WorkSpaces", "Amazon AppStream 2.0", "AWS Cloud9", "Amazon EC2"],
    correctAnswer: 1,
    explanation: "Amazon AppStream 2.0 is a fully managed application streaming service. You centrally manage your desktop applications on AppStream 2.0 and securely deliver them to any computer.",
    domain: "Technology"
  }
];
