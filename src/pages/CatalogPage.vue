<script setup>
import ProductCardCatalog from '@/components/ProductCardCatalog.vue';
</script>
<template>
    <section class="promoBanner">
        <img src="" alt="">
    </section>
    <section class="catalogRoot">
        <section class="catalogFilters">
            <article class="filter">
                Снеки
            </article>
            <article class="filter">
                Супы
            </article>
            <article class="filter">
                Завтраки
            </article>
            <article class="filter">
                Мясные блюда
            </article>
            <article class="filter">
                Гарниры
            </article>
            <article class="filter">
                Кондитерские изделия
            </article>
            <article class="filter">
                Напитки
            </article>
            <article class="filter">
                Выпечка
            </article>
            <article class="filter">
                фрукты
            </article>
            <article class="filter">
                овощи
            </article>
        </section>
        <section class="productCatalog">
            <section class="productCatalogTopBar">
                <section class="ProductCatalogSortingBtn">
                    <select>
                        <img src="" alt="">
                        <option value="">По умолчанию</option>
                        <option value="">Сначала дешевые</option>
                        <option value="">Сначала дорогие</option>
                    </select>
                </section>
                <section class="productCatalogSearch">
                    <img src="../assets/img/icons/searchIcon.png" alt="">
                    <input type="text">
                </section>
            </section>
            <section class="productCatalogGrid">
                <ProductCardCatalog/>
                <ProductCardCatalog/>
                <ProductCardCatalog/>
                <ProductCardCatalog/>
                <ProductCardCatalog/>
                <ProductCardCatalog/>
                <ProductCardCatalog/>
                <ProductCardCatalog/>
            </section>
        </section>
    </section>
</template>
<style scoped>
.promoBanner {
    width: 80%;
    height: 400px;
    background: rgb(241, 241, 241);
    margin-bottom: 50px;
    background-repeat: repeat-x;
    border-radius: 15px;
}
.catalogRoot {
    width: 90%;
    display: grid;
    grid-template-columns: 200px auto;
    place-items: center;
    gap: 50px;
}
.catalogFilters {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    background: rgb(241, 241, 241);
    margin-top: 50px;
    height: auto;
    width: 200px;
    min-height: 60px;
    gap: 5px;
    border: none;
    border-radius: 5px;
    align-self: flex-start;
    padding-top: 40px;
    padding-bottom: 5px;

}
.filter {
    width: 95%;
    height: 40px;
    border-radius: 5px;
    padding-left: 5px;
    align-content: center;
    background: white;
}
.productCatalog {
    display: flex;
    flex-direction: column;
    width: 100%;
    align-items: center;
    gap: 20px;
}
.productCatalogTopBar {
    display: flex;
    width: 100%;
    gap: 50px;

}
.productCatalogSearch {
    display: flex;
    align-items: center;
    gap: 10px;
    img { 
        width: 25px;
        height: 25px;
        filter: opacity(0.3);
    }
    input {
        width: 400px;
        height: 35px;
        border-radius: 10px;
        border: none;
        background-color: rgb(245, 245, 245);
        font-size: larger;
    }
}
.ProductCatalogSortingBtn {
    display: flex;
    gap: 25px;
    select {
        cursor: pointer;
        height: 35px;
        width: 160px;
        background-color: white;
        border-radius: 10px;
        border: none;
        box-shadow: 1px 1px 1px 0px rgba(0, 0, 0, 0.25);
    }
}
.productCatalogGrid {
    width: 100%;
    display: grid;
    gap: 25px;
    grid-template-columns: repeat(auto-fit, 240px);
}
</style>