import { Card, Row, Col, Statistic } from "antd";

function ProfileSummary({
  totalProfiles,
  onlineCount,
  offlineCount,
  visibleCount,
}) {
  return (
    <Card className="summary-card">
      <h3>Profile Summary</h3>

      <Row gutter={[16, 16]}>
        <Col span={12} md={6}>
          <Statistic
            title="Total profiles"
            value={totalProfiles}
          />
        </Col>

        <Col span={12} md={6}>
          <Statistic
            title="Online now"
            value={onlineCount}
          />
        </Col>

        <Col span={12} md={6}>
          <Statistic
            title="Offline"
            value={offlineCount}
          />
        </Col>

        <Col span={12} md={6}>
          <Statistic
            title="Visible"
            value={visibleCount}
          />
        </Col>
      </Row>
    </Card>
  );
}

export default ProfileSummary;