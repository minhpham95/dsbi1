import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

function ProfileSearch({ searchText, onSearch }) {
  return (
    <Input
      size="large"
      placeholder="Search profiles by name..."
      prefix={<SearchOutlined />}
      value={searchText}
      onChange={(event) => onSearch(event.target.value)}
      allowClear
      className="search-input"
    />
  );
}

export default ProfileSearch;