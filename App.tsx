import React, { useState, useCallback } from 'react';
import { Activity, ActivityCategory, UserRole, SignUpData } from './types';
import { MOCK_ACTIVITIES } from './constants';
import { Header } from './components/Header';
import { StudentLogin } from './components/StudentLogin';
import { CreateActivityForm } from './components/CreateActivityForm';
import { ElderlyHome } from './components/ElderlyHome';
import { ActivityList } from './components/ActivityList';
import { Modal } from './components/Modal';
import { SignUpForm } from './components/SignUpForm';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.None);
  const [isStudentLoggedIn, setIsStudentLoggedIn] = useState(false);
  const [activities, setActivities] = useState<Activity[]>(MOCK_ACTIVITIES);
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory | null>(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: ''});

  const [signingUpForActivity, setSigningUpForActivity] = useState<Activity | null>(null);

  const handleSetRole = (newRole: UserRole) => {
    setRole(newRole);
    setSelectedCategory(null); // Reset category selection when role changes
    setSigningUpForActivity(null); // Close sign-up form if role changes
    if (newRole !== UserRole.Student) {
        setIsStudentLoggedIn(false);
    }
  };

  const handleLoginSuccess = useCallback(() => {
    setIsStudentLoggedIn(true);
  }, []);

  const handleCreateActivity = useCallback((newActivity: Activity) => {
    setActivities(prev => [newActivity, ...prev]);
    setModalContent({ title: 'Success!', message: `Your activity "${newActivity.title}" has been created.`});
    setIsModalOpen(true);
  }, []);

  const handleSelectCategory = useCallback((category: ActivityCategory) => {
    setSelectedCategory(category);
  }, []);

  const handleBackToCategories = useCallback(() => {
    setSelectedCategory(null);
  }, []);
  
  const handleStartSignUp = useCallback((activity: Activity) => {
    setSigningUpForActivity(activity);
  }, []);

  const handleCancelSignUp = useCallback(() => {
    setSigningUpForActivity(null);
  }, []);

  const handleConfirmSignUp = useCallback((formData: SignUpData) => {
    const activityTitle = signingUpForActivity?.title;
    setSigningUpForActivity(null);
    setModalContent({ title: 'Confirmation', message: `Thank you, ${formData.name}! You have successfully signed up for "${activityTitle}". We look forward to seeing you!` });
    setIsModalOpen(true);
  }, [signingUpForActivity]);


  const renderContent = () => {
    if (signingUpForActivity) {
      return (
        <SignUpForm 
          activity={signingUpForActivity}
          onSubmit={handleConfirmSignUp}
          onCancel={handleCancelSignUp}
        />
      );
    }

    switch (role) {
      case UserRole.Student:
        return isStudentLoggedIn ? (
          <CreateActivityForm onCreateActivity={handleCreateActivity} />
        ) : (
          <StudentLogin onLoginSuccess={handleLoginSuccess} />
        );
      case UserRole.Senior:
        return selectedCategory ? (
          <ActivityList 
            category={selectedCategory} 
            activities={activities} 
            onBack={handleBackToCategories}
            onSignUp={handleStartSignUp}
          />
        ) : (
          <ElderlyHome onSelectCategory={handleSelectCategory} />
        );
      default:
        return (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-8 bg-amber-50">
                <h2 className="text-5xl font-extrabold text-gray-800 mb-4">Welcome to Bridge</h2>
                <p className="text-xl text-gray-600 max-w-2xl">
                    Connecting generations through shared activities. Please select your role above to get started. Are you a student looking to host an event, or a senior looking for an activity?
                </p>
            </div>
        )
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-amber-50">
      <Header setRole={handleSetRole} />
      <main className="flex-grow flex flex-col">
        {renderContent()}
      </main>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={modalContent.title}>
        <p className="text-gray-600">{modalContent.message}</p>
      </Modal>
    </div>
  );
};

export default App;