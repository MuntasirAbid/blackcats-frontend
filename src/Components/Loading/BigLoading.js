import React from 'react';

// Shown while a page waits for the server.
const BigLoading = () => (
    <div role="status" className="flex min-h-[40vh] items-center justify-center gap-3 text-muted">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-rule border-t-brand" aria-hidden="true"></span>
        Loading…
    </div>
);

export default BigLoading;
