import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import Navbar from "./Navbar";
import Hero from "./Hero";
import OpeningArrivalGate from "./OpeningArrivalGate";
import SignatureMenu from "./SignatureMenu";
import FoodFilmRunway from "./FoodFilmRunway";
import Philosophy from "./Philosophy";
import ChefCraft from "./ChefCraft";
import PrivateDining from "./PrivateDining";
import Gallery from "./Gallery";
import Testimonials from "./Testimonials";
import Reservation from "./Reservation";
import Visit from "./Visit";
import Footer from "./Footer";
import FullMenu from "./FullMenu";
import SignatureToFullMenuTransition from "./SignatureToFullMenuTransition";
import ExperienceShell, { SceneChapter } from "./ExperienceShell";
import MaisonConcierge from "./MaisonConcierge";
import OrderDrawer from "./order/OrderDrawer";
import OrderLauncher from "./order/OrderLauncher";
import { OrderProvider, useOrder, useOrderActions } from "./order/OrderProvider";
import MaisonScrollDirector from "./scroll/MaisonScrollDirector";
import SmokeTransition from "./scroll/SmokeTransition";

const maisonNoirScenes = [
  {
    id: "top",
    number: "01",
    title: "Arrival",
    label: "Opening Scene",
    marker: "ARRIVAL",
    mood: "Black velvet / gold fire",
    accent: "rgba(201,162,91,0.55)",
    glowA: "rgba(201,162,91,0.18)",
    glowB: "rgba(255,112,42,0.14)",
    x: "50%",
    y: "20%",
  },
  {
    id: "menu",
    number: "02",
    title: "Signature",
    label: "Featured Plates",
    marker: "SIGNATURE",
    mood: "First taste / house icons",
    accent: "rgba(246,211,139,0.52)",
    glowA: "rgba(201,162,91,0.15)",
    glowB: "rgba(255,146,72,0.12)",
    x: "20%",
    y: "62%",
  },
  {
    id: "full-menu",
    number: "03",
    title: "Course Theater",
    label: "Full Menu",
    marker: "COURSES",
    mood: "Guided route / fire / cellar",
    accent: "rgba(201,162,91,0.62)",
    glowA: "rgba(255,92,38,0.15)",
    glowB: "rgba(201,162,91,0.16)",
    x: "78%",
    y: "56%",
  },
  {
    id: "story",
    number: "04",
    title: "Philosophy",
    label: "The Room",
    marker: "ROOM",
    mood: "Restraint / patience / atmosphere",
    accent: "rgba(201,162,91,0.48)",
    glowA: "rgba(201,162,91,0.12)",
    glowB: "rgba(255,255,255,0.06)",
    x: "36%",
    y: "44%",
  },
  {
    id: "chef",
    number: "05",
    title: "Craft",
    label: "Open Flame",
    marker: "FIRE",
    mood: "Knife / ember / precision",
    accent: "rgba(255,105,42,0.58)",
    glowA: "rgba(255,92,38,0.18)",
    glowB: "rgba(201,162,91,0.12)",
    x: "80%",
    y: "36%",
  },
  {
    id: "private",
    number: "06",
    title: "Private Dining",
    label: "The Cellar",
    marker: "CELLAR",
    mood: "Closed room / gold service",
    accent: "rgba(201,162,91,0.58)",
    glowA: "rgba(201,162,91,0.14)",
    glowB: "rgba(85,46,26,0.2)",
    x: "24%",
    y: "72%",
  },
  {
    id: "gallery",
    number: "07",
    title: "Gallery",
    label: "Visual Proof",
    marker: "DETAILS",
    mood: "Texture / smoke / glass",
    accent: "rgba(246,211,139,0.48)",
    glowA: "rgba(201,162,91,0.12)",
    glowB: "rgba(255,255,255,0.07)",
    x: "62%",
    y: "48%",
  },
  {
    id: "testimonials",
    number: "08",
    title: "Proof",
    label: "Guest Response",
    marker: "PROOF",
    mood: "Reputation / trust / memory",
    accent: "rgba(201,162,91,0.5)",
    glowA: "rgba(201,162,91,0.12)",
    glowB: "rgba(255,255,255,0.05)",
    x: "34%",
    y: "66%",
  },
  {
    id: "reserve",
    number: "09",
    title: "Reserve",
    label: "Book the Evening",
    marker: "RESERVE",
    mood: "Table held / room prepared",
    accent: "rgba(201,162,91,0.7)",
    glowA: "rgba(201,162,91,0.2)",
    glowB: "rgba(255,112,42,0.12)",
    x: "50%",
    y: "70%",
  },
  {
    id: "visit",
    number: "10",
    title: "Visit",
    label: "Final Details",
    marker: "VISIT",
    mood: "Address / hours / arrival",
    accent: "rgba(201,162,91,0.46)",
    glowA: "rgba(201,162,91,0.12)",
    glowB: "rgba(255,255,255,0.05)",
    x: "72%",
    y: "32%",
  },
];

function OrderChrome({ visible }) {
  const { cartCount, openDrawer } = useOrder();

  return (
    <>
      {createPortal(
        <Navbar cartCount={cartCount} onCartOpen={() => openDrawer("cart")} />,
        document.body
      )}
      {createPortal(<OrderLauncher visible={visible} />, document.body)}
      <OrderDrawer />
    </>
  );
}

function MaisonNoirContent() {
  const pageRef = useRef(null);
  const { openDrawer, openItemCustomizer } = useOrderActions();
  const openCart = useCallback(() => openDrawer("cart"), [openDrawer]);
  const [chromeMounted, setChromeMounted] = useState(false);
  const [floatingControlsVisible, setFloatingControlsVisible] = useState(true);
  const [privateDiningRequest, setPrivateDiningRequest] = useState(null);

  useEffect(() => {
    setChromeMounted(true);
  }, []);

  useEffect(() => {
    let rafId = null;
    let bounds = null;
    let visible = null;

    const updateFloatingControls = () => {
      rafId = null;

      const page = pageRef.current;
      if (!page) return;

      if (!bounds) {
        const rect = page.getBoundingClientRect();
        bounds = { top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY };
      }
      const controlLine = window.scrollY + window.innerHeight - 24;
      const nextVisible = bounds.top < controlLine && bounds.bottom > controlLine;
      if (nextVisible !== visible) {
        visible = nextVisible;
        setFloatingControlsVisible(nextVisible);
      }
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateFloatingControls);
    };

    updateFloatingControls();

    const invalidate = () => {
      bounds = null;
      scheduleUpdate();
    };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(invalidate) : null;
    if (pageRef.current) observer?.observe(pageRef.current);
    observer?.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", invalidate);
    window.addEventListener("load", invalidate);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }

      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", invalidate);
      window.removeEventListener("load", invalidate);
      observer?.disconnect();
    };
  }, []);

  return (
    <MaisonScrollDirector scenes={maisonNoirScenes}>
      <main
        ref={pageRef}
        data-maison-root
        className="relative bg-[#050505] text-[#F5F2EB] selection:bg-[#C9A25B] selection:text-black"
      >
        <ExperienceShell scenes={maisonNoirScenes}>
          <div
            className="pointer-events-none fixed inset-0 z-[60] opacity-[0.025]"
            style={{
              backgroundImage: "url('/images/MaisonNoir/branding/grain-tile.webp')",
            }}
          />
          <div className="pointer-events-none fixed inset-0 z-[59] bg-[radial-gradient(circle_at_50%_0%,rgba(201,162,91,0.08),transparent_35%)]" />

          <OpeningArrivalGate />

          <SceneChapter sceneId="top">
            <Hero />
          </SceneChapter>

          <SceneChapter sceneId="menu">
            <SignatureMenu />

            <FoodFilmRunway />
          </SceneChapter>

          <SignatureToFullMenuTransition />

          <SceneChapter sceneId="full-menu">
            <FullMenu onAddToCart={openItemCustomizer} />
          </SceneChapter>
          <SceneChapter sceneId="story">
            <Philosophy />
          </SceneChapter>

          <SceneChapter sceneId="chef">
            <ChefCraft />
          </SceneChapter>

          <SmokeTransition />

          <SceneChapter sceneId="private">
            <PrivateDining
              onRequestExperience={(experience) =>
                setPrivateDiningRequest({
                  id: experience.id,
                  title: experience.title,
                  note: experience.reservationNote,
                  requestedAt: Date.now(),
                })
              }
            />
          </SceneChapter>

          <SceneChapter sceneId="gallery">
            <Gallery />
          </SceneChapter>

          <SceneChapter sceneId="testimonials">
            <Testimonials />
          </SceneChapter>

          <SceneChapter sceneId="reserve">
            <Reservation privateDiningRequest={privateDiningRequest} />
          </SceneChapter>

          <SceneChapter sceneId="visit">
            <Visit />
          </SceneChapter>

          <Footer />
        </ExperienceShell>

        <MaisonConcierge
          visible={floatingControlsVisible}
          onStartOrder={openCart}
        />

        {chromeMounted ? <OrderChrome visible={floatingControlsVisible} /> : null}
      </main>
    </MaisonScrollDirector>
  );
}

export default function MaisonNoir() {
  return (
    <OrderProvider>
      <MaisonNoirContent />
    </OrderProvider>
  );
}
