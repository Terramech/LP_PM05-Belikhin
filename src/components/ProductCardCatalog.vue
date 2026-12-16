<script setup>
</script>
<template>
    <article class="productCard">
        <img src="../assets/img/dishes/tefteli.webp" alt="">
        <h3>title</h3>
        <p>Desc</p>
        <div>
            <p>99,99р</p>
            <button>В корзину</button>
        </div>
        
    </article>
</template>
<style scoped>
.productCard {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    height: 300px;
    width: 220px;
    border-radius: 10px;
    box-shadow: 0 1px 2px 0px rgba(0, 0, 0, 0.25);
}
.productCardUnloaded {
    background: rgb(241, 241, 241);
}
div {
    height: 50px;
    width: 100%;
    align-items: center;
    display: flex;
    justify-content: space-evenly;
}
button {
    height: 35px;
    width: 40%;
    background-color: rgb(255, 255, 255);
    border: none;
    box-shadow: 0 1px 2px 0px rgba(0, 0, 0, 0.25);
    border-radius: 5px;
}

p {
    width: 40%;
}
h3 {
    margin: 0;
}
img {
    box-shadow: 1px 1px 2px 0px rgba(0, 0, 0, 0.25);
    border-radius: 5px;
    height: 160px;
    width: 200px;
    background-size:contain;
}
</style>