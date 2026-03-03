import React from 'react';
import UserLayout from '../../layouts/UserLayout';
import Button from '../../components/common/Button';

const Profile = () => (
  <UserLayout>
    <div className="max-w-xl mx-auto bg-glass rounded-2xl p-8 shadow-glass mt-8">
      <h2 className="text-2xl font-bold mb-6">Profile</h2>
      <form className="flex flex-col gap-4">
        <div>
          <label className="block mb-1 font-semibold">Name</label>
          <input className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-primary" placeholder="Your name" required />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input type="email" className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-primary" placeholder="Your email" required />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Contact</label>
          <input className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-primary" placeholder="Contact number" required />
        </div>
        <Button className="w-full mt-4">Update Profile</Button>
      </form>
    </div>
  </UserLayout>
);

export default Profile;
