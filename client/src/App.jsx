import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import CollectionPage from "./pages/CollectionPage";
import GoalPage from "./pages/GoalPage";
import HomePage from "./pages/HomePage";
import JoinClubPage from "./pages/JoinClubPage";

const themes = {
  "weight-loss": {
    accent: "mint",
    eyebrow: "Lean and athletic",
    title: "Weight Loss",
    subtitle: "Lower-calorie meals and supplements that keep protein high while helping you cut body fat."
  },
  "muscle-build": {
    accent: "sky",
    eyebrow: "Strength and recovery",
    title: "Muscle Build",
    subtitle: "Balanced macros and recovery support for progressive overload, repair, and hypertrophy."
  },
  "weight-gain": {
    accent: "coral",
    eyebrow: "Mass and power",
    title: "Weight Gain",
    subtitle: "Calorie-dense fuel designed for surplus eating, faster recovery, and controlled mass gain."
  }
};

const collectionPages = {
  meals: {
    hero: {
      accent: "coral",
      eyebrow: "Chef-built meal plans",
      title: "Performance Meals",
      subtitle: "Route every visitor into a real meals page with stronger calls to action, clearer categories, and goal-based next steps.",
      sectionEyebrow: "Meal Categories",
      sectionTitle: "Meals built for training, not placeholder pages",
      sectionDescription:
        "This section groups the meal experience into practical buckets so visitors can jump from discovery to a goal-specific route without dead buttons.",
      asideCopy:
        "The older site had meal buttons that looked clickable but did not always lead somewhere useful. This route gives the project a reliable destination.",
      quickLinks: [
        { to: "/weight-loss", label: "Cutting meals" },
        { to: "/muscle-build", label: "Muscle-building meals" },
        { to: "/weight-gain", label: "Bulking meals" }
      ]
    },
    sections: [
      {
        eyebrow: "Lean prep",
        title: "Low-Calorie Trays",
        description: "High protein, tighter calories, and quick lunch formats for cutting phases.",
        points: ["Chicken, yogurt, and bowl-based options", "Easy macros for daily consistency", "Direct links into the weight-loss catalog"]
      },
      {
        eyebrow: "Recovery",
        title: "Muscle Meals",
        description: "Balanced carb and protein meals for strength work, performance blocks, and recovery days.",
        points: ["Steak, oats, and full post-workout plates", "Built to support progressive overload", "Connects to the muscle-build route"]
      },
      {
        eyebrow: "Surplus",
        title: "Bulk Plates",
        description: "Aggressive-calorie meals and shakes that make surplus eating easier.",
        points: ["Mass-gainer bowls and dense shakes", "Bigger carb loads for size phases", "Leads cleanly into the weight-gain page"]
      },
      {
        eyebrow: "Fast pickup",
        title: "Quick Add Picks",
        description: "A shortlist for visitors who want something simple without browsing every product card.",
        points: ["Fast visual scanning", "Mobile-friendly section cards", "No dead-end buttons"]
      }
    ]
  },
  supplements: {
    hero: {
      accent: "sky",
      eyebrow: "Support stack",
      title: "Supplements",
      subtitle: "A dedicated route for powders, recovery support, and stack guidance so supplement buttons no longer land on disconnected prototype pages.",
      sectionEyebrow: "Stack Design",
      sectionTitle: "Choose the supplement layer that fits the goal",
      sectionDescription:
        "This page works as a hub for pre-workout, recovery, and mass-support decisions instead of leaving users on isolated product mockups.",
      asideCopy:
        "The supplements destination now acts like a useful connector page inside the app, with clear paths into the main nutrition flows.",
      quickLinks: [
        { to: "/weight-loss", label: "Fat-loss support" },
        { to: "/muscle-build", label: "Recovery support" },
        { to: "/weight-gain", label: "Mass support" }
      ]
    },
    sections: [
      {
        eyebrow: "Recovery",
        title: "Protein Blends",
        description: "Fast, easy protein intake for post-workout recovery and meal gaps.",
        points: ["Clear recovery positioning", "Useful after training blocks", "Pairs with every goal page"]
      },
      {
        eyebrow: "Performance",
        title: "Pre-Workout Support",
        description: "Energy and focus stack ideas for lifting sessions and conditioning work.",
        points: ["Simple performance framing", "Made for training-day traffic", "Clean CTA routing"]
      },
      {
        eyebrow: "Mass phase",
        title: "Gain Support",
        description: "Calorie-dense shakes and mass-oriented add-ons for users chasing bodyweight increases.",
        points: ["Bulking-friendly support", "Faster path to high-calorie options", "Linked into weight-gain products"]
      },
      {
        eyebrow: "Cut phase",
        title: "Lean Support",
        description: "Lighter options for keeping protein high while calories stay controlled.",
        points: ["Useful for appetite control", "Favors high-protein decisions", "Linked into weight-loss products"]
      }
    ]
  },
  protocol: {
    hero: {
      accent: "mint",
      eyebrow: "Execution plan",
      title: "Nutrition Protocol",
      subtitle: "A cleaner destination for the training-phase flow, with sections that explain how to move from your goal to the right meals and support stack.",
      sectionEyebrow: "System Flow",
      sectionTitle: "From goal selection to daily plan",
      sectionDescription:
        "This route makes the app feel connected: start with the goal, review the right product mix, then add items to the plan from a page that explains the path.",
      asideCopy:
        "This replaces vague protocol links with a route that actually helps visitors move through the site.",
      quickLinks: [
        { to: "/", label: "Back to landing page" },
        { to: "/meals", label: "Open meals hub" },
        { to: "/supplements", label: "Open supplements hub" }
      ]
    },
    sections: [
      {
        eyebrow: "Step 1",
        title: "Pick Your Goal",
        description: "Start with the route that matches the current training block so filtering stays focused.",
        points: ["Weight loss", "Muscle build", "Weight gain"]
      },
      {
        eyebrow: "Step 2",
        title: "Review Macros",
        description: "Compare calories, protein, and carbs before adding anything to the plan.",
        points: ["Clear card-level nutrition", "Simple scanning on mobile", "No hidden navigation"]
      },
      {
        eyebrow: "Step 3",
        title: "Add Core Fuel",
        description: "Use meals for the calorie base and supplements for support around training and recovery.",
        points: ["Meals for the foundation", "Supplements as support", "Connected calls to action"]
      },
      {
        eyebrow: "Step 4",
        title: "Build Consistency",
        description: "Use the shared plan count and route-specific actions to stay in one experience.",
        points: ["Persistent plan feedback", "Stronger conversion flow", "Cleaner UX across pages"]
      }
    ]
  }
};

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/weight-loss" element={<GoalPage goal="weight-loss" theme={themes["weight-loss"]} />} />
        <Route path="/muscle-build" element={<GoalPage goal="muscle-build" theme={themes["muscle-build"]} />} />
        <Route path="/weight-gain" element={<GoalPage goal="weight-gain" theme={themes["weight-gain"]} />} />
        <Route path="/meals" element={<CollectionPage {...collectionPages.meals} />} />
        <Route path="/supplements" element={<CollectionPage {...collectionPages.supplements} />} />
        <Route path="/protocol" element={<CollectionPage {...collectionPages.protocol} />} />
        <Route path="/join-club" element={<JoinClubPage />} />
      </Route>
    </Routes>
  );
}
