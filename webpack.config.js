const path = require('path');

module.exports = {
  // ... other configurations
  resolve: {
    alias: {
      // Defines '@' to point to your 'src' directory
      '@': path.resolve(__dirname, 'src/'),
    },
    // Optional: ensures webpack looks for these extensions
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
  },
};
