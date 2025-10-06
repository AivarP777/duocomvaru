import NewsFeed from "@/components/blog/NewsFeed";
import StudyCases from "@/components/blog/StudyCases";
import Clients from "@/components/blog/Clients";
import GlowDivider from "@/components/ui/GlowDivider";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <NewsFeed />
        
        <StudyCases />
       
        <Clients />
      </div>
    </main>
  );
}
