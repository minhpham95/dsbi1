// import { useState } from "react";
// import { Card, Input, Button, Form } from "antd";
// import { PlusOutlined } from "@ant-design/icons";

// function AddProfileForm({ onAdd }) {
//   const [name, setName] = useState("");
//   const [role, setRole] = useState("");

//   const handleSubmit = () => {
//     const cleanName = name.trim();
//     const cleanRole = role.trim();

//     if (!cleanName || !cleanRole) {
//       return;
//     }

//     onAdd({
//       name: cleanName,
//       role: cleanRole,
//     });

//     // Reset input sau khi thêm thành công
//     setName("");
//     setRole("");
//   };

//   return (
//     <Card className="add-profile-card">
//       <h3>Add Profile</h3>

//       <Form onFinish={handleSubmit}>
//         <div className="add-profile-inputs">
//           <Form.Item
//             name="name"
//             className="form-item"
//             rules={[
//               { required: true, message: "Enter a name" },
//             ]}
//           >
//             <Input
//               placeholder="Name"
//               value={name}
//               onChange={(event) => setName(event.target.value)}
//             />
//           </Form.Item>

//           <Form.Item
//             name="role"
//             className="form-item"
//             rules={[
//               { required: true, message: "Enter a role" },
//             ]}
//           >
//             <Input
//               placeholder="Role"
//               value={role}
//               onChange={(event) => setRole(event.target.value)}
//             />
//           </Form.Item>

//           <Button
//             type="primary"
//             htmlType="submit"
//             icon={<PlusOutlined />}
//           >
//             Add
//           </Button>
//         </div>
//       </Form>

//       <small>
//         New profiles start Offline with 0 Likes.
//       </small>
//     </Card>
//   );
// }

// export default AddProfileForm;


import { useState } from "react";
import { Card, Input, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

function AddProfileForm({ onAdd }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = () => {
    const cleanName = name.trim();
    const cleanRole = role.trim();

    if (!cleanName || !cleanRole) {
      return;
    }

    onAdd({
      name: cleanName,
      role: cleanRole,
    });

    setName("");
    setRole("");
  };

  return (
    <Card className="add-profile-card">
      <h3>Add Profile</h3>

      <div className="add-profile-inputs">
        <Input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleSubmit}
        >
          Add
        </Button>
      </div>

      <small>
        New profiles start Offline with 0 Likes.
      </small>
    </Card>
  );
}

export default AddProfileForm;