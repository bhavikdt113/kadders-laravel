<?php

namespace Database\Seeders;

use App\Models\Budgets;
use Illuminate\Database\Seeder;

/**
 * Class BudgetsSeeder
 *
 * @package Database\Seeders
 */
class BudgetsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $budgets =  [
            [
                "id" => 1,
                "budget" => "< $1,000",
            ],
            [
                "id" => 2,
                "budget" => "$1,000 - $5,000",
            ],
            [
                "id" => 3,
                "budget" => "$5,000 - $10,000",
            ],
            [
                "id" => 4,
                "budget" => "> $10,000",
            ],
        ];

        foreach ($budgets as $budget) {
            Budgets::create($budget);
        }
    }
}
