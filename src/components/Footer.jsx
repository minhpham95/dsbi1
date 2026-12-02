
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