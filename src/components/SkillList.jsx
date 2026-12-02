import { Card, Progress, Typography, Tag } from "antd";

const { Title } = Typography;

function SkillList({ skills }) {
  return (
    <Card className="skill-card">
      <Title level={4}>My Skills</Title>

      {skills.map((skill) => (
        <div key={skill.id} className="skill-item">
          <div className="skill-info">
            <Tag color="blue">{skill.name}</Tag>

            <span>{skill.level}%</span>
          </div>

          <Progress percent={skill.level} />
        </div>
      ))}
    </Card>
  );
}

export default SkillList;