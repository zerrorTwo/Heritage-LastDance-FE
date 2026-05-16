import { Suspense, lazy } from "react";
import LoadingScreen from "~/components/common/LoadingScreen";

const VietnamMapExplorer = lazy(
  () => import("~/components/Map/VietnamMapExplorer"),
);

const Explore = () => {
  return (
    <section className="pt-navbar-mobile sm:pt-navbar bg-background min-h-screen flex flex-col">
      <Suspense
        fallback={<LoadingScreen fullScreen={false} message="Loading map..." />}
      >
        <div className="flex-1 flex flex-col overflow-hidden">
          <VietnamMapExplorer />
        </div>
      </Suspense>
    </section>
  );
};

export default Explore;
