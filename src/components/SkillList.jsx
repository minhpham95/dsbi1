import { Card, Progress, Typography, Tag } from "antd";

const { Title } = Typography;

function SkillList({ skills }) {
//   const skills = [
//     { id: 1, name: "HTML", level: 90, color: "orange" },
//     { id: 2, name: "CSS", level: 85, color: "blue" },
//     { id: 3, name: "JavaScript", level: 80, color: "gold" },
//     { id: 4, name: "ReactJS", level: 75, color: "cyan" },
//     { id: 5, name: "NodeJS", level: 65, color: "green" }
//   ];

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