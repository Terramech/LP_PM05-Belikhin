<script setup>
import ProductCardCatalog from '@/components/ProductCardCatalog.vue';
</script>
<template>
    <section class="promoBanner">
        <img src="" alt="">
    </section>
    <section class="catalogRoot">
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
        <section class="catalogFilters">
            <article class="filter">
                <img src="" alt="">
                <p>Бакалея</p>
            </article>
            <article class="filter">
                <img src="" alt="">
                <p>Завтраки</p>
            </article>
            <article class="filter">
                <img src="" alt="">
                <p>Обеды</p>
            </article>
            <article class="filter">
                <img src="" alt="">
                Фаст-фуд
            </article>
            <article class="filter">
                <img src="" alt="">
                Шоколад и конфеты
            </article>
            <article class="filter">
                <img src="" alt="">
                Кондитерские изделия
            </article>
            <article class="filter">
                <img src="" alt="">
                Напитки
            </article>
            <article class="filter">
                <img src="" alt="">
                Выпечка
            </article>
            <article class="filter">
                <img src="" alt="">
                овощи, фрукты, ягоды
            </article>
            <article class="filter">
                <img src="" alt="">
                <p>Орехи</p>
            </article>
        </section>
        <section class="productCatalog">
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
    grid-template-columns: 250px auto;
    place-items: center;
    gap: 50px;
}
.catalogFilters {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    background: rgb(241, 241, 241);
    height: auto;
    width: 250px;
    min-height: 60px;
    gap: 2px;
    border: none;
    border-radius: 5px;
    align-self: flex-start;
    padding: 5px 0px 5px 0px;


}
.filter {
    display: flex;
    width: 95%;
    height: 50px;
    border-radius: 15px;
    padding-left: 5px;
    align-items: center;
    background: white;
    img {
        border-radius: 100%;
        width: 40px;
        height: 40px;
    }
    p {
        
    }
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
    border-radius: 15px;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.25);
    grid-column: span 2;
    padding: 10px;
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
    gap: 10px;
    grid-template-columns: repeat(auto-fit, 220px);
}
</style>