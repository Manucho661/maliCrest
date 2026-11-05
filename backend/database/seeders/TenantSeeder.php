<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TenantSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $role = Role::where('name', 'tenant')->firstOrFail();

        $users = User::whereHas('roles', function ($query) use ($role) {
            $query->where('roles.id', $role->id);
        })->get();

        foreach ($users as $user) {
            DB::table('tenants')->updateOrInsert(
                ['user_id' => $user->id],
                []
            );
        }
    }
}
