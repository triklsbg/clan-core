import type { RouteDefinition } from "@solidjs/router/dist/types";
import { Onboarding } from "@/src/routes/Onboarding/Onboarding";

export const Routes: RouteDefinition[] = [
  {
    path: "/",
    component: Onboarding,
  },
];