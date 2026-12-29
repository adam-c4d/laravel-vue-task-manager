<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\PersonalAccessToken;
use Tests\TestCase;

class ProfileTest extends TestCase
{
    use RefreshDatabase;

    // Users made by the factory have the password "password"
    private User $user;

    private string $token;

    protected function setUp(): void
    {
        parent::setUp();

        $this->user = User::factory()->create(['name' => 'Asha', 'email' => 'asha@example.com']);
        $this->token = $this->user->createToken('web')->plainTextToken;
    }

    public function test_guest_cannot_change_a_profile(): void
    {
        $this->putJson('/api/v1/profile', ['name' => 'X', 'email' => 'x@example.com'])->assertUnauthorized();
        $this->putJson('/api/v1/profile/password')->assertUnauthorized();
        $this->deleteJson('/api/v1/profile')->assertUnauthorized();
    }

    public function test_user_can_change_name_and_email(): void
    {
        $this->withToken($this->token)
            ->putJson('/api/v1/profile', ['name' => 'Asha Rani', 'email' => 'rani@example.com'])
            ->assertOk()
            ->assertJson(['name' => 'Asha Rani', 'email' => 'rani@example.com'])
            ->assertJsonMissingPath('password');

        $this->assertDatabaseHas('users', ['id' => $this->user->id, 'email' => 'rani@example.com']);
    }

    public function test_user_can_keep_their_own_email_but_not_take_another(): void
    {
        User::factory()->create(['email' => 'taken@example.com']);

        $this->withToken($this->token)
            ->putJson('/api/v1/profile', ['name' => 'New name', 'email' => 'asha@example.com'])
            ->assertOk();

        $this->withToken($this->token)
            ->putJson('/api/v1/profile', ['name' => 'New name', 'email' => 'taken@example.com'])
            ->assertJsonValidationErrors('email');
    }

    public function test_changing_the_password_logs_out_other_devices_only(): void
    {
        $otherDevice = $this->user->createToken('phone')->plainTextToken;

        $this->withToken($this->token)->putJson('/api/v1/profile/password', [
            'current_password' => 'password',
            'password' => 'new-password',
            'password_confirmation' => 'new-password',
        ])->assertOk();

        $this->assertTrue(Hash::check('new-password', $this->user->fresh()->password));
        $this->assertNotNull(PersonalAccessToken::findToken($this->token));
        $this->assertNull(PersonalAccessToken::findToken($otherDevice));
    }

    public function test_password_is_not_changed_without_the_current_one(): void
    {
        $this->withToken($this->token)->putJson('/api/v1/profile/password', [
            'current_password' => 'wrong',
            'password' => 'new-password',
            'password_confirmation' => 'new-password',
        ])->assertJsonValidationErrors('current_password');

        $this->assertTrue(Hash::check('password', $this->user->fresh()->password));
    }

    public function test_deleting_the_account_deletes_its_tasks_and_tokens(): void
    {
        $this->user->tasks()->create(['title' => 'Mine', 'status' => 'pending']);
        $other = User::factory()->create();
        $other->tasks()->create(['title' => 'Not mine', 'status' => 'pending']);

        $this->withToken($this->token)
            ->deleteJson('/api/v1/profile', ['password' => 'password'])
            ->assertNoContent();

        $this->assertModelMissing($this->user);
        $this->assertDatabaseCount('personal_access_tokens', 0);
        $this->assertDatabaseMissing('tasks', ['title' => 'Mine']);
        $this->assertDatabaseHas('tasks', ['title' => 'Not mine']);
    }

    public function test_account_is_not_deleted_with_a_wrong_password(): void
    {
        $this->withToken($this->token)
            ->deleteJson('/api/v1/profile', ['password' => 'wrong'])
            ->assertJsonValidationErrors('password');

        $this->assertModelExists($this->user);
    }

    public function test_password_guesses_are_limited(): void
    {
        for ($i = 0; $i < 10; $i++) {
            $this->withToken($this->token)
                ->deleteJson('/api/v1/profile', ['password' => 'wrong'])
                ->assertUnprocessable();
        }

        $this->withToken($this->token)
            ->deleteJson('/api/v1/profile', ['password' => 'password'])
            ->assertTooManyRequests();
    }

    public function test_task_list_says_how_many_are_pending(): void
    {
        $this->user->tasks()->createMany([
            ['title' => 'One', 'status' => 'pending'],
            ['title' => 'Two', 'status' => 'pending'],
            ['title' => 'Three', 'status' => 'done'],
        ]);
        User::factory()->create()->tasks()->create(['title' => 'Not mine', 'status' => 'pending']);

        $this->withToken($this->token)
            ->getJson('/api/v1/tasks')
            ->assertOk()
            ->assertJsonPath('meta.total', 3)
            ->assertJsonPath('meta.pending', 2);
    }
}
