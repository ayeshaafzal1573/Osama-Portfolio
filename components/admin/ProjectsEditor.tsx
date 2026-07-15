"use client";
import React, { useEffect, useState } from "react";
import { Modal } from "@/components/admin/Modal";
import { usePortfolioConfig } from "@/lib/useConfig";
import { saveConfig, type Project } from "@/lib/config";
import { showToast } from "@/components/admin/Toast";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Plus, GripVertical, Pencil, Trash2, Image as ImageIcon, ExternalLink, Github, FolderKanban, X } from "lucide-react";

function compressImage(file: File, maxDim = 1200, quality = 0.7): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => reject(new Error("Failed to load image"));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

const MAX_IMAGE_SIZE = 300 * 1024; // 300KB raw – compressed will be smaller
const MAX_VIDEO_SIZE = 500 * 1024;

const emptyProject: Project = {
  id: "",
  title: "",
  thumbnail: "",
  gallery: [],
  video: "",
  videoUrl: "",
  category: "",
};

export default function ProjectsEditor() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const config = usePortfolioConfig();
  useEffect(() => {
    // This delay fixes react-beautiful-dnd strict mode issues
    const timer = setTimeout(() => setMounted(true), 100);
    setProjects(config?.projects ?? []);
    return () => clearTimeout(timer);
  }, [config]);

  if (!mounted) {
    return null;
  }

  const openEditor = (project?: Project) => {
    setEditing(project ? { ...project } : { ...emptyProject, id: Date.now().toString() });
    setIsOpen(true);
  };

  const closeEditor = () => {
    setEditing(null);
    setIsOpen(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!editing) return;
    const { name, value } = e.target;
    setEditing({ ...editing, [name]: value });
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editing) return;
    const files = e.target.files;
    if (!files) return;

    try {
      const dataUrls = await Promise.all(
        Array.from(files).map((file) => compressImage(file))
      );
      setEditing({ ...editing, gallery: [...(editing.gallery || []), ...dataUrls] });
    } catch {
      showToast("Failed to process one or more images", "error");
    }
  };

  const removeGalleryImage = (index: number) => {
    if (!editing) return;
    const newGallery = [...(editing.gallery || [])];
    newGallery.splice(index, 1);
    setEditing({ ...editing, gallery: newGallery });
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editing) return;
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_SIZE) {
      showToast(`Image too large (${(file.size / 1024 / 1024).toFixed(1)}MB). Compressing...`, "info");
    }
    try {
      const dataUrl = await compressImage(file);
      setEditing({ ...editing, thumbnail: dataUrl });
    } catch {
      showToast("Failed to process image", "error");
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editing) return;
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_VIDEO_SIZE) {
      showToast(`Video too large (${(file.size / 1024 / 1024).toFixed(1)}MB). Max ~500KB for localStorage. Use an external URL (YouTube/Vimeo) instead.`, "error");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setEditing({ ...editing, video: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const saveProject = async () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      showToast("Title is required", "error");
      return;
    }
    const updated = projects.map((p) => (p.id === editing.id ? editing : p));
    const exists = updated.some((p) => p.id === editing.id);
    const finalList = exists ? updated : [...projects, editing];
    const newConfig = { ...config, projects: finalList } as any;
    const ok = saveConfig(newConfig);
    if (!ok) {
      showToast("Save failed — storage quota exceeded. Remove large images/videos or use external URLs.", "error");
      return;
    }
    setProjects(finalList);
    closeEditor();
    showToast("Project saved successfully!", "success");
  };

  const deleteProject = async (id: string) => {
    const filtered = projects.filter((p) => p.id !== id);
    const newConfig = { ...config, projects: filtered } as any;
    saveConfig(newConfig);
    setProjects(filtered);
    showToast("Project deleted", "info");
  };

  const onDragEnd = (result: any) => {
    if (!result.destination) return;
    const reordered = Array.from(projects);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);
    const newConfig = { ...config, projects: reordered } as any;
    saveConfig(newConfig);
    setProjects(reordered);
  };

  return (
    <div className="space-y-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h2 className="font-sora text-2xl font-bold text-[color:var(--text-primary)] flex items-center gap-2">
            <FolderKanban className="h-6 w-6 text-[color:var(--accent-primary)]" />
            Projects
          </h2>
          <p className="mt-1 text-sm text-[color:var(--text-secondary)]">
            Drag to reorder. {projects.length} project{projects.length !== 1 ? "s" : ""} total.
          </p>
        </div>
        <button
          onClick={() => openEditor()}
          className="btn-primary shrink-0 flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold shadow-md"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {/* Empty State */}
      {projects.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[color:var(--card-border)] py-16 text-center">
          <FolderKanban className="h-12 w-12 text-[color:var(--text-secondary)] opacity-40 mb-4" />
          <p className="text-lg font-bold text-[color:var(--text-primary)]">No projects yet</p>
          <p className="mt-1 text-sm text-[color:var(--text-secondary)]">Click "Add Project" to showcase your work.</p>
        </div>
      )}

      {mounted && projects.length > 0 && (
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="projects" isDropDisabled={false}>
            {(provided) => (
              <ul {...provided.droppableProps} ref={provided.innerRef} className="space-y-3">
                {projects.map((proj, index) => (
                  <Draggable key={proj.id} draggableId={String(proj.id)} index={index}>
                    {(provided) => (
                      <li
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className="flex items-center gap-4 rounded-xl border border-[color:var(--card-border)] bg-[color:var(--surface-strong)] p-3 shadow-sm transition-all duration-200 hover:shadow-md"
                      >
                        {/* Drag handle */}
                        <div {...provided.dragHandleProps} className="shrink-0 cursor-grab text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]">
                          <GripVertical className="h-5 w-5" />
                        </div>

                        {/* Thumbnail */}
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[color:var(--card-border)]">
                          {proj.thumbnail ? (
                            <img src={proj.thumbnail} alt={proj.title} className="h-full w-full object-cover" />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[color:var(--accent-soft)]">
                              <ImageIcon className="h-5 w-5 text-[color:var(--text-secondary)]" />
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-sm text-[color:var(--text-primary)] truncate">
                            {proj.title || "Untitled"}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            {proj.category && (
                              <span className="chip px-2 py-0.5 text-[10px] font-semibold rounded-full">
                                {proj.category}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex shrink-0 gap-1.5">
                          <button
                            onClick={() => openEditor(proj)}
                            className="btn-secondary flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            onClick={() => deleteProject(String(proj.id))}
                            className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      )}

      {/* Modal for Add/Edit */}
      <Modal
        isOpen={isOpen}
        onClose={closeEditor}
        title={editing?.title ? `Edit: ${editing.title}` : "Add New Project"}
      >
        {editing && (
          <div className="space-y-5">
            {/* Title & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
                  Title <span className="text-red-400">*</span>
                </label>
                <input
                  name="title"
                  value={editing.title}
                  onChange={handleChange}
                  placeholder="Luxury Perfume Brand"
                  className="input-shell w-full rounded-xl px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
                  Category
                </label>
                <input
                  name="category"
                  value={editing.category ?? ""}
                  onChange={handleChange}
                  placeholder="e.g. Meta Ads, Social Media"
                  className="input-shell w-full rounded-xl px-4 py-2.5 text-sm"
                  list="category-options"
                />
                <datalist id="category-options">
                  {Array.from(new Set(projects.map(p => p.category).filter(Boolean))).map(cat => (
                    <option key={cat as string} value={cat as string} />
                  ))}
                </datalist>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">Description</label>
              <textarea
                name="description"
                value={editing.description}
                onChange={handleChange}
                rows={3}
                placeholder="Describe this campaign..."
                className="input-shell w-full resize-none rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            {/* Thumbnail */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">Cover Image / Thumbnail</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleThumbnailUpload}
                className="block w-full text-sm text-[color:var(--text-secondary)] file:mr-3 file:rounded-lg file:border-0 file:bg-[color:var(--accent-soft)] file:px-4 file:py-2 file:text-sm file:font-semibold hover:file:bg-[color:var(--accent-primary)] hover:file:text-white file:transition-colors file:cursor-pointer"
              />
              {editing.thumbnail && (
                <img
                  src={editing.thumbnail}
                  alt="Thumbnail preview"
                  className="mt-2 h-24 rounded-lg border border-[color:var(--card-border)] object-cover"
                />
              )}
            </div>
            
            {/* Gallery */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">
                Gallery Images (Multiple)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleGalleryUpload}
                className="block w-full text-sm text-[color:var(--text-secondary)] file:mr-3 file:rounded-lg file:border-0 file:bg-[color:var(--accent-soft)] file:px-4 file:py-2 file:text-sm file:font-semibold hover:file:bg-[color:var(--accent-primary)] hover:file:text-white file:transition-colors file:cursor-pointer mb-3"
              />
              {editing.gallery && editing.gallery.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {editing.gallery.map((url, i) => (
                    <div key={i} className="relative group rounded-lg overflow-hidden border border-[color:var(--card-border)] aspect-square">
                      <img src={url} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
                      <button
                        onClick={() => removeGalleryImage(i)}
                        className="absolute inset-0 bg-red-500/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove Image"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Video Support */}
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">Upload Video (Optional)</label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  className="block w-full text-sm text-[color:var(--text-secondary)] file:mr-3 file:rounded-lg file:border-0 file:bg-[color:var(--accent-soft)] file:px-4 file:py-2 file:text-sm file:font-semibold hover:file:bg-[color:var(--accent-primary)] hover:file:text-white file:transition-colors file:cursor-pointer"
                />
                {editing.video && (
                  <video
                    src={editing.video}
                    className="mt-2 h-24 rounded-lg border border-[color:var(--card-border)] object-cover"
                    controls
                  />
                )}
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[color:var(--text-primary)]">Or External Video URL</label>
                <input
                  name="videoUrl"
                  value={editing.videoUrl ?? ""}
                  onChange={handleChange}
                  placeholder="https://... (youtube URL, vimeo, etc.)"
                  className="input-shell w-full rounded-xl px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2 border-t border-[color:var(--card-border)]">
              <button
                onClick={closeEditor}
                className="btn-secondary rounded-xl px-6 py-2.5 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={saveProject}
                className="btn-primary rounded-xl px-6 py-2.5 text-sm font-bold"
              >
                Save Project
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
