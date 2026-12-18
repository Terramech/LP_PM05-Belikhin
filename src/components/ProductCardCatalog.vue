<script setup>
import {ref} from "vue"
const props = defineProps({
    id: Number,
    name: String,
    description: String,
    price: Number,
    image: String
})
</script>
<template>
    <article class="productCard">
        <img :src="image" alt=" " class="productCardUnloaded">
        <h3 class="productCardUnloaded"> {{ name}}</h3>
        <p class="productCardUnloaded">{{ description }}</p>
        <div>
            <h5 class="productCardUnloaded">{{ price }} р.</h5>
            <button>В корзину</button>
        </div>
        
    </article>
</template>
<style scoped>
.productCard {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 340px;
    width: 220px;
    border-radius: 10px;
    box-shadow: 0 1px 2px 0px rgba(0, 0, 0, 0.25);
    gap: 5px;
}
.productCardUnloaded {
    background: rgb(241, 241, 241);
}
div {
    margin-top: auto;
    height: 35px;
    width: 200px;
    align-items: center;
    display: flex;
    justify-content: space-between;
    border-radius: 5px;
    padding-bottom: 5px;
}
button {
    cursor: pointer;
    height: 35px;
    width: 45%;
    background-color: forestgreen;
    color: white;
    border: none;
    box-shadow: 0 1px 2px 0px rgba(0, 0, 0, 0.25);
    border-radius: 5px;
}
p {
    margin: 0;
    width: 200px;
    height: 30%;
}
h5 {
    align-content: center;
    width: 45%;
    text-align: center;
    border-radius: 5px;
    height: 35px;

}
h3 {
    height: 20px;
    margin: 0;
    border-radius: 5px;
    width: 200px;
    text-align: center;
}
img {
    border-radius: 5px;
    height: 160px;
    width: 200px;
    object-fit: cover;
    border: none;
}
</style>