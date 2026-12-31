<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ApiEndpointsTest extends TestCase
{
    use RefreshDatabase;

    public function test_landing_endpoint_returns_expected_structure(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->getJson('/api/landing');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'settings' => [
                    'announcement_text',
                    'client_count_badge',
                    'office_address',
                    'hotline',
                    'contact_email',
                    'intro_video_url',
                ],
                'partners',
                'featured_resources',
                'testimonials',
                'use_cases',
                'posts',
            ]);

        $this->assertCount(8, $response->json('partners'));
        $this->assertCount(3, $response->json('featured_resources'));
        $this->assertCount(3, $response->json('testimonials'));
        $this->assertCount(8, $response->json('use_cases'));
        $this->assertCount(4, $response->json('posts'));
    }

    public function test_resources_endpoint_filters_by_category(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->getJson('/api/resources?category=blog');

        $response->assertStatus(200);
        $items = $response->json('data');
        $this->assertNotEmpty($items);
        foreach ($items as $item) {
            $this->assertSame('blog', $item['category']);
        }
    }

    public function test_search_endpoint_returns_matching_items(): void
    {
        $this->seed(DatabaseSeeder::class);

        $response = $this->getJson('/api/search?q=y%20t%E1%BA%BF');

        $response->assertStatus(200)
            ->assertJsonStructure(['resources', 'use_cases']);
    }

    public function test_poc_request_validates_and_creates_record(): void
    {
        $invalidResponse = $this->postJson('/api/poc-requests', [
            'full_name' => 'Nguyễn Văn A',
            'organization' => 'Bệnh viện A',
            'email' => 'a@benhvien.vn',
            'sector' => 'health',
            'consent_accepted' => false,
        ]);

        $invalidResponse->assertStatus(422)
            ->assertJsonValidationErrors(['consent_accepted']);

        foreach (['abc', 'abc@', 'abc@domain', 'abc@domain.c', 'ab cd@domain.vn', 'abc..def@domain.vn'] as $badEmail) {
            $badEmailResponse = $this->postJson('/api/poc-requests', [
                'full_name' => 'Nguyễn Văn A',
                'organization' => 'Bệnh viện A',
                'email' => $badEmail,
                'sector' => 'health',
                'consent_accepted' => true,
            ]);

            $badEmailResponse->assertStatus(422)
                ->assertJsonValidationErrors(['email']);
        }

        $validResponse = $this->postJson('/api/poc-requests', [
            'full_name' => 'Nguyễn Văn A',
            'organization' => 'Bệnh viện A',
            'email' => 'a@benhvien.vn',
            'sector' => 'health',
            'consent_accepted' => true,
        ]);

        $validResponse->assertStatus(201);

        $this->assertDatabaseHas('poc_requests', [
            'email' => 'a@benhvien.vn',
            'sector' => 'health',
            'status' => 'new',
        ]);
    }
}
