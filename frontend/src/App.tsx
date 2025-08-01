import {Route, Routes} from "react-router";
import Layout from "@components/Layout.tsx";
import RequireAuth from "@components/RequireAuth.tsx";
import LoginPage from "@pages/LoginPage";
import HomePage from "@pages/HomePage";
import UploadPage from "@pages/UploadPage";
import MissingPage from "@pages/MissingPadding";
import PostPage from "@pages/PostPage";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout/>}>
                {/* Public routes */}
                <Route path="/login" element={<LoginPage />} />

                {/* Protected routes */}
                <Route element={<RequireAuth/>}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/upload" element={<UploadPage />} />
                    <Route path="/posts/:postDocumentId" element={<PostPage />} />
                </Route>

                <Route path="*" element={<MissingPage />} />
            </Route>
        </Routes>
    );
}

export default App;