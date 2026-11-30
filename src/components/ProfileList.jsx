import { Row, Col, Empty } from "antd";
import ProfileCard from "./ProfileCard";

function ProfileList({
  profiles,
  onLike,
  onRemove,
}) {
  // Không có kết quả
  if (profiles.length === 0) {
    return (
      <Empty
        description="No profiles found"
        className="empty-state"
      />
    );
  }

  return (
    <Row gutter={[24, 20]}>
      {profiles.map((profile) => (
        <Col xs={24} md={12} lg={8} key={profile.id}>
          <ProfileCard
            profile={profile}
            onLike={onLike}
            onRemove={onRemove}
          />
        </Col>
      ))}
    </Row>
  );
}

export default ProfileList;