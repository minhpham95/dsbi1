import { Segmented } from "antd";

function ProfileFilter({ filter, onFilterChange }) {
  return (
    <Segmented
      block
      value={filter}
      onChange={onFilterChange}
      options={[
        { label: "All", value: "all" },
        { label: "Online", value: "online" },
        { label: "Offline", value: "offline" },
      ]}
      className="profile-filter"
    />
  );
}

export default ProfileFilter;