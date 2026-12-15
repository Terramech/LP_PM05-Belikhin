<script setup>
import ProductCardCatalog from '@/components/ProductCardCatalog.vue';
</script>
<template>
    <section class="productCatalog">
        <section class="productCatalogParameters">
            <section class="ProductCatalogSort"></section>
            <section class="ProductCatalogFilters"></section>
            <section class="ProductCatalogSearch"></section>
        </section>
        <section class="productCatalogGrid">
            <ProductCardCatalog/>
            <ProductCardCatalog/>
            <ProductCardCatalog/>
            <ProductCardCatalog/>
        </section>
    </section>
</template>
<style scoped>
.productCatalog {
    width: 100%;
}
.productCatalogGrid {
    display: grid;
    grid-template-rows: repeat(auto-fill, 250px);
}
</style>