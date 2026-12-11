<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CustomerAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_customer_can_register_submit_poc_view_history_and_logout(): void
    {
        $register = $this->postJson('/api/auth/register', [
            'name' => 'Trần Minh Quân',
            'organization' => 'Bệnh viện Trung ương',
            'email' => 'quan@benhvien.vn',
            'password' => 'Secret123',
            'password_confirmation' => 'Secret123',
        ]);

        $register->assertStatus(201)
            ->assertJsonStructure(['token', 'user' => ['id', 'name', 'email', 'role', 'organization']]);

        $this->assertEquals('customer', $register->json('user.role'));

        $token = $register->json('token');
        $headers = ['Authorization' => 'Bearer ' . $token];

        // Customer submits a PoC request while logged in
        $this->postJson('/api/poc-requests', [
            'full_name' => 'Trần Minh Quân',
            'organization' => 'Bệnh viện Trung ương',
            'email' => 'quan@benhvien.vn',
            'sector' => 'health',
            'consent_accepted' => true,
        ], $headers)->assertStatus(201);

        // Customer fetches their own PoC requests
        $this->getJson('/api/customer/poc-requests', $headers)
            ->assertStatus(200)
            ->assertJsonCount(1, 'data');

        // Customer CANNOT access admin endpoints (RBAC 403)
        $this->getJson('/api/admin/stats', $headers)->assertStatus(403);

        // Customer CANNOT log in to /api/admin/login (RBAC 403)
        $this->postJson('/api/admin/login', [
            'email' => 'quan@benhvien.vn',
            'password' => 'Secret123',
        ])->assertStatus(403);

        // Logout revokes token
        $this->postJson('/api/auth/logout', [], $headers)->assertStatus(200);
        $this->getJson('/api/auth/me', $headers)->assertStatus(401);
    }

    public function test_seeded_customer_can_login(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->postJson('/api/auth/login', [
            'email' => 'khachhang@uteh.vn',
            'password' => 'Customer@123',
        ])->assertStatus(200)
            ->assertJsonPath('user.role', 'customer');
    }
}
