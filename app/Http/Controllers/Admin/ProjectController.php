<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProjectRequest;
use App\Http\Requests\Admin\UpdateProjectRequest;
use App\Models\Project;
use App\Models\ProjectImage;
use App\Services\ImageService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function __construct(private readonly ImageService $imageService)
    {
    }

    public function index(): Response
    {
        $projects = Project::query()
            ->orderBy('sort_order')
            ->latest()
            ->get()
            ->map(fn (Project $project) => [
                'id' => $project->id,
                'title' => $project->title,
                'slug' => $project->slug,
                'category' => $project->category,
                'year' => $project->year,
                'thumbnail_url' => $project->thumbnail_url,
                'is_featured' => $project->is_featured,
                'is_published' => $project->is_published,
                'sort_order' => $project->sort_order,
            ]);

        return Inertia::render('Admin/Projects/Index', [
            'projects' => $projects,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Projects/Create');
    }

    public function store(StoreProjectRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['slug'] = ! empty($data['slug']) ? Str::slug($data['slug']) : Str::slug($data['title']);
        $data['thumbnail_path'] = $this->imageService->upload($request->file('thumbnail'), 'projects/thumbnails');

        $project = Project::query()->create($data);

        if ($request->hasFile('gallery')) {
            foreach ($request->file('gallery') as $index => $file) {
                $project->images()->create([
                    'image_path' => $this->imageService->upload($file, 'projects/gallery'),
                    'sort_order' => $index,
                ]);
            }
        }

        return redirect()->route('admin.projects.index')->with('success', 'Project created.');
    }

    public function edit(Project $project): Response
    {
        $project->load('images');

        return Inertia::render('Admin/Projects/Edit', [
            'project' => [
                'id' => $project->id,
                'title' => $project->title,
                'slug' => $project->slug,
                'category' => $project->category,
                'summary' => $project->summary,
                'problem' => $project->problem,
                'solution' => $project->solution,
                'content' => $project->content,
                'role' => $project->role,
                'timeline' => $project->timeline,
                'year' => $project->year,
                'tech_stack' => $project->tech_stack,
                'thumbnail_url' => $project->thumbnail_url,
                'demo_url' => $project->demo_url,
                'repo_url' => $project->repo_url,
                'figma_url' => $project->figma_url,
                'is_featured' => $project->is_featured,
                'is_published' => $project->is_published,
                'sort_order' => $project->sort_order,
                'images' => $project->images->map(fn (ProjectImage $image) => [
                    'id' => $image->id,
                    'image_url' => $image->image_url,
                    'caption' => $image->caption,
                    'sort_order' => $image->sort_order,
                ]),
            ],
        ]);
    }

    public function update(UpdateProjectRequest $request, Project $project): RedirectResponse
    {
        $data = $request->validated();
        $data['slug'] = ! empty($data['slug']) ? Str::slug($data['slug']) : Str::slug($data['title']);

        if ($request->hasFile('thumbnail')) {
            $this->imageService->delete($project->thumbnail_path);
            $data['thumbnail_path'] = $this->imageService->upload($request->file('thumbnail'), 'projects/thumbnails');
        }

        $project->update($data);

        if ($request->hasFile('gallery')) {
            $nextOrder = ($project->images()->max('sort_order') ?? -1) + 1;
            foreach ($request->file('gallery') as $offset => $file) {
                $project->images()->create([
                    'image_path' => $this->imageService->upload($file, 'projects/gallery'),
                    'sort_order' => $nextOrder + $offset,
                ]);
            }
        }

        return redirect()->route('admin.projects.index')->with('success', 'Project updated.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $this->imageService->delete($project->thumbnail_path);

        foreach ($project->images as $image) {
            $this->imageService->delete($image->image_path);
        }

        $project->delete();

        return redirect()->route('admin.projects.index')->with('success', 'Project deleted.');
    }

    public function destroyImage(ProjectImage $projectImage): RedirectResponse
    {
        $this->imageService->delete($projectImage->image_path);
        $projectImage->delete();

        return back()->with('success', 'Image removed.');
    }
}
