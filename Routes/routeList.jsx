// src/Routes/routeList.js
import LoginPage from "../pages/LogInPage";
import RegistrationPage from "../pages/RegistrationPage";
import HomePage from "../pages/HomePage";
import InwardAdmin from "../pages/Admin/InwardAdmin";
import InwardAccounts from "../pages/Admin/InwardAccounts";
import InwardSearch from "../pages/Admin/InwardSearch";

// ----- Outward -----
import OutwardAdmin from "../pages/Admin/OutwardAdmin";
import OutwardAccounts from "../pages/Admin/OutwardAccounts";
import OutwardPrintAdmin from "../pages/Admin/OutwardPrintAdmin";
import OutwardPrintAccounts from "../pages/Admin/OutwardPrintAccounts";

// // ----- File Status -----
// import FileStatusAdmin from "../pages/FileStatus/FileStatusAdmin";
// import FileStatusAccounts from "../pages/FileStatus/FileStatusAccounts";

// // ----- Pending Files -----
// import PendingAdmin from "../pages/PendingFiles/PendingAdmin";
// import PendingAccounts from "../pages/PendingFiles/PendingAccounts";
  
// // ----- Tappal -----
// import TappalInward from "../pages/Tappal/TappalInward";
// import TappalDispatch from "../pages/Tappal/TappalDispatc h";
// import TappalSearch from "../pages/Tappal/TappalSearch";
// import PendingTappal from "../pages/Tappal/PendingTappal";
// import PrintTappal from "../pages/Tappal/PrintTappal";
// import TappalAdmin from "../pages/Tappal/TappalAdmin";
// import TappalAdminLogin from "../pages/Tappal/TappalAdminLogin";

// // ----- Admin -----
// import AdminMain from "../pages/AdminSection/AdminMain";
// import AdminAccounts from "../pages/AdminSection/AdminAccounts";

const routeList = [
  { path: "/", element: <LoginPage /> },
  { path: "/register", element: <RegistrationPage /> },
  { path: "/home", element: <HomePage />,
    children: [
      // ----- Inward -----
      { path: "inward/admin-branch", element: <InwardAdmin /> },
      { path: "inward/accounts-branch", element: <InwardAccounts /> },
      { path: "inward/search-inward", element: <InwardSearch /> },

      // ----- Outward -----
      { path: "outward/admin-branch", element: <OutwardAdmin /> },
      { path: "outward/accounts-branch", element: <OutwardAccounts /> },
      { path: "outward/print-outward-admin", element: <OutwardPrintAdmin /> },
      { path: "outward/print-outward-accounts", element: <OutwardPrintAccounts /> },
    //   // ----- File Status -----
    //   { path: "status/admin-branch", element: <FileStatusAdmin /> },
    //   { path: "status/accounts-branch", element: <FileStatusAccounts /> },

    //   // ----- Pending Files -----
    //   { path: "pending/admin-branch", element: <PendingAdmin /> },
    //   { path: "pending/accounts-branch", element: <PendingAccounts /> },

    //   // ----- Tappal -----
    //   { path: "tappal/tappal-inward", element: <TappalInward /> },
    //   { path: "tappal/tappal-dispatch", element: <TappalDispatch /> },
    //   { path: "tappal/tappal-search", element: <TappalSearch /> },
    //   { path: "tappal/pending-tappal", element: <PendingTappal /> },
    //   { path: "tappal/print-tappal", element: <PrintTappal /> },
    //   { path: "tappal/admin", element: <TappalAdmin /> },
    //   { path: "tappal/admin-login", element: <TappalAdminLogin /> },

    //   // ----- Admin -----
    //   { path: "admin/admin", element: <AdminMain /> },
    //   { path: "admin/accounts", element: <AdminAccounts /> },
    ],
  },
];

export default routeList;
