"use client";

export default function SettingsPage() {
  return (
    <div className="flex flex-col flex-1 min-h-0 bg-bg-primary">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-8 pt-8 pb-16">
          <h1 className="font-serif text-3xl text-text-primary mb-8">
            Settings
          </h1>
          <div className="space-y-3">
            <div className="border border-border bg-card p-5">
              <h2 className="text-xs uppercase tracking-widest text-text-muted mb-2">
                API Configuration
              </h2>
              <p className="text-sm text-text-secondary">
                Backend API: <span className="text-accent-warm">http://localhost:8000</span>
              </p>
            </div>
            <div className="border border-border bg-card p-5">
              <h2 className="text-xs uppercase tracking-widest text-text-muted mb-2">
                Neo4j Graph Database
              </h2>
              <p className="text-sm text-text-secondary">
                Status: <span className="text-accent-terracotta">Not connected</span>
              </p>
              <p className="text-xs text-text-muted mt-2">
                Start with <span className="text-accent-warm">docker-compose up -d</span> in the project root.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
