// Test imports to check for syntax errors
try {
  console.log('Testing admin-db-connector import...');
  const adminConnector = await import('./admin-db-connector.js');
  console.log('✓ admin-db-connector imported successfully');
  
  console.log('Testing admin-api import...');
  const adminAPI = await import('./admin-api.js');
  console.log('✓ admin-api imported successfully');
  
  console.log('All imports working!');
} catch (error) {
  console.error('Import error:', error);
}