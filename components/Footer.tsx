
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="text-center py-6 mt-12">
      <p className="text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} WordWise. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;