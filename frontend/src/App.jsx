import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import "./index.css";
import { Footer, Header, SideMenu } from "./components";
import { Outlet, useLocation, useParams } from "react-router-dom";
const Snowfall = lazy(() => import("react-snowfall"));

function App() {
  const { pathname } = useLocation();
  const scrollRef = useRef(null);
  const [show, setShow] = useState(false);

  const { category } = useParams();

  const [activeTab, setActiveTab] = useState(category ? category : "HOME");

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname]);

  const flowerImage = useMemo(() => {
    const img = new Image();
    img.src = '/assets/flower.png';
    img.onload = () => { };
    return img;
  }, []);


  return (
    <>
      <div
        ref={scrollRef}
        className={`h-dvh overflow-y-auto overflow-x-hidden transform-gpu`}
        spellCheck={false}
      >
        <Header activeTab={activeTab} setShow={setShow} setActiveTab={setActiveTab} />
        <main>
          <Outlet context={{ activeTab, setActiveTab, scrollRef }} />
        </main>
        <Footer setActiveTab={setActiveTab} scrollRef={scrollRef} />
      </div>
      <SideMenu activeTab={activeTab} setShow={setShow} setActiveTab={setActiveTab} show={show} />
      
      {flowerImage && (
        <Suspense fallback={null}>
          <Snowfall
            snowflakeCount={6}
            images={[flowerImage]}
            speed={[0.5, 1.5]}
            wind={[-0.5, 0.5]}
            radius={[10, 15]}
            className="absolute top-0 pointer-events-none"
            style={{
              zIndex: 9999,
              maskImage:
                "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
            }}
          />
        </Suspense>
      )}
    </>
  );
}

export default App;