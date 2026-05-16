import { lazy } from "react"
import { Navigate } from "react-router-dom"
import AdminLayout from "~/layout/AdminLayout"

const HeritageManagement = lazy(() => import("~/pages/Admin/Heritage/HeritageManagement"))
const AddHeritage = lazy(() => import("~/pages/Admin/Heritage/AddHeritage"))
const HeritageDetail = lazy(() => import("~/pages/Admin/Heritage/HeritageDetail"))
const KnowledgeTestManagement = lazy(() => import("~/pages/Admin/Knowledge/KnowledgeTestManagement"))
const AddKnowledgeTest = lazy(() => import("~/pages/Admin/Knowledge/AddKnowledgeTest"))
const UpdateKnowledgeTest = lazy(() => import("~/pages/Admin/Knowledge/UpdateKnowledgeTest"))
const UserManagement = lazy(() => import("~/pages/Admin/User/UserManagement"))
const UserDetail = lazy(() => import("~/pages/Admin/User/UserDetail"))

const privateRoutes = [
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { path: "", element: <Navigate to="/admin/users" replace /> },
      { path: "users", element: <UserManagement /> },
      { path: "users/:id", element: <UserDetail /> },
      { path: "heritages", element: <HeritageManagement /> },
      { path: "/admin/heritages/new", element: <AddHeritage /> },
      { path: "/admin/heritages/:id", element: <HeritageDetail /> },
      { path: "/admin/knowledge-tests", element: <KnowledgeTestManagement /> },
      { path: "/admin/knowledge-tests/new", element: <AddKnowledgeTest /> },
      { path: "/admin/knowledge-tests/:id", element: <UpdateKnowledgeTest /> },
      { path: "/admin/knowledge-tests/edit/:id", element: <UpdateKnowledgeTest /> },
    ],
  },
]

export default privateRoutes
