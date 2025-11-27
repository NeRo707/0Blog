// src/routes/index.tsx
import { createHashRouter } from "react-router";
import { Box } from "@mui/material";

// Pages
import CreateBlogPage from "../pages/CreateBlogPage";
import SignInPage from "../pages/SignInPage";
import SignUpPage from "../pages/SignUpPage";
import RootLayout from "../components/layout/RootLayout";
import { ProtectedRoute } from "../components/auth/ProtectedRoute";
import { LandingPage } from "../pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { BlogsPage } from "@/pages/BlogsPage";
import { PostPage } from "@/pages/PostPage";
import { ProfilePage } from "@/pages/ProfilePage";

export const router = createHashRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "blog",
        element: <BlogsPage />,
      },
      {
        path: "blog/:id",
        element: (
            <PostPage />
        ),
      },
      {
        path: "blogs/create",
        element: (
          <ProtectedRoute>
            <CreateBlogPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "profile/:userId",
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ), 
      },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "sign-in",
        element: <SignInPage />,
      },
      {
        path: "sign-up",
        element: <SignUpPage />,
      },
      {
        path: "about",
        element: <AboutPage />
      }
    ],
  },
  {
    path: "*",
    element: (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          fontSize: "1.25rem",
        }}
      >
        404 - Page Not Found
      </Box>
    ),
  },
]);
