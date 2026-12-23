import React from 'react';
import { useTaskData } from './hooks/useTaskData';
import { useModalState } from './hooks/useModalState';
import { useChallenges } from './hooks/useChallenges';
import { useFetchTaskMaps } from './components/pages/task-map/hooks/useFetchTaskMaps';
import { useTaskMapRouting } from './components/pages/task-map/hooks/useTaskMapRouting';
import { useCreateTaskMap } from './components/pages/task-map/hooks/useCreateTaskMap';
import { useUpdateTaskMap } from './components/pages/task-map/hooks/useUpdateTaskMap';
import { useDeleteTaskMap } from './components/pages/task-map/hooks/useDeleteTaskMap';

import { LandingPage } from './components/pages/landing/LandingPage';
import { AuthPage } from './components/pages/auth/AuthPage';
import { MainLayout } from './components/layout/MainLayout';
import { AppRouter } from './components/pages/router/AppRouter';
import { GlobalModals } from './components/modals/GlobalModals';
import { GlobalFloatingTimerBar } from './components/common/GlobalFloatingTimerBar';
import { FocusFinishedModal } from './components/modals/FocusFinishedModal';
import { ActiveTimerConflictModal } from './components/modals/ActiveTimerConflictModal';
import { FocusZenModeModal } from './components/pages/home/components/FocusZenModeModal';
import { useFocusTimer } from './context/FocusTimerContext';
import { getTaskSlug, getChallengeSlug } from './utils/slugs';
import { PrivateKeySignupModal } from './components/modals/PrivateKeySignupModal';
import { AccountProfileModal } from './components/modals/AccountProfileModal';

export default function App() {
  const taskData = useTaskData();
  const modalState = useModalState();
  const challengeState = useChallenges(taskData.user, taskData.isPrivateUnlocked);
  const { maps: taskMaps, setMaps: setTaskMaps } = useFetchTaskMaps(taskData.user);
  const {
    activeMap,
    navigateToMap,
    navigateToMapById,
    navigateToMapsList,
  } = useTaskMapRouting(taskMaps);
  const { createMap } = useCreateTaskMap(setTaskMaps, navigateToMap);
  const { updateMap } = useUpdateTaskMap(setTaskMaps);
  const { deleteMap } = useDeleteTaskMap(setTaskMaps, activeMap, navigateToMapsList);
  const {
    isFinishedModalOpen,
    closeFinishedModal,
    justFinishedSession,
    activeSession,
    isConflictModalOpen,
    conflictPendingSession,
    closeConflictModal,
    confirmConflictSwitch,
    isZenModeOpen,
    closeZenMode,
  } = useFocusTimer();

  const [isProfileModalOpen, setIsProfileModalOpen] = React.useState(false);
  const [newSignupKeyModal, setNewSignupKeyModal] = React.useState<{
    isOpen: boolean;
    user: any;
    recoveryKey: string;
  }>({
    isOpen: false,
    user: null,
    recoveryKey: '',
  });

  const {
    user,
    setUser,
    activeView,
    navigateToView,
    handleBypassAuth,
    refreshData,
    privateTasks,
    setPrivateTasks,
    setIsPrivateUnlocked,
  } = taskData;

  // Standalone Landing View
  if (activeView === 'landing') {
    return (
      <LandingPage
        onEnterApp={() => {
          if (!user) {
            navigateToView('auth');
          } else {
            navigateToView('home');
          }
        }}
        onOpenAuth={() => navigateToView('auth')}
        onBypassAuth={handleBypassAuth}
      />
    );
  }

  // Standalone Auth View
  if (activeView === 'auth') {
    return (
      <>
        <AuthPage
          onSuccess={async (loggedUser, token, recoveryKey) => {
            setUser(loggedUser);
            await refreshData();
            if (recoveryKey) {
              // Newly registered account: show the "Save Your Private Key" modal first
              setNewSignupKeyModal({
                isOpen: true,
                user: loggedUser,
                recoveryKey,
              });
            } else {
              navigateToView('home');
            }
          }}
          onBypass={handleBypassAuth}
          onBackToHome={() => navigateToView('landing')}
        />

        {/* Modal shown immediately on registration */}
        <PrivateKeySignupModal
          isOpen={newSignupKeyModal.isOpen}
          user={newSignupKeyModal.user}
          recoveryKey={newSignupKeyModal.recoveryKey}
          onCloseAndEnterApp={() => {
            setNewSignupKeyModal({ isOpen: false, user: null, recoveryKey: '' });
            navigateToView('home');
          }}
        />
      </>
    );
  }

  return (
    <MainLayout
      user={user}
      stats={taskData.stats}
      activeView={activeView}
      sidebarCollapsed={taskData.sidebarCollapsed}
      onToggleSidebarCollapse={() =>
        taskData.setSidebarCollapsed(!taskData.sidebarCollapsed)
      }
      isPrivateUnlocked={taskData.isPrivateUnlocked}
      onNavigate={(view) => {
        if (view === 'private' && !taskData.isPrivateUnlocked) {
          modalState.setIsPinModalOpen(true);
          navigateToView('private');
        } else {
          navigateToView(view);
        }
      }}
      onOpenCreateModal={modalState.openCreateTaskModal}
      onOpenAuthModal={() => navigateToView('auth')}
      onOpenProfileModal={() => setIsProfileModalOpen(true)}
      onOpenPinModal={() => {
        modalState.setIsPinModalOpen(true);
        navigateToView('private');
      }}
      onLogout={taskData.handleLogout}
      onBypassAuth={handleBypassAuth}
    >
      <AppRouter
        activeView={activeView}
        location={taskData.location}
        user={user}
        tasks={taskData.tasks}
        privateTasks={privateTasks}
        filteredTasks={taskData.filteredTasks}
        stats={taskData.stats}
        isPrivateUnlocked={taskData.isPrivateUnlocked}
        selectedTaskForDetail={modalState.selectedTaskForDetail}
        setSelectedTaskForDetail={modalState.setSelectedTaskForDetail}
        searchQuery={taskData.searchQuery}
        setSearchQuery={taskData.setSearchQuery}
        filter={taskData.filter}
        setFilter={taskData.setFilter}
        navigate={taskData.navigate}
        navigateToView={navigateToView}
        setIsPrivateUnlocked={setIsPrivateUnlocked}
        onCheckInToday={taskData.handleDirectCheckIn}
        onToggleComplete={(task) =>
          taskData.handleToggleComplete(task, (t, status) => {
            if (
              modalState.selectedTaskForDetail &&
              modalState.selectedTaskForDetail._id === t._id
            ) {
              modalState.setSelectedTaskForDetail({ ...t, status: status as any });
            }
          })
        }
        onTogglePrivate={(task) =>
          taskData.handleTogglePrivate(task, () =>
            modalState.setIsPinModalOpen(true)
          )
        }
        onEditTask={modalState.openEditTaskModal}
        onDeleteTask={taskData.handleDeleteTask}
        onOpenAIAssist={modalState.openAIAssistModal}
        onOpenCreateModal={modalState.openCreateTaskModal}
        onOpenPinModal={() => {
          modalState.setIsPinModalOpen(true);
          navigateToView('private');
        }}
        onRefreshTasks={refreshData}
        onRefreshChallenges={challengeState.fetchChallenges}
        onClearPrivateVault={() => {
          setPrivateTasks([]);
          challengeState.clearPrivateChallenges();
        }}
        challenges={challengeState.challenges}
        privateChallenges={challengeState.privateChallenges}
        selectedChallenge={challengeState.selectedChallenge}
        setSelectedChallenge={challengeState.setSelectedChallenge}
        onCreateChallenge={challengeState.createChallenge}
        onUpdateChallenge={challengeState.updateChallenge}
        onDeleteChallenge={challengeState.deleteChallenge}
        onToggleChallengePrivate={(ch) =>
          challengeState.toggleChallengePrivate(ch, () =>
            modalState.setIsPinModalOpen(true)
          )
        }
        onLogChallengeDay={challengeState.logDay}
        onDeleteChallengeLog={challengeState.deleteLog}
        onStartNextSprint={challengeState.startNextSprint}
        onCompleteSprint={challengeState.completeSprint}
        onUpdateSprintRule={challengeState.updateSprintRule}
        taskMaps={taskMaps}
        activeTaskMap={activeMap}
        onOpenTaskMap={navigateToMapById}
        onBackToTaskMaps={navigateToMapsList}
        onCreateTaskMap={createMap}
        onUpdateTaskMap={updateMap}
        onDeleteTaskMap={deleteMap}
      />

      <GlobalModals
        user={user}
        activeView={activeView}
        isTaskModalOpen={modalState.isTaskModalOpen}
        onCloseTaskModal={() => modalState.setIsTaskModalOpen(false)}
        onSubmitTask={async (data) => {
          await taskData.handleCreateOrUpdateTask(
            data,
            modalState.editingTask?._id
          );
          modalState.setIsTaskModalOpen(false);
        }}
        editingTask={modalState.editingTask}
        isPinModalOpen={modalState.isPinModalOpen}
        onClosePinModal={() => modalState.setIsPinModalOpen(false)}
        onSuccessPinUnlocked={async () => {
          setIsPrivateUnlocked(true);
          setUser((prev) => (prev ? { ...prev, hasPinSet: true } : prev));
          try {
            const [privTaskRes] = await Promise.all([
              (await import('./api')).api.getPrivateTasks(),
              challengeState.fetchPrivateChallenges(),
            ]);
            setPrivateTasks(privTaskRes.tasks);
          } catch (err) {
            console.error('Failed to load vault items:', err);
          }
        }}
        isAIAssistOpen={modalState.isAIAssistOpen}
        onCloseAIAssist={() => modalState.setIsAIAssistOpen(false)}
        selectedTaskForAI={modalState.selectedTaskForAI}
        isAuthModalOpen={modalState.isAuthModalOpen}
        onCloseAuthModal={() => modalState.setIsAuthModalOpen(false)}
        onSuccessAuth={async (loggedUser) => {
          setUser(loggedUser);
          await refreshData();
          navigateToView('visible');
        }}
      />

      <GlobalFloatingTimerBar
        activeView={activeView}
        onNavigateToTarget={(sourceType, sourceId) => {
          if (sourceType === 'task') {
            const allTasks = [...taskData.tasks, ...privateTasks];
            const found = allTasks.find((t) => t._id === sourceId);
            if (found) {
              modalState.setSelectedTaskForDetail(found);
              taskData.navigate(`/app/task/${getTaskSlug(found)}`);
            } else {
              navigateToView('home');
            }
          } else if (sourceType === 'challenge') {
            const foundCh = challengeState.challenges.find(
              (c) => c._id === sourceId || c.id === sourceId
            );
            if (foundCh) {
              challengeState.setSelectedChallenge(foundCh);
              navigateToView('challenge-detail', getChallengeSlug(foundCh));
            } else {
              navigateToView('challenges');
            }
          } else {
            navigateToView('home');
          }
        }}
      />

      <ActiveTimerConflictModal
        isOpen={isConflictModalOpen}
        onClose={closeConflictModal}
        activeSession={activeSession}
        newSessionTarget={conflictPendingSession}
        onConfirmSwitch={confirmConflictSwitch}
      />

      <FocusZenModeModal
        isOpen={isZenModeOpen}
        onClose={closeZenMode}
      />

      <FocusFinishedModal
        isOpen={isFinishedModalOpen}
        onClose={closeFinishedModal}
        session={justFinishedSession}
        onCompleteTask={(taskId) => {
          const allTasks = [...taskData.tasks, ...privateTasks];
          const found = allTasks.find((t) => t._id === taskId);
          if (found && found.status !== 'completed') {
            taskData.handleToggleComplete(found, (t, status) => {
              if (
                modalState.selectedTaskForDetail &&
                modalState.selectedTaskForDetail._id === t._id
              ) {
                modalState.setSelectedTaskForDetail({ ...t, status: status as any });
              }
            });
          }
        }}
        onLogChallenge={async (challengeId, minutes, dayNumber, dateStr) => {
          const currentCh = challengeState.challenges.find((c) => c._id === challengeId || c.id === challengeId);
          if (currentCh) {
            const calculatedDay = dayNumber || (currentCh.logs ? currentCh.logs.length + 1 : 1);
            await challengeState.logDay(currentCh._id, {
              dayNumber: calculatedDay,
              date: dateStr || new Date().toISOString().split('T')[0],
              status: 'completed',
              note: `Completed ${minutes}m deep focus session.`,
              timeSpent: `${minutes}m`,
            });
          }
        }}
      />

      {/* Account Profile & Credentials Vault Modal */}
      <AccountProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={user}
        stats={taskData.stats}
        onLogout={taskData.handleLogout}
      />
    </MainLayout>
  );
}
