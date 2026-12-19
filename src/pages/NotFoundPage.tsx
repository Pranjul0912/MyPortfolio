import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6 lg:px-8">
      <p className="font-mono text-xs tabular-nums text-[#60A5FA]">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-zinc-400">
        The page you requested does not exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3B82F6] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/projects"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-white/[0.12] bg-[#13131A] px-5 py-2.5 text-sm font-medium text-zinc-100 hover:border-white/[0.24] transition-colors"
        >
          Browse Projects
        </Link>
      </div>
    </div>
  );
}
