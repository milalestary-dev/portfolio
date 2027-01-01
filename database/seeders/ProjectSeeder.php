<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'title' => 'Minimalist E-Commerce Platform',
                'slug' => 'minimalist-ecommerce-platform',
                'category' => 'web',
                'summary' => 'Full-stack storefront and inventory CMS built with Laravel, Inertia.js, and React.',
                'problem' => 'Existing store templates were bloated and slow on mobile networks.',
                'solution' => 'Built a lightweight Inertia + React frontend with server-driven caching and clean URLs.',
                'content' => 'Includes product filtering, cart state management, and an integrated admin dashboard.',
                'role' => 'Full-Stack Developer',
                'timeline' => '6 Weeks',
                'year' => '2026',
                'tech_stack' => ['Laravel', 'Inertia.js', 'React', 'TypeScript', 'Tailwind CSS'],
                'thumbnail_path' => 'projects/thumbnails/demo-web.svg',
                'demo_url' => 'https://example.com',
                'repo_url' => 'https://github.com/milalestary-dev',
                'figma_url' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Fintech Mobile Design System',
                'slug' => 'fintech-mobile-design-system',
                'category' => 'figma',
                'summary' => 'Modular UI kit and dark-mode token architecture for a personal finance app.',
                'problem' => 'Inconsistent spacing and contrast across 40+ mobile screens.',
                'solution' => 'Standardized typography, 8pt grid, and high-contrast monochrome tokens in Figma.',
                'content' => 'Delivered reusable components, interactive prototypes, and developer handoff specs.',
                'role' => 'UI/UX Designer',
                'timeline' => '4 Weeks',
                'year' => '2026',
                'tech_stack' => ['Figma', 'Design Tokens', 'Prototyping'],
                'thumbnail_path' => 'projects/thumbnails/demo-figma.svg',
                'demo_url' => null,
                'repo_url' => null,
                'figma_url' => 'https://figma.com',
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Interactive WebGL2 Shader Lab',
                'slug' => 'interactive-webgl2-shader-lab',
                'category' => 'playground',
                'summary' => 'Procedural 3D geometry and lighting experiments using Three.js and React Three Fiber.',
                'problem' => 'Heavy 3D models caused long initial load times on portfolio hero sections.',
                'solution' => 'Replaced external meshes with lightweight procedural geometry and DPR clamping.',
                'content' => 'Explores metallic materials, soft studio lighting, and automatic WebGL2 fallbacks.',
                'role' => 'Creative Developer',
                'timeline' => '2 Weeks',
                'year' => '2026',
                'tech_stack' => ['Three.js', 'React Three Fiber', 'TypeScript'],
                'thumbnail_path' => 'projects/thumbnails/demo-playground.svg',
                'demo_url' => 'https://example.com',
                'repo_url' => 'https://github.com/milalestary-dev',
                'figma_url' => null,
                'is_featured' => true,
                'is_published' => true,
                'sort_order' => 3,
            ],
        ];

        foreach ($projects as $project) {
            Project::query()->updateOrCreate(
                ['slug' => $project['slug']],
                $project
            );
        }
    }
}
