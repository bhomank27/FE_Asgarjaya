import React from 'react';

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center p-8" role="status" aria-label="Loading">
        <div className="w-12 h-12 border-4 border-asgar-primary border-t-transparent rounded-full animate-spin" />
    </div>
);

export default LoadingSpinner;
