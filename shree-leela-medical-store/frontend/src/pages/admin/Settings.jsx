import React, { useState } from "react";
import { Card, Button, Input, Loader, Modal } from "../../components/ui";

const Settings = () => {
  const [profile, setProfile] = useState({ name: "", email: "" });
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleProfileSave = () => {
    setLoading(true);
    // API call to update profile
    setTimeout(() => {
      setLoading(false);
      setModalOpen(true);
    }, 1000);
  };

  const handlePasswordChange = (e) => setPassword(e.target.value);

  const handlePasswordSave = () => {
    setLoading(true);
    // API call to update password
    setTimeout(() => {
      setLoading(false);
      setModalOpen(true);
    }, 1000);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <Card className="glassmorphism mb-6">
        <h2 className="font-semibold mb-2">Profile</h2>
        <Input name="name" value={profile.name} onChange={handleProfileChange} placeholder="Name" className="mb-2" />
        <Input name="email" value={profile.email} onChange={handleProfileChange} placeholder="Email" className="mb-2" />
        <Button onClick={handleProfileSave} disabled={loading}>
          {loading ? <Loader size="sm" /> : "Save Profile"}
        </Button>
      </Card>
      <Card className="glassmorphism">
        <h2 className="font-semibold mb-2">Change Password</h2>
        <Input type="password" value={password} onChange={handlePasswordChange} placeholder="New Password" className="mb-2" />
        <Button onClick={handlePasswordSave} disabled={loading}>
          {loading ? <Loader size="sm" /> : "Change Password"}
        </Button>
      </Card>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <div className="text-center p-4">Changes saved successfully!</div>
      </Modal>
    </div>
  );
};

export default Settings;
