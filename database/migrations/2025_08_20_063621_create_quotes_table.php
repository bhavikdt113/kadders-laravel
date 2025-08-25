<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('quotes', function (Blueprint $table) {
            $table->id();
            $table->string("first_name")->length(100)->index();
            $table->string("last_name")->length(100)->nullable();
            $table->string("email")->length(100)->index();
            $table->string("country_code")->length(2)->index();
            $table->string("phone")->length(15);
            $table->string("website_url")->length(200)->nullable();
            $table->string("quote_for")->length(50)->nullable();
            $table->string("message")->length(2000)->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quotes');
    }
};
