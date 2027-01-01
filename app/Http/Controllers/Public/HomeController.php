<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Models\Project;
use App\Models\SiteSetting;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $featuredProjects = Project::query()
            ->where('is_published', true)
            ->where('is_featured', true)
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

        $achievements = Achievement::query()
            ->where('is_published', true)
            ->orderBy('sort_order')
            ->latest()
            ->get()
            ->map(fn (Achievement $achievement) => [
                'id' => $achievement->id,
                'title' => $achievement->title,
                'issuer' => $achievement->issuer,
                'year' => $achievement->year,
                'description' => $achievement->description,
                'certificate_url' => $achievement->certificate_url,
                'credential_url' => $achievement->credential_url,
            ]);

        return Inertia::render('Public/Home', [
            'settings' => SiteSetting::getMap(),
            'featuredProjects' => $featuredProjects,
            'achievements' => $achievements,
        ]);
    }
}
