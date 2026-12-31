import Link from "next/link";

const NoStream: React.FC<{ href: string }> = ({ href }) => (
  <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
    <p>No licensed stream is available for this title yet.</p>
    <Link href={href} className="bg-primary text-primary-foreground rounded-full px-5 py-3">
      Back to details
    </Link>
  </div>
);

export default NoStream;
