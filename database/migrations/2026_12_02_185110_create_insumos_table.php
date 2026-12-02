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
        Schema::create('insumos', function (Blueprint $table) {
            $table->id();
            $table->string('nombre', 120);
            $table->string('unidad_medida', 20); // Ej: kg, g, l, ml, unidad.
            // 4 decimales para representar costos pequeños por gramo o ml (ej. S/ 0.0035 por gramo).
            $table->decimal('costo_unitario', 10, 4);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('insumos');
    }
};
