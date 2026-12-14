import { useLocation, useNavigate, useNavigationType } from "react-router";
import { CloseEyesScreen } from "./CloseEyesScreen";
import { EmotionWheelScreen } from "./EmotionWheelScreen";
import { PlaceBubblesScreen } from "./PlaceBubblesScreen";
import { PersonScreen } from "./PersonScreen";
import { FeelingSliderScreen } from "./FeelingSliderScreen";
import { ScrollToScaleScreen } from "./ScrollToScaleScreen";
import { MakeSureScreen } from "./MakeSureScreen";
import { TodaysMomentsScreen } from "./TodaysMomentsScreen";
import { AllMomentsScreen } from "./AllMomentsScreen";
import { CollectionScreen } from "./CollectionScreen";
import { WeeklyReportScreen } from "./WeeklyReportScreen";
import { HistoryReportScreen } from "./HistoryReportScreen";

// The Figma prototype navigates by screen id; map those ids to routes.
export const SCREEN_PATHS: Record<string, string> = {
  home: "/home",
  collection: "/collection",
  todaysMoments: "/moments",
  allMoments: "/moments/all",
  journey: "/journey/map",
  journeyWeekly: "/journey/weekly",
  closeEyes: "/capture/close-eyes",
  emotionWheel: "/capture/emotion",
  placeBubbles: "/capture/place",
  person: "/capture/person",
  feelingSlider: "/capture/feeling",
  scrollScale: "/capture/found",
  makeSure: "/capture/confirm",
  weeklyReport: "/journey/report",
  historyReport: "/journey/history",
};

function useGo() {
  const navigate = useNavigate();
  return (id: string) => navigate(SCREEN_PATHS[id] ?? "/home");
}

function CloseEyes() {
  const navigate = useNavigate();
  const intro = (useLocation().state as { fromHome?: { rot: number } } | null)?.fromHome;
  return <CloseEyesScreen intro={intro} onNext={() => navigate(SCREEN_PATHS.emotionWheel, { state: { morph: true } })} onBack={() => navigate(-1)} />;
}
function Emotion() {
  const go = useGo();
  return <EmotionWheelScreen step={0} onNext={() => go("placeBubbles")} onClose={() => go("home")} />;
}
function Place() {
  const go = useGo();
  const navigate = useNavigate();
  return <PlaceBubblesScreen step={1} onNext={() => go("person")} onBack={() => navigate(-1)} onClose={() => go("home")} />;
}
function Person() {
  const go = useGo();
  const navigate = useNavigate();
  return <PersonScreen onNext={() => go("feelingSlider")} onBack={() => navigate(-1)} onClose={() => go("home")} />;
}
function Feeling() {
  const go = useGo();
  const navigate = useNavigate();
  return <FeelingSliderScreen onComplete={() => navigate(SCREEN_PATHS.scrollScale, { state: { morph: true, fromFeeling: true } })} onClose={() => go("home")} />;
}
function Found() {
  const go = useGo();
  const back = useNavigationType() === "POP";
  const enter = !back && !!(useLocation().state as { fromFeeling?: boolean } | null)?.fromFeeling;
  return <ScrollToScaleScreen enter={enter} onSave={() => go("makeSure")} onClose={() => go("home")} />;
}
function Confirm() {
  const go = useGo();
  const navigate = useNavigate();
  return <MakeSureScreen onSave={() => go("home")} onBack={() => navigate(-1)} onNotThis={() => navigate(-1)} />;
}
function Todays() {
  const go = useGo();
  return <TodaysMomentsScreen onNavigate={go} />;
}
function AllMoments() {
  const go = useGo();
  return <AllMomentsScreen onNavigate={go} />;
}

function WeeklyReport() {
  const go = useGo();
  return <WeeklyReportScreen onComplete={() => go("journey")} onClose={() => go("journeyWeekly")} />;
}
function HistoryReport() {
  const go = useGo();
  return <HistoryReportScreen onClose={() => go("journeyWeekly")} />;
}

export const flowRoutes = [
  { path: "journey/report", element: <WeeklyReport /> },
  { path: "journey/history", element: <HistoryReport /> },
  { path: "capture/close-eyes", element: <CloseEyes /> },
  { path: "capture/emotion", element: <Emotion /> },
  { path: "capture/place", element: <Place /> },
  { path: "capture/person", element: <Person /> },
  { path: "capture/feeling", element: <Feeling /> },
  { path: "capture/found", element: <Found /> },
  { path: "capture/confirm", element: <Confirm /> },
  { path: "moments", element: <Todays /> },
  { path: "moments/all", element: <AllMoments /> },
  { path: "collection", element: <CollectionScreen /> },
];
