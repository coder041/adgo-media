import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { storage } from '../utils/storage';
import { Card } from '../components/common/Card';
import { Input, TextArea } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { FiHome, FiFileText, FiUser, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [formData, setFormData] = useState({
    companyName: user?.companyName || '',
    contactPerson: user?.contactPerson || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      const updatedUser = {
        ...user,
        ...formData,
      };
      storage.saveUser(updatedUser);
      refreshUser();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  if (!user) return null;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Company Profile</h1>

      <Card>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Account Information</h2>
          <p className="text-gray-600">Manage your company profile and contact details</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Company Name"
            icon={<FiHome className="w-5 h-5" />}
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
          />

          <div>
            <Input
              label="Registration Number"
              icon={<FiFileText className="w-5 h-5" />}
              value={user.registrationNumber}
              disabled
              className="bg-gray-100"
            />
            <p className="mt-1 text-sm text-gray-500">Cannot be changed</p>
          </div>

          <div>
            <Input
              label="VAT Number"
              icon={<FiFileText className="w-5 h-5" />}
              value={user.vatNumber}
              disabled
              className="bg-gray-100"
            />
            <p className="mt-1 text-sm text-gray-500">Cannot be changed</p>
          </div>

          <Input
            label="Contact Person"
            icon={<FiUser className="w-5 h-5" />}
            value={formData.contactPerson}
            onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
          />

          <div>
            <Input
              label="Email"
              icon={<FiMail className="w-5 h-5" />}
              type="email"
              value={user.email}
              disabled
              className="bg-gray-100"
            />
            <p className="mt-1 text-sm text-gray-500">Cannot be changed</p>
          </div>

          <Input
            label="Phone"
            icon={<FiPhone className="w-5 h-5" />}
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />

          <div>
            <TextArea
              label="Address"
              icon={<FiMapPin className="w-5 h-5" />}
              rows={3}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <Button type="submit">Save Changes</Button>
            {saved && (
              <span className="text-green-600 text-sm font-medium">Changes saved successfully!</span>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
}

