import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PostsProvider } from "./context/PostsContext";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Login from "./components/auth/Login";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import PostsManagement from "./pages/PostsManagement";
import PostDetails from "./components/posts/PostDetails";
import Showroom from "./pages/Showroom";
import VehicleDetails from "./components/showroom/VehicleDetails";
import Profile from "./pages/Profile";
import ShowRoom from "./pages/Show-Room";
import UserSettings from "./components/profile/UserSettings";

function App() {
  return (
    <AuthProvider>
      <Router>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <PostsProvider>
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              </PostsProvider>
            }
          />
          <Route
            path="/profile"
            element={
              <PostsProvider>
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              </PostsProvider>
            }
          />
          <Route
            path="/posts"
            element={
              <PostsProvider>
                <ProtectedRoute>
                  <PostsManagement />
                </ProtectedRoute>
              </PostsProvider>
            }
          />
          <Route
            path="/posts/:code"
            element={
              <PostsProvider>
                <ProtectedRoute>
                  <PostDetails />
                </ProtectedRoute>
              </PostsProvider>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/showroom" element={
            <PostsProvider>
              <ProtectedRoute>
                <Showroom />
              </ProtectedRoute>
            </PostsProvider>
          } />
          <Route path="/show-room" element={
            <PostsProvider>
              <ProtectedRoute>
                <ShowRoom />
              </ProtectedRoute>
            </PostsProvider>
          } />
          <Route
            path="/show-room/vehicle/:id"
            element={
              <PostsProvider>
                <ProtectedRoute>
                  <VehicleDetails />
                </ProtectedRoute>
              </PostsProvider>
            }
          />
          <Route path="/user-settings" element={
            <PostsProvider>
              <ProtectedRoute>
                <UserSettings />
              </ProtectedRoute>
            </PostsProvider>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
