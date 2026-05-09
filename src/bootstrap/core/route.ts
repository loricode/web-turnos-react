import { lazyWithPreload } from "./lazyWithPreload";
import type { AppRoute } from "./mapRoutes";
import { ProtectedRoute } from "./protectedRoute";

export const routes: AppRoute[] = [
  {
    path:'/login',
    component: lazyWithPreload(() => import("../../presentation/pages/auth/LoginPage"))
  },
  {
    path: "/",
    component: lazyWithPreload(() => import("../../presentation/pages/turn/TurnPage")),
  },
  {
    path:'/ticket',
    component: lazyWithPreload(() => import("../../presentation/pages/ticket/UserTicketPage")),
  },
  {
    path:'/typeTicket',
    component: lazyWithPreload(() => import("../../presentation/pages/ticket/TypeTicketPage")),
  },
  {
    path: "/dashboard",
    component: ProtectedRoute,
    children: [
      {
        component: lazyWithPreload(() =>
          import("../../presentation/layouts/DashboardLayout")
        ),
        children: [
          {
            path: "",
            component: lazyWithPreload(() =>
              import("../../presentation/pages/dashboard/home/HomePage")
            ),
          },
        ],
      },
    ],
  },
];