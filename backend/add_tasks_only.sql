-- Add 30 Tasks (3 per project) using actual project IDs from database
-- First, let's get the project IDs and insert tasks accordingly

-- Clear existing tasks first
DELETE FROM tasks;

-- Insert tasks using project names to get correct IDs
INSERT INTO tasks (
    project_id, project_name, task_name, created_by, handled_by, 
    status, priority, comments, start_date, end_date, 
    description, file_attachment
) 
SELECT 
    p.id, p.project_name, 'Frontend Development', 'John Smith', 'ES001',
    'Completed', 'High', 'React-based responsive UI with modern design patterns', '2024-01-15', '2024-03-15',
    'Develop responsive user interface using React with shopping cart, product catalog, and user authentication', 'frontend_specs.pdf'
FROM projects p WHERE p.project_name = 'E-Commerce Platform'
UNION ALL
SELECT 
    p.id, p.project_name, 'Payment Integration', 'John Smith', 'ES002',
    'Completed', 'High', 'Integrated Stripe, PayPal, and Razorpay payment gateways', '2024-03-16', '2024-04-30',
    'Integrate multiple payment gateways including Stripe, PayPal, and local payment methods', 'payment_integration.pdf'
FROM projects p WHERE p.project_name = 'E-Commerce Platform'
UNION ALL
SELECT 
    p.id, p.project_name, 'Testing & Deployment', 'John Smith', 'ES003',
    'Completed', 'Medium', 'Comprehensive testing completed with 95% code coverage', '2024-05-01', '2024-06-15',
    'Comprehensive testing including unit tests, integration tests, and production deployment', 'testing_report.pdf'
FROM projects p WHERE p.project_name = 'E-Commerce Platform'
UNION ALL
SELECT 
    p.id, p.project_name, 'iOS App Development', 'Sarah Johnson', 'ES004',
    'Completed', 'High', 'Native iOS app with biometric authentication and secure transactions', '2024-02-01', '2024-05-20',
    'Native iOS application development with biometric authentication and secure banking features', 'ios_development.pdf'
FROM projects p WHERE p.project_name = 'Mobile Banking App'
UNION ALL
SELECT 
    p.id, p.project_name, 'Android App Development', 'Sarah Johnson', 'ES005',
    'Completed', 'High', 'Android app with fingerprint and face recognition security', '2024-02-15', '2024-06-10',
    'Native Android application development with biometric security and banking functionalities', 'android_development.pdf'
FROM projects p WHERE p.project_name = 'Mobile Banking App'
UNION ALL
SELECT 
    p.id, p.project_name, 'Security Implementation', 'Sarah Johnson', 'ES006',
    'Completed', 'High', 'End-to-end encryption and multi-factor authentication implemented', '2024-06-11', '2024-07-30',
    'Implement advanced security features including encryption, biometric authentication, and fraud detection', 'security_implementation.pdf'
FROM projects p WHERE p.project_name = 'Mobile Banking App'
UNION ALL
SELECT 
    p.id, p.project_name, 'Database Design', 'Mike Wilson', 'ES007',
    'Completed', 'Medium', 'Optimized database schema with proper indexing and relationships', '2024-03-10', '2024-06-15',
    'Design and implement CRM database schema with customer, lead, and sales data structures', 'database_design.pdf'
FROM projects p WHERE p.project_name = 'CRM System'
UNION ALL
SELECT 
    p.id, p.project_name, 'Lead Management Module', 'Mike Wilson', 'ES008',
    'In Progress', 'High', 'Lead scoring algorithm and automated follow-up system in development', '2024-06-16', '2024-08-30',
    'Develop lead tracking, scoring, and conversion features with automated workflow management', 'lead_management.pdf'
FROM projects p WHERE p.project_name = 'CRM System'
UNION ALL
SELECT 
    p.id, p.project_name, 'Reporting Dashboard', 'Mike Wilson', 'ES009',
    'Not Started', 'Medium', 'Interactive dashboard with real-time sales analytics planned', '2024-09-01', '2024-09-15',
    'Create comprehensive sales analytics and reporting dashboard with interactive visualizations', 'reporting_specs.pdf'
FROM projects p WHERE p.project_name = 'CRM System'
UNION ALL
SELECT 
    p.id, p.project_name, 'Barcode Scanner Integration', 'Lisa Brown', 'ES010',
    'In Progress', 'High', 'QR code and barcode scanning functionality being implemented', '2024-04-05', '2024-08-15',
    'Implement barcode and QR code scanning for inventory tracking and product identification', 'barcode_integration.pdf'
FROM projects p WHERE p.project_name = 'Inventory Management'
UNION ALL
SELECT 
    p.id, p.project_name, 'Stock Management', 'Lisa Brown', 'ES011',
    'In Progress', 'Medium', 'Real-time stock level monitoring with automated alerts', '2024-08-16', '2024-09-30',
    'Develop stock level monitoring, automated reorder points, and inventory alerts system', 'stock_management.pdf'
FROM projects p WHERE p.project_name = 'Inventory Management'
UNION ALL
SELECT 
    p.id, p.project_name, 'Supplier Integration', 'Lisa Brown', 'ES001',
    'Not Started', 'Medium', 'API integration with major suppliers for automated ordering', '2024-10-01', '2024-10-20',
    'Connect with supplier APIs for automated purchase orders and inventory replenishment', 'supplier_integration.pdf'
FROM projects p WHERE p.project_name = 'Inventory Management'
UNION ALL
SELECT 
    p.id, p.project_name, 'Employee Portal UI', 'David Lee', 'ES002',
    'In Progress', 'Medium', 'Modern responsive design with intuitive user experience', '2024-05-20', '2024-09-10',
    'Design and develop employee self-service interface with modern UI/UX principles', 'portal_ui_design.pdf'
FROM projects p WHERE p.project_name = 'HR Portal'
UNION ALL
SELECT 
    p.id, p.project_name, 'Leave Management System', 'David Lee', 'ES003',
    'In Progress', 'High', 'Automated approval workflow with manager notifications', '2024-09-11', '2024-10-05',
    'Implement leave application, approval workflow, and calendar integration system', 'leave_management.pdf'
FROM projects p WHERE p.project_name = 'HR Portal'
UNION ALL
SELECT 
    p.id, p.project_name, 'Payroll Integration', 'David Lee', 'ES004',
    'Not Started', 'Medium', 'Integration with existing payroll system for salary slips', '2024-10-06', '2024-11-01',
    'Connect with existing payroll system for salary information and tax calculations', 'payroll_integration.pdf'
FROM projects p WHERE p.project_name = 'HR Portal'
UNION ALL
SELECT 
    p.id, p.project_name, 'Data Pipeline Setup', 'Emma Davis', 'ES005',
    'In Progress', 'High', 'ETL processes configured for multiple data sources', '2024-06-01', '2024-10-15',
    'Configure ETL processes for data ingestion from multiple sources and data warehousing', 'data_pipeline.pdf'
FROM projects p WHERE p.project_name = 'Data Analytics Dashboard'
UNION ALL
SELECT 
    p.id, p.project_name, 'Visualization Components', 'Emma Davis', 'ES006',
    'In Progress', 'Medium', 'Interactive charts and graphs with drill-down capabilities', '2024-10-16', '2024-11-30',
    'Develop interactive charts, graphs, and visualization components for business intelligence', 'visualization_specs.pdf'
FROM projects p WHERE p.project_name = 'Data Analytics Dashboard'
UNION ALL
SELECT 
    p.id, p.project_name, 'Real-time Updates', 'Emma Davis', 'ES007',
    'Not Started', 'High', 'WebSocket implementation for live data streaming', '2024-12-01', '2024-12-15',
    'Implement live data streaming and real-time dashboard updates using WebSocket technology', 'realtime_updates.pdf'
FROM projects p WHERE p.project_name = 'Data Analytics Dashboard'
UNION ALL
SELECT 
    p.id, p.project_name, 'Vulnerability Scanner', 'Robert Taylor', 'ES008',
    'In Progress', 'High', 'OWASP Top 10 vulnerability detection with custom rules', '2024-07-15', '2024-11-20',
    'Develop automated security scanning tools for vulnerability detection and assessment', 'vulnerability_scanner.pdf'
FROM projects p WHERE p.project_name = 'Security Audit System'
UNION ALL
SELECT 
    p.id, p.project_name, 'Compliance Reporting', 'Robert Taylor', 'ES009',
    'Not Started', 'Medium', 'ISO 27001 and SOC 2 compliance report generation', '2024-11-21', '2024-12-30',
    'Generate comprehensive security compliance reports for various industry standards', 'compliance_reporting.pdf'
FROM projects p WHERE p.project_name = 'Security Audit System'
UNION ALL
SELECT 
    p.id, p.project_name, 'Penetration Testing', 'Robert Taylor', 'ES010',
    'Not Started', 'High', 'Automated penetration testing with detailed vulnerability reports', '2024-12-31', '2025-01-15',
    'Conduct comprehensive automated penetration testing and security assessment', 'penetration_testing.pdf'
FROM projects p WHERE p.project_name = 'Security Audit System'
UNION ALL
SELECT 
    p.id, p.project_name, 'Infrastructure Assessment', 'Jennifer White', 'ES011',
    'In Progress', 'High', 'Current system analysis and cloud readiness assessment', '2024-08-01', '2024-11-30',
    'Analyze current systems for cloud readiness and migration complexity assessment', 'infrastructure_assessment.pdf'
FROM projects p WHERE p.project_name = 'Cloud Migration'
UNION ALL
SELECT 
    p.id, p.project_name, 'Migration Strategy', 'Jennifer White', 'ES001',
    'Not Started', 'High', 'Phased migration approach with minimal downtime strategy', '2024-12-01', '2025-01-15',
    'Develop comprehensive phased migration plan with risk mitigation strategies', 'migration_strategy.pdf'
FROM projects p WHERE p.project_name = 'Cloud Migration'
UNION ALL
SELECT 
    p.id, p.project_name, 'Cloud Deployment', 'Jennifer White', 'ES002',
    'Not Started', 'Medium', 'AWS/Azure deployment with auto-scaling and monitoring', '2025-01-16', '2025-02-28',
    'Deploy applications to cloud infrastructure with scalability and monitoring setup', 'cloud_deployment.pdf'
FROM projects p WHERE p.project_name = 'Cloud Migration'
UNION ALL
SELECT 
    p.id, p.project_name, 'API Documentation', 'Kevin Martinez', 'ES003',
    'In Progress', 'Medium', 'OpenAPI specification with interactive documentation', '2024-09-10', '2024-12-20',
    'Create comprehensive API documentation with examples and interactive testing interface', 'api_documentation.pdf'
FROM projects p WHERE p.project_name = 'API Gateway'
UNION ALL
SELECT 
    p.id, p.project_name, 'Rate Limiting', 'Kevin Martinez', 'ES004',
    'Not Started', 'High', 'Intelligent rate limiting with user-based quotas', '2024-12-21', '2025-01-30',
    'Implement API rate limiting, throttling, and quota management system', 'rate_limiting.pdf'
FROM projects p WHERE p.project_name = 'API Gateway'
UNION ALL
SELECT 
    p.id, p.project_name, 'Monitoring Setup', 'Kevin Martinez', 'ES005',
    'Not Started', 'Medium', 'Real-time API monitoring with alerting and analytics', '2025-01-31', '2025-02-15',
    'Configure comprehensive API monitoring, logging, and alerting system', 'monitoring_setup.pdf'
FROM projects p WHERE p.project_name = 'API Gateway'
UNION ALL
SELECT 
    p.id, p.project_name, 'Model Training Pipeline', 'Amanda Garcia', 'ES006',
    'Not Started', 'High', 'Automated ML pipeline with hyperparameter tuning', '2024-10-01', '2025-01-15',
    'Setup automated ML model training pipeline with experiment tracking and versioning', 'ml_pipeline.pdf'
FROM projects p WHERE p.project_name = 'Machine Learning Platform'
UNION ALL
SELECT 
    p.id, p.project_name, 'Feature Engineering', 'Amanda Garcia', 'ES007',
    'Not Started', 'Medium', 'Automated feature selection and transformation pipeline', '2025-01-16', '2025-03-01',
    'Develop automated feature extraction, selection, and preprocessing pipeline', 'feature_engineering.pdf'
FROM projects p WHERE p.project_name = 'Machine Learning Platform'
UNION ALL
SELECT 
    p.id, p.project_name, 'Model Deployment', 'Amanda Garcia', 'ES008',
    'Not Started', 'High', 'Containerized model deployment with A/B testing capabilities', '2025-03-02', '2025-04-30',
    'Deploy trained models to production environment with monitoring and A/B testing', 'model_deployment.pdf'
FROM projects p WHERE p.project_name = 'Machine Learning Platform';

SELECT 'Tasks added successfully!' as message;