<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Enums\UserRole;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::updateOrCreate(
            ['email' => 'admin@sumacquinua.com'],
            [
                'name' => 'Administrador General.',
                'password' => 'admin123', // Se encripta automáticamente por el cast del modelo.
                'role' => UserRole::ADMIN,
            ]
        );
    }
}
