<?php

namespace Tests\Feature;

use App\Models\PocRequest;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class AdminApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_routes_require_authentication(): void
    {
        $this->getJson('/api/admin/stats')->assertStatus(401);
        $this->getJson('/api/admin/poc-requests')->assertStatus(401);
    }

    public function test_admin_login_stats_and_crud_flow(): void
    {
        $this->seed(DatabaseSeeder::class);

        $loginRes = $this->postJson('/api/admin/login', [
            'email' => 'admin@uteh.vn',
            'password' => 'Admin@123',
        ]);

        $loginRes->assertStatus(200)
            ->assertJsonStructure(['token', 'user' => ['id', 'name', 'email']]);

        $token = $loginRes->json('token');
        $headers = ['Authorization' => 'Bearer ' . $token];

        // Stats
        $this->getJson('/api/admin/stats', $headers)
            ->assertStatus(200)
            ->assertJsonStructure(['total_poc', 'new_poc', 'by_sector', 'total_resources', 'total_partners']);

        // Create PoC and update status via Admin
        $poc = PocRequest::create([
            'full_name' => 'Admin Test',
            'organization' => 'Unit Test',
            'email' => 'poc@uteh.vn',
            'sector' => 'cyber',
            'consent_accepted' => true,
            'status' => 'new',
        ]);

        $this->patchJson("/api/admin/poc-requests/{$poc->id}", ['status' => 'poc_scheduled'], $headers)
            ->assertStatus(200);

        $this->assertDatabaseHas('poc_requests', [
            'id' => $poc->id,
            'status' => 'poc_scheduled',
        ]);

        // Update site setting
        $this->putJson('/api/admin/settings', [
            'settings' => ['hotline' => '1900 999 888'],
        ], $headers)->assertStatus(200);

        $this->assertDatabaseHas('site_settings', [
            'key' => 'hotline',
            'value' => '1900 999 888',
        ]);

        // Upload image
        $svg = UploadedFile::fake()->create('cover.svg', 2, 'image/svg+xml');
        $uploadRes = $this->post('/api/admin/upload-image', ['image' => $svg], $headers);
        $uploadRes->assertStatus(201)->assertJsonStructure(['url', 'path']);
        $uploadedFile = public_path(ltrim($uploadRes->json('path'), '/'));
        if (file_exists($uploadedFile)) {
            @unlink($uploadedFile);
        }

        // Logout invalidates token
        $this->postJson('/api/admin/logout', [], $headers)->assertStatus(200);
        $this->getJson('/api/admin/me', $headers)->assertStatus(401);
    }
}
