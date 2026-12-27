<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingSeeder extends Seeder
{
    public function run(): void
    {
        $defaults = [
            'hero_title' => 'Mila Lestary',
            'hero_subtitle' => 'Web Developer & UI/UX Designer crafting minimal, high-contrast digital experiences.',
            'availability_text' => 'Available for freelance & full-time opportunities',
            'about_bio' => 'I build modern web applications and design systems with a focus on clarity, performance, and interactive 3D visuals.',
            'email' => 'hello@milalestary.dev',
            'github_url' => 'https://github.com/milalestary-dev',
            'linkedin_url' => 'https://linkedin.com',
            'instagram_url' => 'https://instagram.com',
        ];

        foreach ($defaults as $key => $value) {
            SiteSetting::query()->updateOrCreate(
                ['key' => $key],
                ['value' => $value]
            );
        }
    }
}
