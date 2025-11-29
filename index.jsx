// src/video-library/user/video-library-index.jsx
<Routes>
    <Route path="/" element={<VideoLibraryHome />} />
    <Route path="admin-login" element={<AdminLogin />} />
    <Route path="admin-dashboard" element={<AdminDashboard />} />
    <Route path="add-video" element={<AddVideo />} />
    <Route path="delete-video/:id" element={<DeleteVideo />} /> {/* ← Add this line */}
</Routes>
