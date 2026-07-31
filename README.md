AWS Cloud Resume Challenge
==========================
This is my implementation of the [AWS Cloud Resume Challenge](https://cloudresumechallenge.dev/docs/the-challenge/aws/), a hands-on project designed to demonstrate practical cloud, infrastructure, serverless, and DevOps skills.
The Cloud Resume Challenge is a multi-step project created by Forrest Brazeal that helps aspiring cloud professionals build and demonstrate real-world cloud skills by deploying a resume website using cloud technologies.

## Architecture

The project uses AWS services to host my personal portfolio/resume website and provide a serverless visitor counter.

<img width="1073" height="591" alt="Screenshot 2026-07-31 193112" src="https://github.com/user-attachments/assets/8e17b391-8915-4993-b18f-b2fa04407a5f" /><br/>


**Services Used:**
* Amazon S3 – Hosts the static website files
* Amazon CloudFront – Provides content delivery and HTTPS access
* AWS Certificate Manager (ACM) – Provides the SSL/TLS certificate for my domain
* Amazon Route 53 – Manages DNS records and domain routing
* AWS Lambda – Handles the serverless visitor counter
* Amazon DynamoDB – Stores visitor count data
* GitHub – Stores the project source code
* GitHub Actions – Automates deployment workflows
* Terraform – Defines and manages AWS infrastructure as code

## [Live Demo](https://portfolio.adityagill.com/)

