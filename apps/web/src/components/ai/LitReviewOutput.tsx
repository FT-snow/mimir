import React from 'react';

type Citation = {
  id: string;
  title: string;
  snippet: string;
};

export const LitReviewOutput = ({ citations }: { citations: Citation[] }) => {
  return (
    <div className="mt-2 text-sm border-t border-border pt-2">
      <h4 className="font-semibold mb-1">Citations</h4>
      <div className="flex flex-wrap gap-2">
        {citations.map(citation => (
          <span 
            key={citation.id} 
            className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-secondary text-secondary-foreground cursor-help"
            title={citation.snippet}
          >
            [{citation.id}] {citation.title}
          </span>
        ))}
      </div>
    </div>
  );
};
