// import { useState } from "react";
// // import { Layout } from "antd";
// import { Layout, Input, Typography, Row, Col } from "antd";

// import Header from "./components/Header";
// import ProfileCard from "./components/ProfileCard";
// import SkillList from "./components/SkillList";
// import Footer from "./components/Footer";

// import "./App.css";

// function App() {

//   const [profiles, setProfiles] = useState([
//     {
//       id: 1,
//       name: "Anna",
//       job: "Frontend Developer",
//       email: "anna@gmail.com",
//       skills: [
//         { id: 1, name: "HTML", level: 90 },
//         { id: 2, name: "CSS", level: 85 },
//         { id: 3, name: "ReactJS", level: 80 },
//       ],
//       likes: 0,
//     },
//     {
//       id: 2,
//       name: "Ben",
//       job: "Backend Developer",
//       email: "ben@gmail.com",
//       skills: [
//         { id: 1, name: "NodeJS", level: 90 },
//         { id: 2, name: "Python", level: 85 },
//         { id: 3, name: "SQL", level: 75 },
//       ],
//       likes: 0,
//     },
//   ]);

//   const handleNameChange = (event) => {
//     const newName = event.target.value;

//     setProfiles((prevProfiles) =>
//       prevProfiles.map((profile) =>
//         profile.id === 1
//           ? { ...profile, name: newName }
//           : profile
//       )
//     );
//   };

//   const handleLike = (id) => {
//     setProfiles((prevProfiles) =>
//       prevProfiles.map((profile) =>
//         profile.id === id
//           ? { ...profile, likes: profile.likes + 1 }
//           : profile
//       )
//     );
//   };

//   return (
//     <Layout className="app-layout">
//       <Header />

//       <main className="main-content">
//         <div className="name-editor">
//           <Typography.Text strong>
//             Edit Anna's Name:
//           </Typography.Text>

//           <Input
//             value={profiles[0].name}
//             onChange={handleNameChange}
//             placeholder="Enter profile name"
//             allowClear
//           />

//           <Typography.Text type="secondary">
//             Display Name: {profiles[0].name.trim() || "Guest"}
//           </Typography.Text>
//         </div>
//         {/* <ProfileCard /> */}
//         {/* <SkillList /> */}

//         <Row gutter={[24, 24]}>
//           {profiles.map((profile) => (
//             <Col xs={24} md={12} key={profile.id}>
//               <ProfileCard
//                 profile={profile}
//                 onLike={handleLike}
//               />

//               <SkillList skills={profile.skills} />
//             </Col>
//           ))}
//         </Row>

//       </main>

//       <Footer />
//     </Layout>
//   );
// }

// export default App;



import { useState, useMemo } from "react";
import { Layout, Typography, Row, Col } from "antd";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProfileSearch from "./components/ProfileSearch";
import ProfileFilter from "./components/ProfileFilter";
import ProfileList from "./components/ProfileList";
import ProfileSummary from "./components/ProfileSummary";
import AddProfileForm from "./components/AddProfileForm";

import initialProfiles from "./data/initialProfiles";

import "./App.css";

const { Content } = Layout;
const { Text } = Typography;

function App() {
  // 1. State quản lý danh sách profiles
  const [profiles, setProfiles] = useState(initialProfiles);

  // 2. State tìm kiếm
  const [searchText, setSearchText] = useState("");

  // 3. State bộ lọc
  const [filter, setFilter] = useState("all");

  // 4. Xử lý Like
  const handleLike = (id) => {
    setProfiles((prevProfiles) =>
      prevProfiles.map((profile) =>
        profile.id === id
          ? {
              ...profile,
              likes: profile.likes + 1,
            }
          : profile
      )
    );
  };

  // 5. Xử lý Remove
  const handleRemove = (id) => {
    setProfiles((prevProfiles) =>
      prevProfiles.filter((profile) => profile.id !== id)
    );
  };

  // 6. Xử lý Add Profile
  const handleAdd = (newProfile) => {
    setProfiles((prevProfiles) => {
      const newId =
        prevProfiles.length > 0
          ? Math.max(...prevProfiles.map((profile) => profile.id)) + 1
          : 1;

      return [
        ...prevProfiles,
        {
          id: newId,
          name: newProfile.name,
          role: newProfile.role,
          isOnline: false,
          likes: 0,
        },
      ];
    });
  };

  // 7. Tìm kiếm và lọc profiles
  const visibleProfiles = useMemo(() => {
    return profiles.filter((profile) => {
      // Search theo tên
      const matchesSearch = profile.name
        .toLowerCase()
        .includes(searchText.trim().toLowerCase());

      // Filter theo trạng thái
      const matchesFilter =
        filter === "all" ||
        (filter === "online" && profile.isOnline) ||
        (filter === "offline" && !profile.isOnline);

      // Phải thỏa mãn cả Search và Filter
      return matchesSearch && matchesFilter;
    });
  }, [profiles, searchText, filter]);

  // 8. Tính toán Summary từ dữ liệu gốc
  const totalProfiles = profiles.length;

  const onlineCount = profiles.filter(
    (profile) => profile.isOnline
  ).length;

  const offlineCount = profiles.filter(
    (profile) => !profile.isOnline
  ).length;

  const visibleCount = visibleProfiles.length;

  return (
    <Layout className="app-layout">

      {/* Header */}
      <Header />

      <Content className="dashboard-content">

        {/* Search */}
        <ProfileSearch
          searchText={searchText}
          onSearch={setSearchText}
        />

        {/* Filter */}
        <div className="filter-row">
          <ProfileFilter
            filter={filter}
            onFilterChange={setFilter}
          />

          <Text type="secondary">
            {visibleCount} profiles shown
          </Text>
        </div>

        {/* Profile List */}
        <ProfileList
          profiles={visibleProfiles}
          onLike={handleLike}
          onRemove={handleRemove}
        />

        {/* Add Profile + Summary */}
        <Row gutter={[24, 24]} className="bottom-section">

          <Col xs={24} md={12}>
            <AddProfileForm onAdd={handleAdd} />
          </Col>

          <Col xs={24} md={12}>
            <ProfileSummary
              totalProfiles={totalProfiles}
              onlineCount={onlineCount}
              offlineCount={offlineCount}
              visibleCount={visibleCount}
            />
          </Col>

        </Row>

      </Content>

      {/* Footer */}
      <Footer />

    </Layout>
  );
}

export default App;