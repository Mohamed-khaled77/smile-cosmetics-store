import React from 'react';
import { useNavigate } from 'react-router-dom';

// 1. استدعاء مكونات shadcn/ui
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

// 2. استدعاء الأيقونات من lucide-react
import { LogOut } from 'lucide-react';

function ProfileInfo() {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  };

  if (!user) {
    return (
      <div className="py-8 text-center text-muted-foreground">
        Please log in to see your profile.
      </div>
    );
  }

  // --- الجزء المرئي (تم إعادة بنائه بالكامل) ---
  return (
    <div className="py-6">
      <Card>
        <CardHeader>
          <CardTitle>My Information</CardTitle>
          <CardDescription>Your personal account details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-muted-foreground">Full Name</span>
            <span className="text-lg">{user.name}</span>
          </div>
          <Separator />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-muted-foreground">Email</span>
            <span className="text-lg">{user.email}</span>
          </div>
          <Separator />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-muted-foreground">Role</span>
            <span className="text-lg capitalize">{user.role}</span>
          </div>
        </CardContent>
      </Card>
      <Button variant="destructive" onClick={handleLogout} className="mt-6 w-full md:w-auto">
        <LogOut className="mr-2 h-4 w-4" />
        Logout
      </Button>
    </div>
  );
}

export default ProfileInfo;