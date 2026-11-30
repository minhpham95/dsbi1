// import { Card, Avatar, Typography, Tag, Button } from "antd";
// import { UserOutlined, MailOutlined, EnvironmentOutlined, LikeOutlined } from "@ant-design/icons";

// const { Title,Text, Paragraph } = Typography;

// function ProfileCard({ profile, onLike }) {
//     const displayName = profile.name.trim() || "Guest";
// //   const profile = {
// //     name: "Pham Le Minh",
// //     job: "Frontend Developer",
// //     email: "Minh.PhamLe@vn.bosch.com",
// //     location: "Ho Chi Minh City, Vietnam",
// //     description: "I am a passionate developer who enjoys building modern web applications using ReactJS."
// //   };

//   return (
//     <Card className="profile-card">
//       <Avatar size={80} icon={<UserOutlined />} />

//       <Title level={3}>{displayName}</Title>

//       <Tag color="blue">{profile.job}</Tag>

//       <p>
//         <Text type="secondary">Email: </Text>
//         {profile.email}
//       </p>

//       <div className="like-section">
//         <Button
//           type="primary"
//           icon={<LikeOutlined />}
//           onClick={() => onLike(profile.id)}
//         >
//           Like
//         </Button>

//         <Text strong>
//           {profile.likes} Likes
//         </Text>
//       </div>
//     </Card>
//   );
// }

// export default ProfileCard;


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