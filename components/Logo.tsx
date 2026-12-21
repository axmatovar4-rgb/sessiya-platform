'use client';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-neon">
        <span className="text-2xl font-bold text-white">S</span>
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-primary-dark rounded-xl blur opacity-30 animate-pulse-slow" />
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold gradient-text">SESSIYA BOT</span>
        <span className="text-xs text-gray-400">Lotin tili platformasi</span>
      </div>
    </div>
  );
}
