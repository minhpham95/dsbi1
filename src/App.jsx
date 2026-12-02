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

  const handleRemove = (id) => {
    setProfiles((prevProfiles) =>
      prevProfiles.filter((profile) => profile.id !== id)
    );
  };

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

  const visibleProfiles = useMemo(() => {
    return profiles.filter((profile) => {
      // Search theo tên
      const matchesSearch = profile.name
        .toLowerCase()
        .includes(searchText.trim().toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "online" && profile.isOnline) ||
        (filter === "offline" && !profile.isOnline);

      return matchesSearch && matchesFilter;
    });
  }, [profiles, searchText, filter]);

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