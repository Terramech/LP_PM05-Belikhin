<script setup>
import UserCartPage from "@/pages/account/UserCartPage.vue";
import {ref} from "vue"
const user = ref(
    {
        name: "test1",
        role: "user",
    }
)
let cartItems = 5;

</script>
<template>
    <header>
        <section class="headerSection">
            <router-link to="/" class="headerTitleBlock">
                <img src="../assets/img/icons/icon.webp" alt="">
                <p>Караван</p>
            </router-link>
            <section class="headerContent">
                <button class="burgerNav">
                    <img src="" alt="">=
                </button>
            <nav>
                <router-link to="/" class="headerNavBtn">Главная</router-link>
                <router-link to="/" class="headerNavBtn">Каталог</router-link>
                <router-link to="/about" class="headerNavBtn">О нас</router-link>
            </nav>
            <div class="headerSearchBlock">
                <img src="../assets/img/icons/searchIcon.png" alt="">
                <input type="text">
            </div>
            <div class="headerCartBlock">
                <router-link to="/user/cart">
                    <img src="../assets/img/icons/cartIcon.webp" alt="">
                    <p>Корзина</p>
                <div class="headerCartCounter">{{cartItems}}</div>
                    </router-link>
                </div>
                <section class="headerUserDependant">
                    <div v-if="user.role == 'guest'" class="headerGuest">
                        <router-link to="/login" class="headerLoginBtn">Вход</router-link>
                        <router-link to="/register" class="headerRegisterBtn">Регистрация</router-link>
                    </div>
                    <div v-else class="headerRegisteredUser"">
                        <router-link to="/user" class="headerPersonalBtn">
                            <img src="../assets/img/icons/personIcon.webp" alt="">
                        </router-link>
                        <router-link to="/" v-on:click="user.role = 'guest'" class="headerLogoutBtn">
                            <img src="../assets/img/icons/doorIcon.webp" alt="">
                        </router-link>
                    </div>
                </section>
            </section>
        </section>
    </header>
</template>
<style scoped>
header {
    width: 100%;
    min-height: 75px;
    height: auto;
    box-shadow: 0 0 2px 0px rgba(0, 0, 0, 0.25);
    font-size: large;
    display: flex;
    justify-content: center;
}
.headerSection {
    width: 98%;
    height: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 25px;

}
.headerContent {
    width: 98%;
    height: 100%;
    display: flex;
    justify-self: center;
    justify-content: space-between;
    align-items: center;
}
.headerTitleBlock {
    height: 60px;
    justify-content: center;
    gap: 10px;
    display: flex;
    align-items: center;
    img {
      width: 80px;
      height: 60px;
    }
    p {
        color: forestgreen;
        font-weight: 600;
        font-size: x-large;
    }
}
nav {
  display: flex;
  flex-direction: row;
  justify-self: center;
  justify-content: center;
  width: auto;
  height: 100%;
  gap: 10px;
}
.headerNavBtn {
    cursor: pointer;
    width: auto;
    height: 100%;
    border-radius: 4px;
    text-align: center;
    align-content: center;
    background-color: white;
    border: none;
}
.burgerNav {
    cursor: pointer;
    display: none;
    height: 30px;
    width: 30px;
    background-color: transparent;
    border: none;
    font-size: 30px;
}
.headerNavBtn:hover {
    background:rgba(0, 0, 0, 0.05);
}
.headerSearchBlock {
    margin-left: auto;
    display: flex;
    flex: 1;
    max-width: 30%;
    align-items: center;
    gap: 5px;
    padding: 0 12px;
    border-radius: 10px;
    border: none;
    background-color: rgb(245, 245, 245);
    height: 35px;
    img {
        height: 25px;
        width: 25px;
        filter: opacity(0.3);
    }
    input {
        flex: 1;
        border: none;
        background: transparent;
        outline: none;
        padding-left: 5px;
        font-size: large;
        width: 100%;
        height: 100%;
    }
}
.headerSearchBlock:focus-within {
    border: 1px solid forestgreen;
    background-color: white;
}
.headerCartBlock {
    margin-left: auto;
    height: 40px;
    width: auto;
    a {
        gap: 10px;
        border-radius: 5px;
        height: 100%;
        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
        align-items: center;
        width: auto;
        img {
            width: 20px;
            height: 20px;
        }
        
    }
}
.headerCartCounter {
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    translate: -30px 8px;
    width: 15px;
    height: 15px;
    background: forestgreen;
    border-radius: 100%;
    color: white;
    font-size: 12px;
}
.headerCartBlock:hover {
    background: rgba(0, 0, 0, 0.1);
}
.headerUserDependant {
    width: auto;
    height: 100%;
    align-content: center;
}
.headerGuest {
    display: flex;
    height: 100%;
    width: auto;
    gap: 5px;
    align-items: center;
    justify-content: space-evenly;
}
.headerLoginBtn {
    flex-shrink: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100px;
    background-color: rgb(24, 104, 24);
    height: 40px;
    color: white;
    border: none;
    border-radius: 5px;
}
.headerRegisterBtn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: auto;
    border: 1px solid forestgreen;
    background-color: white;
    height: 40px;
    color: forestgreen;
    border-radius: 5px;
}
.headerRegisteredUser {
    display: flex;
    align-items: center;
    height: 100%;
    gap: 0px;
    width: 166px;
    justify-content: space-evenly;
}
.headerPersonalBtn {
    cursor: pointer;
    border: none;
    border-radius: 100%;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 40px;
    height: 40px;
    img {
        background-size: contain;
        height: 25px;
        width: 25px;
    }
}
.headerLogoutBtn {
    cursor: pointer;
    border: none;
    border-radius: 100%;
    overflow: hidden;
    display: flex;
    justify-content: center;
    height: 25px;
    width: 25px;
    img {
        background-size: contain;
        height: 101%;
    }
}
@media (max-width: 1000px) {
    nav {
        display: none;
    }
    .burgerNav {
    display: inline;
    }
    .headerCartBlock p {
        display: none;
    }
    .headerCartCounter {
        translate: 10px 10px;
    }
}
@media (max-width: 660px) {
    .headerSection {
        flex-direction: column;
    }
    .headerTitleBlock {
        width: 100%;
    }
    .headerSearchBlock {
        flex: 0;
        width: 40px;
        background-color: transparent;
        input {
            display: none;
        }
    }

}
</style>