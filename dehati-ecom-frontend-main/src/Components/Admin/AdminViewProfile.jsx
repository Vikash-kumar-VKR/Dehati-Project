import { useEffect, useState } from "react";
import api from "../../api/Oxios";

const AdminViewProfile = ({ user }) => {
  const [profile, setProfile] = useState(user);
  const [loading, setLoading] = useState(!user);

  useEffect(() => {
    if (profile) return; // ✅ already have data

    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("userToken");
        if (!token) return;

        const res = await api.get("api/auth/my-account", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProfile(res.data.responseBody);
      } catch (err) {
        console.error("Profile fetch failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [profile]);

  if (loading) {
    return <p className="text-gray-500">Loading profile...</p>;
  }

  if (!profile) {
    return <p className="text-red-500">No profile data</p>;
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
        <InfoItem label="Full Name" value={profile.fullName} />
        <InfoItem label="Email" value={profile.email} />
        <InfoItem label="Gender" value={profile.gender} />
        <InfoItem label="Phone Number" value={profile.phoneNumber} />
        <InfoItem label="State" value={profile.state} />
        <InfoItem label="City" value={profile.city} />
        <InfoItem label="District" value={profile.district} />
        <InfoItem label="Block" value={profile.block} />
        <div className="md:col-span-2">
          <InfoItem label="Street Address" value={profile.address || "N/A"} />
        </div>
        <InfoItem label="Zip Code" value={profile.zipCode || "N/A"} />
      </div>
    </div>
  );
};

const InfoItem = ({ label, value }) => (
  <div className="border-b border-gray-50 pb-2">
    <dt className="text-xs uppercase tracking-wider text-gray-400 font-bold">
      {label}
    </dt>
    <dd className="mt-1 text-base text-gray-800 font-medium">
      {value || "—"}
    </dd>
  </div>
);

export default AdminViewProfile;
