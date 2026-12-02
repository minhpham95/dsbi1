import {
  Card,
  Avatar,
  Button,
  Typography,
  Badge,
  Space,
} from "antd";

import {
  LikeOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

function ProfileCard({ profile, onLike, onRemove }) {
  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="profile-card">
      <div className="profile-info">

        <Avatar className="profile-avatar">
          {initials}
        </Avatar>

        <div className="profile-details">
          <Text strong className="profile-name">
            {profile.name}
          </Text>

          <Text className="profile-role">
            {profile.role}
          </Text>

          {profile.isOnline ? (
            <Badge
              status="success"
              text="Online"
            />
          ) : (
            <Badge
              status="default"
              text="Offline"
            />
          )}
        </div>

        <Text className="likes-count">
          {profile.likes} likes
        </Text>

      </div>

      <Space className="profile-actions" size={8}>
        <Button
          className="like-button"
          icon={<LikeOutlined />}
          onClick={() => onLike(profile.id)}
        >
          Like
        </Button>

        <Button
          danger
          className="remove-button"
          icon={<DeleteOutlined />}
          onClick={() => onRemove(profile.id)}
        >
          Remove
        </Button>
      </Space>
    </Card>
  );
}

export default ProfileCard;