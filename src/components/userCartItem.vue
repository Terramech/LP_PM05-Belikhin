<script setup>
import {ref, computed} from 'vue'

const props = defineProps({
    id: Number,
    name: String,
    description: String,
    price: Number,
    image: String,
    amount: Number
})
const cartSum = computed(() => {return props.price * props.amount})
const emits = defineEmits(['addOne', 'removeOne', 'deleteItem'])
</script>
<template>
    <article class="userCartItemData">
        <section class="cartItemInfo">
            <img :src="image" alt="">
            <h2>{{name}}</h2>
            <p>{{description}}</p>
        </section>
        <section class="cartItemComputable">
            <p class="cartItemSum">{{cartSum}}р. за</p>
            <button class="cartItemDelete" v-on:click="emit('deleteItem')">X</button>
            <p class="cartItemPricePer1">{{price}}р. шт.</p>
            <div class="cartItemAmount">
                <button v-on:click="$emit('removeOne')">-</button>
                <input type="text" :value="props.amount" placeholder="0">
                <button v-on:click="$emit('addOne')">+</button> шт.
            </div>
        </section>
    </article>
</template>
<style scoped>
.userCartItemData {
    background-color: white;
    box-sizing: content-box;
    border-radius: 10px;
    display: flex;
    align-items: center;
    align-self: center;
    justify-content: start;
    width: 98%;
    min-height: 100px;
    box-shadow: 2px 0px 1px 0px rgba(0, 0, 0, 0.25);
}
.cartItemInfo {
    flex: 1;
    align-self: center;
    display: grid;
    grid-template-columns: 80px 1fr;
    img {
        grid-row: span 2;
        width: 80px;
        height: 80px;
        object-fit: cover;
        align-self: center
    }
    h2 {
        margin: 0;
    }
}
.cartItemComputable {
    place-items: center;
    height: 100%;
    display: grid;
    grid-template-rows: repeat(3, 1fr);
    grid-template-columns: repeat(2, 80px);
}
.cartItemDelete {
    justify-self: end;
    grid-row: 1;
    grid-column: 2;
    width: 30px;
    height: 30px;
}
.cartItemSum {
    margin: 0;
    justify-self: start;
    grid-column: 1;
    grid-row: 3;
    font-weight: 700; 
    font-size: 16px; 
    color: rgb(24, 104, 24);
}
.cartItemPricePer1 {
    color: rgb(120, 120, 120);
    font-size: 13px;
    grid-column: 2;
    margin: 0;
}
.cartItemAmount {
    grid-column: 2;
    grid-row: 3;
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 28px;
    width: auto;
    justify-content: space-between;
    input {
        text-align: center;
        width: 15px;
        border: none;
        color: forestgreen;
        font-weight: 600;
        font-size: large;
    }
    button {
        cursor: pointer;
        background: forestgreen;
        color: white;
        border: none;
        border-radius: 4px;
    }
    
}
</style>