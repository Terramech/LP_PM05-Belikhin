<script setup></script>
<template>
    <article class="userCartItemData">
        <section class="cartItemInfo">
            <img src="" alt="">
            <h2>name</h2>
            <p>desc</p>
        </section>
        <section class="cartItemComputable">
            <p class="cartItemSum">sum</p>
            <button class="cartItemDelete">X</button>
            <p class="cartItemPricePer1">desc</p>
            <div class="cartItemAmount">
                <button>-</button>
                <input type="text" placeholder="amount">
                <button>+</button>
            </div>
            
        </section>
    </article>
</template>
<style scoped>
.userCartItemData {
    padding: 10px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 95%;
    height: 80px;
    box-shadow: 2px 0px 1px 0px rgba(0, 0, 0, 0.25);
}
.cartItemInfo {
    align-self: center;
    display: grid;
    place-items: center;
    grid-template-columns: repeat(2, 1fr);
    img {
        grid-row: span 2;
        width: 80px;
        height: 80px;
    }
}
.cartItemComputable {
    place-items: center;
    height: 100%;
    display: grid;
    grid-template-rows: repeat(3, 33%);
    grid-template-columns: repeat(2, 80px);
}
.cartItemDelete {
    grid-row: 1;
    grid-column: 2;
    width: 30px;
    height: 30px;
}
.cartItemSum {
    grid-row: 3;
}
.cartItemPricePer1 {
    grid-column: 2;
}
.cartItemAmount {
    grid-column: span 2;
    grid-row: 3;
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 20px;
    input {
        width: 20px;
    }
    width: 60px;
}
</style>