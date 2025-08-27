<?php

namespace Database\Seeders;

use App\Models\Services;
use Illuminate\Database\Seeder;

/**
 * Class ServicesSeeder
 *
 * @package Database\Seeders
 */
class ServicesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            [
                "id" => 1,
                "listing_order" => 2,
                "service_name" => "Web Development"
            ],
            [
                "id" => 2,
                "listing_order" => 3,
                "service_name" => "Mobile App Development"
            ],
            [
                "id" => 3,
                "listing_order" => 4,
                "service_name" => "UI/UX Design"
            ],
            [
                "id" => 4,
                "listing_order" => 5,
                "service_name" => "Digital Marketing"
            ],
            [
                "id" => 5,
                "listing_order" => 1,
                "service_name" => "eCommerce Development"
            ],
            [
                "id" => 9999999,
                "listing_order" => 6,
                "service_name" => "Others"
            ],
        ];

        foreach ($services as $service) {
            Services::create($service);
        }
    }
}
