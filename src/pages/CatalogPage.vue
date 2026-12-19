<script setup>
import ProductCardCatalog from '@/components/ProductCardCatalog.vue';
import {ref} from "vue"

const products = ref([
  {
    "id": 1,
    "name": "Pepperoni Pizza",
    "description": "Classic 30 cm pizza with mozzarella cheese, rich tomato sauce, and crispy pepperoni slices.",
    "price": 649,
    "image": "/images/pepperoni-pizza.png",
    "category": "fast_food"
  },
  {
    "id": 2,
    "name": "Double Cheeseburger",
    "description": "Two juicy beef patties, melted cheddar cheese, pickles, fresh onions, and signature burger sauce.",
    "price": 420,
    "image": "/images/double-cheeseburger.png",
    "category": "fast_food"
  },
  {
    "id": 3,
    "name": "Philadelphia Roll",
    "description": "8 pieces of sushi roll with fresh Atlantic salmon, cream cheese, cucumber, and seasoned rice.",
    "price": 530,
    "image": "/images/philadelphia-roll.png",
    "category": "fast_food"
  },
  {
    "id": 4,
    "name": "Chicken Caesar Salad",
    "description": "Grilled chicken breast, crisp romaine lettuce, cherry tomatoes, parmesan, croutons, and Caesar dressing.",
    "price": 380,
    "image": "/images/caesar-salad.png",
    "category": "vegetables"
  },
  {
    "id": 5,
    "name": "Berry Lemonade",
    "description": "Refreshing homemade sparkling lemonade infused with fresh raspberries and mint (500 ml).",
    "price": 190,
    "image": "/images/berry-lemonade.png",
    "category": "beverage"
  }
]);

</script>
<template>
    <section class="promoBanner">
        <img src="../assets/img/promo/banner_template.jpeg" alt="">
    </section>
    <section class="catalogRoot">
        <section class="productCatalogTopBar">
            <section class="ProductCatalogSortingBtn">
                <select id="sortingOption">
                    <option value="default">По умолчанию</option>
                    <option value="priceAscend">Сначала дешевые</option>
                    <option value="priceDescend"">Сначала дорогие</option>
                </select>
                <select id="catalogCategorySelector">
                    <option value="">Бакалея</option>
                </select>
            </section>

            <section class="productCatalogSearch">
                <img src="../assets/img/icons/searchIcon.png" alt="">
                <input type="text">
            </section>
        </section>
        <section class="catalogFilters">
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_grocery.png" alt="">
                <p>Бакалея</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_snacks.png" alt="">
                <p>Снеки</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_breakfast.png" alt="">
                <p>Завтраки</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_dinner.png" alt="">
                <p>Обеды</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_fast_food.png" alt="">
                <p>Фаст-фуд</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_choco.png" alt="">
                <p>Шоколад и конфеты</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_pastry.png" alt="">
                <p>Кондитерские изделия</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_beverage.png" alt="">
                <p>Напитки</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_bakery.png" alt="">
                <p>Выпечка</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_vegetables.png" alt="">
                <p>Овощи, фрукты, ягоды</p>
            </article>
            <article class="filter">
                <img src="../assets/img/icons/catalog_filters/icon_diary.png" alt="">
                <p>Молочная продукция</p>
            </article>
        </section>
        <section class="productCatalog">
            <section class="productCatalogGrid">
                <ProductCardCatalog v-for="product in products" 
                :key="product.id"
                :name="product.name"
                :description="product.description"
                :price="product.price"
                :image="product.image"/>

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
    border-radius: 15px;
    overflow: hidden;
    
    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
}
.catalogRoot {
    width: 90%;
    display: grid;
    grid-template-columns: 250px auto;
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
#catalogCategorySelector {
    display: none;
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
        background-color: rgb(241, 241, 241);
    }
    p {
        margin: 0;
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
    width: 400px;
    height: 35px;
    border-radius: 10px;
    border: none;
    background-color: rgb(245, 245, 245);
    img { 
        width: 25px;
        height: 25px;
        filter: opacity(0.3);
    }
    input {
        background: transparent;
        width: 100%;
        height: 100%;
        border: none;
        outline: none;
        font-size: larger;
    }
}
.productCatalogSearch:focus-within {
    background-color: white;
    border: 1px solid forestgreen;
}
.ProductCatalogSortingBtn {
    display: flex;
    gap: 25px;
    select {
        background-color: forestgreen;
        cursor: pointer;
        height: 35px;
        width: 160px;
        color: white;
        border-radius: 10px;
        border: none;
        box-shadow: 1px 1px 1px 0px rgba(0, 0, 0, 0.25);
        outline: none;
    }
}
.ProductCatalogSortingBtn select:focus {
    border: none;
    color: white;
    background-color: forestgreen ;
}
.productCatalogGrid {
    width: 100%;
    display: grid;
    gap: 10px;
    grid-template-columns: repeat(auto-fit, 220px);
}
@media (max-width: 780px) {
    .catalogRoot {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .productCatalogGrid {
        justify-content: center;
    }
    .catalogFilters {
        display: none;
    }
}
@media (max-width: 510px) {
    .productCatalogTopBar {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex-flow: column-reverse;
    }
    #catalogCategorySelector {
        display: inline;
    }
}
</style>