// import { Layout, Typography } from "antd";

// const { Footer: AntFooter } = Layout;
// const { Text } = Typography;

// function Footer() {
//   const currentYear = new Date().getFullYear();

//   return (
//     <AntFooter className="footer">
//       <Text>
//         © {currentYear} My Personal Profile. All rights reserved.
//       </Text>
//     </AntFooter>
//   );
// }

// export default Footer;


import { Layout, Typography } from "antd";

const { Footer: AntFooter } = Layout;
const { Text } = Typography;

function Footer() {
  return (
    <AntFooter className="footer">
      <Text>
        Interactive Profile Dashboard
      </Text>
    </AntFooter>
  );
}

export default Footer;