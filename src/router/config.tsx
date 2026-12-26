import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import About from "../pages/about/page";
import Services from "../pages/services/page";
import Projects from "../pages/projects/page";
import Process from "../pages/process/page";
import Contact from "../pages/contact/page";
import Faq from "../pages/faq/page";
import Blog from "../pages/blog/page";
import GarageDoorCostPost from "../pages/blog/garage-door-installation-cost-fairfield-ca/page";
import GarageDoorRepairCostPost from "../pages/blog/garage-door-repair-cost-fairfield-ca/page";
import GarageDoorSpringReplacementCostPost from "../pages/blog/garage-door-spring-replacement-cost-fairfield-ca/page";
import GarageDoorSpringReplacementFairfieldPost from "../pages/blog/garage-door-spring-replacement-fairfield/page";
import GarageDoorMaintenanceTipsPost from "../pages/blog/garage-door-maintenance-tips/page";
import GarageDoorWontClosePost from "../pages/blog/garage-door-wont-close-fairfield-ca/page";
import GarageDoorOpenerInstallationPost from "../pages/blog/garage-door-opener-installation-fairfield-ca/page";
import HowLongDoGarageDoorsLastPost from "../pages/blog/how-long-do-garage-doors-last-fairfield-ca/page";
import GarageDoorNoisySqueakingPost from "../pages/blog/garage-door-noisy-squeaking-causes-fixes-fairfield-ca/page";
import NewGarageDoorCostPost from "../pages/blog/new-garage-door-cost-fairfield-ca/page";
import GarageDoorSpringReplacementProPost from "../pages/blog/garage-door-spring-replacement/page";
import GarageDoorMaterialsComparisonPost from "../pages/blog/garage-door-materials-comparison/page";
import GarageDoorOffTrackPost from "../pages/blog/garage-door-off-track-fairfield-ca/page";
import GarageDoorSecurityPost from "../pages/blog/garage-door-security-fairfield-ca/page";
import GarageDoorWontOpenPost from "../pages/blog/garage-door-wont-open-fairfield-ca/page";
import GarageDoorWeatherSealPost from "../pages/blog/garage-door-weather-seal-fairfield-ca/page";
import GarageDoorInsulationPost from "../pages/blog/garage-door-insulation-fairfield-ca/page";
import GarageDoorStylesPost from "../pages/blog/garage-door-styles-fairfield-ca/page";
import HowToChooseGarageDoorCompanyPost from "../pages/blog/how-to-choose-garage-door-company-fairfield/page";
import GarageDoorPanelReplacementVsNewDoorPost from "../pages/blog/garage-door-panel-replacement-vs-new-door-fairfield-ca/page";
import BrokenGarageDoorCablePost from "../pages/blog/broken-garage-door-cable-fairfield-ca/page";
import SpringReplacementService from "../pages/garage-door-spring-replacement-fairfield-ca/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/services",
    element: <Services />,
  },
  {
    path: "/garage-door-spring-replacement-fairfield-ca",
    element: <SpringReplacementService />,
  },
  {
    path: "/projects",
    element: <Projects />,
  },
  {
    path: "/process",
    element: <Process />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/faq",
    element: <Faq />,
  },
  {
    path: "/blog",
    element: <Blog />,
  },
  {
    path: "/blog/garage-door-installation-cost-fairfield-ca",
    element: <GarageDoorCostPost />,
  },
  {
    path: "/blog/garage-door-repair-cost-fairfield-ca",
    element: <GarageDoorRepairCostPost />,
  },
  {
    path: "/blog/garage-door-spring-replacement-cost-fairfield-ca",
    element: <GarageDoorSpringReplacementCostPost />,
  },
  {
    path: "/blog/garage-door-spring-replacement-fairfield",
    element: <GarageDoorSpringReplacementFairfieldPost />,
  },
  {
    path: "/blog/garage-door-maintenance-tips",
    element: <GarageDoorMaintenanceTipsPost />,
  },
  {
    path: "/blog/garage-door-wont-close-fairfield-ca",
    element: <GarageDoorWontClosePost />,
  },
  {
    path: "/blog/garage-door-opener-installation-fairfield-ca",
    element: <GarageDoorOpenerInstallationPost />,
  },
  {
    path: "/blog/how-long-do-garage-doors-last-fairfield-ca",
    element: <HowLongDoGarageDoorsLastPost />,
  },
  {
    path: "/blog/garage-door-noisy-squeaking-causes-fixes-fairfield-ca",
    element: <GarageDoorNoisySqueakingPost />,
  },
  {
    path: "/blog/new-garage-door-cost-fairfield-ca",
    element: <NewGarageDoorCostPost />,
  },
  {
    path: "/blog/garage-door-spring-replacement",
    element: <GarageDoorSpringReplacementProPost />,
  },
  {
    path: "/blog/garage-door-materials-comparison",
    element: <GarageDoorMaterialsComparisonPost />,
  },
  {
    path: "/blog/garage-door-off-track-fairfield-ca",
    element: <GarageDoorOffTrackPost />,
  },
  {
    path: "/blog/garage-door-security-fairfield-ca",
    element: <GarageDoorSecurityPost />,
  },
  {
    path: "/blog/garage-door-wont-open-fairfield-ca",
    element: <GarageDoorWontOpenPost />,
  },
  {
    path: "/blog/garage-door-weather-seal-fairfield-ca",
    element: <GarageDoorWeatherSealPost />,
  },
  {
    path: "/blog/garage-door-insulation-fairfield-ca",
    element: <GarageDoorInsulationPost />,
  },
  {
    path: "/blog/garage-door-styles-fairfield-ca",
    element: <GarageDoorStylesPost />,
  },
  {
    path: "/blog/how-to-choose-garage-door-company-fairfield",
    element: <HowToChooseGarageDoorCompanyPost />,
  },
  {
    path: "/blog/garage-door-panel-replacement-vs-new-door-fairfield-ca",
    element: <GarageDoorPanelReplacementVsNewDoorPost />,
  },
  {
    path: "/blog/broken-garage-door-cable-fairfield-ca",
    element: <BrokenGarageDoorCablePost />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;