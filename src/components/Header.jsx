// import { Layout, Typography } from "antd";

// const { Header: AntHeader } = Layout;
// const { Title } = Typography;

// function Header() {
//   const appName = "My Personal Profile";

//   return (
//     <AntHeader className="header">
//       <Title level={3} className="header-title">
//         {appName}
//       </Title>
//     </AntHeader>
//   );
// }

// export default Header;

import { Layout, Typography } from "antd";

const { Header: AntHeader } = Layout;
const { Text } = Typography;

function Header() {
  return (
    <AntHeader className="header">
      <Text className="header-title">
        PROFILE DASHBOARD
      </Text>

      <Text className="welcome-text">
        Welcome back, student
      </Text>
    </AntHeader>
  );
}

export default Header;