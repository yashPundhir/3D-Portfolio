import Scene3D from "./components/Scene3D";
import ResumePanel from "./components/ResumePanel";
import HeroCard from "./components/HeroCard";

function App() {
  return (
    <main className="relative h-screen w-screen bg-black">
      <HeroCard />

      <Scene3D />

      <ResumePanel />

      <div
        className="
  absolute
  bottom-6
  left-1/2
  -translate-x-1/2
  text-zinc-500
"
      >
        Click nodes to explore resume
      </div>
    </main>
  );
}

export default App;
