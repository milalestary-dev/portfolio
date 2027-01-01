<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Models\SiteSetting;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function index(): Response
    {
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

        return Inertia::render('Public/About', [
            'settings' => SiteSetting::getMap(),
            'achievements' => $achievements,
        ]);
    }
}
