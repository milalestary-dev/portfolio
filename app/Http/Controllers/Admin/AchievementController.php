<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreAchievementRequest;
use App\Http\Requests\Admin\UpdateAchievementRequest;
use App\Models\Achievement;
use App\Services\ImageService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class AchievementController extends Controller
{
    public function __construct(private readonly ImageService $imageService)
    {
    }

    public function index(): Response
    {
        $achievements = Achievement::query()
            ->orderBy('sort_order')
            ->latest()
            ->get()
            ->map(fn (Achievement $achievement) => [
                'id' => $achievement->id,
                'title' => $achievement->title,
                'issuer' => $achievement->issuer,
                'year' => $achievement->year,
                'certificate_url' => $achievement->certificate_url,
                'is_published' => $achievement->is_published,
                'sort_order' => $achievement->sort_order,
            ]);

        return Inertia::render('Admin/Achievements/Index', [
            'achievements' => $achievements,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Achievements/Create');
    }

    public function store(StoreAchievementRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('certificate')) {
            $data['certificate_path'] = $this->imageService->upload(
                $request->file('certificate'),
                'achievements/certificates'
            );
        }

        Achievement::query()->create($data);

        return redirect()->route('admin.achievements.index')->with('success', 'Achievement created.');
    }

    public function edit(Achievement $achievement): Response
    {
        return Inertia::render('Admin/Achievements/Edit', [
            'achievement' => [
                'id' => $achievement->id,
                'title' => $achievement->title,
                'issuer' => $achievement->issuer,
                'year' => $achievement->year,
                'description' => $achievement->description,
                'certificate_url' => $achievement->certificate_url,
                'credential_url' => $achievement->credential_url,
                'is_published' => $achievement->is_published,
                'sort_order' => $achievement->sort_order,
            ],
        ]);
    }

    public function update(UpdateAchievementRequest $request, Achievement $achievement): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('certificate')) {
            $this->imageService->delete($achievement->certificate_path);
            $data['certificate_path'] = $this->imageService->upload(
                $request->file('certificate'),
                'achievements/certificates'
            );
        }

        $achievement->update($data);

        return redirect()->route('admin.achievements.index')->with('success', 'Achievement updated.');
    }

    public function destroy(Achievement $achievement): RedirectResponse
    {
        $this->imageService->delete($achievement->certificate_path);
        $achievement->delete();

        return redirect()->route('admin.achievements.index')->with('success', 'Achievement deleted.');
    }
}
