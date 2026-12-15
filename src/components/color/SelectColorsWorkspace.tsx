'use client';

import { useCallback, useState } from 'react';

import { ConfirmResetWorkspaceDialog } from '@/components/layout/ConfirmResetWorkspaceDialog';
import { ResumeDraftDialog } from '@/components/layout/ResumeDraftDialog';
import { MyProjectsDrawer } from '@/components/projects/MyProjectsDrawer';
import { WorkspaceInspiration, type InspirationMode } from '@/components/color/WorkspaceInspiration';
import { useMoodBoard } from '@/components/color/useMoodBoard';
import { SelectColorsWorkspaceMain } from '@/components/color/SelectColorsWorkspaceMain';
import { EmptyWorkspaceCard } from '@/components/color/EmptyWorkspaceCard';
import {
  SelectColorsWorkspaceSidebar,
  useSelectColorsWorkspaceToolSections,
  useToolsTabState,
} from '@/components/color/SelectColorsWorkspaceSidebar';
import { StudioToolsMobileDock } from '@/components/color/StudioToolsMobileDock';
import { useSelectColorsWorkspaceController } from '@/components/color/useSelectColorsWorkspaceController';
import { useWorkspaceDraft } from '@/components/color/useWorkspaceDraft';
import { workspaceExportProps } from '@/components/color/workspaceExportProps';
import { StudioCanvas } from '@/components/layout/StudioCanvas';
import { WorkspaceHeader } from '@/components/layout/WorkspaceHeader';
import { WorkspaceStepTabs, stepForView } from '@/components/layout/WorkspaceStepTabs';
import { SystemColorsDrawer } from '@/components/color/SystemColorsDrawer';
import { CanvasViewProvider, useCanvasView } from '@/context/CanvasViewContext';
import { RolePaletteProvider } from '@/context/RolePaletteContext';
import { TypeRolesContext } from '@/context/TypeRolesContext';
import { useTx } from '@/context/I18nContext';

export function SelectColorsWorkspace() {
  return (
    <RolePaletteProvider offerDraft>
      <CanvasViewProvider>
        <SelectColorsWorkspaceContent />
      </CanvasViewProvider>
    </RolePaletteProvider>
  );
}

function SelectColorsWorkspaceContent() {
  const tx = useTx();
  const workspace = useSelectColorsWorkspaceController();
  const moodBoard = useMoodBoard();
  const [inspirationMode, setInspirationMode] = useState<InspirationMode>('styles');
  const hasInspirationSource = workspace.catalogSource !== 'none';
  const draft = useWorkspaceDraft(
    hasInspirationSource,
    workspace.getShareSnapshot,
    workspace.confirmResetWorkspace,
    workspace.handleOpenProject,
  );
  const { projects, openProject } = draft;
  const [myProjectsOpen, setMyProjectsOpen] = useState(false);
  const { activeTab, setActiveTab } = useToolsTabState();
  const { selectView, activeView } = useCanvasView();
  const isColorsStep = stepForView(activeView) === 'colors';
  const handleToolsTabChange = useCallback((tab: 'colors' | 'typography') => {
    setActiveTab(tab);
    selectView(tab === 'typography' ? 'type-scale' : 'colors');
  }, [selectView, setActiveTab]);

  const toolSectionsInput = {
    catalogSource: workspace.catalogSource,
    fileName: workspace.imageFileName,
    hasPreview: workspace.imagePreviewUrl !== null,
    isReviewPhase: workspace.isReviewPhase,
    isImageBusy: workspace.isImageBusy,
    imagePreviewUrl: workspace.imagePreviewUrl,
    fontPairings: workspace.fontPairings,
    paletteCatalog: workspace.paletteCatalog,
    recommendedPairings: workspace.recommendedPairings,
    appliedTypography: workspace.appliedTypography,
    selectedCatalogPairId: workspace.selectedCatalogPairId,
    pinHeading: workspace.pinHeading,
    pinBody: workspace.pinBody,
    typeScaleBase: workspace.typeScaleBase,
    typeScaleRatio: workspace.typeScaleRatio,
    onImageFileSelected: workspace.handleImageFileSelected,
    onImageRegenerate: workspace.handleImageRegenerate,
    onOpenInspiration: () => workspace.setInspirationModalOpen(true),
    onSelectPairing: workspace.setSelectedPairing,
    onPreviewPairing: workspace.previewPairing,
    onClearPreview: workspace.clearTypePreview,
    onTogglePinHeading: workspace.togglePinHeading,
    onTogglePinBody: workspace.togglePinBody,
    onTypeScaleBaseChange: workspace.setTypeScaleBase,
    onTypeScaleRatioChange: workspace.setTypeScaleRatio,
    onHeadingWeightChange: workspace.setHeadingWeight,
    onBodyWeightChange: workspace.setBodyWeight,
    typeScaleOverrides: workspace.typeScaleOverrides,
    typographySpacing: workspace.typographySpacing,
    largerTypeScaleSteps: workspace.largerTypeScaleSteps,
    smallerTypeScaleSteps: workspace.smallerTypeScaleSteps,
    onTypeScaleOverridesChange: workspace.setTypeScaleOverrides,
    onTypographySpacingChange: workspace.setTypographySpacing,
    onAddLargerTypeScaleStep: workspace.addLargerTypeScaleStep,
    onAddSmallerTypeScaleStep: workspace.addSmallerTypeScaleStep,
    imagePaletteType: workspace.imagePaletteType,
    paletteTypeOverride: workspace.paletteTypeOverride,
    onPaletteTypeChange: workspace.handlePaletteTypeChange,
    onApplyCustomFont: workspace.applyCustomFont,
    isGenerating: workspace.isGenerating,
    selectionReady: workspace.selectionReady,
    onGenerate: () => {
      if (workspace.handleGenerate()) {
        selectView('style-guide');
      }
    },
  };
  const mobileToolSections = useSelectColorsWorkspaceToolSections(toolSectionsInput, 'mobile');
  const toolsSidebar = (
    <SelectColorsWorkspaceSidebar
      {...toolSectionsInput}
      activeTab={activeTab}
      onActiveTabChange={handleToolsTabChange}
    />
  );
  const inspirationModal =
    <WorkspaceInspiration
      open={workspace.inspirationModalOpen}
      onClose={() => workspace.setInspirationModalOpen(false)}
      mode={inspirationMode}
      setMode={setInspirationMode}
      board={moodBoard}
      rolePalette={workspace.rolePalette}
      selectedStyleId={workspace.selectedStyleId}
      onSelectStyle={workspace.handleSelectStyle}
      onApply={workspace.handleApplyMoodBoard}
      onSelectTemplate={hasInspirationSource || workspace.isImageBusy ? undefined : workspace.handleSelectTemplate}
    />;

  const sharedChrome = (
    <>
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {tx(workspace.statusMessage)}
      </div>
      <WorkspaceHeader
        projectName={projects.currentProject?.name ?? null}
        showProject={hasInspirationSource}
        saveStatus={projects.saveStatus}
        steps={hasInspirationSource ? <WorkspaceStepTabs onSidebarTabChange={setActiveTab} /> : undefined}
        onCraftieHome={draft.hasPendingDraft ? () => {} : workspace.requestCraftieHome}
        onOpenMyProjects={() => setMyProjectsOpen(true)}
        onOpenMoodBoard={hasInspirationSource && !workspace.isImageBusy ? () => {
          setInspirationMode('board');
          workspace.setInspirationModalOpen(true);
        } : undefined}
        {...workspaceExportProps(workspace)}
      />
      {workspace.error ? (
        <p
          role="alert"
          className="mx-4 mt-0 border-b border-fail/20 bg-fail/5 px-3 py-2 text-chrome-label font-medium text-fail lg:mx-5"
        >
          {tx(workspace.error)}
        </p>
      ) : null}

      <ConfirmResetWorkspaceDialog
        open={workspace.resetConfirmOpen}
        onCancel={workspace.cancelResetWorkspace}
        onConfirm={workspace.confirmResetWorkspace}
      />

      <MyProjectsDrawer
        open={myProjectsOpen}
        onClose={() => setMyProjectsOpen(false)}
        projects={projects.projects}
        loading={projects.loading}
        canSave={workspace.selectionReady}
        currentProject={projects.currentProject}
        onSaveAsNew={projects.saveAsNew}
        onRename={projects.rename}
        onDuplicate={projects.duplicate}
        onOpenProject={openProject}
        onDeleteProject={(project) => void projects.deleteProject(project.id)}
      />
    </>
  );

  if (!hasInspirationSource) {
    return (
      <div className="flex min-h-dvh flex-col bg-bg lg:h-dvh lg:min-h-0 lg:overflow-hidden">
        {sharedChrome}

        <div className="flex min-h-0 flex-1 overflow-y-auto p-4 sm:p-5 lg:px-8 lg:py-5">
          <EmptyWorkspaceCard
            fileName={workspace.imageFileName}
            hasPreview={workspace.imagePreviewUrl !== null}
            imagePreviewUrl={workspace.imagePreviewUrl}
            isImageBusy={workspace.isImageBusy}
            onImageFileSelected={workspace.handleImageFileSelected}
            onImageRegenerate={workspace.handleImageRegenerate}
            onOpenInspiration={() => workspace.setInspirationModalOpen(true)}
            onStartFromHex={workspace.handleStartFromHex}
            onLoadExample={workspace.handleLoadExample}
            recentProjects={projects.projects}
            onOpenProject={openProject}
            draftPrompt={draft.hasPendingDraft ? <ResumeDraftDialog onResume={draft.resume} onStartOver={draft.startOver} /> : null}
          />
        </div>

        {inspirationModal}
      </div>
    );
  }

  return (
    <TypeRolesContext.Provider value={workspace.typeRoles}>
      <div className="flex min-h-dvh flex-col bg-bg lg:h-dvh lg:min-h-0 lg:overflow-hidden">
        {sharedChrome}

        <StudioCanvas
          sidebar={isColorsStep ? null : toolsSidebar}
          footer={isColorsStep ? <SystemColorsDrawer panel={toolsSidebar} /> : undefined}
          mobileToolsDock={<StudioToolsMobileDock sections={mobileToolSections} />}
          main={
            <SelectColorsWorkspaceMain
              isImageExtracting={workspace.isImageExtracting}
              isImageRegenerating={workspace.isImageRegenerating}
              recommendedPairings={workspace.recommendedPairings}
              selectedPairing={workspace.selectedPairing}
              appliedTypography={workspace.appliedTypography}
              hoveredPairing={workspace.hoveredPairing}
              isTypePreviewing={workspace.isTypePreviewing}
              typeScaleBase={workspace.typeScaleBase}
              typeScaleRatio={workspace.typeScaleRatio}
              typeScaleOverrides={workspace.typeScaleOverrides}
              typographySpacing={workspace.typographySpacing}
              largerTypeScaleSteps={workspace.largerTypeScaleSteps}
              smallerTypeScaleSteps={workspace.smallerTypeScaleSteps}
              onAddColorByHex={workspace.handleAddColorByHex}
              paletteCatalog={workspace.paletteCatalog}
              imagePreviewUrl={workspace.imagePreviewUrl}
              imageFileName={workspace.imageFileName}
              imageFingerprint={workspace.imageFingerprint}
              onImageFileSelected={workspace.handleImageFileSelected}
              onImageRegenerate={workspace.handleImageRegenerate}
              onImageSourceColorsChange={workspace.handleImageSourceColorsChange}
            />
          }
        />

        {inspirationModal}
      </div>
    </TypeRolesContext.Provider>
  );
}
