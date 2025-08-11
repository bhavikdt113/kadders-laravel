<?php

use Database\Seeders\BudgetsSeeder;
use Database\Seeders\ServicesSeeder;
use Illuminate\Database\Seeder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class DatabaseSeeder extends Seeder
{
    protected $toTruncate = ['services', 'budgets'];

    public function run()
    {
        Model::unguard();

        Schema::disableForeignKeyConstraints();

        foreach ($this->toTruncate as $table) {
            DB::table($table)->truncate();
        }

        Schema::enableForeignKeyConstraints();

        $this->call(ServicesSeeder::class);
        $this->call(BudgetsSeeder::class);

        Model::reguard();
    }
}
