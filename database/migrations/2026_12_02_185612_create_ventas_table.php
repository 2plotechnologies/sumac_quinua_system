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
        Schema::create('ventas', function (Blueprint $table) {
            $table->id();
            $table->string('codigo_ticket', 20)->unique(); // Ej: TK-20261202-001.
            $table->foreignId('mesa_id')->nullable()->constrained('mesas')->nullOnDelete();
            $table->foreignId('user_id')->constrained('users');
            $table->decimal('subtotal_menus', 10, 2);
            $table->decimal('costo_envases', 10, 2)->default(0.00); // S/ 1.00 por cada envase.
            $table->decimal('total', 10, 2);
            $table->enum('metodo_pago', ['efectivo', 'yape_plin', 'tarjeta'])->default('efectivo');
            $table->enum('estado', ['completada', 'anulada'])->default('completada');
            $table->text('observaciones')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ventas');
    }
};
