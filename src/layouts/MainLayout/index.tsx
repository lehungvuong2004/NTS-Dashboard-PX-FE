import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import IKnowPopup from "../../components/IKnowPopup";
import { useAuth } from "../../features/auth/authHook";
import { useEffect, useRef } from "react";
import {
  getCurrentCategories,
  getCurrentInfo,
  useCategoriesSelector,
} from "../../features/generral/generralHooks";
import type { GenerralCategory } from "../../types";
import { DEFAULT_AUTO_SCROLL_PAGE_SPEED } from "../../constants";

type TabWithOrder = GenerralCategory & { stt?: number };

const sortTabsByStt = (a: TabWithOrder, b: TabWithOrder) => (a.stt ?? 0) - (b.stt ?? 0);

function buildNavigableTabs(tabs: TabWithOrder[]): TabWithOrder[] {
  const parentTabsByStt = tabs.filter((tab) => !tab.pid).sort(sortTabsByStt);
  const groupedTabs = parentTabsByStt.flatMap((parentTab) => {
    const childTabs = tabs.filter((tab) => tab.pid === parentTab.id).sort(sortTabsByStt);
    return [parentTab, ...childTabs];
  });
  return groupedTabs.filter((tab) => !!tab.path);
}

function getNextTabPath(tabs: TabWithOrder[], currentPath: string): string | null {
  const navigableTabs = buildNavigableTabs(tabs);
  if (!navigableTabs.length) {
    return null;
  }

  const currentIndex = navigableTabs.findIndex((tab) => tab.path === currentPath);
  const nextTab = currentIndex >= 0
    ? navigableTabs[(currentIndex + 1) % navigableTabs.length]
    : navigableTabs[0];

  return nextTab?.path ?? null;
}

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const categories = useCategoriesSelector();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number | null>(null);
  const scrollStartTimeoutRef = useRef<number | null>(null);
  const { hydrate, logout } = useAuth();

  const stopAutoScroll = () => {
    if (scrollRafRef.current !== null) {
      cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
    if (scrollStartTimeoutRef.current !== null) {
      window.clearTimeout(scrollStartTimeoutRef.current);
      scrollStartTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    const restored = hydrate();
    if (!restored) {
      logout();
    }
  }, []);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  useEffect(() => {
    stopAutoScroll();

    const params = new URLSearchParams(location.search);
    if (params.get("auto") !== "true") {
      return undefined;
    }

    const tocDoCuonTrang = getCurrentInfo()?.tocDoCuonTrang ?? DEFAULT_AUTO_SCROLL_PAGE_SPEED;
    if (tocDoCuonTrang <= 0) {
      return undefined;
    }

    const pixelsPerSecond = tocDoCuonTrang;
    const stopAfterBottomMs = 1500;
    const startDelayMs = 1000;
    let bottomSince: number | null = null;
    let lastFrameTime: number | null = null;

    const goToNextPage = () => {
      const tabs = categories ?? getCurrentCategories();
      if (!tabs?.length) {
        return;
      }

      const navigableTabs = buildNavigableTabs(tabs);
      if (navigableTabs.length <= 1) {
        return;
      }

      const nextPath = getNextTabPath(tabs, location.pathname);
      if (!nextPath || nextPath === location.pathname) {
        return;
      }

      navigate({ pathname: nextPath, search: "?auto=true" });
    };

    scrollStartTimeoutRef.current = window.setTimeout(() => {
      const scrollContainer = scrollContainerRef.current;
      if (!scrollContainer) {
        return;
      }

      const tick = (time: number) => {
        if (lastFrameTime === null) {
          lastFrameTime = time;
        }
        const deltaMs = time - lastFrameTime;
        lastFrameTime = time;

        const currentY = scrollContainer.scrollTop;
        const maxScrollY = Math.max(
          scrollContainer.scrollHeight - scrollContainer.clientHeight,
          0,
        );

        if (currentY >= maxScrollY - 2) {
          if (bottomSince === null) {
            bottomSince = time;
          }
          if (time - bottomSince >= stopAfterBottomMs) {
            stopAutoScroll();
            goToNextPage();
            return;
          }
          scrollRafRef.current = requestAnimationFrame(tick);
          return;
        }

        bottomSince = null;
        scrollContainer.scrollBy(0, (pixelsPerSecond * deltaMs) / 1000);
        scrollRafRef.current = requestAnimationFrame(tick);
      };

      scrollRafRef.current = requestAnimationFrame(tick);
    }, startDelayMs);

    return stopAutoScroll;
  }, [location.pathname, location.search, categories, navigate]);

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <Header />
      <div
        ref={scrollContainerRef}
        className="h-screen md:h-[calc(100vh-4.625rem-4rem-1px)] overflow-y-auto"
      >
        <Outlet />
      </div>
      <Footer />
      {getCurrentInfo().isIknow && <IKnowPopup />}
    </div>
  );
}
