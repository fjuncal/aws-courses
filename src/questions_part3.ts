import { Question } from './questions';

export const questionBankPart3: Question[] = [
  {
    id: 156,
    text: "Which AWS service provides a fully managed service that makes it easy to build, train, and deploy machine learning models at scale?",
    options: ["Amazon Comprehend", "Amazon SageMaker", "Amazon Rekognition", "Amazon Lex"],
    correctAnswer: 1,
    explanation: "Amazon SageMaker is a fully managed service that provides every developer and data scientist with the ability to build, train, and deploy machine learning (ML) models quickly.",
    domain: "Technology"
  },
  {
    id: 157,
    text: "Which AWS service is used to automatically extract text, handwriting, and data from scanned documents?",
    options: ["Amazon Textract", "Amazon Comprehend", "Amazon Rekognition", "Amazon Polly"],
    correctAnswer: 0,
    explanation: "Amazon Textract is a machine learning (ML) service that automatically extracts text, handwriting, and data from scanned documents. It goes beyond simple optical character recognition (OCR) to identify, understand, and extract data from forms and tables.",
    domain: "Technology"
  },
  {
    id: 158,
    text: "Which AWS service provides a fully managed service that makes it easy to add image and video analysis to your applications?",
    options: ["Amazon Textract", "Amazon Comprehend", "Amazon Rekognition", "Amazon Polly"],
    correctAnswer: 2,
    explanation: "Amazon Rekognition makes it easy to add image and video analysis to your applications using proven, highly scalable, deep learning technology that requires no machine learning expertise to use.",
    domain: "Technology"
  },
  {
    id: 159,
    text: "Which AWS service is used to convert text into lifelike speech?",
    options: ["Amazon Transcribe", "Amazon Translate", "Amazon Polly", "Amazon Lex"],
    correctAnswer: 2,
    explanation: "Amazon Polly is a service that turns text into lifelike speech, allowing you to create applications that talk, and build entirely new categories of speech-enabled products.",
    domain: "Technology"
  },
  {
    id: 160,
    text: "Which AWS service provides a fully managed service that makes it easy to add natural language processing (NLP) to your applications?",
    options: ["Amazon Comprehend", "Amazon Lex", "Amazon Transcribe", "Amazon Translate"],
    correctAnswer: 0,
    explanation: "Amazon Comprehend is a natural language processing (NLP) service that uses machine learning to find insights and relationships in text. No machine learning experience is required.",
    domain: "Technology"
  },
  {
    id: 161,
    text: "Which AWS service is used to build conversational interfaces into any application using voice and text?",
    options: ["Amazon Comprehend", "Amazon Lex", "Amazon Transcribe", "Amazon Translate"],
    correctAnswer: 1,
    explanation: "Amazon Lex is a service for building conversational interfaces into any application using voice and text. It provides the advanced deep learning functionalities of automatic speech recognition (ASR) and natural language understanding (NLU).",
    domain: "Technology"
  },
  {
    id: 162,
    text: "Which AWS service provides a fully managed service that makes it easy to convert speech to text?",
    options: ["Amazon Comprehend", "Amazon Lex", "Amazon Transcribe", "Amazon Translate"],
    correctAnswer: 2,
    explanation: "Amazon Transcribe is an automatic speech recognition (ASR) service that makes it easy for developers to add speech-to-text capability to their applications.",
    domain: "Technology"
  },
  {
    id: 163,
    text: "Which AWS service is used to provide highly accurate and affordable language translation?",
    options: ["Amazon Comprehend", "Amazon Lex", "Amazon Transcribe", "Amazon Translate"],
    correctAnswer: 3,
    explanation: "Amazon Translate is a neural machine translation service that delivers fast, high-quality, and affordable language translation.",
    domain: "Technology"
  },
  {
    id: 164,
    text: "Which AWS service provides a fully managed service that makes it easy to build, deploy, and manage GraphQL APIs?",
    options: ["Amazon API Gateway", "AWS AppSync", "AWS Amplify", "AWS Lambda"],
    correctAnswer: 1,
    explanation: "AWS AppSync is a fully managed service that makes it easy to develop GraphQL APIs by handling the heavy lifting of securely connecting to data sources like AWS DynamoDB, Lambda, and more.",
    domain: "Technology"
  },
  {
    id: 165,
    text: "Which AWS service is used to build full-stack web and mobile apps in hours?",
    options: ["AWS Elastic Beanstalk", "AWS Amplify", "AWS AppSync", "AWS Cloud9"],
    correctAnswer: 1,
    explanation: "AWS Amplify is a set of tools and services that can be used together or on their own, to help front-end web and mobile developers build scalable full stack applications, powered by AWS.",
    domain: "Technology"
  },
  {
    id: 166,
    text: "Which AWS service provides a cloud-based integrated development environment (IDE) that lets you write, run, and debug your code with just a browser?",
    options: ["AWS Cloud9", "AWS CodeCommit", "AWS CodeBuild", "AWS CodeDeploy"],
    correctAnswer: 0,
    explanation: "AWS Cloud9 is a cloud-based integrated development environment (IDE) that lets you write, run, and debug your code with just a browser. It includes a code editor, debugger, and terminal.",
    domain: "Technology"
  },
  {
    id: 167,
    text: "Which AWS service is used to securely host highly scalable private Git repositories?",
    options: ["AWS Cloud9", "AWS CodeCommit", "AWS CodeBuild", "AWS CodeDeploy"],
    correctAnswer: 1,
    explanation: "AWS CodeCommit is a fully managed source control service that hosts secure Git-based repositories. It makes it easy for teams to collaborate on code in a secure and highly scalable ecosystem.",
    domain: "Technology"
  },
  {
    id: 168,
    text: "Which AWS service provides a fully managed continuous integration service that compiles source code, runs tests, and produces software packages that are ready to deploy?",
    options: ["AWS CodeCommit", "AWS CodeBuild", "AWS CodeDeploy", "AWS CodePipeline"],
    correctAnswer: 1,
    explanation: "AWS CodeBuild is a fully managed continuous integration service that compiles source code, runs tests, and produces software packages that are ready to deploy.",
    domain: "Technology"
  },
  {
    id: 169,
    text: "Which AWS service is used to automate code deployments to any instance, including Amazon EC2 instances and on-premises servers?",
    options: ["AWS CodeCommit", "AWS CodeBuild", "AWS CodeDeploy", "AWS CodePipeline"],
    correctAnswer: 2,
    explanation: "AWS CodeDeploy is a fully managed deployment service that automates software deployments to a variety of compute services such as Amazon EC2, AWS Fargate, AWS Lambda, and your on-premises servers.",
    domain: "Technology"
  },
  {
    id: 170,
    text: "Which AWS service provides a fully managed continuous delivery service that helps you automate your release pipelines for fast and reliable application and infrastructure updates?",
    options: ["AWS CodeCommit", "AWS CodeBuild", "AWS CodeDeploy", "AWS CodePipeline"],
    correctAnswer: 3,
    explanation: "AWS CodePipeline is a fully managed continuous delivery service that helps you automate your release pipelines for fast and reliable application and infrastructure updates.",
    domain: "Technology"
  },
  {
    id: 171,
    text: "Which AWS service is used to centrally manage and automate the deployment of AWS CloudFormation templates across multiple AWS accounts and Regions?",
    options: ["AWS CloudFormation StackSets", "AWS Service Catalog", "AWS OpsWorks", "AWS Systems Manager"],
    correctAnswer: 0,
    explanation: "AWS CloudFormation StackSets extends the functionality of stacks by enabling you to create, update, or delete stacks across multiple accounts and Regions with a single operation.",
    domain: "Technology"
  },
  {
    id: 172,
    text: "Which AWS service provides a fully managed service that makes it easy to create, publish, maintain, monitor, and secure APIs at any scale?",
    options: ["Amazon API Gateway", "AWS AppSync", "Elastic Load Balancing", "Amazon CloudFront"],
    correctAnswer: 0,
    explanation: "Amazon API Gateway is a fully managed service that makes it easy for developers to create, publish, maintain, monitor, and secure APIs at any scale.",
    domain: "Technology"
  },
  {
    id: 173,
    text: "Which AWS service is used to provide a managed message broker service for Apache ActiveMQ and RabbitMQ?",
    options: ["Amazon SQS", "Amazon SNS", "Amazon MQ", "Amazon Kinesis"],
    correctAnswer: 2,
    explanation: "Amazon MQ is a managed message broker service for Apache ActiveMQ and RabbitMQ that makes it easy to set up and operate message brokers in the cloud.",
    domain: "Technology"
  },
  {
    id: 174,
    text: "Which AWS service provides a fully managed service that makes it easy to collect, process, and analyze real-time, streaming data so you can get timely insights and react quickly to new information?",
    options: ["Amazon SQS", "Amazon SNS", "Amazon MQ", "Amazon Kinesis"],
    correctAnswer: 3,
    explanation: "Amazon Kinesis makes it easy to collect, process, and analyze real-time, streaming data so you can get timely insights and react quickly to new information.",
    domain: "Technology"
  },
  {
    id: 175,
    text: "Which AWS service is used to provide a serverless event bus that connects application data from your own apps, SaaS, and AWS services?",
    options: ["Amazon EventBridge", "Amazon SNS", "Amazon SQS", "AWS Step Functions"],
    correctAnswer: 0,
    explanation: "Amazon EventBridge is a serverless event bus that makes it easier to build event-driven applications at scale using events generated from your applications, integrated Software-as-a-Service (SaaS) applications, and AWS services.",
    domain: "Technology"
  },
  {
    id: 176,
    text: "Which AWS service provides a fully managed service that makes it easy to coordinate the components of distributed applications and microservices using visual workflows?",
    options: ["AWS Step Functions", "Amazon SQS", "Amazon SNS", "AWS Lambda"],
    correctAnswer: 0,
    explanation: "AWS Step Functions is a serverless function orchestrator that makes it easy to sequence AWS Lambda functions and multiple AWS services into business-critical applications.",
    domain: "Technology"
  },
  {
    id: 177,
    text: "Which AWS service is used to provide a fully managed service that helps you build and run applications that use Apache Kafka?",
    options: ["Amazon Kinesis", "Amazon MSK", "Amazon SQS", "Amazon SNS"],
    correctAnswer: 1,
    explanation: "Amazon Managed Streaming for Apache Kafka (Amazon MSK) is a fully managed service that makes it easy for you to build and run applications that use Apache Kafka to process streaming data.",
    domain: "Technology"
  },
  {
    id: 178,
    text: "Which AWS service provides a fully managed service that makes it easy to set up, operate, and scale a search solution for your website or application?",
    options: ["Amazon CloudSearch", "Amazon OpenSearch Service", "Amazon Athena", "Amazon Redshift"],
    correctAnswer: 1,
    explanation: "Amazon OpenSearch Service (successor to Amazon Elasticsearch Service) is a fully managed service that makes it easy for you to perform interactive log analytics, real-time application monitoring, website search, and more.",
    domain: "Technology"
  },
  {
    id: 179,
    text: "Which AWS service is used to provide a secure, scalable, and highly available cloud-based desktop experience?",
    options: ["Amazon WorkSpaces", "Amazon AppStream 2.0", "AWS Cloud9", "Amazon EC2"],
    correctAnswer: 0,
    explanation: "Amazon WorkSpaces is a managed, secure Desktop-as-a-Service (DaaS) solution. You can use Amazon WorkSpaces to provision either Windows or Linux desktops in just a few minutes and quickly scale to provide thousands of desktops to workers across the globe.",
    domain: "Technology"
  },
  {
    id: 180,
    text: "Which AWS service provides a fully managed service that makes it easy to stream applications to users without rewriting them?",
    options: ["Amazon WorkSpaces", "Amazon AppStream 2.0", "AWS Cloud9", "Amazon EC2"],
    correctAnswer: 1,
    explanation: "Amazon AppStream 2.0 is a fully managed application streaming service. You centrally manage your desktop applications on AppStream 2.0 and securely deliver them to any computer.",
    domain: "Technology"
  },
  {
    id: 181,
    text: "Which AWS service is used to securely manage access to AWS services and resources?",
    options: ["AWS KMS", "AWS IAM", "AWS Secrets Manager", "AWS Shield"],
    correctAnswer: 1,
    explanation: "AWS Identity and Access Management (IAM) enables you to manage access to AWS services and resources securely. Using IAM, you can create and manage AWS users and groups, and use permissions to allow and deny their access to AWS resources.",
    domain: "Security"
  },
  {
    id: 182,
    text: "Which AWS service provides a fully managed directory service that enables you to connect your AWS resources with an existing on-premises Microsoft Active Directory?",
    options: ["AWS IAM", "AWS Directory Service", "AWS Single Sign-On", "Amazon Cognito"],
    correctAnswer: 1,
    explanation: "AWS Directory Service for Microsoft Active Directory (AWS Managed Microsoft AD) enables your directory-aware workloads and AWS resources to use managed Active Directory in the AWS Cloud.",
    domain: "Security"
  },
  {
    id: 183,
    text: "Which AWS service is used to centrally manage billing; control access, compliance, and security; and share resources across your AWS accounts?",
    options: ["AWS IAM", "AWS Organizations", "AWS Control Tower", "AWS Resource Access Manager"],
    correctAnswer: 1,
    explanation: "AWS Organizations helps you centrally manage and govern your environment as you grow and scale your AWS resources. It allows you to centrally manage billing, control access, compliance, and security, and share resources across your AWS accounts.",
    domain: "Billing"
  },
  {
    id: 184,
    text: "Which AWS service provides a fully managed service that helps you estimate the cost of your AWS architecture before you deploy it?",
    options: ["AWS Cost Explorer", "AWS Pricing Calculator", "AWS Budgets", "AWS Cost and Usage Report"],
    correctAnswer: 1,
    explanation: "The AWS Pricing Calculator lets you explore AWS services and create an estimate for the cost of your use cases on AWS before you provision resources.",
    domain: "Billing"
  },
  {
    id: 185,
    text: "Which AWS support plan provides access to a Technical Account Manager (TAM)?",
    options: ["Basic", "Developer", "Business", "Enterprise"],
    correctAnswer: 3,
    explanation: "The Enterprise Support plan is the only plan that provides access to a designated Technical Account Manager (TAM) who provides proactive guidance and architectural reviews.",
    domain: "Billing"
  },
  {
    id: 186,
    text: "What is the primary benefit of deploying an application across multiple Availability Zones?",
    options: ["Reduced latency for global users", "High availability and fault tolerance", "Lower cost", "Compliance with data sovereignty laws"],
    correctAnswer: 1,
    explanation: "Deploying an application across multiple Availability Zones ensures high availability and fault tolerance. If one AZ goes down, the application can continue running in another AZ.",
    domain: "Cloud Concepts"
  },
  {
    id: 187,
    text: "Which AWS service provides a serverless compute engine for containers?",
    options: ["Amazon EC2", "AWS Fargate", "AWS Lambda", "Amazon ECS"],
    correctAnswer: 1,
    explanation: "AWS Fargate is a serverless compute engine for containers that works with both Amazon Elastic Container Service (ECS) and Amazon Elastic Kubernetes Service (EKS).",
    domain: "Technology"
  },
  {
    id: 188,
    text: "A company wants to host a static website on AWS. Which service is the most cost-effective option?",
    options: ["Amazon EC2", "Amazon S3", "AWS Elastic Beanstalk", "Amazon Lightsail"],
    correctAnswer: 1,
    explanation: "Amazon S3 can be used to host static websites without the need for a web server, making it a highly cost-effective and scalable solution.",
    domain: "Technology"
  },
  {
    id: 189,
    text: "Which AWS service allows you to run code without provisioning or managing servers?",
    options: ["Amazon EC2", "AWS Lambda", "AWS Elastic Beanstalk", "Amazon ECS"],
    correctAnswer: 1,
    explanation: "AWS Lambda is a serverless compute service that lets you run code without provisioning or managing servers, creating workload-aware cluster scaling logic, maintaining event integrations, or managing runtimes.",
    domain: "Technology"
  },
  {
    id: 190,
    text: "Which AWS service is used to decouple and scale microservices, distributed systems, and serverless applications using message queues?",
    options: ["Amazon SNS", "Amazon SQS", "Amazon Kinesis", "Amazon EventBridge"],
    correctAnswer: 1,
    explanation: "Amazon Simple Queue Service (SQS) is a fully managed message queuing service that enables you to decouple and scale microservices, distributed systems, and serverless applications.",
    domain: "Technology"
  },
  {
    id: 191,
    text: "Which of the following is an AWS well-architected framework pillar?",
    options: ["Agility", "Performance Efficiency", "Global Reach", "Elasticity"],
    correctAnswer: 1,
    explanation: "The AWS Well-Architected Framework is based on six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability.",
    domain: "Cloud Concepts"
  },
  {
    id: 192,
    text: "Which AWS service helps you migrate large amounts of data to AWS using physical storage devices?",
    options: ["AWS DataSync", "AWS Snow Family", "AWS Direct Connect", "AWS Storage Gateway"],
    correctAnswer: 1,
    explanation: "The AWS Snow Family (Snowcone, Snowball, Snowmobile) provides physical devices to migrate large amounts of data into and out of AWS securely and cost-effectively.",
    domain: "Technology"
  },
  {
    id: 193,
    text: "Which AWS service is used to monitor the health of your AWS resources and applications?",
    options: ["AWS CloudTrail", "AWS Config", "Amazon CloudWatch", "AWS Systems Manager"],
    correctAnswer: 2,
    explanation: "Amazon CloudWatch is a monitoring and observability service that provides data and actionable insights to monitor your applications, respond to system-wide performance changes, optimize resource utilization, and get a unified view of operational health.",
    domain: "Technology"
  },
  {
    id: 194,
    text: "Which AWS service provides a fully managed NoSQL database service that provides fast and predictable performance with seamless scalability?",
    options: ["Amazon RDS", "Amazon Aurora", "Amazon DynamoDB", "Amazon DocumentDB"],
    correctAnswer: 2,
    explanation: "Amazon DynamoDB is a key-value and document database that delivers single-digit millisecond performance at any scale. It's a fully managed, multiregion, multimaster, durable database.",
    domain: "Technology"
  },
  {
    id: 195,
    text: "Which AWS service allows you to provision a logically isolated section of the AWS Cloud where you can launch AWS resources in a virtual network that you define?",
    options: ["Amazon VPC", "AWS Direct Connect", "AWS VPN", "Amazon Route 53"],
    correctAnswer: 0,
    explanation: "Amazon Virtual Private Cloud (Amazon VPC) lets you provision a logically isolated section of the AWS Cloud where you can launch AWS resources in a virtual network that you define.",
    domain: "Technology"
  },
  {
    id: 196,
    text: "Which AWS service is used to manage and deploy SSL/TLS certificates for use with AWS services?",
    options: ["AWS KMS", "AWS Secrets Manager", "AWS Certificate Manager (ACM)", "AWS IAM"],
    correctAnswer: 2,
    explanation: "AWS Certificate Manager (ACM) is a service that lets you easily provision, manage, and deploy public and private Secure Sockets Layer/Transport Layer Security (SSL/TLS) certificates for use with AWS services.",
    domain: "Security"
  },
  {
    id: 197,
    text: "Which AWS service provides a fully managed service that extends AWS infrastructure, AWS services, APIs, and tools to virtually any datacenter, co-location space, or on-premises facility?",
    options: ["AWS Outposts", "AWS Local Zones", "AWS Wavelength", "AWS Snowball Edge"],
    correctAnswer: 0,
    explanation: "AWS Outposts is a fully managed service that offers the same AWS infrastructure, AWS services, APIs, and tools to virtually any datacenter, co-location space, or on-premises facility for a truly consistent hybrid experience.",
    domain: "Technology"
  },
  {
    id: 198,
    text: "Which AWS service is used to automatically distribute incoming application traffic across multiple targets, such as Amazon EC2 instances, containers, IP addresses, and Lambda functions?",
    options: ["Amazon Route 53", "Elastic Load Balancing (ELB)", "AWS Auto Scaling", "AWS Global Accelerator"],
    correctAnswer: 1,
    explanation: "Elastic Load Balancing (ELB) automatically distributes incoming application traffic across multiple targets, such as Amazon EC2 instances, containers, IP addresses, Lambda functions, and virtual appliances.",
    domain: "Technology"
  },
  {
    id: 199,
    text: "Which AWS service provides a fully managed, scalable, and secure file storage service for use with Amazon EC2 instances?",
    options: ["Amazon EBS", "Amazon S3", "Amazon EFS", "Amazon FSx"],
    correctAnswer: 2,
    explanation: "Amazon Elastic File System (Amazon EFS) provides a simple, scalable, fully managed elastic NFS file system for use with AWS Cloud services and on-premises resources.",
    domain: "Technology"
  },
  {
    id: 200,
    text: "Which AWS service is used to analyze data in Amazon S3 using standard SQL?",
    options: ["Amazon Redshift", "Amazon EMR", "Amazon Athena", "Amazon Kinesis"],
    correctAnswer: 2,
    explanation: "Amazon Athena is an interactive query service that makes it easy to analyze data in Amazon S3 using standard SQL. Athena is serverless, so there is no infrastructure to manage.",
    domain: "Technology"
  },
  {
    id: 201,
    text: "Which AWS service provides a fully managed directory service that enables you to connect your AWS resources with an existing on-premises Microsoft Active Directory?",
    options: ["AWS IAM", "AWS Directory Service", "AWS Single Sign-On", "Amazon Cognito"],
    correctAnswer: 1,
    explanation: "AWS Directory Service for Microsoft Active Directory (AWS Managed Microsoft AD) enables your directory-aware workloads and AWS resources to use managed Active Directory in the AWS Cloud.",
    domain: "Security"
  },
  {
    id: 202,
    text: "Which AWS service is used to securely manage access to AWS services and resources?",
    options: ["AWS KMS", "AWS IAM", "AWS Secrets Manager", "AWS Shield"],
    correctAnswer: 1,
    explanation: "AWS Identity and Access Management (IAM) enables you to manage access to AWS services and resources securely. Using IAM, you can create and manage AWS users and groups, and use permissions to allow and deny their access to AWS resources.",
    domain: "Security"
  },
  {
    id: 203,
    text: "Which AWS service provides a fully managed service that makes it easy to coordinate the components of distributed applications and microservices using visual workflows?",
    options: ["AWS Step Functions", "Amazon SQS", "Amazon SNS", "AWS Lambda"],
    correctAnswer: 0,
    explanation: "AWS Step Functions is a serverless function orchestrator that makes it easy to sequence AWS Lambda functions and multiple AWS services into business-critical applications.",
    domain: "Technology"
  },
  {
    id: 204,
    text: "Which AWS service is used to provide a dedicated network connection from your premises to AWS?",
    options: ["AWS VPN", "AWS Direct Connect", "AWS PrivateLink", "AWS Transit Gateway"],
    correctAnswer: 1,
    explanation: "AWS Direct Connect is a cloud service solution that makes it easy to establish a dedicated network connection from your premises to AWS, bypassing the public internet.",
    domain: "Technology"
  },
  {
    id: 205,
    text: "Which AWS service provides a fully managed relational database engine that's compatible with MySQL and PostgreSQL?",
    options: ["Amazon RDS", "Amazon Aurora", "Amazon DynamoDB", "Amazon Redshift"],
    correctAnswer: 1,
    explanation: "Amazon Aurora is a MySQL and PostgreSQL-compatible relational database built for the cloud, that combines the performance and availability of traditional enterprise databases with the simplicity and cost-effectiveness of open source databases.",
    domain: "Technology"
  }
];
