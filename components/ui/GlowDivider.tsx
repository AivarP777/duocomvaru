export default function GlowDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center ${className}`}>
      <div className="h-[6px] w-[214px] rounded-full bg-[radial-gradient(50%_200%_at_50%_50%,#A76BF2,transparent)]" />
    </div>
  );
}
