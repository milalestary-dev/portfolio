<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\ProjectImage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(Request $request): Response
    {
        $category = $request->query('category', 'all');
        $allowedCategories = ['all', 'web', 'figma', 'playground'];

        if (! in_array($category, $allowedCategories, true)) {
            $category = 'all';
        }

        $projects = Project::query()
            ->where('is_published', true)
            ->when($category !== 'all', fn ($query) => $query->where('category', $category))
            ->orderBy('sort_order')
            ->latest()
            ->get()
            ->map(fn (Project $project) => [
                'id' => $project->id,
                'title' => $project->title,
                'slug' => $project->slug,
                'category' => $project->category,
                'summary' => $project->summary,
                'year' => $project->year,
                'tech_stack' => $project->tech_stack,
                'thumbnail_url' => $project->thumbnail_url,
                'is_featured' => $project->is_featured,
            ]);

        return Inertia::render('Public/Projects', [
            'projects' => $projects,
            'activeCategory' => $category,
        ]);
    }

    public function show(string $slug): Response
    {
        $project = Project::query()
            ->with('images')
            ->where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        $next = Project::query()
            ->where('is_published', true)
            ->where('id', '!=', $project->id)
            ->where(function ($query) use ($project) {
                $query->where('sort_order', '>', $project->sort_order)
                    ->orWhere(function ($q) use ($project) {
                        $q->where('sort_order', $project->sort_order)
                            ->where('id', '>', $project->id);
                    });
            })
            ->orderBy('sort_order')
            ->orderBy('id')
            ->first();

        return Inertia::render('Public/ProjectDetail', [
            'project' => [
                'id' => $project->id,
                'title' => $project->title,
                'slug' => $project->slug,
                'category' => $project->category,
                'summary' => $project->summary,
                'year' => $project->year,
                'tech_stack' => $project->tech_stack,
                'thumbnail_url' => $project->thumbnail_url,
                'is_featured' => $project->is_featured,
                'problem' => $project->problem,
                'solution' => $project->solution,
                'content' => $project->content,
                'role' => $project->role,
                'timeline' => $project->timeline,
                'demo_url' => $project->demo_url,
                'repo_url' => $project->repo_url,
                'figma_url' => $project->figma_url,
                'images' => $project->images->map(fn (ProjectImage $image) => [
                    'id' => $image->id,
                    'image_url' => $image->image_url,
                    'caption' => $image->caption,
                    'sort_order' => $image->sort_order,
                ]),
            ],
            'nextProject' => $next ? [
                'title' => $next->title,
                'slug' => $next->slug,
                'category' => $next->category,
            ] : null,
        ]);
    }
}
