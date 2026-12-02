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
        Schema::create('venta_menus', function (Blueprint $table) {
            $table->id();
            $table->foreignId('venta_id')->constrained('ventas')->cascadeOnDelete();

            // Selección de platos que componen cada menú.
            $table->foreignId('sopa_id')->nullable()->constrained('platos')->nullOnDelete();
            $table->foreignId('segundo_id')->nullable()->constrained('platos')->nullOnDelete();
            $table->foreignId('bebida_id')->nullable()->constrained('platos')->nullOnDelete();
            $table->foreignId('postre_id')->nullable()->constrained('platos')->nullOnDelete();

            // Reglas de negocio de Sumac Quinua.
            $table->decimal('precio_unitario', 8, 2)->default(10.00); // Precio fijo S/ 10.00.
            $table->boolean('para_llevar')->default(false);
            $table->unsignedSmallInteger('cantidad_envases')->default(0);
            $table->decimal('recargo_envases', 8, 2)->default(0.00); // S/ 1.00 * cantidad_envases
            $table->decimal('subtotal', 8, 2); // precio_unitario + regargo_envases.
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('venta_menus');
    }
};
