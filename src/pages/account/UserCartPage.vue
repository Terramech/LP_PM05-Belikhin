<script setup>
import UserCartItem from '@/components/userCartItem.vue';
import { ref, computed } from 'vue';
import OrderConfirmModal from '@/components/OrderConfirmModal.vue'
const cartList = ref([
      {
    "id": 1,
    "name": "Pepperoni Pizza",
    "description": "Classic 30 cm pizza with mozzarella cheese, rich tomato sauce, and crispy pepperoni slices.",
    "price": 649,
    "image": "/images/pepperoni-pizza.png",
    "amount": 1
  },
  {
    "id": 2,
    "name": "Double Cheeseburger",
    "description": "Two juicy beef patties, melted cheddar cheese, pickles, fresh onions, and signature burger sauce.",
    "price": 200,
    "image": "/images/double-cheeseburger.png",
    "amount": 2
  },
  {
    "id": 5,
    "name": "Berry Lemonade",
    "description": "Refreshing homemade sparkling lemonade infused with fresh raspberries and mint (500 ml).",
    "price": 90,
    "image": "/images/berry-lemonade.png",
    "amount": 3
  }
])



const orderSum = computed(() => {
    return cartList.value.reduce((sum, item) => sum + (item.price * item.amount), 0)
})
const discountType = ref("newUser")
const orderDiscount = computed(() => {
    if (discountType.value == "newUser") {
        return Math.floor(orderSum.value * 0.15 * 100) / 100;
    }
    return 0
})
const totalSum = computed(() => {
  return orderSum.value - orderDiscount.value
})

function increaseAmount(id) {
  const item = cartList.value.find(i => i.id === id)
  if (item) item.amount++
}

function decreaseAmount(id) {
  const item = cartList.value.find(i => i.id === id)
  if (item && item.amount > 1) {
    item.amount--
  } else {
    removeItem(id)
  }
}

function removeItem(id) {
  cartList.value = cartList.value.filter(i => i.id !== id)
}
const showConfirmModal = ref(false)

</script>
<template>
    <OrderConfirmModal v-if="showConfirmModal" 
    @closeModal="showConfirmModal = false"
    />
    <section class="userCartTitle"></section>
    <section class="userCart">
        <section class="userCartContent">
            <h2 v-if="cartList.length == 0">Корзина пуста</h2>
            <UserCartItem v-else v-for="item in cartList" 
                :key="item.id"
                :id="item.id"
                :name="item.name"
                :description="item.description"
                :price="item.price"
                :image="item.image"
                :amount="item.amount"
                @addOne="increaseAmount(item.id)"
                @removeOne="decreaseAmount(item.id)"
                @deleteItem="removeItem(item.id)"
            />
        </section>
        <section class="userCartCheckout">
            <h2>Итог</h2>
            <p>Сумма заказа <span>{{ orderSum }}р.</span></p>
            <p v-if="orderDiscount > 0">Скидка <span>{{ orderDiscount }}р.</span></p>
            <p>К оплате <span>{{ totalSum }} р.</span></p>
            <button :disabled="cartList.length === 0" v-on:click="showConfirmModal = true">Оплатить</button>
        </section>
    </section> 
</template>
<style scoped>
.userCart {
    width: 80%;
    gap: 32px;
    display: grid;
    grid-template-columns: 2fr 1fr;
    align-items: start;
}
.userCartContent {
    box-sizing: border-box;
    padding: 16px;
    gap: 20px;
    display: flex;
    flex-direction: column;
    box-shadow: 0px 0px 4px 4px rgb(240, 240, 240);
    border-radius: 20px;
    width: 100%;
    min-width: 300px;
    background: rgb(240, 240, 240);
    max-width: 800px;
    height: auto;
    min-height: 400px;
    h2 {
        margin: auto;
        opacity: 0.5;
        height: 100%;
    }
}
.userCartCheckout {
    box-sizing: border-box;
    padding: 20px;
    margin: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 10px;
    width: 100%;
    min-width: 220px;
    max-width: 400px;
    height: auto;
    box-shadow: 0px 1px 2px 2px rgba(0, 0, 0, 0.25);
    border-radius: 20px;
    h2 {
        margin: 0;
        text-align: center;
    }
    p {
        display: flex;
        justify-content: space-between;
        color: forestgreen;
        font-size: 22px;
        font-weight: 700;

    }
    span {
        color: black;
        font-size: 18px;
        font-weight: 600;
    }
    button {
        align-self: center;
        border-radius: 15px;
        color: white;
        border: none;
        background-color: forestgreen;
        width: 80%;
        height: 40px;
    };
}
</style>