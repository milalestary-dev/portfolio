<?php

namespace Database\Seeders;

use App\Models\Achievement;
use Illuminate\Database\Seeder;

class AchievementSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'title' => '1st Place — National Web Design Competition',
                'issuer' => 'TechFest Indonesia',
                'year' => '2026',
                'description' => 'Awarded first place for building an accessible, high-contrast web application with interactive 3D visuals.',
                'certificate_path' => null,
                'credential_url' => 'https://example.com',
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Finalist — UI/UX Design Challenge',
                'issuer' => 'Design Week',
                'year' => '2025',
                'description' => 'Recognized for a modular mobile fintech design system created in Figma.',
                'certificate_path' => null,
                'credential_url' => 'https://example.com',
                'is_published' => true,
                'sort_order' => 2,
            ],
        ];

        foreach ($items as $item) {
            Achievement::query()->updateOrCreate(
                ['title' => $item['title']],
                $item
            );
        }
    }
}
