<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'total' => Project::query()->count(),
                'published' => Project::query()->where('is_published', true)->count(),
                'draft' => Project::query()->where('is_published', false)->count(),
                'by_category' => [
                    'web' => Project::query()->where('category', 'web')->count(),
                    'figma' => Project::query()->where('category', 'figma')->count(),
                    'playground' => Project::query()->where('category', 'playground')->count(),
                ],
            ],
        ]);
    }
}
