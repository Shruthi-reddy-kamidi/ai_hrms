-- Add 10 Projects and 30 Tasks (3 per project)
-- Clear existing data first
DELETE FROM tasks;
DELETE FROM projects;

-- Insert 10 Projects with all fields populated
INSERT INTO projects (
    project_name, client_name, client_number, email, project_budget, 
    pip_name, milestone, start_date, end_date, description, 
    project_handled_by, team_members, priority, status, 
    company_logo, sop_eop_file
) VALUES
('E-Commerce Platform', 'TechCorp Solutions', '+91-9876543210', 'contact@techcorp.com', 2500000.00, 
 'John Smith', 'Phase 1 - MVP Launch', '2024-01-15', '2024-06-30', 'Complete online shopping platform with payment integration and inventory management', 
 'ES001', '["ES001", "ES002", "ES003"]', 'High', 'Completed', 
 'techcorp_logo.png', 'ecommerce_sop.pdf'),

('Mobile Banking App', 'SecureBank Ltd', '+91-9876543211', 'projects@securebank.com', 3200000.00, 
 'Sarah Johnson', 'Phase 2 - Security Implementation', '2024-02-01', '2024-08-15', 'Secure mobile banking application for iOS and Android with biometric authentication', 
 'ES002', '["ES002", "ES004", "ES005"]', 'High', 'Completed', 
 'securebank_logo.png', 'banking_sop.pdf'),

('CRM System', 'SalesForce Inc', '+91-9876543212', 'dev@salesforce.com', 1800000.00, 
 'Mike Wilson', 'Phase 1 - Core Features', '2024-03-10', '2024-09-20', 'Customer relationship management system for sales team with lead tracking and analytics', 
 'ES003', '["ES003", "ES007", "ES008"]', 'Medium', 'Active', 
 'salesforce_logo.png', 'crm_sop.pdf'),

('Inventory Management', 'LogiTech Warehouse', '+91-9876543213', 'ops@logitech.com', 2100000.00, 
 'Lisa Brown', 'Phase 1 - Barcode Integration', '2024-04-05', '2024-10-30', 'Warehouse inventory tracking and management system with real-time stock monitoring', 
 'ES004', '["ES004", "ES010", "ES011"]', 'Medium', 'Active', 
 'logitech_logo.png', 'inventory_sop.pdf'),

('HR Portal', 'HumanRes Corp', '+91-9876543214', 'hr@humanres.com', 1500000.00, 
 'David Lee', 'Phase 2 - Employee Self Service', '2024-05-20', '2024-11-15', 'Employee self-service portal with leave management, payroll access, and performance tracking', 
 'ES005', '["ES005", "ES002", "ES003"]', 'Medium', 'Active', 
 'humanres_logo.png', 'hr_sop.pdf'),

('Data Analytics Dashboard', 'DataViz Solutions', '+91-9876543215', 'analytics@dataviz.com', 2800000.00, 
 'Emma Davis', 'Phase 1 - Data Pipeline', '2024-06-01', '2024-12-31', 'Business intelligence dashboard with real-time reporting and interactive visualizations', 
 'ES006', '["ES006", "ES005", "ES007"]', 'High', 'Active', 
 'dataviz_logo.png', 'analytics_sop.pdf'),

('Security Audit System', 'CyberSec Pro', '+91-9876543216', 'security@cybersec.com', 3500000.00, 
 'Robert Taylor', 'Phase 1 - Vulnerability Scanner', '2024-07-15', '2025-01-30', 'Automated security scanning and vulnerability assessment with compliance reporting', 
 'ES007', '["ES007", "ES008", "ES009"]', 'High', 'Active', 
 'cybersec_logo.png', 'security_sop.pdf'),

('Cloud Migration', 'CloudTech Services', '+91-9876543217', 'cloud@cloudtech.com', 4200000.00, 
 'Jennifer White', 'Phase 1 - Infrastructure Assessment', '2024-08-01', '2025-03-15', 'Migration of legacy systems to cloud infrastructure with scalability and cost optimization', 
 'ES008', '["ES008", "ES011", "ES001"]', 'High', 'Active', 
 'cloudtech_logo.png', 'migration_sop.pdf'),

('API Gateway', 'IntegrationHub', '+91-9876543218', 'api@integrationhub.com', 1900000.00, 
 'Kevin Martinez', 'Phase 1 - Core Gateway', '2024-09-10', '2025-02-28', 'Centralized API management and routing system with rate limiting and monitoring', 
 'ES009', '["ES009", "ES003", "ES004"]', 'Medium', 'Active', 
 'integrationhub_logo.png', 'api_sop.pdf'),

('Machine Learning Platform', 'AI Innovations', '+91-9876543219', 'ml@aiinnovations.com', 5000000.00, 
 'Amanda Garcia', 'Phase 1 - Model Training Pipeline', '2024-10-01', '2025-05-30', 'AI/ML model training and deployment platform with automated feature engineering', 
 'ES010', '["ES010", "ES006", "ES001"]', 'High', 'Active', 
 'aiinnovations_logo.png', 'ml_sop.pdf');

-- Insert 30 Tasks (3 tasks per project) with all fields populated
INSERT INTO tasks (
    project_id, project_name, task_name, created_by, handled_by, 
    status, priority, comments, start_date, end_date, 
    description, file_attachment
) VALUES
-- Project 1 tasks (E-Commerce Platform)
(1, 'E-Commerce Platform', 'Frontend Development', 'John Smith', 'ES001', 
 'Completed', 'High', 'React-based responsive UI with modern design patterns', '2024-01-15', '2024-03-15', 
 'Develop responsive user interface using React with shopping cart, product catalog, and user authentication', 'frontend_specs.pdf'),

(1, 'E-Commerce Platform', 'Payment Integration', 'John Smith', 'ES002', 
 'Completed', 'High', 'Integrated Stripe, PayPal, and Razorpay payment gateways', '2024-03-16', '2024-04-30', 
 'Integrate multiple payment gateways including Stripe, PayPal, and local payment methods', 'payment_integration.pdf'),

(1, 'E-Commerce Platform', 'Testing & Deployment', 'John Smith', 'ES003', 
 'Completed', 'Medium', 'Comprehensive testing completed with 95% code coverage', '2024-05-01', '2024-06-15', 
 'Comprehensive testing including unit tests, integration tests, and production deployment', 'testing_report.pdf'),

-- Project 2 tasks (Mobile Banking App)
(2, 'Mobile Banking App', 'iOS App Development', 'Sarah Johnson', 'ES004', 
 'Completed', 'High', 'Native iOS app with biometric authentication and secure transactions', '2024-02-01', '2024-05-20', 
 'Native iOS application development with biometric authentication and secure banking features', 'ios_development.pdf'),

(2, 'Mobile Banking App', 'Android App Development', 'Sarah Johnson', 'ES005', 
 'Completed', 'High', 'Android app with fingerprint and face recognition security', '2024-02-15', '2024-06-10', 
 'Native Android application development with biometric security and banking functionalities', 'android_development.pdf'),

(2, 'Mobile Banking App', 'Security Implementation', 'Sarah Johnson', 'ES006', 
 'Completed', 'High', 'End-to-end encryption and multi-factor authentication implemented', '2024-06-11', '2024-07-30', 
 'Implement advanced security features including encryption, biometric authentication, and fraud detection', 'security_implementation.pdf'),

-- Project 3 tasks (CRM System)
(3, 'CRM System', 'Database Design', 'Mike Wilson', 'ES007', 
 'Completed', 'Medium', 'Optimized database schema with proper indexing and relationships', '2024-03-10', '2024-06-15', 
 'Design and implement CRM database schema with customer, lead, and sales data structures', 'database_design.pdf'),

(3, 'CRM System', 'Lead Management Module', 'Mike Wilson', 'ES008', 
 'In Progress', 'High', 'Lead scoring algorithm and automated follow-up system in development', '2024-06-16', '2024-08-30', 
 'Develop lead tracking, scoring, and conversion features with automated workflow management', 'lead_management.pdf'),

(3, 'CRM System', 'Reporting Dashboard', 'Mike Wilson', 'ES009', 
 'Not Started', 'Medium', 'Interactive dashboard with real-time sales analytics planned', '2024-09-01', '2024-09-15', 
 'Create comprehensive sales analytics and reporting dashboard with interactive visualizations', 'reporting_specs.pdf'),

-- Project 4 tasks (Inventory Management)
(4, 'Inventory Management', 'Barcode Scanner Integration', 'Lisa Brown', 'ES010', 
 'In Progress', 'High', 'QR code and barcode scanning functionality being implemented', '2024-04-05', '2024-08-15', 
 'Implement barcode and QR code scanning for inventory tracking and product identification', 'barcode_integration.pdf'),

(4, 'Inventory Management', 'Stock Management', 'Lisa Brown', 'ES011', 
 'In Progress', 'Medium', 'Real-time stock level monitoring with automated alerts', '2024-08-16', '2024-09-30', 
 'Develop stock level monitoring, automated reorder points, and inventory alerts system', 'stock_management.pdf'),

(4, 'Inventory Management', 'Supplier Integration', 'Lisa Brown', 'ES001', 
 'Not Started', 'Medium', 'API integration with major suppliers for automated ordering', '2024-10-01', '2024-10-20', 
 'Connect with supplier APIs for automated purchase orders and inventory replenishment', 'supplier_integration.pdf'),

-- Project 5 tasks (HR Portal)
(5, 'HR Portal', 'Employee Portal UI', 'David Lee', 'ES002', 
 'In Progress', 'Medium', 'Modern responsive design with intuitive user experience', '2024-05-20', '2024-09-10', 
 'Design and develop employee self-service interface with modern UI/UX principles', 'portal_ui_design.pdf'),

(5, 'HR Portal', 'Leave Management System', 'David Lee', 'ES003', 
 'In Progress', 'High', 'Automated approval workflow with manager notifications', '2024-09-11', '2024-10-05', 
 'Implement leave application, approval workflow, and calendar integration system', 'leave_management.pdf'),

(5, 'HR Portal', 'Payroll Integration', 'David Lee', 'ES004', 
 'Not Started', 'Medium', 'Integration with existing payroll system for salary slips', '2024-10-06', '2024-11-01', 
 'Connect with existing payroll system for salary information and tax calculations', 'payroll_integration.pdf'),

-- Project 6 tasks (Data Analytics Dashboard)
(6, 'Data Analytics Dashboard', 'Data Pipeline Setup', 'Emma Davis', 'ES005', 
 'In Progress', 'High', 'ETL processes configured for multiple data sources', '2024-06-01', '2024-10-15', 
 'Configure ETL processes for data ingestion from multiple sources and data warehousing', 'data_pipeline.pdf'),

(6, 'Data Analytics Dashboard', 'Visualization Components', 'Emma Davis', 'ES006', 
 'In Progress', 'Medium', 'Interactive charts and graphs with drill-down capabilities', '2024-10-16', '2024-11-30', 
 'Develop interactive charts, graphs, and visualization components for business intelligence', 'visualization_specs.pdf'),

(6, 'Data Analytics Dashboard', 'Real-time Updates', 'Emma Davis', 'ES007', 
 'Not Started', 'High', 'WebSocket implementation for live data streaming', '2024-12-01', '2024-12-15', 
 'Implement live data streaming and real-time dashboard updates using WebSocket technology', 'realtime_updates.pdf'),

-- Project 7 tasks (Security Audit System)
(7, 'Security Audit System', 'Vulnerability Scanner', 'Robert Taylor', 'ES008', 
 'In Progress', 'High', 'OWASP Top 10 vulnerability detection with custom rules', '2024-07-15', '2024-11-20', 
 'Develop automated security scanning tools for vulnerability detection and assessment', 'vulnerability_scanner.pdf'),

(7, 'Security Audit System', 'Compliance Reporting', 'Robert Taylor', 'ES009', 
 'Not Started', 'Medium', 'ISO 27001 and SOC 2 compliance report generation', '2024-11-21', '2024-12-30', 
 'Generate comprehensive security compliance reports for various industry standards', 'compliance_reporting.pdf'),

(7, 'Security Audit System', 'Penetration Testing', 'Robert Taylor', 'ES010', 
 'Not Started', 'High', 'Automated penetration testing with detailed vulnerability reports', '2024-12-31', '2025-01-15', 
 'Conduct comprehensive automated penetration testing and security assessment', 'penetration_testing.pdf'),

-- Project 8 tasks (Cloud Migration)
(8, 'Cloud Migration', 'Infrastructure Assessment', 'Jennifer White', 'ES011', 
 'In Progress', 'High', 'Current system analysis and cloud readiness assessment', '2024-08-01', '2024-11-30', 
 'Analyze current systems for cloud readiness and migration complexity assessment', 'infrastructure_assessment.pdf'),

(8, 'Cloud Migration', 'Migration Strategy', 'Jennifer White', 'ES001', 
 'Not Started', 'High', 'Phased migration approach with minimal downtime strategy', '2024-12-01', '2025-01-15', 
 'Develop comprehensive phased migration plan with risk mitigation strategies', 'migration_strategy.pdf'),

(8, 'Cloud Migration', 'Cloud Deployment', 'Jennifer White', 'ES002', 
 'Not Started', 'Medium', 'AWS/Azure deployment with auto-scaling and monitoring', '2025-01-16', '2025-02-28', 
 'Deploy applications to cloud infrastructure with scalability and monitoring setup', 'cloud_deployment.pdf'),

-- Project 9 tasks (API Gateway)
(9, 'API Gateway', 'API Documentation', 'Kevin Martinez', 'ES003', 
 'In Progress', 'Medium', 'OpenAPI specification with interactive documentation', '2024-09-10', '2024-12-20', 
 'Create comprehensive API documentation with examples and interactive testing interface', 'api_documentation.pdf'),

(9, 'API Gateway', 'Rate Limiting', 'Kevin Martinez', 'ES004', 
 'Not Started', 'High', 'Intelligent rate limiting with user-based quotas', '2024-12-21', '2025-01-30', 
 'Implement API rate limiting, throttling, and quota management system', 'rate_limiting.pdf'),

(9, 'API Gateway', 'Monitoring Setup', 'Kevin Martinez', 'ES005', 
 'Not Started', 'Medium', 'Real-time API monitoring with alerting and analytics', '2025-01-31', '2025-02-15', 
 'Configure comprehensive API monitoring, logging, and alerting system', 'monitoring_setup.pdf'),

-- Project 10 tasks (Machine Learning Platform)
(10, 'Machine Learning Platform', 'Model Training Pipeline', 'Amanda Garcia', 'ES006', 
 'Not Started', 'High', 'Automated ML pipeline with hyperparameter tuning', '2024-10-01', '2025-01-15', 
 'Setup automated ML model training pipeline with experiment tracking and versioning', 'ml_pipeline.pdf'),

(10, 'Machine Learning Platform', 'Feature Engineering', 'Amanda Garcia', 'ES007', 
 'Not Started', 'Medium', 'Automated feature selection and transformation pipeline', '2025-01-16', '2025-03-01', 
 'Develop automated feature extraction, selection, and preprocessing pipeline', 'feature_engineering.pdf'),

(10, 'Machine Learning Platform', 'Model Deployment', 'Amanda Garcia', 'ES008', 
 'Not Started', 'High', 'Containerized model deployment with A/B testing capabilities', '2025-03-02', '2025-04-30', 
 'Deploy trained models to production environment with monitoring and A/B testing', 'model_deployment.pdf');

SELECT 'Projects and Tasks added successfully!' as message;