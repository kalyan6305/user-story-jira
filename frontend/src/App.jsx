import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Backlog from "./pages/Backlog";
import Issues from "./pages/Issues";
import AllUserStories from "./pages/AllUserStories";
import Board from "./pages/Board";
import Home from "./pages/Home";
import Timeline from "./pages/Timeline";
import Calendar from "./pages/Calendar";
import LandingPage from "./pages/LandingPage";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const API = "http://localhost:8000";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("landing"); // Default start at Landing Page
  const [stories, setStories] = useState([]);
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [targetStory, setTargetStory] = useState(null);
  const [storyIdParam, setStoryIdParam] = useState(null);

  // 🔹 Init User session
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setPage(parsedUser.role === "admin" ? "home" : "dashboard");
    }
    // No else: default is already "landing"
  }, []);

  /* 🔹 Initialize from URL params */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get("page");
    const projectIdParam = params.get("projectId");
    const storyId = params.get("storyId");

    if (pageParam) {
      setPage(pageParam);
    } // else handled by auth

    if (projectIdParam) {
      setCurrentProject(Number(projectIdParam));
    }
    if (storyId) {
      setStoryIdParam(Number(storyId));
    }
  }, []);

  /* 🔹 Load all stories */
  const loadStories = () => {
    fetch(`${API}/user-story`)
      .then(res => res.json())
      .then(data => setStories(data))
      .catch(err => console.error("Failed to load stories", err));
  };

  /* 🔹 Load all projects */
  const loadProjects = () => {
    fetch(`${API}/project`)
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => console.error("Failed to load projects", err));
  };

  /* 🔹 Navigate to a specific story from search */
  const navigateToStory = (story) => {
    setTargetStory(story);
    setPage("issues");
  };

  useEffect(() => {
    if (user) {
      loadStories();
      loadProjects();

      // Realtime polling
      const interval = setInterval(() => {
        loadStories();
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [user]);

  /* 🔹 Filter stories by selected project and assignee */
  const [assigneeFilter, setAssigneeFilter] = useState(null);
  const [assigneeFilterName, setAssigneeFilterName] = useState(null); // unused but keeping if needed

  const filteredStories = stories.filter(s => {
    const matchProject = currentProject ? s.project_id === currentProject : true;
    const matchAssignee = assigneeFilter ? s.assignee === assigneeFilter : true;

    // RBAC: If regular user, only show assigned tasks
    // If admin, show all
    let rbacFilter = true;
    if (user && user.role === "user") {
      rbacFilter = s.assignee === user.full_name;
    }

    return matchProject && matchAssignee && rbacFilter;
  });

  const currentProjectName = currentProject
    ? projects.find(p => p.id === currentProject)?.project_name
    : null;

  // AUTH PAGES
  if (!user && page === "landing") {
    return <LandingPage setPage={setPage} />;
  }

  if (!user && page === "signup") {
    return <Signup setPage={setPage} setUser={setUser} />;
  }

  if (!user || page === "login") {
    return <Login setPage={setPage} setUser={setUser} />;
  }

  return (
    <div style={{ height: "100vh", fontFamily: "Arial" }}>

      {/* ===== TOP NAVBAR ===== */}
      <Navbar
        user={user}
        setUser={setUser}
        setStories={setStories}
        stories={stories}
        projects={projects}
        refreshProjects={loadProjects}
        navigateToStory={navigateToStory}
        currentProjectId={currentProject}
        assigneeFilter={assigneeFilter}
        setAssigneeFilter={setAssigneeFilter}
        setPage={setPage}
      />

      {/* ===== BELOW NAVBAR AREA ===== */}
      <div style={{ display: "flex", height: "calc(100vh - 57px)" }}>

        {/* SIDEBAR */}
        {page !== "home" && (
          <Sidebar
            projects={projects}
            setPage={setPage}
            setCurrentProject={setCurrentProject}
            page={page}
            currentProjectId={currentProject}
          />
        )}

        {/* MAIN CONTENT */}
        <div
          style={{
            flex: 1,
            padding: "20px",
            overflowY: "auto",
            background: "#fafbfc",
          }}
        >
          {page === "home" && (
            <Home
              setPage={setPage}
              projects={projects}
              refreshProjects={loadProjects}
              setCurrentProject={setCurrentProject}
              user={user}
            />
          )}
          {page === "dashboard" && <Dashboard stories={filteredStories} />}

          {page === "backlog" && (
            <Backlog
              user={user}
              stories={filteredStories}
              projectName={currentProjectName}
              projectId={currentProject}
              refreshStories={loadStories}
            />
          )}

          {page === "issues" && <Issues targetStory={targetStory} targetStoryId={storyIdParam} />}
          {page === "all-stories" && <AllUserStories />}
          {page === "board" && <Board stories={filteredStories} projectId={currentProject} refresh={loadStories} />}
          {page === "timeline" && <Timeline />}
          {page === "calendar" && <Calendar stories={filteredStories} />}
          {page === "reports" && <Reports stories={filteredStories} />}
        </div>
      </div>
    </div>
  );
}
